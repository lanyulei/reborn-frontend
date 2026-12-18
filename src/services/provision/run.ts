/**
 * ProvisionRunService 运行：一次计划、执行、只读核对或状态同步的过程与结果。
 * 人只能提交计划、核对与「状态跟随实际」；执行只由已批准的计划引出，没有提交入口。
 */
import type { DomainRequestOptions } from '@/services/system/domainRequest';
import type { PagedResult, PageQuery } from '@/services/system/typings';
import { provisionRequest } from './request';
import type {
  ProvisionRun,
  ProvisionRunEvent,
  ProvisionRunKind,
  ProvisionRunLogs,
  ProvisionRunStatus,
} from './typings';

const STACK = '/api/v1/provision/stack';
const BASE = '/api/v1/provision/run';

type RunResult = { run: ProvisionRun };

/** SubmitProvisionPlan 发起变更计划；栈有在途的运行或计划 409 PROVISION_STACK_BUSY */
export async function submitProvisionPlan(
  stackId: string,
  revisionId?: string,
): Promise<RunResult> {
  return provisionRequest(`${STACK}/${stackId}:plan`, {
    method: 'POST',
    data: revisionId ? { revisionId } : {},
  });
}

/** SubmitProvisionDestroyPlan 发起整栈销毁计划；须原样输入栈名称，且要有已批准的整栈销毁许可 */
export async function submitProvisionDestroyPlan(
  stackId: string,
  confirmName: string,
): Promise<RunResult> {
  return provisionRequest(`${STACK}/${stackId}:destroy-plan`, {
    method: 'POST',
    data: { confirmName },
  });
}

/** SubmitProvisionCheck 发起只读核对：比较云上实际与状态，不改任何东西 */
export async function submitProvisionCheck(stackId: string): Promise<RunResult> {
  return provisionRequest(`${STACK}/${stackId}:check`, {
    method: 'POST',
    data: {},
  });
}

/**
 * SubmitProvisionDetach 迁出平台：把栈内全部资源移出状态而不销毁，栈就此结束（状态为已销毁，另记迁出时间）。
 * 不可逆；须原样输入栈名称；栈内有未结束的计划时不接受。
 */
export async function submitProvisionDetach(
  stackId: string,
  confirmName: string,
): Promise<RunResult> {
  return provisionRequest(`${STACK}/${stackId}/detach`, {
    method: 'POST',
    data: { confirmName },
  });
}

/** CancelProvisionRun 撤销排队中的运行；已被领取 409 PROVISION_RUN_STATE */
export async function cancelProvisionRun(id: string): Promise<void> {
  await provisionRequest(`${BASE}/${id}:cancel`, { method: 'POST', data: {} });
}

/** StopProvisionRun 紧急停止执行中的运行：执行到一半停下，栈会进入「部分完成」或「需要核对」 */
export async function stopProvisionRun(id: string): Promise<void> {
  await provisionRequest(`${BASE}/${id}:stop`, { method: 'POST', data: {} });
}

export interface ListProvisionRunsParams extends PageQuery {
  stackId?: string;
  kind?: ProvisionRunKind;
  status?: ProvisionRunStatus;
}

/** ListProvisionRuns 分页查询运行，新的在前（不含变更集） */
export async function listProvisionRuns(
  params: ListProvisionRunsParams,
  options?: DomainRequestOptions,
): Promise<PagedResult<ProvisionRun>> {
  return provisionRequest<PagedResult<ProvisionRun>>(BASE, {
    method: 'GET',
    params,
    ...options,
  });
}

/** GetProvisionRun 运行详情（含变更集与差异） */
export async function getProvisionRun(
  id: string,
  options?: DomainRequestOptions,
): Promise<RunResult> {
  return provisionRequest<RunResult>(`${BASE}/${id}`, {
    method: 'GET',
    ...options,
  });
}

/** ListProvisionRunLogs 增量读取运行日志：afterSeq 传上次读到的最大块序号，从头读传 0 */
export async function listProvisionRunLogs(
  runId: string,
  afterSeq: string,
  options?: DomainRequestOptions,
): Promise<ProvisionRunLogs> {
  return provisionRequest<ProvisionRunLogs>(`${BASE}/${runId}/log`, {
    method: 'GET',
    params: { afterSeq, limit: 200 },
    ...options,
  });
}

/** ListProvisionRunEvents 增量读取资源级进度事件 */
export async function listProvisionRunEvents(
  runId: string,
  afterSeq: string,
  options?: DomainRequestOptions,
): Promise<{ items?: ProvisionRunEvent[]; finished?: boolean }> {
  return provisionRequest(`${BASE}/${runId}/event`, {
    method: 'GET',
    params: { afterSeq, limit: 500 },
    ...options,
  });
}
