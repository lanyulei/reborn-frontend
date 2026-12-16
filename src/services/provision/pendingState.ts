/**
 * ProvisionPendingStateService 未采纳的状态：节点上传了、但平台没有直接采纳的状态文件，由人决定采纳还是丢弃。
 */
import type { DomainRequestOptions } from '@/services/system/domainRequest';
import type { PagedResult, PageQuery } from '@/services/system/typings';
import { provisionRequest } from './request';
import type {
  ProvisionPendingState,
  ProvisionPendingStateStatus,
} from './typings';

const BASE = '/api/v1/provision/pending-state';

type PendingResult = { pendingState: ProvisionPendingState };

export interface ListProvisionPendingStatesParams extends PageQuery {
  stackId?: string;
  status?: ProvisionPendingStateStatus;
}

/** ListProvisionPendingStates 分页查询未采纳的状态，新的在前 */
export async function listProvisionPendingStates(
  params: ListProvisionPendingStatesParams,
  options?: DomainRequestOptions,
): Promise<PagedResult<ProvisionPendingState>> {
  return provisionRequest<PagedResult<ProvisionPendingState>>(BASE, {
    method: 'GET',
    params,
    ...options,
  });
}

/** ApproveProvisionPendingState 同意采纳：由引擎写成栈的新状态；已处理过 409 */
export async function approveProvisionPendingState(
  id: string,
  note: string,
): Promise<PendingResult> {
  return provisionRequest<PendingResult>(`${BASE}/${id}:approve`, {
    method: 'POST',
    data: { note },
  });
}

/** DiscardProvisionPendingState 丢弃 */
export async function discardProvisionPendingState(
  id: string,
  note: string,
): Promise<PendingResult> {
  return provisionRequest<PendingResult>(`${BASE}/${id}:discard`, {
    method: 'POST',
    data: { note },
  });
}
