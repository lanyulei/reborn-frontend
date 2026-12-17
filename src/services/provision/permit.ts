/**
 * ProvisionPermitService 销毁许可：对点名的资源（或整栈）放行一次销毁。一次性，用过即失效。
 * 申请人与关闭「禁止销毁」开关的人不能审批；生产环境的栈要两人批准，其中至少一人用高级审批。
 */
import type { DomainRequestOptions } from '@/services/system/domainRequest';
import type { PagedResult, PageQuery } from '@/services/system/typings';
import { provisionRequest } from './request';
import type {
  CreateProvisionPermitBody,
  ProvisionPermit,
  ProvisionPermitStatus,
} from './typings';

const BASE = '/api/v1/provision/permit';

type PermitResult = { permit: ProvisionPermit };

export interface ListProvisionPermitsParams extends PageQuery {
  stackId?: string;
  status?: ProvisionPermitStatus;
}

/** ListProvisionPermits 分页查询销毁许可，新的在前 */
export async function listProvisionPermits(
  params: ListProvisionPermitsParams,
  options?: DomainRequestOptions,
): Promise<PagedResult<ProvisionPermit>> {
  return provisionRequest<PagedResult<ProvisionPermit>>(BASE, {
    method: 'GET',
    params,
    ...options,
  });
}

/** GetProvisionPermit 销毁许可详情（含审批记录） */
export async function getProvisionPermit(
  id: string,
  options?: DomainRequestOptions,
): Promise<PermitResult> {
  return provisionRequest<PermitResult>(`${BASE}/${id}`, {
    method: 'GET',
    ...options,
  });
}

/** CreateProvisionPermit 申请销毁许可；点名的地址须存在于栈的当前状态里 */
export async function createProvisionPermit(
  body: CreateProvisionPermitBody,
): Promise<PermitResult> {
  return provisionRequest<PermitResult>(BASE, { method: 'POST', data: body });
}

/** 表态的入参：comment 审批意见；confirmName 放行销毁的闸门——批准时须原样输入栈名称 */
export interface PermitReviewBody {
  comment?: string;
  confirmName?: string;
}

const act =
  (verb: string) =>
  async (id: string, body: PermitReviewBody = {}): Promise<PermitResult> =>
    provisionRequest<PermitResult>(`${BASE}/${id}:${verb}`, {
      method: 'POST',
      data: body,
    });

/** ApproveProvisionPermit 批准；申请人或关闭「禁止销毁」的人 403 PROVISION_APPROVAL_FORBIDDEN，栈名不符 400 PROVISION_CONFIRM_MISMATCH */
export const approveProvisionPermit = act('approve');
/** ApproveProvisionPermitElevated 以高级审批权限批准；同样须输入栈名称 */
export const approveProvisionPermitElevated = act('approve-elevated');
/** RejectProvisionPermit 驳回 */
export const rejectProvisionPermit = act('reject');
/** RevokeProvisionPermit 作废尚未使用的许可 */
export const revokeProvisionPermit = (id: string) => act('revoke')(id);
