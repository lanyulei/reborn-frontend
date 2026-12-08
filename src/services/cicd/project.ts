/** CicdProjectService：交付项目、环境、角色数据范围。 */
import type { PagedResult, PageQuery } from '@/services/system/typings';
import { cicdRequest } from './request';
import type {
  CicdEnvironment,
  CicdEnvironmentSpec,
  CicdProject,
  CicdProjectOption,
  CicdProjectSpec,
  CicdRoleScopeItem,
  ScopeLevel,
} from './typings';

type Opts = { silent?: boolean };

export async function listCicdProjects(
  params: PageQuery,
  options?: Opts,
): Promise<PagedResult<CicdProject>> {
  return cicdRequest<PagedResult<CicdProject>>('/api/v1/cicd/project', {
    method: 'GET',
    params,
    silent: options?.silent,
  });
}

export async function listCicdProjectOptions(
  options?: Opts,
): Promise<{ items?: CicdProjectOption[] }> {
  return cicdRequest<{ items?: CicdProjectOption[] }>(
    '/api/v1/cicd/project-option',
    { method: 'GET', silent: options?.silent },
  );
}

export async function getCicdProject(
  id: string,
  options?: Opts,
): Promise<{ project: CicdProject; environments?: CicdEnvironment[] }> {
  return cicdRequest(`/api/v1/cicd/project/${id}`, {
    method: 'GET',
    silent: options?.silent,
  });
}

export async function createCicdProject(
  spec: CicdProjectSpec,
): Promise<{ project: CicdProject }> {
  return cicdRequest('/api/v1/cicd/project', { method: 'POST', data: { spec } });
}

export async function updateCicdProject(
  id: string,
  body: { spec: CicdProjectSpec; version: number },
): Promise<{ project: CicdProject }> {
  return cicdRequest(`/api/v1/cicd/project/${id}`, {
    method: 'PUT',
    data: body,
  });
}

export async function deleteCicdProject(id: string): Promise<void> {
  await cicdRequest(`/api/v1/cicd/project/${id}`, { method: 'DELETE' });
}

export async function listCicdEnvironments(
  projectId: string,
  options?: Opts,
): Promise<{ items?: CicdEnvironment[] }> {
  return cicdRequest(`/api/v1/cicd/project/${projectId}/environment`, {
    method: 'GET',
    silent: options?.silent,
  });
}

export async function createCicdEnvironment(
  projectId: string,
  spec: CicdEnvironmentSpec,
): Promise<{ environment: CicdEnvironment }> {
  return cicdRequest(`/api/v1/cicd/project/${projectId}/environment`, {
    method: 'POST',
    data: { spec },
  });
}

export async function updateCicdEnvironment(
  id: string,
  body: { spec: CicdEnvironmentSpec; version: number },
): Promise<{ environment: CicdEnvironment }> {
  return cicdRequest(`/api/v1/cicd/environment/${id}`, {
    method: 'PUT',
    data: body,
  });
}

export async function deleteCicdEnvironment(id: string): Promise<void> {
  await cicdRequest(`/api/v1/cicd/environment/${id}`, { method: 'DELETE' });
}

export async function lockCicdEnvironment(
  id: string,
  body: { locked: boolean; reason?: string },
): Promise<{ environment: CicdEnvironment }> {
  return cicdRequest(`/api/v1/cicd/environment/${id}:lock`, {
    method: 'POST',
    data: body,
  });
}

export async function getCicdRoleScope(
  roleId: string,
  options?: Opts,
): Promise<{ items?: CicdRoleScopeItem[] }> {
  return cicdRequest(`/api/v1/cicd/role-scope/${roleId}`, {
    method: 'GET',
    silent: options?.silent,
  });
}

export async function replaceCicdRoleScope(
  roleId: string,
  items: CicdRoleScopeItem[],
): Promise<{ items?: CicdRoleScopeItem[] }> {
  return cicdRequest(`/api/v1/cicd/role-scope/${roleId}`, {
    method: 'PUT',
    data: { items },
  });
}

/** 只设置该角色在单个项目上的档位（不影响它在其他项目的范围） */
export async function setCicdProjectRoleScope(
  roleId: string,
  projectId: string,
  level: ScopeLevel,
): Promise<{ item?: CicdRoleScopeItem }> {
  return cicdRequest(
    `/api/v1/cicd/role-scope/${roleId}/project/${projectId}`,
    { method: 'PUT', data: { level } },
  );
}

/** 只移除该角色在单个项目上的档位 */
export async function deleteCicdProjectRoleScope(
  roleId: string,
  projectId: string,
): Promise<void> {
  await cicdRequest(`/api/v1/cicd/role-scope/${roleId}/project/${projectId}`, {
    method: 'DELETE',
  });
}
