/**
 * 链路检索页的地址栏状态（全部查询条件都在地址里，复制地址即可复现）：
 *   ds=<数据源>  range=<分钟> | from=<ms>&to=<ms>  service  operation  min=500ms  max=2s
 *   status=error  tag=<键>=<值>（可重复，至多 10 个）  limit  traceId=<打开的链路>
 * 取值非法（手改地址、旧链接）时退回缺省值，不报错。解析与生成是一对纯函数。
 */
import { FIELD_NAME_REGEX, TRACE_ID_REGEX } from '@/features/telemetry/meta';
import {
  parsePositiveInt,
  UUID_REGEX,
  utf8Bytes,
} from '@/features/telemetry/util';
import { DURATION_UNITS, type DurationUnit } from './nano';

export const MAX_TAGS = 10;
export const TAG_VALUE_MAX = 1024;
export const LIMIT_OPTIONS = [20, 50, 100] as const;
export const DEFAULT_LIMIT = 20;
/** 快捷时间范围（分钟） */
export const RANGE_PRESETS = [
  5, 15, 30, 60, 180, 360, 720, 1440, 4320, 10080,
] as const;
const MAX_RANGE_MINUTES = 8760 * 60;

export interface DurationInput {
  value: number;
  unit: DurationUnit;
}

export interface TraceTag {
  key: string;
  value: string;
}

/** 时间范围：快捷项（minutes 缺省 = 用设置里的缺省范围）或自定义起止 */
export type TraceRange =
  | { kind: 'preset'; minutes?: number }
  | { kind: 'custom'; fromMs: number; toMs: number };

export interface TraceQueryState {
  datasourceId?: string;
  range: TraceRange;
  service?: string;
  operation?: string;
  minDuration?: DurationInput;
  maxDuration?: DurationInput;
  errorsOnly: boolean;
  tags: TraceTag[];
  limit: number;
  /** 打开详情的链路 */
  traceId?: string;
}

/** 本页自己的参数名：生成地址时先清掉它们，其余参数原样保留 */
const OWN_KEYS = [
  'ds',
  'range',
  'from',
  'to',
  'service',
  'operation',
  'min',
  'max',
  'status',
  'tag',
  'limit',
  'traceId',
] as const;

/** 「500ms」「2s」「800us」→ 数值与单位 */
export const parseDurationInput = (
  value: string | null | undefined,
): DurationInput | undefined => {
  const match = /^(\d{1,12}(?:\.\d{1,3})?)(us|ms|s)$/.exec(value ?? '');
  if (!match) return undefined;
  const amount = Number(match[1]);
  const unit = match[2] as DurationUnit;
  return amount > 0 && DURATION_UNITS.includes(unit)
    ? { value: amount, unit }
    : undefined;
};

export const formatDurationInput = (
  input?: DurationInput,
): string | undefined =>
  input && input.value > 0 ? `${input.value}${input.unit}` : undefined;

/** 「键=值」→ 标签；键须是合法的属性名，值非空且不超过 1024 字节（与后端校验一致） */
export const parseTag = (token: string): TraceTag | undefined => {
  const at = token.indexOf('=');
  if (at <= 0) return undefined;
  const key = token.slice(0, at).trim();
  const value = token.slice(at + 1).trim();
  if (!FIELD_NAME_REGEX.test(key) || !value) return undefined;
  return utf8Bytes(value) <= TAG_VALUE_MAX ? { key, value } : undefined;
};

export const formatTag = (tag: TraceTag): string => `${tag.key}=${tag.value}`;

/** 一组「键=值」→ 标签：丢掉不合法的，同键后者覆盖前者，至多 10 个 */
export const parseTags = (tokens: readonly string[]): TraceTag[] => {
  const byKey = new Map<string, string>();
  for (const token of tokens) {
    const tag = parseTag(token);
    if (tag) {
      byKey.delete(tag.key);
      byKey.set(tag.key, tag.value);
    }
  }
  return [...byKey.entries()]
    .slice(0, MAX_TAGS)
    .map(([key, value]) => ({ key, value }));
};

export const decodeTraceQuery = (params: URLSearchParams): TraceQueryState => {
  const ds = params.get('ds') ?? '';
  const fromMs = parsePositiveInt(params.get('from'));
  const toMs = parsePositiveInt(params.get('to'));
  const minutes = Number(params.get('range'));
  let range: TraceRange = { kind: 'preset' };
  if (fromMs !== undefined && toMs !== undefined && toMs > fromMs) {
    range = { kind: 'custom', fromMs, toMs };
  } else if (
    Number.isInteger(minutes) &&
    minutes > 0 &&
    minutes <= MAX_RANGE_MINUTES
  ) {
    range = { kind: 'preset', minutes };
  }
  const limit = Number(params.get('limit'));
  const traceId = params.get('traceId') ?? '';
  return {
    datasourceId: UUID_REGEX.test(ds) ? ds : undefined,
    range,
    service: params.get('service')?.slice(0, 255) || undefined,
    operation: params.get('operation')?.slice(0, 1024) || undefined,
    minDuration: parseDurationInput(params.get('min')),
    maxDuration: parseDurationInput(params.get('max')),
    errorsOnly: params.get('status') === 'error',
    tags: parseTags(params.getAll('tag')),
    limit:
      Number.isInteger(limit) && limit >= 1 && limit <= 100
        ? limit
        : DEFAULT_LIMIT,
    traceId: TRACE_ID_REGEX.test(traceId) ? traceId : undefined,
  };
};

/** 状态 → 地址参数。base 里不属于本页的参数原样保留；等于缺省值的不写 */
export const encodeTraceQuery = (
  state: TraceQueryState,
  base?: URLSearchParams,
): URLSearchParams => {
  const out = new URLSearchParams(base);
  for (const key of OWN_KEYS) out.delete(key);
  const set = (key: string, value?: string | number) => {
    if (value !== undefined && value !== '') out.set(key, String(value));
  };
  set('ds', state.datasourceId);
  if (state.range.kind === 'custom') {
    set('from', state.range.fromMs);
    set('to', state.range.toMs);
  } else {
    set('range', state.range.minutes);
  }
  set('service', state.service);
  set('operation', state.operation);
  set('min', formatDurationInput(state.minDuration));
  set('max', formatDurationInput(state.maxDuration));
  if (state.errorsOnly) out.set('status', 'error');
  for (const tag of state.tags.slice(0, MAX_TAGS))
    out.append('tag', formatTag(tag));
  if (state.limit !== DEFAULT_LIMIT) set('limit', state.limit);
  set('traceId', state.traceId);
  return out;
};

/**
 * 时间范围 → 实际的起止毫秒。快捷项从 now 往前推（未指定分钟数时用缺省范围），并夹到数据源允许的
 * 最大跨度之内；自定义范围原样返回（超出跨度由后端拒绝并提示）。
 */
export const resolveRange = (
  range: TraceRange,
  defaultMinutes: number,
  maxMinutes: number | undefined,
  now: number,
): { fromMs: number; toMs: number } => {
  if (range.kind === 'custom')
    return { fromMs: range.fromMs, toMs: range.toMs };
  const wanted = range.minutes ?? defaultMinutes;
  const minutes =
    maxMinutes && maxMinutes > 0 ? Math.min(wanted, maxMinutes) : wanted;
  return { fromMs: now - Math.max(1, minutes) * 60_000, toMs: now };
};
