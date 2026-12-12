/**
 * 直方图的纯逻辑：把接口返回的桶（只含有数据的桶）换成按色调堆叠的柱子、取纵轴上限与时间刻度、
 * 把框选的像素区间换成时间范围。
 */
import type { LogHistogramResult } from '@/services/telemetry/typings';
import { LEVEL_TONES, type LevelTone, levelTone } from './rows';

export interface HistogramBar {
  /** 桶的起始时间（毫秒） */
  ts: number;
  total: number;
  /** 各色调的数量；未带级别的行算进 other */
  tones: Record<LevelTone, number>;
}

export interface HistogramModel {
  bars: HistogramBar[];
  /** 桶宽（毫秒） */
  intervalMs: number;
  /** 横轴的范围（毫秒）：查询的时间范围，向外扩到盖住首尾的桶 */
  domain: [number, number];
  /** 纵轴上限（不小于 1） */
  max: number;
  /** 全部桶的总行数 */
  total: number;
}

const toCount = (value: string | number | undefined): number => {
  const n = Number(value ?? 0);
  return Number.isFinite(n) && n > 0 ? n : 0;
};

/** 接口结果 → 直方图模型；没有任何有效的桶时返回 undefined */
export const buildHistogram = (
  result: LogHistogramResult | undefined | null,
  fromMs: number,
  toMs: number,
): HistogramModel | undefined => {
  const intervalMs = toCount(result?.intervalMs);
  if (!result || intervalMs <= 0) return undefined;
  const bars: HistogramBar[] = [];
  for (const bucket of result.buckets ?? []) {
    const ts = Number(bucket.tsMs);
    if (!Number.isFinite(ts)) continue;
    const tones: Record<LevelTone, number> = {
      error: 0,
      warn: 0,
      info: 0,
      debug: 0,
      other: 0,
    };
    let leveled = 0;
    for (const [level, raw] of Object.entries(bucket.byLevel ?? {})) {
      const count = toCount(raw);
      tones[levelTone(level)] += count;
      leveled += count;
    }
    // total 可能大于各级别之和（没有级别的行），差额算进 other；小于时以各级别之和为准
    const total = Math.max(toCount(bucket.total), leveled);
    tones.other += total - leveled;
    if (total > 0) bars.push({ ts, total, tones });
  }
  bars.sort((a, b) => a.ts - b.ts);
  if (bars.length === 0) return undefined;
  const domain: [number, number] = [
    Math.min(fromMs, bars[0].ts),
    Math.max(toMs, bars[bars.length - 1].ts + intervalMs),
  ];
  return {
    bars,
    intervalMs,
    domain,
    max: Math.max(1, ...bars.map((bar) => bar.total)),
    total: bars.reduce((sum, bar) => sum + bar.total, 0),
  };
};

/** 纵轴上限取整到 1 / 2 / 5 × 10^n（不小于 value） */
export const niceMax = (value: number): number => {
  if (value <= 1) return 1;
  const power = 10 ** Math.floor(Math.log10(value));
  for (const step of [1, 2, 5, 10]) {
    if (step * power >= value) return step * power;
  }
  return 10 * power;
};

/** 时间 → 横坐标（像素） */
export const timeToX = (
  ts: number,
  domain: readonly [number, number],
  width: number,
): number => ((ts - domain[0]) / (domain[1] - domain[0])) * width;

/** 横坐标（像素）→ 时间（毫秒，取整并夹在范围内） */
export const xToTime = (
  x: number,
  domain: readonly [number, number],
  width: number,
): number => {
  if (width <= 0) return domain[0];
  const ratio = Math.min(1, Math.max(0, x / width));
  return Math.round(domain[0] + ratio * (domain[1] - domain[0]));
};

const TICK_STEPS = [
  1_000, 5_000, 10_000, 30_000, 60_000, 300_000, 600_000, 1_800_000, 3_600_000,
  7_200_000, 21_600_000, 43_200_000, 86_400_000, 172_800_000, 604_800_000,
  2_592_000_000,
];

/** 横轴的时间刻度：取一个整齐的步长，使刻度数不超过 count，按本地时区对齐 */
export const timeTicks = (
  domain: readonly [number, number],
  count: number,
  /** 本地时区相对 UTC 的偏移（毫秒，东区为正）；缺省取运行环境的时区 */
  offsetMs = -new Date(domain[0]).getTimezoneOffset() * 60_000,
): { ticks: number[]; step: number } => {
  const span = domain[1] - domain[0];
  if (span <= 0 || count <= 0) return { ticks: [], step: 0 };
  const step =
    TICK_STEPS.find((candidate) => span / candidate <= count) ??
    TICK_STEPS[TICK_STEPS.length - 1];
  const ticks: number[] = [];
  const first = Math.ceil((domain[0] + offsetMs) / step) * step - offsetMs;
  for (let ts = first; ts <= domain[1]; ts += step) ticks.push(ts);
  return { ticks, step };
};

/** 刻度的时间格式：步长不到一分钟带秒，不到一天只写时分，否则写月日 */
export const tickFormat = (step: number): string => {
  if (step < 60_000) return 'HH:mm:ss';
  if (step < 86_400_000) return 'HH:mm';
  return 'MM-DD';
};

/**
 * 框选的像素区间 → 时间范围。两端各对齐到所在桶的边界（桶按首个桶的起点对齐），
 * 拖动不足 minPx 像素（当成点击）或换算后跨度不足 1 秒时返回 undefined。
 */
export const brushToRange = (
  x0: number,
  x1: number,
  model: Pick<HistogramModel, 'bars' | 'domain' | 'intervalMs'>,
  width: number,
  minPx = 4,
): { fromMs: number; toMs: number } | undefined => {
  if (Math.abs(x1 - x0) < minPx || width <= 0) return undefined;
  const a = xToTime(Math.min(x0, x1), model.domain, width);
  const b = xToTime(Math.max(x0, x1), model.domain, width);
  const origin = model.bars[0]?.ts ?? model.domain[0];
  const step = model.intervalMs;
  const fromMs = Math.max(
    model.domain[0],
    origin + Math.floor((a - origin) / step) * step,
  );
  const toMs = Math.min(
    model.domain[1],
    origin + Math.ceil((b - origin) / step) * step,
  );
  return toMs - fromMs >= 1000 ? { fromMs, toMs } : undefined;
};

/** 堆叠顺序（自下而上）：其它 → 调试 → 信息 → 警告 → 错误，错误在最上面最显眼 */
export const STACK_ORDER: readonly LevelTone[] = [...LEVEL_TONES].reverse();
