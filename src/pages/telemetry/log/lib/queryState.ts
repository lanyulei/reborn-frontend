/**
 * 日志检索页的查询状态，以及它与地址栏（searchParams）、保存的查询（SavedQuerySpec.query）之间的编解码。
 * 全部查询条件都在地址栏里，复制地址即可复现；取值非法（手改地址、旧链接）时丢弃该项，不报错。
 *
 * 地址栏参数：
 *   ds     数据源 ID
 *   range  相对范围的分钟数；或 from / to 绝对范围的起止 Unix 毫秒（与其它模块跳转过来的 from / to 同名同义）
 *   mode   native = 原生查询；缺省是过滤构造器
 *   f      一个过滤条件，JSON 数组 [字段, 操作符, ...取值]，可重复
 *   kw     关键字
 *   q      原生查询文本
 *   view   raw = 原始文本视图；缺省是列表视图
 *   cols   额外显示为列的字段，逗号分隔
 */
import { isLinkContextParam } from '@/features/telemetry/link';
import { FIELD_NAME_REGEX } from '@/features/telemetry/meta';
import {
  parsePositiveInt,
  UUID_REGEX,
  utf8Bytes,
} from '@/features/telemetry/util';
import type { LogFilter } from '@/services/telemetry/typings';
import { FILTER_LIMITS, sanitizeFilter, sanitizeFilters } from './filters';
import {
  isValidAbsolute,
  isValidRelativeMinutes,
  type LogTimeRange,
} from './timeRange';

export type LogQueryMode = 'builder' | 'native';
export type LogViewMode = 'list' | 'raw';

export interface LogQueryState {
  datasourceId?: string;
  /** undefined = 用缺省范围（设置里的 default_range_minutes） */
  range?: LogTimeRange;
  mode: LogQueryMode;
  filters: LogFilter[];
  keyword: string;
  native: string;
  view: LogViewMode;
  /** 额外显示为列的字段（标准字段键或原始字段名） */
  columns: string[];
}

export const EMPTY_QUERY: LogQueryState = {
  mode: 'builder',
  filters: [],
  keyword: '',
  native: '',
  view: 'list',
  columns: [],
};

/** 额外的列至多几个 */
export const MAX_COLUMNS = 8;

const OWN_KEYS = [
  'ds',
  'range',
  'from',
  'to',
  'mode',
  'f',
  'kw',
  'q',
  'view',
  'cols',
] as const;

const sanitizeColumns = (columns: readonly unknown[]): string[] =>
  [
    ...new Set(
      columns.filter(
        (name): name is string =>
          typeof name === 'string' && FIELD_NAME_REGEX.test(name),
      ),
    ),
  ].slice(0, MAX_COLUMNS);

/** 原生查询文本裁到字节上限以内（按字符裁，不切坏多字节字符） */
const clipNative = (text: string): string => {
  let out = text;
  while (utf8Bytes(out) > FILTER_LIMITS.nativeBytes) {
    out = out.slice(0, Math.max(0, out.length - 64));
  }
  return out;
};

const decodeFilter = (raw: string): LogFilter | undefined => {
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length < 2) return undefined;
    const [field, op, ...values] = parsed as unknown[];
    return sanitizeFilter({ field, op, values });
  } catch {
    return undefined;
  }
};

const encodeFilter = (filter: LogFilter): string =>
  JSON.stringify([filter.field, filter.op, ...(filter.values ?? [])]);

/** 地址栏 → 查询状态 */
export const parseLogQuery = (
  search: URLSearchParams | string,
): LogQueryState => {
  const params =
    typeof search === 'string' ? new URLSearchParams(search) : search;
  const ds = params.get('ds') ?? '';
  const minutes = parsePositiveInt(params.get('range'));
  const fromMs = parsePositiveInt(params.get('from'));
  const toMs = parsePositiveInt(params.get('to'));
  let range: LogTimeRange | undefined;
  if (
    fromMs !== undefined &&
    toMs !== undefined &&
    isValidAbsolute(fromMs, toMs)
  ) {
    range = { kind: 'absolute', fromMs, toMs };
  } else if (minutes !== undefined && isValidRelativeMinutes(minutes)) {
    range = { kind: 'relative', minutes };
  }
  const filters: LogFilter[] = [];
  for (const raw of params.getAll('f')) {
    const filter = decodeFilter(raw);
    if (filter && filters.length < FILTER_LIMITS.filters) filters.push(filter);
  }
  return {
    datasourceId: UUID_REGEX.test(ds) ? ds : undefined,
    range,
    mode: params.get('mode') === 'native' ? 'native' : 'builder',
    filters,
    keyword: (params.get('kw') ?? '').slice(0, FILTER_LIMITS.keyword),
    native: clipNative(params.get('q') ?? ''),
    view: params.get('view') === 'raw' ? 'raw' : 'list',
    columns: sanitizeColumns((params.get('cols') ?? '').split(',')),
  };
};

/**
 * 查询状态 → 地址栏。prev 里不属于本页的参数原样保留；其它模块跳转带来的 ctx.* 一并去掉
 * （跳转参数消化之后就由本页自己的参数接管）。
 */
export const writeLogQuery = (
  state: LogQueryState,
  prev?: URLSearchParams,
): URLSearchParams => {
  const next = new URLSearchParams();
  for (const [name, value] of prev?.entries() ?? []) {
    if ((OWN_KEYS as readonly string[]).includes(name)) continue;
    if (isLinkContextParam(name)) continue;
    next.append(name, value);
  }
  if (state.datasourceId) next.set('ds', state.datasourceId);
  if (state.range?.kind === 'absolute') {
    next.set('from', String(state.range.fromMs));
    next.set('to', String(state.range.toMs));
  } else if (state.range?.kind === 'relative') {
    next.set('range', String(state.range.minutes));
  }
  if (state.mode === 'native') next.set('mode', 'native');
  for (const filter of state.filters) next.append('f', encodeFilter(filter));
  if (state.keyword) next.set('kw', state.keyword);
  if (state.native) next.set('q', state.native);
  if (state.view === 'raw') next.set('view', 'raw');
  if (state.columns.length) next.set('cols', state.columns.join(','));
  return next;
};

/** 保存的查询里存的内容（SavedQuerySpec.query）；数据源单独存在 spec.datasourceId 里 */
export const toSavedPayload = (
  state: LogQueryState,
): Record<string, unknown> => ({
  v: 1,
  mode: state.mode,
  filters: state.filters.map((filter) => ({
    field: filter.field,
    op: filter.op,
    values: filter.values ?? [],
  })),
  keyword: state.keyword,
  native: state.native,
  range:
    state.range?.kind === 'absolute'
      ? { fromMs: state.range.fromMs, toMs: state.range.toMs }
      : state.range?.kind === 'relative'
        ? { minutes: state.range.minutes }
        : {},
  view: state.view,
  columns: state.columns,
});

/** 保存的查询 → 查询状态（不含数据源）；内容不认识的部分按空值处理 */
export const fromSavedPayload = (
  payload: Record<string, unknown> | undefined,
): Omit<LogQueryState, 'datasourceId'> => {
  const data = payload ?? {};
  const rawRange = (
    data.range && typeof data.range === 'object' ? data.range : {}
  ) as Record<string, unknown>;
  // Struct 里的数字是 double，取整后再校验
  const num = (value: unknown) =>
    typeof value === 'number' && Number.isFinite(value)
      ? Math.trunc(value)
      : undefined;
  const fromMs = num(rawRange.fromMs);
  const toMs = num(rawRange.toMs);
  const minutes = num(rawRange.minutes);
  let range: LogTimeRange | undefined;
  if (
    fromMs !== undefined &&
    toMs !== undefined &&
    isValidAbsolute(fromMs, toMs)
  ) {
    range = { kind: 'absolute', fromMs, toMs };
  } else if (minutes !== undefined && isValidRelativeMinutes(minutes)) {
    range = { kind: 'relative', minutes };
  }
  return {
    range,
    mode: data.mode === 'native' ? 'native' : 'builder',
    filters: sanitizeFilters(Array.isArray(data.filters) ? data.filters : []),
    keyword:
      typeof data.keyword === 'string'
        ? data.keyword.slice(0, FILTER_LIMITS.keyword)
        : '',
    native: typeof data.native === 'string' ? clipNative(data.native) : '',
    view: data.view === 'raw' ? 'raw' : 'list',
    columns: sanitizeColumns(Array.isArray(data.columns) ? data.columns : []),
  };
};
