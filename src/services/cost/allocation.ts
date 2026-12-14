/**
 * CostAllocationService 分摊规则：决定账单里的每个资源归到哪个部门。规则按优先级（数值小的先）逐条匹配，
 * 第一条命中的生效；都不命中的是「未分摊」。规则增删改后由后台重算全部资源的归属并重建汇总。
 */
import { costRequest } from './request';
import type {
  CostAllocCondition,
  CostAllocPreview,
  CostAllocRule,
  CostAllocRuleList,
  CostAllocRuleSpec,
  CostPeriodList,
} from './typings';

const BASE = '/api/v1/cost/alloc-rule';

/** ListCostAllocRules 查询全部分摊规则（按优先级） */
export async function listCostAllocRules(): Promise<CostAllocRuleList> {
  return costRequest<CostAllocRuleList>(BASE, { method: 'GET' });
}

/** CreateCostAllocRule 新建分摊规则，至多 200 条 */
export async function createCostAllocRule(
  spec: CostAllocRuleSpec,
): Promise<{ rule: CostAllocRule }> {
  return costRequest<{ rule: CostAllocRule }>(BASE, {
    method: 'POST',
    data: { spec },
  });
}

/** UpdateCostAllocRule 修改分摊规则（整体替换） */
export async function updateCostAllocRule(
  id: string,
  spec: CostAllocRuleSpec,
  version: string,
): Promise<{ rule: CostAllocRule }> {
  return costRequest<{ rule: CostAllocRule }>(`${BASE}/${id}`, {
    method: 'PUT',
    data: { spec, version },
  });
}

/** DeleteCostAllocRule 删除分摊规则 */
export async function deleteCostAllocRule(id: string): Promise<void> {
  await costRequest<void>(`${BASE}/${id}`, { method: 'DELETE' });
}

/** PreviewCostAllocRule 试算一条规则：不保存，返回它单独匹配到的资源数与示例 */
export async function previewCostAllocRule(
  conditions: CostAllocCondition[],
): Promise<CostAllocPreview> {
  return costRequest<CostAllocPreview>(`${BASE}:preview`, {
    method: 'POST',
    data: { conditions },
  });
}

const PERIOD = '/api/v1/cost/period';

/** ListCostPeriods 最近 24 个已结束的月份及其锁定状态 */
export async function listCostPeriods(): Promise<CostPeriodList> {
  return costRequest<CostPeriodList>(PERIOD, { method: 'GET' });
}

/**
 * LockCostPeriod 锁定一个已经结束的月份（YYYY-MM）：金额与部门归属定格。
 * 规则还在重算或该月还有拉取任务排队时 409 COST_PERIOD_BUSY；已锁定 409 COST_PERIOD_LOCKED。
 */
export async function lockCostPeriod(
  month: string,
  note?: string,
): Promise<{ resources?: string }> {
  return costRequest(`${PERIOD}/${month}:lock`, {
    method: 'POST',
    data: { note: note || undefined },
  });
}

/** UnlockCostPeriod 解锁一个月份：重新接受重拉与导入，并按当前规则重算归属 */
export async function unlockCostPeriod(month: string): Promise<void> {
  await costRequest<void>(`${PERIOD}/${month}:unlock`, {
    method: 'POST',
    data: {},
  });
}
