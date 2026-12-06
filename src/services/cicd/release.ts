/** CicdReleaseService：发布预览、发起、列表、详情、取消。 */
import type { PagedResult, PageQuery } from '@/services/system/typings';
import { cicdRequest } from './request';
import type {
  CicdRelease,
  CicdReleasePreview,
  ReleaseRequestBody,
  ReleaseStatus,
} from './typings';

type Opts = { silent?: boolean };

export interface ListCicdReleasesParams extends PageQuery {
  projectId?: string;
  appId?: string;
  envId?: string;
  statuses?: ReleaseStatus[];
  startTime?: string;
  endTime?: string;
}

export async function previewCicdRelease(
  body: Omit<ReleaseRequestBody, 'skipPromotion' | 'requestId'>,
): Promise<CicdReleasePreview> {
  return cicdRequest('/api/v1/cicd/release:preview', {
    method: 'POST',
    data: body,
  });
}

export async function createCicdRelease(
  body: ReleaseRequestBody,
  options?: Opts,
): Promise<{ release: CicdRelease }> {
  return cicdRequest('/api/v1/cicd/release', {
    method: 'POST',
    data: body,
    silent: options?.silent,
  });
}

export async function listCicdReleases(
  params: ListCicdReleasesParams,
  options?: Opts,
): Promise<PagedResult<CicdRelease>> {
  return cicdRequest<PagedResult<CicdRelease>>('/api/v1/cicd/release', {
    method: 'GET',
    params,
    silent: options?.silent,
  });
}

export async function getCicdRelease(
  id: string,
  options?: Opts,
): Promise<{ release: CicdRelease }> {
  return cicdRequest(`/api/v1/cicd/release/${id}`, {
    method: 'GET',
    silent: options?.silent,
  });
}

export async function cancelCicdRelease(id: string): Promise<void> {
  await cicdRequest(`/api/v1/cicd/release/${id}:cancel`, {
    method: 'POST',
    data: {},
  });
}

/** 渐进式发布：推进停在暂停步骤 / 等待切流的目标；full = 跳过剩余步骤直接全量 */
export async function promoteCicdRelease(
  id: string,
  full?: boolean,
): Promise<{ release: CicdRelease }> {
  return cicdRequest(`/api/v1/cicd/release/${id}:promote`, {
    method: 'POST',
    data: full ? { full: true } : {},
  });
}

/** 渐进式发布：中止本次更新，各目标回到稳定版本，发布以失败结束 */
export async function abortCicdRollout(
  id: string,
): Promise<{ release: CicdRelease }> {
  return cicdRequest(`/api/v1/cicd/release/${id}:abort-rollout`, {
    method: 'POST',
    data: {},
  });
}

/** 分批发布：一批完成、批间暂停后放行，继续部署下一批 */
export async function resumeCicdRelease(id: string): Promise<void> {
  await cicdRequest(`/api/v1/cicd/release/${id}:resume`, {
    method: 'POST',
    data: {},
  });
}
