/** CicdForkService：派生仓库合并请求的放行记录与决策。 */
import type { PagedResult, PageQuery } from '@/services/system/typings';
import { cicdRequest } from './request';
import type { CicdForkRequest, ForkRequestStatus } from './typingsPolicy';

type Opts = { silent?: boolean };

export async function listCicdForkRequests(
  params: PageQuery & {
    projectId?: string;
    appId?: string;
    status?: ForkRequestStatus;
  },
  options?: Opts,
): Promise<PagedResult<CicdForkRequest>> {
  return cicdRequest('/api/v1/cicd/fork-request', {
    method: 'GET',
    params,
    silent: options?.silent,
  });
}

/** 列表接口没有单条查询：详情页按 ID 逐页查找（放行记录量小；详情链接来自通知 / 工作台） */
export async function getCicdForkRequest(
  id: string,
  options?: Opts,
): Promise<CicdForkRequest | undefined> {
  const pageSize = 100;
  for (let page = 1; page <= 5; page += 1) {
    const result = await listCicdForkRequests({ page, pageSize }, options);
    const items = result.items ?? [];
    const found = items.find((item) => item.id === id);
    if (found) return found;
    if (items.length < pageSize || page * pageSize >= Number(result.total ?? 0))
      return undefined;
  }
  return undefined;
}

export async function decideCicdForkRequest(
  id: string,
  decision: 'approve' | 'reject',
): Promise<{ request: CicdForkRequest }> {
  return cicdRequest(`/api/v1/cicd/fork-request/${id}:decide`, {
    method: 'POST',
    data: { decision },
  });
}
