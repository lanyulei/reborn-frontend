/** CicdPipelineService：流水线、校验、运行、收藏、令牌、模板。 */
import type { PagedResult, PageQuery } from '@/services/system/typings';
import { cicdRequest } from './request';
import type {
  CicdPipeline,
  CicdPipelineRevision,
  CicdPipelineSpec,
  CicdPipelineStats,
  CicdTemplate,
  LintIssue,
  PipelineSpecJson,
} from './typings';

type Opts = { silent?: boolean };

export interface ListCicdPipelinesParams extends PageQuery {
  projectId?: string;
  appId?: string;
  groupName?: string;
  tag?: string;
  favorite?: boolean;
  includeRelease?: boolean;
}

export async function listCicdPipelines(
  params: ListCicdPipelinesParams,
  options?: Opts,
): Promise<PagedResult<CicdPipeline> & { groups?: string[] }> {
  return cicdRequest('/api/v1/cicd/pipeline', {
    method: 'GET',
    params,
    silent: options?.silent,
  });
}

export async function getCicdPipeline(
  id: string,
  options?: Opts,
): Promise<{ pipeline: CicdPipeline; stats?: CicdPipelineStats }> {
  return cicdRequest(`/api/v1/cicd/pipeline/${id}`, {
    method: 'GET',
    silent: options?.silent,
  });
}

export async function createCicdPipeline(
  spec: CicdPipelineSpec,
): Promise<{ pipeline: CicdPipeline }> {
  return cicdRequest('/api/v1/cicd/pipeline', {
    method: 'POST',
    data: { spec },
  });
}

export async function updateCicdPipeline(
  id: string,
  body: { spec: CicdPipelineSpec; version: number },
): Promise<{ pipeline: CicdPipeline }> {
  return cicdRequest(`/api/v1/cicd/pipeline/${id}`, {
    method: 'PUT',
    data: body,
  });
}

export async function deleteCicdPipeline(id: string): Promise<void> {
  await cicdRequest(`/api/v1/cicd/pipeline/${id}`, { method: 'DELETE' });
}

export async function lintCicdPipeline(
  yaml: string,
): Promise<{ ok?: boolean; issues?: LintIssue[]; specJson?: PipelineSpecJson }> {
  return cicdRequest('/api/v1/cicd/pipeline:lint', {
    method: 'POST',
    data: { yaml },
    silent: true,
  });
}

export async function runCicdPipeline(
  id: string,
  body: { ref?: string; inputs?: Record<string, unknown>; requestId?: string },
): Promise<{ runId: string; number?: string }> {
  return cicdRequest(`/api/v1/cicd/pipeline/${id}:run`, {
    method: 'POST',
    data: body,
  });
}

export async function favoriteCicdPipeline(
  id: string,
  favorite: boolean,
): Promise<void> {
  await cicdRequest(`/api/v1/cicd/pipeline/${id}:favorite`, {
    method: 'POST',
    data: { favorite },
  });
}

export async function resetCicdPipelineToken(
  id: string,
): Promise<{ token: string; url?: string }> {
  return cicdRequest(`/api/v1/cicd/pipeline/${id}:reset-token`, {
    method: 'POST',
    data: {},
  });
}

export async function listCicdPipelineRevisions(
  id: string,
  params: PageQuery,
  options?: Opts,
): Promise<PagedResult<CicdPipelineRevision>> {
  return cicdRequest(`/api/v1/cicd/pipeline/${id}/revision`, {
    method: 'GET',
    params,
    silent: options?.silent,
  });
}

export async function getCicdPipelineRevision(
  id: string,
  revisionId: string,
  options?: Opts,
): Promise<{ revision: CicdPipelineRevision }> {
  return cicdRequest(`/api/v1/cicd/pipeline/${id}/revision/${revisionId}`, {
    method: 'GET',
    silent: options?.silent,
  });
}

/** 模板列表；projectId 决定灰度（canary）版本是否可见 */
export async function listCicdTemplates(
  params?: { projectId?: string },
  options?: Opts,
): Promise<{ items?: CicdTemplate[] }> {
  return cicdRequest('/api/v1/cicd/template', {
    method: 'GET',
    params,
    silent: options?.silent,
  });
}

/** template 为 <key>（内置 / 最新 released）或 <key>@<version>；响应 ref 是实际渲染的引用 */
export async function renderCicdTemplate(
  template: string,
  params: Record<string, string>,
  options?: Opts,
): Promise<{ yaml?: string; specJson?: PipelineSpecJson; ref?: string }> {
  return cicdRequest(`/api/v1/cicd/template/${template}:render`, {
    method: 'POST',
    data: { params },
    silent: options?.silent,
  });
}

/** 把来自模板的流水线升级到该模板最新的 released 版本（用保存的模板参数重新渲染并保存） */
export async function upgradeCicdPipelineTemplate(
  id: string,
): Promise<{ pipeline: CicdPipeline }> {
  return cicdRequest(`/api/v1/cicd/pipeline/${id}:upgrade-template`, {
    method: 'POST',
    data: {},
  });
}
