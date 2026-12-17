/**
 * ProvisionPlanService 变更计划：一次计划运行生成的变更集，批准后才会执行，且执行的就是被批准的那一份。
 * 申请人不能审批自己的计划；需要升级审批的计划要两人批准，其中至少一人用高级审批。
 */
import type { DomainRequestOptions } from '@/services/system/domainRequest';
import type { PagedResult, PageQuery } from '@/services/system/typings';
import { provisionRequest } from './request';
import type {
  ProvisionPlan,
  ProvisionPlanStatus,
  ProvisionReferenceTo,
} from './typings';

const BASE = '/api/v1/provision/plan';

type PlanResult = { plan: ProvisionPlan };

export interface ListProvisionPlansParams extends PageQuery {
  stackId?: string;
  status?: ProvisionPlanStatus;
}

/** ListProvisionPlans 分页查询计划，新的在前（不含变更集） */
export async function listProvisionPlans(
  params: ListProvisionPlansParams,
  options?: DomainRequestOptions,
): Promise<PagedResult<ProvisionPlan>> {
  return provisionRequest<PagedResult<ProvisionPlan>>(BASE, {
    method: 'GET',
    params,
    ...options,
  });
}

/** GetProvisionPlan 计划详情（含变更集、守卫发现与审批记录）；受影响的上层栈在响应的顶层，这里并进 plan */
export async function getProvisionPlan(
  id: string,
  options?: DomainRequestOptions,
): Promise<PlanResult> {
  const result = await provisionRequest<
    PlanResult & { dependents?: ProvisionReferenceTo[] }
  >(`${BASE}/${id}`, {
    method: 'GET',
    ...options,
  });
  return { plan: { ...result.plan, dependents: result.dependents } };
}

/** 表态的入参：comment 审批意见；confirmName 放行销毁的闸门——计划含销毁或替换时须原样输入栈名称 */
export interface PlanReviewBody {
  comment?: string;
  confirmName?: string;
}

const act =
  (verb: string) =>
  async (id: string, body: PlanReviewBody = {}): Promise<PlanResult> =>
    provisionRequest<PlanResult>(`${BASE}/${id}:${verb}`, {
      method: 'POST',
      data: body,
    });

/** ApproveProvisionPlan 批准；申请人本人 403 PROVISION_APPROVAL_FORBIDDEN，重复表态 409；含销毁或替换的计划栈名不符 400 PROVISION_CONFIRM_MISMATCH */
export const approveProvisionPlan = act('approve');
/** ApproveProvisionPlanElevated 以高级审批权限批准（升级审批的计划至少要有一次）；含销毁或替换的计划同样须输入栈名称 */
export const approveProvisionPlanElevated = act('approve-elevated');
/** RejectProvisionPlan 驳回 */
export const rejectProvisionPlan = act('reject');
/** WithdrawProvisionPlan 申请人撤回自己尚未执行的计划（含冷静期内已批准的） */
export const withdrawProvisionPlan = (id: string) => act('withdraw')(id);
/** WithdrawAnyProvisionPlan 撤回任意尚未执行的计划（管理用） */
export const withdrawAnyProvisionPlan = (id: string) => act('withdraw-any')(id);
