/**
 * CostReportService 成本报表（只读）。数据范围：持有「查看全部成本」的人看到全部；其余的人只看到自己所在或
 * 负责的部门（含下级部门）名下的成本，未分摊的成本与账号维度对他们不可见（403 COST_FORBIDDEN）。
 */
import type { DomainRequestOptions } from '@/services/system/domainRequest';
import { costRequest } from './request';
import type {
  CostBreakdown,
  CostBreakdownQuery,
  CostCompare,
  CostCompareQuery,
  CostFilterOptions,
  CostOfCI,
  CostOverview,
  CostResourceExport,
  CostResourceExportQuery,
  CostResourceList,
  CostResourceQuery,
  CostTrend,
  CostTrendQuery,
  CostUnallocated,
  CostUnallocatedQuery,
} from './typings';

/** GetCostOverview 某个月的概览；month / currency 不传时由后端取缺省 */
export async function getCostOverview(
  params: { month?: string; currency?: string },
  options?: DomainRequestOptions,
): Promise<CostOverview> {
  return costRequest<CostOverview>('/api/v1/cost/overview', {
    method: 'GET',
    params,
    ...options,
  });
}

/** QueryCostTrend 一段日期内的成本走势（按天或按月），可按一个维度拆成多条线 */
export async function queryCostTrend(
  query: CostTrendQuery,
  options?: DomainRequestOptions,
): Promise<CostTrend> {
  return costRequest<CostTrend>('/api/v1/cost/trend:query', {
    method: 'POST',
    data: query,
    ...options,
  });
}

/** QueryCostBreakdown 一段日期内按一个维度的成本构成，附上一个等长周期的金额 */
export async function queryCostBreakdown(
  query: CostBreakdownQuery,
  options?: DomainRequestOptions,
): Promise<CostBreakdown> {
  return costRequest<CostBreakdown>('/api/v1/cost/breakdown:query', {
    method: 'POST',
    data: query,
    ...options,
  });
}

/** QueryCostCompare 期间对比：本期各项的金额与对比期的金额、变化，按变化的绝对值从大到小 */
export async function queryCostCompare(
  query: CostCompareQuery,
  options?: DomainRequestOptions,
): Promise<CostCompare> {
  return costRequest<CostCompare>('/api/v1/cost/compare:query', {
    method: 'POST',
    data: query,
    ...options,
  });
}

/** ListCostResources 一段日期内各资源的成本（金额高的在前） */
export async function listCostResources(
  query: CostResourceQuery,
): Promise<CostResourceList> {
  return costRequest<CostResourceList>('/api/v1/cost/resource:query', {
    method: 'POST',
    data: query,
  });
}

/** ExportCostResources 导出资源成本：条件与数据范围同列表，一次返回金额最高的至多 10000 个资源 */
export async function exportCostResources(
  query: CostResourceExportQuery,
): Promise<CostResourceExport> {
  return costRequest<CostResourceExport>('/api/v1/cost/resource:export', {
    method: 'POST',
    data: query,
  });
}

/** GetCostOfCI 一个 CMDB 资源最近几个月的成本（1-12，缺省 6）；失败不提示，由调用方决定显示与否 */
export async function getCostOfCI(
  ciId: string,
  months?: number,
): Promise<CostOfCI> {
  return costRequest<CostOfCI>(`/api/v1/cost/ci/${ciId}`, {
    method: 'GET',
    params: { months },
    silent: true,
  });
}

/** ListCostFilterOptions 报表筛选项：本人可见范围内出现过的账号、产品、地域、项目、部门与币种 */
export async function listCostFilterOptions(
  options?: DomainRequestOptions,
): Promise<CostFilterOptions> {
  return costRequest<CostFilterOptions>('/api/v1/cost/filter-option', {
    method: 'GET',
    ...options,
  });
}

/** QueryCostUnallocated 未分摊分析：未分摊金额的拆分、金额最高的未分摊资源与它们的云标签键（需要「查看全部成本」） */
export async function queryCostUnallocated(
  query: CostUnallocatedQuery,
  options?: DomainRequestOptions,
): Promise<CostUnallocated> {
  return costRequest<CostUnallocated>('/api/v1/cost/unallocated:query', {
    method: 'POST',
    data: query,
    ...options,
  });
}
