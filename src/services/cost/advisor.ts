/**
 * CostAdvisorService 到期与闲置：平台每小时扫描一遍 CMDB 里的云上资源（云主机、云数据库、云硬盘、弹性公网 IP），
 * 找出包年包月即将到期的，以及看起来闲置的（未挂载的云硬盘、未绑定的弹性公网 IP、已停机的云主机），配上账单里
 * 这个资源近 30 天的费用。数据范围与成本报表一致：没有「查看全部成本」的人只看到归属在本人部门名下的资源。
 */
import type { DomainRequestOptions } from '@/services/system/domainRequest';
import { costRequest } from './request';
import type {
  CostAdvisorSetting,
  CostFindingList,
  CostFindingQuery,
  CostFindingSummary,
} from './typings';

const FINDING = '/api/v1/cost/finding';
const SETTING = '/api/v1/cost/advisor/setting';

/** ListCostFindings 查询到期（按到期时间从近到远）或闲置（按近 30 天费用从高到低）的资源 */
export async function listCostFindings(
  params: CostFindingQuery,
): Promise<CostFindingList> {
  return costRequest<CostFindingList>(FINDING, { method: 'GET', params });
}

/** GetCostFindingSummary 到期与闲置的汇总数字 */
export async function getCostFindingSummary(
  options?: DomainRequestOptions,
): Promise<CostFindingSummary> {
  return costRequest<CostFindingSummary>('/api/v1/cost/finding-summary', {
    method: 'GET',
    ...options,
  });
}

/** IgnoreCostFinding 忽略一条：不再计入汇总，也不再提醒；reason 可空，至多 255 字符 */
export async function ignoreCostFinding(
  id: string,
  reason: string,
): Promise<void> {
  await costRequest<void>(`${FINDING}/${id}/ignore`, {
    method: 'POST',
    data: { reason },
  });
}

/** RestoreCostFinding 取消忽略 */
export async function restoreCostFinding(id: string): Promise<void> {
  await costRequest<void>(`${FINDING}/${id}/restore`, {
    method: 'POST',
    data: {},
  });
}

/** GetCostAdvisorSetting 读取识别与提醒的设置 */
export async function getCostAdvisorSetting(): Promise<{
  setting?: CostAdvisorSetting;
}> {
  return costRequest(SETTING, { method: 'GET' });
}

/** UpdateCostAdvisorSetting 修改设置（整体替换；version 填读到的版本号，不符时 409）；对列表与汇总立即生效 */
export async function updateCostAdvisorSetting(
  setting: CostAdvisorSetting,
): Promise<{ setting?: CostAdvisorSetting }> {
  return costRequest(SETTING, { method: 'PUT', data: { setting } });
}
