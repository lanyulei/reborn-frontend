/** CicdTemplateService：流水线模板的版本管理（草稿 / 灰度 / 全量 / 撤回、自测、比较）。 */
import { cicdRequest } from './request';
import type {
  CicdTemplateVersion,
  CreateTemplateVersionBody,
  TemplateVersionDiff,
  UpdateTemplateVersionBody,
} from './typingsPolicy';

type Opts = { silent?: boolean };

export async function listCicdTemplateVersions(
  params?: { key?: string },
  options?: Opts,
): Promise<{ items?: CicdTemplateVersion[] }> {
  return cicdRequest('/api/v1/cicd/template-version', {
    method: 'GET',
    params,
    silent: options?.silent,
  });
}

export async function getCicdTemplateVersion(
  id: string,
  options?: Opts,
): Promise<{ version: CicdTemplateVersion }> {
  return cicdRequest(`/api/v1/cicd/template-version/${id}`, {
    method: 'GET',
    silent: options?.silent,
  });
}

export async function createCicdTemplateVersion(
  body: CreateTemplateVersionBody,
): Promise<{ version: CicdTemplateVersion }> {
  return cicdRequest('/api/v1/cicd/template-version', {
    method: 'POST',
    data: body,
  });
}

export async function updateCicdTemplateVersion(
  id: string,
  body: UpdateTemplateVersionBody,
): Promise<{ version: CicdTemplateVersion }> {
  return cicdRequest(`/api/v1/cicd/template-version/${id}`, {
    method: 'PUT',
    data: body,
  });
}

export async function selfTestCicdTemplateVersion(
  id: string,
): Promise<{ version: CicdTemplateVersion; runId?: string }> {
  return cicdRequest(`/api/v1/cicd/template-version/${id}:self-test`, {
    method: 'POST',
    data: {},
  });
}

export async function publishCicdTemplateVersion(
  id: string,
  body: { canaryProjectIds?: string[]; note?: string },
): Promise<{ version: CicdTemplateVersion }> {
  return cicdRequest(`/api/v1/cicd/template-version/${id}:publish`, {
    method: 'POST',
    data: body,
  });
}

export async function withdrawCicdTemplateVersion(
  id: string,
  note?: string,
): Promise<{ version: CicdTemplateVersion }> {
  return cicdRequest(`/api/v1/cicd/template-version/${id}:withdraw`, {
    method: 'POST',
    data: { note },
  });
}

export async function diffCicdTemplateVersion(
  id: string,
  against?: string,
  options?: Opts,
): Promise<TemplateVersionDiff> {
  return cicdRequest(`/api/v1/cicd/template-version/${id}/diff`, {
    method: 'GET',
    params: against ? { against } : undefined,
    silent: options?.silent,
  });
}
