/** CicdApplicationService：应用、环境绑定、版本。 */
import type { PagedResult, PageQuery } from '@/services/system/typings';
import { cicdRequest } from './request';
import type {
  CicdAppEnv,
  CicdAppEnvSpec,
  CicdApplication,
  CicdApplicationSpec,
  CicdDetection,
  CicdVersion,
  CreateApplicationBody,
} from './typings';

type Opts = { silent?: boolean };

export async function listCicdApplications(
  params: PageQuery & { projectId?: string; mine?: boolean },
  options?: Opts,
): Promise<PagedResult<CicdApplication>> {
  return cicdRequest<PagedResult<CicdApplication>>('/api/v1/cicd/app', {
    method: 'GET',
    params,
    silent: options?.silent,
  });
}

export async function getCicdApplication(
  id: string,
  options?: Opts,
): Promise<{ app: CicdApplication; envs?: CicdAppEnv[] }> {
  return cicdRequest(`/api/v1/cicd/app/${id}`, {
    method: 'GET',
    silent: options?.silent,
  });
}

export async function createCicdApplication(
  body: CreateApplicationBody,
): Promise<{ app: CicdApplication; runId?: string; webhookHint?: string }> {
  return cicdRequest('/api/v1/cicd/app', { method: 'POST', data: body });
}

export async function updateCicdApplication(
  id: string,
  body: { spec: CicdApplicationSpec; version: number },
): Promise<{ app: CicdApplication }> {
  return cicdRequest(`/api/v1/cicd/app/${id}`, { method: 'PUT', data: body });
}

export async function deleteCicdApplication(id: string): Promise<void> {
  await cicdRequest(`/api/v1/cicd/app/${id}`, { method: 'DELETE' });
}

export async function detectCicdRepo(body: {
  scmSourceId: string;
  repo: string;
  ref?: string;
  subdir?: string;
}): Promise<CicdDetection> {
  return cicdRequest('/api/v1/cicd/app:detect', {
    method: 'POST',
    data: body,
    silent: true,
  });
}

export async function putCicdAppEnv(
  appId: string,
  envId: string,
  spec: CicdAppEnvSpec,
): Promise<{ env: CicdAppEnv }> {
  return cicdRequest(`/api/v1/cicd/app/${appId}/env/${envId}`, {
    method: 'PUT',
    data: { spec },
  });
}

export async function deleteCicdAppEnv(
  appId: string,
  envId: string,
): Promise<void> {
  await cicdRequest(`/api/v1/cicd/app/${appId}/env/${envId}`, {
    method: 'DELETE',
  });
}

export async function listCicdVersions(
  appId: string,
  params: PageQuery,
  options?: Opts,
): Promise<PagedResult<CicdVersion>> {
  return cicdRequest<PagedResult<CicdVersion>>(
    `/api/v1/cicd/app/${appId}/version`,
    { method: 'GET', params, silent: options?.silent },
  );
}
