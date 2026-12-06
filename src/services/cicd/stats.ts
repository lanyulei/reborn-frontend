/** CicdStatsService：统计、总览、维护模式、工作台、账号映射。 */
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
    params,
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

export async function bindMyCicdIdentity(body: {
  sourceId: string;
  login: string;
}): Promise<{ items?: CicdIdentity[] }> {
  return cicdRequest('/api/v1/cicd/my-identity', {
    method: 'PUT',
    data: body,
  });
}
