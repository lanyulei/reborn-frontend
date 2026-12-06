/** CicdCredentialService / CicdScmSourceService / CicdRegistryService / CicdRunnerService。 */
import type { PagedResult, PageQuery } from '@/services/system/typings';
import { cicdRequest } from './request';
import type {
  CicdCredential,
  CicdCredentialSpec,
  CicdRegistry,
  CicdRegistrySpec,
  CicdRepo,
  CicdRunner,
  CicdRunnerSpec,
  CicdScmSource,
  CicdScmSourceSpec,
} from './typings';

type Opts = { silent?: boolean };

// ---------- 凭据 ----------

export async function listCicdCredentials(
  params: { projectId?: string; keyword?: string },
  options?: Opts,
): Promise<{ items?: CicdCredential[] }> {
  return cicdRequest('/api/v1/cicd/credential', {
    method: 'GET',
    params,
    silent: options?.silent,
  });
}

export async function createCicdCredential(
  spec: CicdCredentialSpec,
): Promise<{ credential: CicdCredential }> {
  return cicdRequest('/api/v1/cicd/credential', {
    method: 'POST',
    data: { spec },
  });
}

export async function updateCicdCredential(
  id: string,
  body: { spec: CicdCredentialSpec; version: number },
): Promise<{ credential: CicdCredential }> {
  return cicdRequest(`/api/v1/cicd/credential/${id}`, {
    method: 'PUT',
    data: body,
  });
}

export async function deleteCicdCredential(id: string): Promise<void> {
  await cicdRequest(`/api/v1/cicd/credential/${id}`, { method: 'DELETE' });
}

// ---------- 代码源 ----------

export async function listCicdScmSources(
  params?: { keyword?: string },
  options?: Opts,
): Promise<{ items?: CicdScmSource[] }> {
  return cicdRequest('/api/v1/cicd/scm', {
    method: 'GET',
    params,
    silent: options?.silent,
  });
}

export async function createCicdScmSource(
  spec: CicdScmSourceSpec,
): Promise<{ source: CicdScmSource }> {
  return cicdRequest('/api/v1/cicd/scm', { method: 'POST', data: { spec } });
}

export async function updateCicdScmSource(
  id: string,
  body: { spec: CicdScmSourceSpec; version: number },
): Promise<{ source: CicdScmSource }> {
  return cicdRequest(`/api/v1/cicd/scm/${id}`, { method: 'PUT', data: body });
}

export async function deleteCicdScmSource(id: string): Promise<void> {
  await cicdRequest(`/api/v1/cicd/scm/${id}`, { method: 'DELETE' });
}

export async function testCicdScmSource(
  id: string,
): Promise<{ ok?: boolean; message?: string; login?: string }> {
  return cicdRequest(`/api/v1/cicd/scm/${id}:test`, {
    method: 'POST',
    data: {},
    silent: true,
  });
}

export async function searchCicdRepos(
  id: string,
  keyword: string,
  options?: Opts,
): Promise<{ items?: CicdRepo[] }> {
  return cicdRequest(`/api/v1/cicd/scm/${id}/repo`, {
    method: 'GET',
    params: { keyword },
    silent: options?.silent,
  });
}

export async function listCicdRepoBranches(
  id: string,
  params: { repo: string; keyword?: string },
  options?: Opts,
): Promise<{ branches?: string[]; defaultBranch?: string }> {
  return cicdRequest(`/api/v1/cicd/scm/${id}/branch`, {
    method: 'GET',
    params,
    silent: options?.silent,
  });
}

// ---------- 镜像仓库 ----------

export async function listCicdRegistries(
  params?: { keyword?: string },
  options?: Opts,
): Promise<{ items?: CicdRegistry[] }> {
  return cicdRequest('/api/v1/cicd/registry', {
    method: 'GET',
    params,
    silent: options?.silent,
  });
}

export async function createCicdRegistry(
  spec: CicdRegistrySpec,
): Promise<{ registry: CicdRegistry }> {
  return cicdRequest('/api/v1/cicd/registry', {
    method: 'POST',
    data: { spec },
  });
}

export async function updateCicdRegistry(
  id: string,
  body: { spec: CicdRegistrySpec; version: number },
): Promise<{ registry: CicdRegistry }> {
  return cicdRequest(`/api/v1/cicd/registry/${id}`, {
    method: 'PUT',
    data: body,
  });
}

export async function deleteCicdRegistry(id: string): Promise<void> {
  await cicdRequest(`/api/v1/cicd/registry/${id}`, { method: 'DELETE' });
}

// ---------- 执行节点 ----------

export async function listCicdRunners(
  params: PageQuery & { projectId?: string },
  options?: Opts,
): Promise<PagedResult<CicdRunner>> {
  return cicdRequest<PagedResult<CicdRunner>>('/api/v1/cicd/runner', {
    method: 'GET',
    params,
    silent: options?.silent,
  });
}

export async function createCicdRunner(
  spec: CicdRunnerSpec,
): Promise<{ runner: CicdRunner; token: string }> {
  return cicdRequest('/api/v1/cicd/runner', { method: 'POST', data: { spec } });
}

export async function updateCicdRunner(
  id: string,
  body: { spec: CicdRunnerSpec; version: number },
): Promise<{ runner: CicdRunner }> {
  return cicdRequest(`/api/v1/cicd/runner/${id}`, {
    method: 'PUT',
    data: body,
  });
}

export async function resetCicdRunnerToken(
  id: string,
): Promise<{ token: string }> {
  return cicdRequest(`/api/v1/cicd/runner/${id}:reset-token`, {
    method: 'POST',
    data: {},
  });
}

export async function deleteCicdRunner(id: string): Promise<void> {
  await cicdRequest(`/api/v1/cicd/runner/${id}`, { method: 'DELETE' });
}

export async function listCicdRunnerZones(
  options?: Opts,
): Promise<{ zones?: string[] }> {
  return cicdRequest('/api/v1/cicd/runner-zone', {
    method: 'GET',
    silent: options?.silent,
  });
}
