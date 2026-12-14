/**
 * CostBudgetService 月度预算：给全部成本、一个账单账号或一个部门设月度额度。实际金额越过某一档阈值、
 * 或按当前速度预测月末超出预算时通知一次（同一预算同一个月同一档只通知一次）。
 */
import { costRequest } from './request';
import type { CostBudget, CostBudgetSpec } from './typings';

const BASE = '/api/v1/cost/budget';

/** ListCostBudgets 查询全部预算（按名称），附当月的已发生金额与月末预测 */
export async function listCostBudgets(): Promise<{ items?: CostBudget[] }> {
  return costRequest(BASE, { method: 'GET' });
}

/** CreateCostBudget 新建预算，至多 200 个 */
export async function createCostBudget(
  spec: CostBudgetSpec,
): Promise<{ budget: CostBudget }> {
  return costRequest<{ budget: CostBudget }>(BASE, {
    method: 'POST',
    data: { spec },
  });
}

/** UpdateCostBudget 修改预算（整体替换） */
export async function updateCostBudget(
  id: string,
  spec: CostBudgetSpec,
  version: string,
): Promise<{ budget: CostBudget }> {
  return costRequest<{ budget: CostBudget }>(`${BASE}/${id}`, {
    method: 'PUT',
    data: { spec, version },
  });
}

/** DeleteCostBudget 删除预算 */
export async function deleteCostBudget(id: string): Promise<void> {
  await costRequest<void>(`${BASE}/${id}`, { method: 'DELETE' });
}
