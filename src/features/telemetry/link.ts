/**
 * 其它模块 → 日志 / 链路检索的跳转地址（spec §3.5）：
 *   /telemetry/log?ctx.<key>=<value>&from=<ms>&to=<ms>
 *   /telemetry/trace?traceId=<id>[&ctx.<key>=<value>]
 * ctx 是上下文键值（cluster / namespace / pod / host / service 等），到了检索页由
 * resolveTelemetryLink 按关联规则换算成数据源与过滤条件。构造与解析放在一起，两头用同一套约定。
 */
import { CTX_KEY_REGEX, TRACE_ID_REGEX } from './meta';
import { parsePositiveInt } from './util';

export const TELEMETRY_LOG_PATH = '/telemetry/log';
export const TELEMETRY_TRACE_PATH = '/telemetry/trace';

/** 上下文键值；空值的键不会写进地址 */
export type TelemetryLinkContext = Record<string, string | undefined | null>;

const CTX_PREFIX = 'ctx.';

/** 是否是跳转带来的上下文参数（ctx.<键>） */
export const isLinkContextParam = (name: string): boolean =>
  name.startsWith(CTX_PREFIX);

const appendContext = (search: URLSearchParams, ctx?: TelemetryLinkContext) => {
  for (const [key, value] of Object.entries(ctx ?? {})) {
    if (value && CTX_KEY_REGEX.test(key)) search.set(CTX_PREFIX + key, value);
  }
};

const withQuery = (path: string, search: URLSearchParams) => {
  const query = search.toString();
  return query ? `${path}?${query}` : path;
};

/** 时间 → Unix 毫秒；不是有效时间时为 undefined */
const toMs = (value?: number | Date | string | null): number | undefined => {
  if (value === undefined || value === null || value === '') return undefined;
  const ms =
    typeof value === 'number' ? value : new Date(value as string).getTime();
  return Number.isFinite(ms) && ms > 0 ? Math.trunc(ms) : undefined;
};

/**
 * 日志检索页的跳转地址。from / to 是 Unix 毫秒（也接受 Date 与可解析的时间字符串）；
 * 不给时间范围时检索页用缺省范围。
 */
export const logLinkPath = (
  ctx?: TelemetryLinkContext,
  from?: number | Date | string | null,
  to?: number | Date | string | null,
): string => {
  const search = new URLSearchParams();
  appendContext(search, ctx);
  const fromMs = toMs(from);
  const toMsValue = toMs(to);
  if (fromMs !== undefined) search.set('from', String(fromMs));
  if (toMsValue !== undefined) search.set('to', String(toMsValue));
  return withQuery(TELEMETRY_LOG_PATH, search);
};

/** 链路检索页的跳转地址：给 traceId 直接打开这条链路的详情；只给上下文则打开带条件的检索 */
export const traceLinkPath = (
  traceId?: string | null,
  ctx?: TelemetryLinkContext,
): string => {
  const search = new URLSearchParams();
  if (traceId && TRACE_ID_REGEX.test(traceId)) search.set('traceId', traceId);
  appendContext(search, ctx);
  return withQuery(TELEMETRY_TRACE_PATH, search);
};

/** 从检索页地址里解析出的跳转参数 */
export interface TelemetryLinkParams {
  /** 上下文键值（不合法的键被丢弃） */
  ctx: Record<string, string>;
  /** 是否带了上下文（带了才需要调 resolveTelemetryLink） */
  hasCtx: boolean;
  fromMs?: number;
  toMs?: number;
  traceId?: string;
}

/** 解析检索页地址里的跳转参数（logLinkPath / traceLinkPath 的逆操作）；to 不晚于 from 时两者都丢弃 */
export const parseTelemetryLink = (
  search: URLSearchParams | string,
): TelemetryLinkParams => {
  const params =
    typeof search === 'string' ? new URLSearchParams(search) : search;
  const ctx: Record<string, string> = {};
  for (const [name, value] of params.entries()) {
    if (!isLinkContextParam(name) || !value) continue;
    const key = name.slice(CTX_PREFIX.length);
    if (CTX_KEY_REGEX.test(key)) ctx[key] = value;
  }
  let fromMs = parsePositiveInt(params.get('from'));
  let toMsValue = parsePositiveInt(params.get('to'));
  if (fromMs !== undefined && toMsValue !== undefined && toMsValue <= fromMs) {
    fromMs = undefined;
    toMsValue = undefined;
  }
  const traceId = params.get('traceId') ?? '';
  return {
    ctx,
    hasCtx: Object.keys(ctx).length > 0,
    fromMs,
    toMs: toMsValue,
    traceId: TRACE_ID_REGEX.test(traceId) ? traceId : undefined,
  };
};

/** 去掉地址里的跳转参数（检索页消化完跳转参数、换成自己的状态参数时用），其余参数保留 */
export const stripTelemetryLink = (
  search: URLSearchParams,
): URLSearchParams => {
  const next = new URLSearchParams();
  for (const [name, value] of search.entries()) {
    if (isLinkContextParam(name)) continue;
    next.append(name, value);
  }
  return next;
};
