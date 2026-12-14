/**
 * CostAnomalyService 费用异常：平台每小时检测一遍已入库的计费日，把某个账单账号 / 产品 / 部门当天的金额
 * 与它之前若干天的日金额中位数比较，偏离超过阈值且差额超过最低金额的记为一条异常，一天汇总提醒一次。
 * 数据范围与成本报表一致：没有「查看全部成本」的人只看到部门维度、且只有本人所在或负责的部门的异常。
 */
import type { DomainRequestOptions } from '@/services/system/domainRequest';
import { costRequest } from './request';
import type {
  CostAnomalyList,
  CostAnomalyQuery,
  CostAnomalySetting,
} from './typings';

const BASE = '/api/v1/cost/anomaly';
const SETTING = `${BASE}/setting`;

/** ListCostAnomalies 查询异常：计费日新的在前，同一天偏离金额大的在前 */
export async function listCostAnomalies(
  params: CostAnomalyQuery,
  options?: DomainRequestOptions,
): Promise<CostAnomalyList> {
  return costRequest<CostAnomalyList>(BASE, {
    method: 'GET',
    params,
    ...options,
  });
}

/** HandleCostAnomaly 标记为已处理；note 可空，至多 255 字符 */
export async function handleCostAnomaly(
  id: string,
  note: string,
): Promise<void> {
  await costRequest<void>(`${BASE}/${id}/handle`, {
    method: 'POST',
    data: { note },
  });
}

/** ReopenCostAnomaly 放回待处理 */
export async function reopenCostAnomaly(id: string): Promise<void> {
  await costRequest<void>(`${BASE}/${id}/reopen`, { method: 'POST' });
}

/** GetCostAnomalySetting 读取检测与提醒的设置 */
export async function getCostAnomalySetting(): Promise<{
  setting?: CostAnomalySetting;
}> {
  return costRequest(SETTING, { method: 'GET' });
}

/** UpdateCostAnomalySetting 整体替换设置，带回读到的版本号 */
export async function updateCostAnomalySetting(
  setting: CostAnomalySetting,
): Promise<{ setting?: CostAnomalySetting }> {
  return costRequest(SETTING, { method: 'PUT', data: { setting } });
}
