/**
 * TelemetryLogService 日志检索。每次查询都经过：校验 → 取数据源（停用 409）→ 细粒度权限 → 数据范围
 * （没有范围 403 TELEMETRY_SCOPE_DENIED）→ 每用户并发闸（429 TELEMETRY_BUSY）→ 数据面执行 → 审计。
 * 数据面未部署 503 TELEMETRY_PLANE_UNAVAILABLE。时间一律是 Unix 毫秒；行的时间戳是纳秒字符串。
 *
 * 各函数的 options：signal 传 react-query queryFn 收到的 AbortSignal，用户离开 / 换条件时取消请求；
 * silent 失败不弹提示，由调用方用 getTelemetryErrorMessage 自行展示。
 */
import { telemetryRequest } from './request';
import type {
  GetLogContextParams,
  ListLogFieldsParams,
  ListLogFieldValuesParams,
  LogContextResult,
  LogField,
  LogFieldValue,
  LogHistogramResult,
  LogQueryBase,
  SearchLogsParams,
  SearchLogsResult,
} from './typings';

const BASE = '/api/v1/telemetry/log';

export interface TelemetryQueryOptions {
  signal?: AbortSignal;
  silent?: boolean;
}

/**
 * SearchLogs 检索日志。实时追踪：direction=asc + 上一次的 nextCursor 轮询（tail=true）；
 * 导出：export=true 按游标翻页（limit 至多 5000）。原生查询、导出、未脱敏各需要单独的权限，
 * 缺少时 403 TELEMETRY_FORBIDDEN
 */
export async function searchLogs(
  body: SearchLogsParams,
  options?: TelemetryQueryOptions,
): Promise<SearchLogsResult> {
  return telemetryRequest<SearchLogsResult>(`${BASE}/search`, {
    method: 'POST',
    data: body,
    ...options,
  });
}

/** GetLogHistogram 日志数量随时间的分布（约 60 个桶，按级别拆分），条件与 searchLogs 相同 */
export async function getLogHistogram(
  body: LogQueryBase,
  options?: TelemetryQueryOptions,
): Promise<LogHistogramResult> {
  return telemetryRequest<LogHistogramResult>(`${BASE}/histogram`, {
    method: 'POST',
    data: body,
    ...options,
  });
}

/** ListLogFields 数据源在时间范围内出现过的字段（至多 500 个） */
export async function listLogFields(
  params: ListLogFieldsParams,
  options?: TelemetryQueryOptions,
): Promise<LogField[]> {
  const res = await telemetryRequest<{ fields?: LogField[] }>(
    `${BASE}/field`,
    { method: 'GET', params, ...options },
  );
  return res.fields ?? [];
}

/** ListLogFieldValues 某个字段在当前检索条件下出现次数最多的 20 个取值 */
export async function listLogFieldValues(
  body: ListLogFieldValuesParams,
  options?: TelemetryQueryOptions,
): Promise<LogFieldValue[]> {
  const res = await telemetryRequest<{ values?: LogFieldValue[] }>(
    `${BASE}/field-values`,
    { method: 'POST', data: body, ...options },
  );
  return res.values ?? [];
}

/** GetLogContext 一行日志的上下文：同一来源里它前后的若干行（按时间升序，含目标行） */
export async function getLogContext(
  body: GetLogContextParams,
  options?: TelemetryQueryOptions,
): Promise<LogContextResult> {
  return telemetryRequest<LogContextResult>(`${BASE}/context`, {
    method: 'POST',
    data: body,
    ...options,
  });
}
