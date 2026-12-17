/**
 * ProvisionDriftService 带外变更：漂移项（核对读到的差异、受管资源上的非平台写操作、孤儿资源）、
 * 处理申请（采纳 / 回滚 / 豁免 / 关闭）、生效中的豁免，以及云账号审计日志的接入进度。
 * 采纳、豁免、关闭都要另一人批准；回滚的申请直接生成回滚计划，随计划的审批与执行一起结束。
 */
import type { DomainRequestOptions } from '@/services/system/domainRequest';
import type { PagedResult, PageQuery } from '@/services/system/typings';
import { provisionRequest } from './request';
import type {
  ProvisionAuditCursor,
  ProvisionDrift,
  ProvisionDriftKind,
  ProvisionDriftResolution,
  ProvisionDriftResolutionKind,
  ProvisionDriftResolutionStatus,
  ProvisionDriftStatus,
  ProvisionWaiver,
} from './typings';

const BASE = '/api/v1/provision';

export interface ListProvisionDriftsParams extends PageQuery {
  stackId?: string;
  status?: ProvisionDriftStatus;
  kind?: ProvisionDriftKind;
}

/** ListProvisionDrifts 分页查询漂移项 */
export async function listProvisionDrifts(
  params: ListProvisionDriftsParams,
  options?: DomainRequestOptions,
): Promise<PagedResult<ProvisionDrift>> {
  return provisionRequest<PagedResult<ProvisionDrift>>(`${BASE}/drift`, {
    method: 'GET',
    params,
    ...options,
  });
}

export interface ListProvisionDriftResolutionsParams extends PageQuery {
  stackId?: string;
  status?: ProvisionDriftResolutionStatus;
}

/** ListProvisionDriftResolutions 分页查询处理申请 */
export async function listProvisionDriftResolutions(
  params: ListProvisionDriftResolutionsParams,
  options?: DomainRequestOptions,
): Promise<PagedResult<ProvisionDriftResolution>> {
  return provisionRequest<PagedResult<ProvisionDriftResolution>>(
    `${BASE}/drift-resolution`,
    { method: 'GET', params, ...options },
  );
}

/**
 * RequestProvisionDriftResolution 申请处理带外变更。采纳、回滚针对栈当前全部差异，不用指定漂移项；
 * 豁免、关闭逐条指定。一个栈同一时刻只能有一份未了结的申请，否则 409 PROVISION_DRIFT_STATE。
 */
export async function requestProvisionDriftResolution(
  stackId: string,
  body: {
    kind: ProvisionDriftResolutionKind;
    driftIds?: string[];
    reason: string;
  },
): Promise<{ resolution: ProvisionDriftResolution }> {
  return provisionRequest(`${BASE}/stack/${stackId}/drift-resolution`, {
    method: 'POST',
    data: body,
  });
}

/** ApproveProvisionDriftResolution 批准申请（申请人不能批准自己的） */
export async function approveProvisionDriftResolution(
  id: string,
  note: string,
): Promise<{ resolution: ProvisionDriftResolution }> {
  return provisionRequest(`${BASE}/drift-resolution/${id}:approve`, {
    method: 'POST',
    data: { note },
  });
}

/** RejectProvisionDriftResolution 驳回待审批的申请 */
export async function rejectProvisionDriftResolution(
  id: string,
  note: string,
): Promise<{ resolution: ProvisionDriftResolution }> {
  return provisionRequest(`${BASE}/drift-resolution/${id}:reject`, {
    method: 'POST',
    data: { note },
  });
}

/** CancelProvisionDriftResolution 申请人取消自己尚未批准的申请 */
export async function cancelProvisionDriftResolution(
  id: string,
): Promise<{ resolution: ProvisionDriftResolution }> {
  return provisionRequest(`${BASE}/drift-resolution/${id}:cancel`, {
    method: 'POST',
    data: {},
  });
}

/** ListProvisionWaivers 栈上生效中的豁免 */
export async function listProvisionWaivers(
  stackId: string,
  options?: DomainRequestOptions,
): Promise<{ items?: ProvisionWaiver[] }> {
  return provisionRequest(`${BASE}/stack/${stackId}/waiver`, {
    method: 'GET',
    ...options,
  });
}

/** RemoveProvisionWaiver 撤销一条豁免：下次核对起这个属性的差异重新算漂移 */
export async function removeProvisionWaiver(
  stackId: string,
  address: string,
  attribute: string,
): Promise<void> {
  await provisionRequest(`${BASE}/stack/${stackId}/waiver:remove`, {
    method: 'POST',
    data: { address, attribute },
  });
}

/** ListProvisionAuditCursors 云账号各地域的审计日志接入进度 */
export async function listProvisionAuditCursors(
  accountId: string,
  options?: DomainRequestOptions,
): Promise<{ items?: ProvisionAuditCursor[] }> {
  return provisionRequest(`${BASE}/account/${accountId}/audit-cursor`, {
    method: 'GET',
    ...options,
  });
}
