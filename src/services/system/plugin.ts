/**
 * PluginBundleService 插件包登记（后端 plugin.v1）：一个插件包 = 一个可执行文件，承载一个或多个插件，
 * 在每个宿主实例上对应至多一个进程。可执行文件不经接口上传——发布到各宿主实例的插件目录后，
 * 宿主自动发现并上报（摘要、清单、签名），在这里确认登记即可；没有手工录入的环节。
 * 分组（group）决定由哪个服务加载：notify = 通知管道，cmdb = 资源管理数据面。
 * int64 字段（revision / restartSeq / 限额里的各项 / 实例数）按 protojson 以字符串给出。
 */
import type { PagedResult, PageQuery } from './typings';
import { authRequest } from './request';

/** 插件分组 */
export type PluginGroup = 'notify' | 'cmdb';

/** 实例上的状态：kit/plugin 的五种，加上 failed = 加载失败 */
export type PluginInstanceState =
  | 'running'
  | 'stopped'
  | 'backoff'
  | 'quarantined'
  | 'disabled'
  | 'failed';

/** 资源与调用上限；缺省或 0 = 取运行库的缺省值 */
export interface PluginLimits {
  /** 内存上限（MiB），16-65536 */
  memoryMb?: string | number;
  /** 可用 CPU 核数，0.05-64 */
  cpus?: number;
  /** 进程与线程总数上限，16-4096（仅 cgroup 隔离下生效） */
  pids?: number;
  /** 同时在途的调用数上限，1-1024 */
  maxConcurrency?: number;
  /** 单次调用时长上限（毫秒），100-600000 */
  callTimeoutMs?: string | number;
  /** 空闲多久后停掉进程（秒），0-86400；0 = 不因空闲而停 */
  idleTimeoutS?: string | number;
  /** 单次响应体上限（MiB），1-64 */
  maxResponseMb?: string | number;
}

/** 插件包里的一个插件 */
export interface PluginItem {
  /** 插件名：全局唯一，业务侧按它引用（如采集源的提供方） */
  name: string;
  /** 展示名 */
  title?: string;
  /** 仅 cmdb 分组：该采集器写入的资源类型编码 */
  models?: string[];
}

export interface PluginBundle {
  id: string;
  group: PluginGroup;
  name: string;
  version: string;
  fileName: string;
  sha256: string;
  /** ed25519 签名（base64）；未签名为空串 */
  signature?: string;
  items?: PluginItem[];
  limits?: PluginLimits;
  enabled: boolean;
  /** 规格版本：规格字段每次变更 +1，宿主据此重新加载 */
  revision: string;
  restartSeq: string;
  remark?: string;
  createTime?: string;
  updateTime?: string;
  /** 近 2 分钟内有上报的实例数 */
  instanceTotal?: string;
  /** 其中异常的实例数：加载失败、被隔离，或还没跟上当前规格版本 */
  instanceFailed?: string;
}

/** 插件包在一个宿主实例上的实际状态 */
export interface PluginInstance {
  instanceId: string;
  /** 该实例已成功加载的规格版本；0 = 尚未成功加载过 */
  revision: string;
  version?: string;
  state: PluginInstanceState;
  /** 资源隔离强度：cgroup / watchdog */
  isolation?: string;
  pid?: number;
  starts?: number;
  memoryBytes?: string;
  lastError?: string;
  reportTime?: string;
  /** 超过 2 分钟没有上报（实例可能已下线） */
  stale?: boolean;
  /** 已跟上当前规格版本 */
  inSync?: boolean;
}

export interface ListBundlesParams extends PageQuery {
  group?: PluginGroup;
}

/** 更新载荷：只有上限与备注可以改；版本、文件、插件清单来自插件自带的清单，升级走「登记已发现的文件」 */
export interface UpdateBundlePayload {
  limits?: PluginLimits;
  remark?: string;
}

/** 插件自带的清单（自描述）：登记信息的唯一来源 */
export interface PluginManifest {
  bundle: string;
  group: PluginGroup;
  version: string;
  plugins?: PluginItem[];
}

/** 发现的文件相对登记表的状态 */
export type PluginDiscoveryStatus =
  | 'PLUGIN_DISCOVERY_STATUS_NEW'
  | 'PLUGIN_DISCOVERY_STATUS_REGISTERED'
  | 'PLUGIN_DISCOVERY_STATUS_UPGRADE'
  | 'PLUGIN_DISCOVERY_STATUS_PREVIOUS'
  | 'PLUGIN_DISCOVERY_STATUS_INVALID';

/** 宿主实例在本机插件目录里发现的一个文件（按文件名 + 摘要聚合各实例的上报） */
export interface PluginDiscovery {
  group: PluginGroup;
  fileName: string;
  /** 宿主算出的 SHA-256 */
  sha256: string;
  sizeBytes?: string;
  /** 清单；缺失、不合法或各实例不一致时没有 */
  manifest?: PluginManifest;
  /** 不能登记的原因；可以登记时为空 */
  problem?: string;
  /** 各实例都读到了同一份签名 */
  signed?: boolean;
  /** 各实例都用自己的受信公钥验过了签名 */
  signatureVerified?: boolean;
  /** 有这份文件的实例 */
  instanceIds?: string[];
  /** 该分组在线的实例总数 */
  hostTotal?: string;
  status: PluginDiscoveryStatus;
  /** 已登记 / 可升级时：对应的插件包及其当前版本 */
  bundleId?: string;
  currentVersion?: string;
  currentSha256?: string;
}

/** 宿主实例（心跳） */
export interface PluginHost {
  instanceId: string;
  group: PluginGroup;
  /** 资源隔离强度：cgroup / watchdog */
  isolation?: string;
  /** 是否只加载带有效签名的插件包 */
  signatureRequired?: boolean;
  /** 另有在线进程在用同一个实例标识 */
  conflict?: boolean;
  startTime?: string;
  reportTime?: string;
  /** 超过 2 分钟没有心跳 */
  stale?: boolean;
}

/** 操作记录的动作 */
export type PluginAuditAction =
  | 'create'
  | 'upgrade'
  | 'update'
  | 'enable'
  | 'disable'
  | 'restart'
  | 'delete';

/** 一条操作记录 */
export interface PluginAudit {
  id: string;
  bundleId: string;
  group: PluginGroup;
  bundleName: string;
  action: PluginAuditAction;
  /** 变更摘要：登记 / 升级带 version、sha256（升级另有 from_version 等），修改带 changed */
  detail?: Record<string, unknown>;
  operatorId?: string;
  operatorName?: string;
  createTime?: string;
}

const BASE = '/api/v1/plugin/bundle';

/** ListBundles 分页查询插件包（含插件清单与在线实例汇总） */
export async function listBundles(
  params: ListBundlesParams,
): Promise<PagedResult<PluginBundle>> {
  return authRequest<PagedResult<PluginBundle>>(BASE, {
    method: 'GET',
    params,
  });
}

/** GetBundle 查询插件包详情与它在各宿主实例上的状态 */
export async function getBundle(
  id: string,
): Promise<{ bundle: PluginBundle; instances?: PluginInstance[] }> {
  return authRequest<{ bundle: PluginBundle; instances?: PluginInstance[] }>(
    `${BASE}/${id}`,
    { method: 'GET' },
  );
}

/** UpdateBundle 更新插件包的上限与备注；上限有变化时规格版本 +1，各实例随后重新加载 */
export async function updateBundle(
  id: string,
  body: UpdateBundlePayload,
): Promise<{ bundle: PluginBundle }> {
  return authRequest<{ bundle: PluginBundle }>(`${BASE}/${id}`, {
    method: 'PUT',
    data: body,
  });
}

/** SetBundleEnabled 启停：停用后各实例停掉进程并拒绝调用 */
export async function setBundleEnabled(
  id: string,
  enabled: boolean,
): Promise<{ bundle: PluginBundle }> {
  return authRequest<{ bundle: PluginBundle }>(`${BASE}/${id}/enabled`, {
    method: 'PUT',
    data: { enabled },
  });
}

/** RestartBundle 请求各实例重启该插件包的进程（已停用的包返回 409） */
export async function restartBundle(
  id: string,
): Promise<{ bundle: PluginBundle }> {
  return authRequest<{ bundle: PluginBundle }>(`${BASE}/${id}:restart`, {
    method: 'POST',
    data: {},
  });
}

/** DeleteBundle 删除插件包；仍被业务数据引用（如采集源）时返回 409 */
export async function deleteBundle(id: string): Promise<void> {
  await authRequest<void>(`${BASE}/${id}`, { method: 'DELETE' });
}

/** ListDiscoveries 各宿主实例在插件目录里发现的文件（至多 500 条） */
export async function listDiscoveries(
  group?: PluginGroup,
): Promise<{ items?: PluginDiscovery[] }> {
  return authRequest<{ items?: PluginDiscovery[] }>(
    '/api/v1/plugin/discovery',
    { method: 'GET', params: { group } },
  );
}

/**
 * RegisterDiscovery 登记一个已发现的文件：包不存在则新建，同名的包已存在则升级到这份文件。
 * 版本、插件清单取自文件自带的清单，不由调用方填写。
 */
export async function registerDiscovery(body: {
  group: PluginGroup;
  fileName: string;
  sha256: string;
}): Promise<{ bundle: PluginBundle; created?: boolean }> {
  return authRequest<{ bundle: PluginBundle; created?: boolean }>(
    '/api/v1/plugin/discovery:register',
    { method: 'POST', data: body },
  );
}

/** ListHosts 插件宿主实例及其安全配置 */
export async function listHosts(
  group?: PluginGroup,
): Promise<{ items?: PluginHost[] }> {
  return authRequest<{ items?: PluginHost[] }>('/api/v1/plugin/host', {
    method: 'GET',
    params: { group },
  });
}

/** ListAudits 操作记录（新的在前） */
export async function listAudits(params: {
  page?: number;
  pageSize?: number;
  bundleId?: string;
}): Promise<PagedResult<PluginAudit>> {
  return authRequest<PagedResult<PluginAudit>>('/api/v1/plugin/audit', {
    method: 'GET',
    params,
  });
}
