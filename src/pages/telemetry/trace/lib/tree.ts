/**
 * span 成树与可见行。一条链路至多 5000 个 span，成树只做一次（详情里 useMemo），之后的折叠、
 * 只看错误、搜索都只在结果上做线性扫描：
 * - 节点按深度优先的先序排成一个数组，每个节点记子树结束位置（end，不含），折叠一棵子树 = 跳到 end；
 * - 父 span 不在返回结果里（因数据范围被隐藏、或链路被截断）的 span 作为根显示并标记 orphan；
 * - 成环、自指的数据不会丢 span：从根走不到的节点同样提升为根。
 * 时间都换成「相对链路起点的纳秒偏移」（number），见 ./nano。
 */
import type { TraceSpan } from '@/services/telemetry/typings';
import { clampToNumber, durationNsOf, parseNs } from './nano';

export interface SpanNode {
  span: TraceSpan;
  /** 在先序数组里的下标（行的稳定标识） */
  index: number;
  /** 父节点下标；根为 -1 */
  parent: number;
  depth: number;
  /** 子树结束位置（不含）：[index + 1, end) 是全部子孙 */
  end: number;
  /** 直接子节点数 */
  childCount: number;
  /** 相对链路起点的偏移（纳秒） */
  start: number;
  /** 耗时（纳秒） */
  duration: number;
  /** 带父 span ID 但父 span 不在结果里 */
  orphan: boolean;
  /** 自己或子孙里有出错的 span */
  errorInSubtree: boolean;
}

export interface TraceModel {
  /** 先序排列的全部节点 */
  nodes: SpanNode[];
  /** 链路起点（最早的 span 开始时间），Unix 纳秒 */
  startNs: bigint;
  /** 链路总耗时：最晚的 span 结束时间 − 起点（纳秒） */
  duration: number;
  /** 出现过的服务名（字典序） */
  services: string[];
  errorCount: number;
  orphanCount: number;
}

export const EMPTY_MODEL: TraceModel = {
  nodes: [],
  startNs: 0n,
  duration: 0,
  services: [],
  errorCount: 0,
  orphanCount: 0,
};

export const buildTraceModel = (spans: readonly TraceSpan[]): TraceModel => {
  const count = spans.length;
  if (count === 0) return EMPTY_MODEL;

  // 起点取最早的合法开始时间；开始时间非法的 span 按起点处理
  const starts = spans.map((span) => parseNs(span.startNs));
  let origin: bigint | undefined;
  for (const start of starts) {
    if (start !== undefined && (origin === undefined || start < origin))
      origin = start;
  }
  const startNs = origin ?? 0n;
  const offsets = starts.map((start) =>
    start === undefined ? 0 : clampToNumber(start - startNs),
  );
  const durations = spans.map((span) => durationNsOf(span.durationNs));

  // span ID → 输入下标（ID 重复时取第一个）
  const byId = new Map<string, number>();
  spans.forEach((span, i) => {
    if (span.spanId && !byId.has(span.spanId)) byId.set(span.spanId, i);
  });
  const children: number[][] = Array.from({ length: count }, () => []);
  const roots: number[] = [];
  const orphan = new Array<boolean>(count).fill(false);
  spans.forEach((span, i) => {
    const parentId = span.parentSpanId;
    const parent = parentId ? byId.get(parentId) : undefined;
    if (parent !== undefined && parent !== i) {
      children[parent].push(i);
    } else {
      roots.push(i);
      orphan[i] = Boolean(parentId) && parent === undefined;
    }
  });
  const byStart = (a: number, b: number) => offsets[a] - offsets[b] || a - b;
  for (const list of children) list.sort(byStart);
  roots.sort(byStart);

  const nodes: SpanNode[] = [];
  const visited = new Array<boolean>(count).fill(false);
  // 显式栈做先序遍历（链路可能是几千层的单链，递归会爆栈）
  const walk = (root: number) => {
    const stack: { input: number; parent: number; depth: number }[] = [
      { input: root, parent: -1, depth: 0 },
    ];
    while (stack.length > 0) {
      const { input, parent, depth } = stack.pop() as (typeof stack)[number];
      if (visited[input]) continue;
      visited[input] = true;
      const index = nodes.length;
      nodes.push({
        span: spans[input],
        index,
        parent,
        depth,
        end: index + 1,
        childCount: 0,
        start: offsets[input],
        duration: durations[input],
        orphan: parent === -1 && orphan[input],
        errorInSubtree: spans[input].error === true,
      });
      const kids = children[input];
      for (let k = kids.length - 1; k >= 0; k--)
        stack.push({ input: kids[k], parent: index, depth: depth + 1 });
    }
  };
  for (const root of roots) walk(root);
  // 成环的节点从根走不到：按输入顺序提升为根
  for (let i = 0; i < count; i++) {
    if (visited[i]) continue;
    const first = nodes.length;
    walk(i);
    nodes[first].orphan = true;
  }

  // 先序里子孙都排在后面：倒着扫一遍把 end、childCount 与 errorInSubtree 汇到父节点
  let total = 0;
  let errorCount = 0;
  let orphanCount = 0;
  const services = new Set<string>();
  for (let i = nodes.length - 1; i >= 0; i--) {
    const node = nodes[i];
    if (node.parent >= 0) {
      const parent = nodes[node.parent];
      parent.childCount++;
      if (node.end > parent.end) parent.end = node.end;
      if (node.errorInSubtree) parent.errorInSubtree = true;
    }
    total = Math.max(total, node.start + node.duration);
    if (node.span.error) errorCount++;
    if (node.orphan) orphanCount++;
    services.add(node.span.service ?? '');
  }
  return {
    nodes,
    startNs,
    duration: total,
    services: [...services].sort(),
    errorCount,
    orphanCount,
  };
};

/**
 * 当前可见的行（节点下标，先序）。collapsed 里的节点只显示自己、跳过子孙；
 * errorsOnly 时只留出错的 span 和通往它们的祖先。
 */
export const visibleRows = (
  model: TraceModel,
  collapsed: ReadonlySet<number>,
  errorsOnly = false,
): number[] => {
  const rows: number[] = [];
  const { nodes } = model;
  let i = 0;
  while (i < nodes.length) {
    const node = nodes[i];
    if (errorsOnly && !node.errorInSubtree) {
      i = node.end;
      continue;
    }
    rows.push(i);
    i = collapsed.has(i) ? node.end : i + 1;
  }
  return rows;
};

/** 有子节点的全部节点（「折叠全部」用） */
export const collapsibleNodes = (model: TraceModel): number[] =>
  model.nodes.filter((node) => node.childCount > 0).map((node) => node.index);

/** 服务名或操作名包含关键字（不分大小写）的节点下标；关键字为空返回空数组 */
export const matchSpans = (model: TraceModel, keyword: string): number[] => {
  const needle = keyword.trim().toLowerCase();
  if (!needle) return [];
  const out: number[] = [];
  for (const node of model.nodes) {
    const { service, operation } = node.span;
    if (
      service?.toLowerCase().includes(needle) ||
      operation?.toLowerCase().includes(needle)
    )
      out.push(node.index);
  }
  return out;
};

/** 节点的全部祖先下标（定位到被折叠的 span 时要先展开它们） */
export const ancestorsOf = (model: TraceModel, index: number): number[] => {
  const out: number[] = [];
  let parent = model.nodes[index]?.parent ?? -1;
  while (parent >= 0) {
    out.push(parent);
    parent = model.nodes[parent].parent;
  }
  return out;
};
