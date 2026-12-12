/**
 * TelemetryTraceService 链路检索。鉴权、数据范围、并发闸、审计的顺序与日志检索相同；数据范围对链路的含义：
 * 列表里只出现至少有一个范围内 span 的链路，详情里范围外的 span 被隐藏（hiddenSpans 给出数量）。
 * options 的含义见 ./log 的 TelemetryQueryOptions。
 */
import type { TelemetryQueryOptions } from './log';
import { telemetryRequest } from './request';
import type {
  GetTraceParams,
  GetTraceResult,
  SearchTracesParams,
  SearchTracesResult,
} from './typings';

/** SearchTraces 检索链路（按开始时间倒序） */
export async function searchTraces(
  body: SearchTracesParams,
  options?: TelemetryQueryOptions,
): Promise<SearchTracesResult> {
  return telemetryRequest<SearchTracesResult>(
    '/api/v1/telemetry/trace/search',
    { method: 'POST', data: body, ...options },
  );
}

/**
 * GetTrace 查询一条链路的全部 span（至多 5000 个）。链路不存在或没有任何范围内的 span 都是
 * 404 TELEMETRY_NOT_FOUND（两者不区分）
 */
export async function getTrace(
  traceId: string,
  params: GetTraceParams,
  options?: TelemetryQueryOptions,
): Promise<GetTraceResult> {
  return telemetryRequest<GetTraceResult>(
    `/api/v1/telemetry/trace/${encodeURIComponent(traceId)}`,
    { method: 'GET', params, ...options },
  );
}

/** ListTraceServices 数据源里出现过的服务名（字典序，至多 500 个；受数据范围约束） */
export async function listTraceServices(
  params: { datasourceId: string; fromMs?: number; toMs?: number },
  options?: TelemetryQueryOptions,
): Promise<string[]> {
  const res = await telemetryRequest<{ services?: string[] }>(
    '/api/v1/telemetry/trace-service',
    { method: 'GET', params, ...options },
  );
  return res.services ?? [];
}

/** ListTraceOperations 某个服务的操作名（字典序，至多 500 个） */
export async function listTraceOperations(
  params: { datasourceId: string; service: string },
  options?: TelemetryQueryOptions,
): Promise<string[]> {
  const res = await telemetryRequest<{ operations?: string[] }>(
    '/api/v1/telemetry/trace-operation',
    { method: 'GET', params, ...options },
  );
  return res.operations ?? [];
}
