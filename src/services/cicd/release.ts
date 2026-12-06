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

/** 分批发布：一批完成、批间暂停后放行，继续部署下一批 */
export async function resumeCicdRelease(id: string): Promise<void> {
  await cicdRequest(`/api/v1/cicd/release/${id}:resume`, {
    method: 'POST',
    data: {},
  });
}
