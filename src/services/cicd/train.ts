/** CicdReleaseTrainService：发布单的列表 / 详情 / 新建 / 编辑草稿 / 预览 / 提交 / 续批 / 取消 / 回滚。 */
import type { PagedResult, PageQuery } from '@/services/system/typings';
import { cicdRequest } from './request';
import type {
  CicdReleaseTrain,
  CicdReleaseTrainPreview,
  CicdReleaseTrainRollbackItem,
  CicdReleaseTrainSpec,
  TrainStatus,
} from './typingsTrain';

type Opts = { silent?: boolean };

export interface ListCicdReleaseTrainsParams extends PageQuery {
  projectId?: string;
  envId?: string;
  statuses?: TrainStatus[];
  mine?: boolean;
}

export async function listCicdReleaseTrains(
  params: ListCicdReleaseTrainsParams,
  options?: Opts,
): Promise<PagedResult<CicdReleaseTrain>> {
  return cicdRequest<PagedResult<CicdReleaseTrain>>(
    '/api/v1/cicd/release-train',
    { method: 'GET', params, silent: options?.silent },
  );
}

export async function getCicdReleaseTrain(
  id: string,
  options?: Opts,
): Promise<{ train: CicdReleaseTrain }> {
  return cicdRequest(`/api/v1/cicd/release-train/${id}`, {
    method: 'GET',
    silent: options?.silent,
  });
}

export async function createCicdReleaseTrain(body: {
  spec: CicdReleaseTrainSpec;
  requestId?: string;
}): Promise<{ train: CicdReleaseTrain }> {
  return cicdRequest('/api/v1/cicd/release-train', {
    method: 'POST',
    data: body,
  });
}

export async function updateCicdReleaseTrain(
  id: string,
  spec: CicdReleaseTrainSpec,
): Promise<{ train: CicdReleaseTrain }> {
  return cicdRequest(`/api/v1/cicd/release-train/${id}`, {
    method: 'PUT',
    data: { spec },
  });
}

export async function previewCicdReleaseTrain(
  id: string,
  options?: Opts,
): Promise<CicdReleaseTrainPreview> {
  return cicdRequest(`/api/v1/cicd/release-train/${id}:preview`, {
    method: 'POST',
    data: {},
    silent: options?.silent,
  });
}

export async function submitCicdReleaseTrain(
  id: string,
): Promise<{ train: CicdReleaseTrain }> {
  return cicdRequest(`/api/v1/cicd/release-train/${id}:submit`, {
    method: 'POST',
    data: {},
  });
}

export async function resumeCicdReleaseTrain(
  id: string,
): Promise<{ train: CicdReleaseTrain }> {
  return cicdRequest(`/api/v1/cicd/release-train/${id}:resume`, {
    method: 'POST',
    data: {},
  });
}

export async function cancelCicdReleaseTrain(
  id: string,
): Promise<{ train: CicdReleaseTrain }> {
  return cicdRequest(`/api/v1/cicd/release-train/${id}:cancel`, {
    method: 'POST',
    data: {},
  });
}

export async function rollbackCicdReleaseTrain(
  id: string,
): Promise<{ items?: CicdReleaseTrainRollbackItem[] }> {
  return cicdRequest(`/api/v1/cicd/release-train/${id}:rollback`, {
    method: 'POST',
    data: {},
  });
}
