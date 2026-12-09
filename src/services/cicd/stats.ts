/** CicdStatsService：统计、总览、维护模式、工作台、账号映射。 */
import type { PagedResult, PageQuery } from '@/services/system/typings';
import { cicdRequest } from './request';
import type {
  CicdIdentity,
  CicdOverview,
  CicdStats,
  CicdWorkbench,
} from './typings';

type Opts = { silent?: boolean };

export async function getCicdStats(
  params: { projectId?: string; pipelineId?: string; days?: number },
  options?: Opts,
): Promise<CicdStats> {
  return cicdRequest('/api/v1/cicd/stats', {
    method: 'GET',
    // 按浏览器所在时区划自然日（窗口与按天趋势）；服务端不认识的时区名退回 Asia/Shanghai
    params: {
      ...params,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    },
    silent: options?.silent,
  });
}

export async function getCicdOverview(options?: Opts): Promise<CicdOverview> {
  return cicdRequest('/api/v1/cicd/overview', {
    method: 'GET',
    silent: options?.silent,
  });
}

export async function setCicdMaintenance(body: {
  enabled: boolean;
  reason?: string;
}): Promise<{ maintenance?: boolean; reason?: string }> {
  return cicdRequest('/api/v1/cicd/maintenance', {
    method: 'POST',
    data: body,
  });
}

export async function getCicdWorkbench(
  options?: Opts,
): Promise<CicdWorkbench> {
  return cicdRequest('/api/v1/cicd/workbench', {
    method: 'GET',
    silent: options?.silent,
  });
}

export async function listMyCicdIdentities(
  options?: Opts,
): Promise<{ items?: CicdIdentity[] }> {
  return cicdRequest('/api/v1/cicd/my-identity', {
    method: 'GET',
    silent: options?.silent,
  });
}

export async function bindMyCicdIdentity(
  body: {
    sourceId: string;
    login: string;
  },
  options?: Opts,
): Promise<{ items?: CicdIdentity[] }> {
  return cicdRequest('/api/v1/cicd/my-identity', {
    method: 'PUT',
    data: body,
    silent: options?.silent,
  });
}

/** 授权绑定第一步：取代码平台的授权地址，前端整页跳转过去 */
export async function startMyCicdIdentityBind(body: {
  sourceId: string;
}): Promise<{ url?: string }> {
  return cicdRequest('/api/v1/cicd/my-identity/authorize', {
    method: 'POST',
    data: body,
  });
}

/** 授权绑定第二步：代码平台跳回后把 state 与授权码交给服务端换取身份并落绑定 */
export async function completeMyCicdIdentityBind(
  body: { state: string; code: string },
  options?: Opts,
): Promise<{ items?: CicdIdentity[] }> {
  return cicdRequest('/api/v1/cicd/my-identity/callback', {
    method: 'POST',
    data: body,
    silent: options?.silent,
  });
}

/** 管理端：查询所有用户的代码平台账号绑定 */
export async function listCicdIdentities(
  params: PageQuery & { sourceId?: string; userId?: string; login?: string },
  options?: Opts,
): Promise<PagedResult<CicdIdentity>> {
  return cicdRequest('/api/v1/cicd/identity', {
    method: 'GET',
    params,
    silent: options?.silent,
  });
}

/** 管理端：解除一条绑定（只解除，不代为绑定） */
export async function releaseCicdIdentity(body: {
  sourceId: string;
  login: string;
}): Promise<void> {
  return cicdRequest('/api/v1/cicd/identity:release', {
    method: 'POST',
    data: body,
  });
}
