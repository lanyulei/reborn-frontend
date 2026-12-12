/**
 * 跳转相关的纯函数：span → 日志检索的上下文与时间窗口。
 * 上下文的键是标准字段键（spec §3.1：trace_id / service / cluster / namespace / pod / host），
 * 到了日志检索页由关联规则换算成数据源与过滤条件。
 */
import type { TelemetryLinkContext } from '@/features/telemetry/link';
import type { TraceSpan } from '@/services/telemetry/typings';
import { durationNsOf, nsToMs } from './nano';

/** 标准字段键 → 资源属性里可能的键名（OpenTelemetry 语义约定在前，常见的短名在后） */
const RESOURCE_KEYS: Record<
  'cluster' | 'namespace' | 'pod' | 'host',
  string[]
> = {
  cluster: ['k8s.cluster.name', 'cluster'],
  namespace: ['k8s.namespace.name', 'namespace'],
  pod: ['k8s.pod.name', 'pod'],
  host: ['host.name', 'host', 'hostname'],
};

/** 查看日志时在 span 起止时间前后各放宽的时长 */
export const LOG_WINDOW_PADDING_MS = 60_000;

export const spanLogContext = (
  span: TraceSpan,
  traceId: string,
): TelemetryLinkContext => {
  const ctx: Record<string, string> = { trace_id: traceId };
  if (span.service) ctx.service = span.service;
  const resource = span.resource ?? {};
  for (const [field, keys] of Object.entries(RESOURCE_KEYS)) {
    const value = keys.map((key) => resource[key]).find(Boolean);
    if (value) ctx[field] = value;
  }
  return ctx;
};

/** span 的起止时间各放宽一段后的毫秒窗口；开始时间非法时为 undefined（用日志检索页的缺省范围） */
export const spanLogWindow = (
  span: TraceSpan,
  padding = LOG_WINDOW_PADDING_MS,
): { from: number; to: number } | undefined => {
  const startMs = nsToMs(span.startNs);
  if (startMs === undefined) return undefined;
  const durationMs = Math.ceil(durationNsOf(span.durationNs) / 1e6);
  // 开始时间向下取整到了毫秒，结束时间多加 1ms 保证盖住
  return { from: startMs - padding, to: startMs + durationMs + 1 + padding };
};
