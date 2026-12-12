/**
 * 自身耗时：span 的耗时减去被子 span 覆盖的时间，再按服务汇总。
 * 子 span 可能并行（区间重叠）也可能越界（异步调用在父 span 结束后才完成、时钟偏差）：
 * 先把每个子区间裁到父 span 的 [start, end] 之内，再求并集长度，重叠的部分只算一次。
 */
import type { TraceModel } from './tree';

export type Interval = readonly [start: number, end: number];

/** 区间并集的总长度（区间先裁到 [lo, hi]） */
export const coveredLength = (
  intervals: readonly Interval[],
  lo: number,
  hi: number,
): number => {
  const clipped = intervals
    .map(([start, end]) => [Math.max(lo, start), Math.min(hi, end)] as const)
    .filter(([start, end]) => end > start)
    .sort((a, b) => a[0] - b[0]);
  let total = 0;
  let cursor = lo;
  for (const [start, end] of clipped) {
    if (end <= cursor) continue;
    total += end - Math.max(start, cursor);
    cursor = end;
  }
  return total;
};

/** 一个 span 的自身耗时 */
export const selfDuration = (
  start: number,
  duration: number,
  children: readonly Interval[],
): number =>
  Math.max(0, duration - coveredLength(children, start, start + duration));

export interface ServiceSelfTime {
  service: string;
  /** 自身耗时合计（纳秒） */
  self: number;
  spanCount: number;
  /** 占全部自身耗时的比例（0–1） */
  ratio: number;
}

/** 各服务的自身耗时，按耗时降序 */
export const serviceSelfTimes = (model: TraceModel): ServiceSelfTime[] => {
  const { nodes } = model;
  const childIntervals: Interval[][] = nodes.map(() => []);
  for (const node of nodes) {
    if (node.parent >= 0)
      childIntervals[node.parent].push([
        node.start,
        node.start + node.duration,
      ]);
  }
  const byService = new Map<string, { self: number; spanCount: number }>();
  let total = 0;
  for (const node of nodes) {
    const self = selfDuration(
      node.start,
      node.duration,
      childIntervals[node.index],
    );
    const service = node.span.service ?? '';
    const entry = byService.get(service) ?? { self: 0, spanCount: 0 };
    entry.self += self;
    entry.spanCount++;
    byService.set(service, entry);
    total += self;
  }
  return [...byService.entries()]
    .map(([service, entry]) => ({
      service,
      ...entry,
      ratio: total > 0 ? entry.self / total : 0,
    }))
    .sort((a, b) => b.self - a.self || a.service.localeCompare(b.service));
};
