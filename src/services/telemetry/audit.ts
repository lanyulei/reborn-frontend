/** TelemetryAuditService 查询审计：谁在什么时候查了哪个数据源、查了什么、结果如何（成功 / 失败 / 拒绝都记）。 */
import type { PagedResult, PageQuery } from '@/services/system/typings';
import { telemetryRequest } from './request';
import type {
  QueryAudit,
  QueryAuditStatus,
  TelemetryQuerySignal,
} from './typings';

export interface ListQueryAuditsParams extends PageQuery {
  /** 查询时间的开始（含）/ 结束（不含），RFC3339 */
  startTime?: string;
  endTime?: string;
  userId?: string;
  datasourceId?: string;
  signal?: TelemetryQuerySignal;
  status?: QueryAuditStatus;
  /** 操作（log.search / trace.get 等，见 AUDIT_OPS） */
  op?: string;
  /** 只看导出 / 只看原生查询 / 只看显示原文的查询 */
  export?: boolean;
  native?: boolean;
  unmask?: boolean;
}

/** ListQueryAudits 分页查询审计记录（keyword 匹配用户名） */
export async function listQueryAudits(
  params: ListQueryAuditsParams,
): Promise<PagedResult<QueryAudit>> {
  return telemetryRequest<PagedResult<QueryAudit>>(
    '/api/v1/telemetry/query-audit',
    { method: 'GET', params },
  );
}
