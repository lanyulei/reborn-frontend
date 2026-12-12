import { describe, expect, it } from 'vitest';
import type { TraceSpan } from '@/services/telemetry/typings';
import { coveredLength, selfDuration, serviceSelfTimes } from './selfTime';
import {
  ancestorsOf,
  buildTraceModel,
  collapsibleNodes,
  matchSpans,
  visibleRows,
} from './tree';

const BASE = 1765500000000000000n;
const span = (
  spanId: string,
  parentSpanId: string,
  startOffset: number,
  duration: number,
  extra: Partial<TraceSpan> = {},
): TraceSpan => ({
  spanId,
  parentSpanId,
  service: 'api',
  operation: spanId,
  startNs: String(BASE + BigInt(startOffset)),
  durationNs: String(duration),
  ...extra,
});

// root(0-100) ├ a(10-40) ─ a1(15-20, error)
//             └ b(50-90, db)
const SPANS = [
  span('b', 'root', 50, 40, { service: 'db' }),
  span('a1', 'a', 15, 5, { error: true }),
  span('root', '', 0, 100),
  span('a', 'root', 10, 30),
];
const ids = (model: ReturnType<typeof buildTraceModel>, rows: number[]) =>
  rows.map((row) => model.nodes[row].span.spanId);

describe('buildTraceModel', () => {
  it('orders spans depth-first by start time with offsets relative to the trace start', () => {
    const model = buildTraceModel(SPANS);
    expect(model.nodes.map((node) => node.span.spanId)).toEqual([
      'root',
      'a',
      'a1',
      'b',
    ]);
    expect(model.nodes.map((node) => node.depth)).toEqual([0, 1, 2, 1]);
    expect(model.nodes.map((node) => node.start)).toEqual([0, 10, 15, 50]);
    expect(model.nodes.map((node) => node.end)).toEqual([4, 3, 3, 4]);
    expect(model.nodes.map((node) => node.childCount)).toEqual([2, 1, 0, 0]);
    expect(model.startNs).toBe(BASE);
    expect(model.duration).toBe(100);
    expect(model.services).toEqual(['api', 'db']);
    expect(model.errorCount).toBe(1);
    expect(model.orphanCount).toBe(0);
  });

  it('shows spans whose parent is missing as marked roots', () => {
    const model = buildTraceModel([
      span('x', 'hidden', 20, 10),
      span('root', '', 0, 100),
    ]);
    expect(model.nodes.map((node) => node.span.spanId)).toEqual(['root', 'x']);
    expect(model.nodes[1]).toMatchObject({
      depth: 0,
      parent: -1,
      orphan: true,
    });
    expect(model.nodes[0].orphan).toBe(false);
    expect(model.orphanCount).toBe(1);
  });

  it('keeps every span when parents form a cycle or point at themselves', () => {
    const model = buildTraceModel([
      span('p', 'q', 0, 10),
      span('q', 'p', 1, 5),
      span('self', 'self', 2, 1),
    ]);
    expect(model.nodes).toHaveLength(3);
    expect(model.nodes.filter((node) => node.depth === 0)).toHaveLength(2);
  });

  it('handles a 5000-deep chain without recursion', () => {
    const chain = Array.from({ length: 5000 }, (_, i) =>
      span(`s${i}`, i === 0 ? '' : `s${i - 1}`, i, 5000 - i),
    );
    const model = buildTraceModel(chain);
    expect(model.nodes[4999].depth).toBe(4999);
    expect(model.nodes[0].end).toBe(5000);
  });
});

describe('visibleRows', () => {
  const model = buildTraceModel(SPANS);

  it('skips the subtree of collapsed nodes', () => {
    expect(ids(model, visibleRows(model, new Set()))).toEqual([
      'root',
      'a',
      'a1',
      'b',
    ]);
    expect(ids(model, visibleRows(model, new Set([1])))).toEqual([
      'root',
      'a',
      'b',
    ]);
    expect(
      ids(model, visibleRows(model, new Set(collapsibleNodes(model)))),
    ).toEqual(['root']);
  });

  it('keeps only error spans and their ancestors in errors-only mode', () => {
    expect(ids(model, visibleRows(model, new Set(), true))).toEqual([
      'root',
      'a',
      'a1',
    ]);
  });

  it('finds spans by service or operation and lists ancestors to expand', () => {
    expect(ids(model, matchSpans(model, 'DB'))).toEqual(['b']);
    expect(ids(model, matchSpans(model, 'a1'))).toEqual(['a1']);
    expect(matchSpans(model, '  ')).toEqual([]);
    expect(ancestorsOf(model, 2)).toEqual([1, 0]);
  });
});

describe('self time', () => {
  it('counts overlapping children once and clips children that overrun the parent', () => {
    // 并行：10-40 与 30-60 重叠 → 覆盖 50
    expect(
      coveredLength(
        [
          [10, 40],
          [30, 60],
        ],
        0,
        100,
      ),
    ).toBe(50);
    // 越界：子 span 80-150 只算 80-100；完全在外面的不算
    expect(
      selfDuration(0, 100, [
        [80, 150],
        [120, 130],
        [-20, 10],
      ]),
    ).toBe(70);
    // 子 span 盖住整个父 span
    expect(
      selfDuration(0, 100, [
        [0, 60],
        [50, 100],
      ]),
    ).toBe(0);
    expect(selfDuration(0, 100, [])).toBe(100);
  });

  it('sums self time per service, largest first', () => {
    const result = serviceSelfTimes(buildTraceModel(SPANS));
    // root 自身 100-30-40=30，a 自身 30-5=25，a1 5 → api 60；db 40
    expect(result).toEqual([
      { service: 'api', self: 60, spanCount: 3, ratio: 0.6 },
      { service: 'db', self: 40, spanCount: 1, ratio: 0.4 },
    ]);
  });
});
