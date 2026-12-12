/**
 * 纳秒字符串的换算与格式化。后端的 int64（Unix 纳秒、纳秒时长）以十进制字符串返回：Unix 纳秒约 1.7e18，
 * 超出 JS 安全整数（9e15），不能直接 Number()。这里先用 BigInt 做减法 / 整除，降到安全范围后再转成 number：
 * - 时间点：整除到毫秒（1.7e12）再转；
 * - 链路内的偏移与耗时：相对链路起点的差值，超过安全整数（约 104 天）时夹紧。
 */
import dayjs from 'dayjs';

const NS_PER_MS = 1_000_000n;
const MAX_SAFE = BigInt(Number.MAX_SAFE_INTEGER);

/** 十进制纳秒字符串 → BigInt；空或不是非负整数时为 undefined */
export const parseNs = (value?: string | null): bigint | undefined =>
  value && /^\d{1,30}$/.test(value) ? BigInt(value) : undefined;

/** BigInt → number，夹紧到 [0, MAX_SAFE_INTEGER] */
export const clampToNumber = (value: bigint): number => {
  if (value <= 0n) return 0;
  return Number(value > MAX_SAFE ? MAX_SAFE : value);
};

/** Unix 纳秒字符串 → Unix 毫秒（向下取整）；非法为 undefined */
export const nsToMs = (value?: string | null): number | undefined => {
  const ns = parseNs(value);
  return ns === undefined ? undefined : clampToNumber(ns / NS_PER_MS);
};

/** 纳秒时长字符串 → number 纳秒（非法按 0，过大夹紧） */
export const durationNsOf = (value?: string | null): number => {
  const ns = parseNs(value);
  return ns === undefined ? 0 : clampToNumber(ns);
};

/** 去掉小数末尾的 0：1.50 → 1.5，2.00 → 2 */
const trim = (value: number, digits: number): string =>
  digits > 0 ? value.toFixed(digits).replace(/\.?0+$/, '') : value.toFixed(0);

/** 三位有效数字左右：≥100 不带小数，≥10 一位，其余两位 */
const compact = (value: number): string =>
  trim(value, value >= 100 ? 0 : value >= 10 ? 1 : 2);

/** 纳秒时长 → 易读文本：850ns / 12.3µs / 4.56ms / 1.2s / 2m 5s / 1h 3m */
export const formatDuration = (ns: number): string => {
  if (!Number.isFinite(ns) || ns <= 0) return '0';
  if (ns < 1e3) return `${Math.round(ns)}ns`;
  if (ns < 1e6) return `${compact(ns / 1e3)}µs`;
  if (ns < 1e9) return `${compact(ns / 1e6)}ms`;
  if (ns < 60e9) return `${compact(ns / 1e9)}s`;
  const seconds = Math.floor(ns / 1e9);
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
  return `${Math.floor(seconds / 3600)}h ${Math.floor((seconds % 3600) / 60)}m`;
};

/** Unix 纳秒字符串 → 本地时间（到毫秒）；非法为空串 */
export const formatNsTime = (value?: string | null): string => {
  const ms = nsToMs(value);
  return ms === undefined ? '' : dayjs(ms).format('YYYY-MM-DD HH:mm:ss.SSS');
};

export type DurationUnit = 'us' | 'ms' | 's';
export const DURATION_UNITS: readonly DurationUnit[] = ['us', 'ms', 's'];
const UNIT_TO_MS: Record<DurationUnit, number> = { us: 0.001, ms: 1, s: 1000 };

/**
 * 「数值 + 单位」→ 毫秒（接口的耗时条件是整数毫秒）。下限向下取整、上限向上取整，取整只会放宽条件，
 * 不会把本该命中的链路排除掉；非法或非正为 undefined。
 */
export const durationToMs = (
  value: number | undefined,
  unit: DurationUnit,
  round: 'floor' | 'ceil',
): number | undefined => {
  if (value === undefined || !Number.isFinite(value) || value <= 0)
    return undefined;
  const ms = value * UNIT_TO_MS[unit];
  // 乘 0.001 的浮点误差（如 3000 * 0.001 = 3.0000000000000004）先抹掉再取整
  const fixed = Number(ms.toFixed(6));
  const out = round === 'floor' ? Math.floor(fixed) : Math.ceil(fixed);
  return out > 0 && Number.isSafeInteger(out) ? out : undefined;
};
