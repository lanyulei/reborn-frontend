/**
 * CostDigestService 定期成本报告：按周或按月把一段时间的成本汇总发给指定的人（合计、环比、金额最高的产品与部门、
 * 变化最大的项、预算进度、待处理的异常）。周报在周期结束后第 2 天发，月报在下个月 7 号发，都在上午 9 点之后。
 * 报告计划是全局的管理视图，内容不按查看者的部门范围裁剪。
 */
import { costRequest } from './request';
import type {
  CostReportPlan,
  CostReportPlanSpec,
  CostReportSent,
} from './typings';

const BASE = '/api/v1/cost/report-plan';

/** ListCostReportPlans 全部报告计划（按名称） */
export async function listCostReportPlans(): Promise<{
  items?: CostReportPlan[];
}> {
  return costRequest(BASE, { method: 'GET' });
}

/** CreateCostReportPlan 新建计划，至多 50 个 */
export async function createCostReportPlan(
  spec: CostReportPlanSpec,
): Promise<{ plan: CostReportPlan }> {
  return costRequest<{ plan: CostReportPlan }>(BASE, {
    method: 'POST',
    data: { spec },
  });
}

/** UpdateCostReportPlan 修改计划（整体替换）；改了周期后从下一个周期重新算起 */
export async function updateCostReportPlan(
  id: string,
  spec: CostReportPlanSpec,
  version: string,
): Promise<{ plan: CostReportPlan }> {
  return costRequest<{ plan: CostReportPlan }>(`${BASE}/${id}`, {
    method: 'PUT',
    data: { spec, version },
  });
}

/** DeleteCostReportPlan 删除计划 */
export async function deleteCostReportPlan(id: string): Promise<void> {
  await costRequest<void>(`${BASE}/${id}`, { method: 'DELETE' });
}

/** SendCostReportPlan 立即把最近一个已结束的周期发一遍（不影响例行发送） */
export async function sendCostReportPlan(id: string): Promise<CostReportSent> {
  return costRequest<CostReportSent>(`${BASE}/${id}:send`, { method: 'POST' });
}
