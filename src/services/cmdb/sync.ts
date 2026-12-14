/**
 * CmdbSyncService 同步控制面：采集源（云账号 / 虚拟化平台）配置、手动触发、运行记录。
 * 凭据只写不读：任何响应不返回。
 */
import { authRequest } from '@/services/system/request';

/** 内置提供方 */
export type CmdbProvider =
  | 'aliyun'
  | 'tencent'
  | 'huawei'
  | 'baidu'
  | 'volcengine'
  | 'ksyun'
  | 'ctyun'
  | 'ecloud'
  | 'aws'
  | 'vmware'
  | 'container'
  | 'push';

/** 内置提供方清单（顺序即展示顺序） */
export const CMDB_BUILTIN_PROVIDERS: readonly CmdbProvider[] = [
  'aliyun',
  'tencent',
  'huawei',
  'baidu',
  'volcengine',
  'ksyun',
  'ctyun',
  'ecloud',
  'aws',
  'vmware',
  'container',
  'push',
];

/** 提供方是不是内置的；不是则是「插件管理」里登记的采集器插件名 */
export const isBuiltinProvider = (provider: string): provider is CmdbProvider =>
  (CMDB_BUILTIN_PROVIDERS as readonly string[]).includes(provider);

/** 采集源可用的一个提供方 */
export interface SyncProvider {
  /** 内置提供方的标识，或采集器插件名 */
  name: string;
  /** 展示名（内置提供方为空，由前端给文案） */
  title?: string;
  builtin?: boolean;
  /** 该提供方写入的资源类型编码 */
  models?: string[];
  /** 插件所在的插件包是否启用（内置恒为 true） */
  enabled?: boolean;
}
export type CmdbRunStatus = 'never' | 'running' | 'succeeded' | 'failed';

export interface SyncSource {
  id: string;
  name: string;
  /** 内置提供方，或采集器插件名 */
  provider: string;
  config: Record<string, unknown>;
  hasCredential: boolean;
  env?: string;
  intervalSeconds: number;
  gracePeriodSeconds: number;
  enabled: boolean;
  nextRunTime?: string;
  lastRunTime?: string;
  lastStatus: CmdbRunStatus;
  activeTask?: boolean;
  /** int64 字符串 */
  version: string;
  createTime?: string;
  updateTime?: string;
  /** 已配置回调令牌 */
  webhookEnabled?: boolean;
  /** 数据面回调路径（拼接数据面地址使用） */
  webhookPath?: string;
  /** 推送型采集源（provider = push）接收全量快照的路径（回调路径 + /resources）；其它提供方为空 */
  pushPath?: string;
  /** 由该采集源同步、当前陈旧且未删除的资源数（int64 字符串） */
  staleCount?: string;
}

export interface SyncRunError {
  modelCode: string;
  externalId: string;
  name: string;
  reason: string;
}

export interface SyncRun {
  id: string;
  sourceId: string;
  taskId: string;
  status: CmdbRunStatus;
  discovered: number;
  created: number;
  updated: number;
  unchanged: number;
  disappeared: number;
  retired: number;
  failed: number;
  error?: string;
  errors?: SyncRunError[];
  startTime?: string;
  finishTime?: string;
}

export interface ListSourcesParams {
  page?: number;
  pageSize?: number;
  keyword?: string;
  provider?: string;
}

/** ListSyncProviders 采集源可用的提供方：内置的，加上登记在资源采集器分组下的插件 */
export async function listSyncProviders(): Promise<{
  items?: SyncProvider[];
}> {
  return authRequest<{ items?: SyncProvider[] }>(
    '/api/v1/cmdb/sync/provider',
    { method: 'GET', silent: true },
  );
}

export async function listSources(
  params: ListSourcesParams,
  /** silent：辅助性查询（如 id→名称映射）无权限时不弹错误 */
  options?: { silent?: boolean },
): Promise<{ items: SyncSource[]; total: string }> {
  return authRequest<{ items: SyncSource[]; total: string }>(
    '/api/v1/cmdb/sync/source',
    { method: 'GET', params, silent: options?.silent },
  );
}

export interface CreateSourceBody {
  name: string;
  provider: string;
  config: Record<string, unknown>;
  credential: string;
  env?: string;
  intervalSeconds?: number;
  gracePeriodSeconds?: number;
  enabled?: boolean;
}

export async function createSource(
  body: CreateSourceBody,
): Promise<{ source: SyncSource }> {
  return authRequest<{ source: SyncSource }>('/api/v1/cmdb/sync/source', {
    method: 'POST',
    data: body,
  });
}

export interface UpdateSourceBody {
  version: string;
  name: string;
  config: Record<string, unknown>;
  /** 不传 = 保留旧凭据 */
  credential?: string;
  env: string;
  intervalSeconds: number;
  gracePeriodSeconds: number;
  enabled: boolean;
}

export async function updateSource(
  id: string,
  body: UpdateSourceBody,
): Promise<{ source: SyncSource }> {
  return authRequest<{ source: SyncSource }>(
    `/api/v1/cmdb/sync/source/${id}`,
    { method: 'PUT', data: body },
  );
}

export async function deleteSource(id: string): Promise<void> {
  await authRequest<unknown>(`/api/v1/cmdb/sync/source/${id}`, {
    method: 'DELETE',
  });
}

export async function triggerSync(id: string): Promise<{ taskId: string }> {
  return authRequest<{ taskId: string }>(
    `/api/v1/cmdb/sync/source/${id}:trigger`,
    { method: 'POST', data: {} },
  );
}

export async function listRuns(
  id: string,
  params: {
    page?: number;
    pageSize?: number;
    /** 按运行状态过滤；不传 = 全部 */
    status?: Exclude<CmdbRunStatus, 'never'>;
  },
): Promise<{ items: SyncRun[]; total: string }> {
  return authRequest<{ items: SyncRun[]; total: string }>(
    `/api/v1/cmdb/sync/source/${id}/run`,
    { method: 'GET', params },
  );
}

/** 一条未解决的同步冲突：因名称 / 唯一规则冲突而未能写入的采集行 */
export interface SyncConflict {
  modelCode: string;
  modelName?: string;
  externalId: string;
  name: string;
  reason: string;
  firstSeen?: string;
  lastSeen?: string;
}

export async function listConflicts(
  id: string,
  params: { page?: number; pageSize?: number },
): Promise<{ items?: SyncConflict[]; total?: string; capped?: boolean }> {
  return authRequest<{
    items?: SyncConflict[];
    total?: string;
    /** 清单不完整：某个模型的冲突数达到留存上限 */
    capped?: boolean;
  }>(
    `/api/v1/cmdb/sync/source/${id}/conflict`,
    { method: 'GET', params },
  );
}

/** 认领：把同步冲突绑定到已有的人工资源（该资源改由本采集源同步维护） */
export async function claimConflict(
  id: string,
  body: { modelCode: string; externalId: string; ciId: string },
): Promise<void> {
  await authRequest<Record<string, never>>(
    `/api/v1/cmdb/sync/source/${id}/conflict:claim`,
    { method: 'POST', data: body },
  );
}

export interface WebhookRotateResult {
  /** 令牌明文，仅返回一次 */
  token: string;
  path: string;
  header: string;
}

/** RotateWebhook 生成/轮换回调令牌（明文只返回一次，库中只存哈希） */
export async function rotateWebhook(id: string): Promise<WebhookRotateResult> {
  return authRequest<WebhookRotateResult>(
    `/api/v1/cmdb/sync/source/${id}/webhook`,
    { method: 'POST', data: {} },
  );
}

/** DisableWebhook 停用回调 */
export async function disableWebhook(id: string): Promise<void> {
  await authRequest<unknown>(`/api/v1/cmdb/sync/source/${id}/webhook`, {
    method: 'DELETE',
  });
}
