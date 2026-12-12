/**
 * 日志检索的时间范围：相对（最近 N 分钟，提交查询时按当时的时刻换算）或绝对（起止 Unix 毫秒）。
 * 这里只有换算与校验，不碰界面。
 */
import { FALLBACK_RANGE_MINUTES } from '@/features/telemetry/util';

export type LogTimeRange =
  | { kind: 'relative'; minutes: number }
  | { kind: 'absolute'; fromMs: number; toMs: number };

/** 快捷项（分钟） */
export const RANGE_PRESETS: readonly number[] = [
  5, 15, 30, 60, 180, 360, 720, 1440, 2880, 10080,
];

/** 相对范围的上限（分钟）= 数据源 max_range_hours 的上限 8760 小时 */
export const MAX_RELATIVE_MINUTES = 8760 * 60;

const MINUTE_MS = 60_000;
const HOUR_MS = 3_600_000;

export const isValidRelativeMinutes = (minutes: number): boolean =>
  Number.isInteger(minutes) && minutes >= 1 && minutes <= MAX_RELATIVE_MINUTES;

export const isValidAbsolute = (fromMs: number, toMs: number): boolean =>
  Number.isSafeInteger(fromMs) &&
  Number.isSafeInteger(toMs) &&
  fromMs > 0 &&
  toMs > fromMs;

/** 缺省范围：取设置里的 default_range_minutes，取不到用 15 分钟 */
export const defaultRange = (defaultMinutes?: number): LogTimeRange => ({
  kind: 'relative',
  minutes:
    defaultMinutes !== undefined && isValidRelativeMinutes(defaultMinutes)
      ? defaultMinutes
      : FALLBACK_RANGE_MINUTES,
});

/** 范围 → 起止毫秒；相对范围以 nowMs 为终点 */
export const resolveRange = (
  range: LogTimeRange,
  nowMs: number,
): { fromMs: number; toMs: number } =>
  range.kind === 'absolute'
    ? { fromMs: range.fromMs, toMs: range.toMs }
    : { fromMs: nowMs - range.minutes * MINUTE_MS, toMs: nowMs };

/** 范围的跨度（毫秒） */
export const rangeSpanMs = (range: LogTimeRange): number =>
  range.kind === 'absolute'
    ? range.toMs - range.fromMs
    : range.minutes * MINUTE_MS;

/** 跨度是否超过数据源的 max_range_hours（未给上限时不限制） */
export const exceedsMaxRange = (
  range: LogTimeRange,
  maxRangeHours?: number,
): boolean =>
  !!maxRangeHours &&
  maxRangeHours > 0 &&
  rangeSpanMs(range) > maxRangeHours * HOUR_MS;

/**
 * 下拉里的快捷项：固定的快捷项加上当前值与缺省值（设置里可能配了不在快捷项里的分钟数），升序去重；
 * 超过数据源上限的标成 disabled。
 */
export const presetOptions = (
  maxRangeHours: number | undefined,
  extras: readonly (number | undefined)[],
): { minutes: number; disabled: boolean }[] => {
  const all = new Set<number>(RANGE_PRESETS);
  for (const extra of extras) {
    if (extra !== undefined && isValidRelativeMinutes(extra)) all.add(extra);
  }
  return [...all]
    .sort((a, b) => a - b)
    .map((minutes) => ({
      minutes,
      disabled: exceedsMaxRange({ kind: 'relative', minutes }, maxRangeHours),
    }));
};

/** 分钟数 → 最大的整除单位（展示「最近 N 分钟 / 小时 / 天」用） */
export const splitMinutes = (
  minutes: number,
): { value: number; unit: 'minute' | 'hour' | 'day' } => {
  if (minutes % 1440 === 0) return { value: minutes / 1440, unit: 'day' };
  if (minutes % 60 === 0) return { value: minutes / 60, unit: 'hour' };
  return { value: minutes, unit: 'minute' };
};

/** 小时数 → 最大的整除单位（展示数据源的时间跨度上限用） */
export const splitHours = (
  hours: number,
): { value: number; unit: 'hour' | 'day' } =>
  hours % 24 === 0
    ? { value: hours / 24, unit: 'day' }
    : { value: hours, unit: 'hour' };
