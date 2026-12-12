/** 时间轴的比例尺与刻度：把 [0, duration]（纳秒）映射到 [0, 1]，刻度取 1 / 2 / 5 × 10^k 的整步长。 */

/** 不小于 raw 的最小「整」步长（1 / 2 / 5 × 10^k） */
export const niceStep = (raw: number): number => {
  if (!Number.isFinite(raw) || raw <= 0) return 1;
  const power = 10 ** Math.floor(Math.log10(raw));
  const fraction = raw / power;
  const nice = fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 5 ? 5 : 10;
  return nice * power;
};

/** 刻度位置（纳秒偏移，从 0 起，不超过 duration），至多 maxCount + 1 个 */
export const axisTicks = (duration: number, maxCount = 5): number[] => {
  if (!Number.isFinite(duration) || duration <= 0) return [0];
  const step = Math.max(1, niceStep(duration / Math.max(1, maxCount)));
  const ticks: number[] = [];
  for (let i = 0; i * step <= duration && ticks.length <= maxCount; i++)
    ticks.push(i * step);
  return ticks;
};

/** 偏移 / 时长在时间轴上的比例（0–1，越界夹紧）；duration 为 0 时都落在起点 */
export const fractionOf = (value: number, duration: number): number =>
  duration > 0 ? Math.min(1, Math.max(0, value / duration)) : 0;

/**
 * 一个 span 的条形在时间轴上的位置：left / width 都是 0–1 的比例。
 * 宽度不足 minWidth 时补到 minWidth（很短的 span 也要看得见），并保证不超出右边界。
 */
export const barGeometry = (
  start: number,
  spanDuration: number,
  duration: number,
  minWidth = 0.002,
): { left: number; width: number } => {
  const left = fractionOf(start, duration);
  const right = fractionOf(start + spanDuration, duration);
  const width = Math.max(minWidth, right - left);
  return { left: Math.min(left, 1 - width), width };
};
