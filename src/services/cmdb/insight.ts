/**
 * CmdbInsightService 资源目录与运营视角：模型分组 / 模型收藏 / 运营概览 / 模型变更审计。
 *
 * 读取类接口（分组、收藏、概览）用于页面增强，调用方按"可降级"处理：存量角色在
 * 重新保存授权前可能没有这些接口的权限（403），此时不应弹错误提示，而是回退到
 * 不含该能力的展示。因此读取走 quietGet（失败静默抛出，由调用方 catch 降级）；
 * 写入与审计列表仍走 authRequest（失败按后端 message 提示）。
 */
import { request } from '@umijs/max';
import { authRequest, ensureFreshToken } from '@/services/system/request';
import type { PagedResult } from '@/services/system/typings';
import type {
  CmdbEnv,
  CmdbModelGroup,
  CmdbOverview,
  CmdbQualityRow,
  CmdbUnregisteredTarget,
  CmdbSchemaAction,
  CmdbSchemaAudit,
  CmdbSchemaTargetType,
} from './typings';

/**
 * 静默 GET：不触发全局错误提示（令牌由请求拦截器附加）；失败抛出供调用方降级。
 * 令牌过期（401）时先单飞刷新再重试一次，避免把"需要刷新"误判为"无权限"。
 */
async function quietGet<T>(
  url: string,
  params?: Record<string, unknown>,
): Promise<T> {
  const run = () =>
    request<T>(url, { method: 'GET', params, skipErrorHandler: true });
  try {
    return await run();
  } catch (error) {
    const status = (error as { response?: { status?: number } })?.response
      ?.status;
    if (status === 401 && (await ensureFreshToken())) return run();
    throw error;
  }
}

/** ListModelGroups 全部模型分组（按顺序）；无权限时抛出，调用方回退为按模型推导 */
export async function listModelGroups(): Promise<{ items: CmdbModelGroup[] }> {
  return quietGet<{ items: CmdbModelGroup[] }>('/api/v1/cmdb/model-group');
}

export async function createModelGroup(body: {
  code: string;
  name: string;
  sort?: number;
}): Promise<{ group: CmdbModelGroup }> {
  return authRequest<{ group: CmdbModelGroup }>('/api/v1/cmdb/model-group', {
    method: 'POST',
    data: body,
  });
}

export async function updateModelGroup(
  code: string,
  body: { name?: string; sort?: number },
): Promise<{ group: CmdbModelGroup }> {
  return authRequest<{ group: CmdbModelGroup }>(
    `/api/v1/cmdb/model-group/${code}`,
    { method: 'PUT', data: body },
  );
}

export async function deleteModelGroup(code: string): Promise<void> {
  await authRequest<Record<string, never>>(`/api/v1/cmdb/model-group/${code}`, {
    method: 'DELETE',
  });
}

/** ListFavorites 当前用户收藏的模型编码；无权限时抛出，调用方隐藏收藏能力 */
/** ListEnvs 环境字典（按顺序）；strict = 严格模式（资源 / 采集源的环境必须取自启用项）。无权限时抛出，调用方回退为自由输入 */
export async function listEnvs(params?: {
  enabledOnly?: boolean;
}): Promise<{ items: CmdbEnv[]; strict?: boolean }> {
  return quietGet<{ items: CmdbEnv[]; strict?: boolean }>(
    '/api/v1/cmdb/env',
    params,
  );
}

export async function createEnv(body: {
  code: string;
  name: string;
  sort?: number;
}): Promise<{ env: CmdbEnv }> {
  return authRequest<{ env: CmdbEnv }>('/api/v1/cmdb/env', {
    method: 'POST',
    data: body,
  });
}

export async function updateEnv(
  code: string,
  body: { name?: string; sort?: number; enabled?: boolean },
): Promise<{ env: CmdbEnv }> {
  return authRequest<{ env: CmdbEnv }>(
    `/api/v1/cmdb/env/${encodeURIComponent(code)}`,
    { method: 'PUT', data: body },
  );
}

export async function deleteEnv(code: string): Promise<void> {
  await authRequest<Record<string, never>>(
    `/api/v1/cmdb/env/${encodeURIComponent(code)}`,
    { method: 'DELETE' },
  );
}

/** ListTagSuggestions 某个模型的资源上出现过的标签（按使用次数降序，至多 50 个）；无权限时抛出 */
export async function listTagSuggestions(params: {
  modelCode?: string;
  keyword?: string;
}): Promise<{ tags: string[] }> {
  return quietGet<{ tags: string[] }>('/api/v1/cmdb/tag-suggestion', params);
}

export async function listFavorites(): Promise<{ modelCodes: string[] }> {
  return quietGet<{ modelCodes: string[] }>('/api/v1/cmdb/favorite');
}

export async function setFavorite(
  modelCode: string,
  favorite: boolean,
): Promise<void> {
  await authRequest<Record<string, never>>(
    `/api/v1/cmdb/favorite/${modelCode}`,
    { method: 'PUT', data: { favorite } },
  );
}

/** GetOverview 运营概览（受数据范围约束）；days 1-90，缺省 30 */
export async function getOverview(days?: number): Promise<CmdbOverview> {
  // 变更趋势按浏览器所在时区分日（服务端不认识的时区名会退回服务端时区）
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  return quietGet<CmdbOverview>(
    '/api/v1/cmdb/overview',
    days ? { days, timezone } : { timezone },
  );
}

/** 保存的资源列表视图：命名的筛选条件（按账号 + 模型，服务端存储） */
export interface CmdbCIView {
  name: string;
  filters?: Record<string, unknown>;
}

/** 当前用户在某模型下保存的视图；无权限 / 旧后端时抛出，调用方降级为本地存储 */
export async function listCIViews(
  modelCode: string,
): Promise<{ items?: CmdbCIView[] }> {
  return quietGet<{ items?: CmdbCIView[] }>('/api/v1/cmdb/ci-view', {
    modelCode,
  });
}

/** 保存视图（同名覆盖） */
export async function saveCIView(
  modelCode: string,
  name: string,
  filters: Record<string, unknown>,
  options?: { silent?: boolean },
): Promise<void> {
  await authRequest<Record<string, never>>('/api/v1/cmdb/ci-view', {
    method: 'PUT',
    data: { modelCode, name, filters },
    silent: options?.silent,
  });
}

export async function deleteCIView(
  modelCode: string,
  name: string,
): Promise<void> {
  await authRequest<Record<string, never>>('/api/v1/cmdb/ci-view:delete', {
    method: 'POST',
    data: { modelCode, name },
  });
}

/** GetQuality 数据质量：按模型的问题资源数（受数据范围约束） */
export async function getQuality(): Promise<{
  items?: CmdbQualityRow[];
  outdatedDays?: number;
  unregistered?: CmdbUnregisteredTarget[];
  unregisteredDays?: number;
}> {
  return quietGet<{
    items?: CmdbQualityRow[];
    outdatedDays?: number;
    unregistered?: CmdbUnregisteredTarget[];
    unregisteredDays?: number;
  }>('/api/v1/cmdb/quality');
}

export interface ListSchemaAuditParams {
  page?: number;
  pageSize?: number;
  targetType?: CmdbSchemaTargetType;
  modelCode?: string;
  action?: CmdbSchemaAction;
  operator?: string;
  keyword?: string;
  /** RFC3339 */
  from?: string;
  to?: string;
  /** 按请求 ID 精确匹配（= 操作日志的日志 ID） */
  requestId?: string;
}

/** ListSchemaAudit 模型变更审计：分组 / 模型 / 字段 / 关系类型的增删改 */
export async function listSchemaAudit(
  params: ListSchemaAuditParams,
): Promise<PagedResult<CmdbSchemaAudit>> {
  return authRequest<PagedResult<CmdbSchemaAudit>>(
    '/api/v1/cmdb/schema-audit',
    { method: 'GET', params },
  );
}
