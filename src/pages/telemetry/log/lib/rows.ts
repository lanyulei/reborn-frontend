/**
 * 日志行的纯逻辑：级别归类、纳秒时间戳的换算、字段展开、关键字切分（高亮用，不拼 HTML）、行的合并去重。
 */
import dayjs from 'dayjs';
import {
  FIELD_NAME_REGEX,
  STD_FIELDS,
  TRACE_ID_REGEX,
} from '@/features/telemetry/meta';
import type { LogRow } from '@/services/telemetry/typings';

/** 级别的色调：后端不归一级别的写法，这里按常见写法归成五类（着色与直方图的堆叠都按它） */
export type LevelTone = 'error' | 'warn' | 'info' | 'debug' | 'other';

export const LEVEL_TONES: readonly LevelTone[] = [
  'error',
  'warn',
  'info',
  'debug',
  'other',
];

const TONE_BY_LEVEL: Record<string, LevelTone> = {
  emerg: 'error',
  emergency: 'error',
  alert: 'error',
  crit: 'error',
  critical: 'error',
  fatal: 'error',
  panic: 'error',
  severe: 'error',
  err: 'error',
  error: 'error',
  eror: 'error',
  warn: 'warn',
  warning: 'warn',
  info: 'info',
  information: 'info',
  informational: 'info',
  notice: 'info',
  debug: 'debug',
  dbug: 'debug',
  trace: 'debug',
  verbose: 'debug',
  fine: 'debug',
};

export const levelTone = (level?: string): LevelTone =>
  TONE_BY_LEVEL[(level ?? '').trim().toLowerCase()] ?? 'other';

/** 纳秒时间戳（十进制字符串）→ 毫秒；不是数字返回 NaN */
export const tsNsToMs = (tsNs?: string): number => {
  if (!tsNs || !/^\d{1,20}$/.test(tsNs)) return Number.NaN;
  // 纳秒超出安全整数：去掉末六位再转数字
  return tsNs.length > 6 ? Number(tsNs.slice(0, -6)) : 0;
};

/** 纳秒时间戳 → 本地时间「年-月-日 时:分:秒.毫秒」；无法解析时原样返回 */
export const formatTsNs = (tsNs?: string): string => {
  const ms = tsNsToMs(tsNs);
  return Number.isFinite(ms)
    ? dayjs(ms).format('YYYY-MM-DD HH:mm:ss.SSS')
    : (tsNs ?? '');
};

/** 纳秒时间戳 → RFC3339（UTC，保留到纳秒）；无法解析时原样返回 */
export const tsNsToIso = (tsNs?: string): string => {
  const ms = tsNsToMs(tsNs);
  if (!Number.isFinite(ms) || !tsNs) return tsNs ?? '';
  const sub = tsNs.padStart(7, '0').slice(-6);
  return new Date(ms).toISOString().replace('Z', `${sub}Z`);
};

export interface RowField {
  /** 标准字段键或原始字段名 */
  key: string;
  value: string;
  /** 是否标准字段 */
  std: boolean;
  /** 能否用于过滤（字段名合法；时间与正文不用「字段 = 取值」过滤） */
  filterable: boolean;
}

/** 一行的全部字段：标准字段在前（按固定顺序，不含时间与正文），其余按名称排序 */
export const rowFields = (row: LogRow): RowField[] => {
  const out: RowField[] = [];
  const std = row.std ?? {};
  for (const key of STD_FIELDS) {
    if (key === 'time' || key === 'message') continue;
    const value = std[key] ?? (key === 'level' ? row.level : undefined);
    if (value) out.push({ key, value, std: true, filterable: true });
  }
  const fields = row.fields ?? {};
  for (const key of Object.keys(fields).sort()) {
    out.push({
      key,
      value: fields[key],
      std: false,
      filterable: FIELD_NAME_REGEX.test(key),
    });
  }
  return out;
};

/** 取一行里某个字段的值（先标准字段，再其余字段） */
export const rowValue = (row: LogRow, key: string): string => {
  if (key === 'level') return row.std?.level ?? row.level ?? '';
  return row.std?.[key] ?? row.fields?.[key] ?? '';
};

/** 行里的链路 ID（标准字段 trace_id，且形如十六进制 ID）；没有则为 undefined */
export const rowTraceId = (row: LogRow): string | undefined => {
  const id = row.std?.trace_id;
  return id && TRACE_ID_REGEX.test(id) ? id : undefined;
};

/** 原始文本视图里的一行：「时间 级别 正文」 */
export const rowRawText = (row: LogRow): string =>
  [formatTsNs(row.tsNs), row.level, row.message].filter(Boolean).join(' ');

export interface TextSegment {
  text: string;
  hit: boolean;
}

/** 一段文本里至多标出多少处命中（再多也只是整行都亮，没有意义） */
const MAX_HITS = 50;

/**
 * 按关键字把文本切成若干段（不区分大小写），命中的段标 hit。渲染时逐段输出文本节点，
 * 不拼 HTML。关键字为空时整段返回。
 */
export const splitByKeyword = (
  text: string,
  keyword?: string,
): TextSegment[] => {
  const needle = (keyword ?? '').toLowerCase();
  if (!needle || !text) return [{ text, hit: false }];
  const haystack = text.toLowerCase();
  // 大小写折叠后长度变了（个别字符）就不高亮，免得下标错位
  if (haystack.length !== text.length) return [{ text, hit: false }];
  const out: TextSegment[] = [];
  let from = 0;
  let hits = 0;
  while (hits < MAX_HITS) {
    const at = haystack.indexOf(needle, from);
    if (at < 0) break;
    if (at > from) out.push({ text: text.slice(from, at), hit: false });
    out.push({ text: text.slice(at, at + needle.length), hit: true });
    from = at + needle.length;
    hits += 1;
  }
  if (from < text.length) out.push({ text: text.slice(from), hit: false });
  return out;
};

/** 把新到的行接在已有的行后面，按行标识去重；keep 给出时只保留最后 keep 行 */
export const appendRows = (
  existing: readonly LogRow[],
  incoming: readonly LogRow[],
  keep?: number,
): LogRow[] => {
  if (incoming.length === 0) return existing as LogRow[];
  const seen = new Set(existing.map((row) => row.id));
  const out = [...existing];
  for (const row of incoming) {
    if (seen.has(row.id)) continue;
    seen.add(row.id);
    out.push(row);
  }
  return keep !== undefined && out.length > keep
    ? out.slice(out.length - keep)
    : out;
};

/** 多页结果摊平成一个行数组，按行标识去重（保留先出现的） */
export const flattenPages = (
  pages: readonly { rows?: LogRow[] }[] | undefined,
): LogRow[] => {
  const seen = new Set<string>();
  const out: LogRow[] = [];
  for (const page of pages ?? []) {
    for (const row of page.rows ?? []) {
      if (seen.has(row.id)) continue;
      seen.add(row.id);
      out.push(row);
    }
  }
  return out;
};
