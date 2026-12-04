/** 模型关系图（ModelGraph）的布局：节点 / 关系类型、尺寸常量、文本估宽与分层排布算法。 */
import { CMDB_ANY_MODEL } from '@/features/cmdb/meta';
import type { CmdbCardinality } from '@/services/cmdb/typings';

export interface GraphModel {
  code: string;
  name: string;
  icon?: string;
  category: string;
  ciCount?: number;
  /** 1 启用 / 2 停用 */
  status?: number;
  builtin?: boolean;
}

export interface GraphRelation {
  code: string;
  forwardName: string;
  srcModel: string;
  dstModel: string;
  cardinality: CmdbCardinality;
}

export const NODE_W = 220;
export const NODE_H = 52;
/** 层间距（容纳关系标签）：左右布局 / 上下布局 */
const GAP_LR = 150;
const GAP_TB = 72;
/** 未关联网格的间距、与上方关系图的间隔（含标题） */
const GRID_GAP = 16;
const SECTION_GAP = 56;
const SECTION_HEAD = 28;
const PAD = 40;
/** 关联数不超过该值时边标签常显，否则仅悬停高亮时显示 */
export const LABEL_ALWAYS_MAX = 24;

export const CARDINALITY_TEXT: Record<CmdbCardinality, string> = {
  one_to_one: '1-1',
  one_to_many: '1-N',
  many_to_many: 'N-N',
};

export interface Pt {
  x: number;
  y: number;
}

/** 估宽（CJK 全宽 / 其余近似 0.58em），用于 SVG 文本截断 */
const charWidth = (ch: string, cjk: number) =>
  ch.charCodeAt(0) > 0x2e7f ? cjk : cjk * 0.58;
export const textWidth = (s: string, cjk = 12) => {
  let w = 0;
  for (const ch of s) w += charWidth(ch, cjk);
  return w;
};
/** 按估宽截断：超出 maxW 时保留前缀 + 省略号 */
export const truncate = (s: string, maxW: number, cjk = 12) => {
  if (textWidth(s, cjk) <= maxW) return s;
  let out = '';
  let w = 0;
  for (const ch of s) {
    const cw = charWidth(ch, cjk);
    if (w + cw + cjk > maxW) break;
    out += ch;
    w += cw;
  }
  return `${out}…`;
};

export const clamp = (v: number, lo: number, hi: number) =>
  Math.max(lo, Math.min(hi, v));

/** 三次贝塞尔在 t 处的分量值 */
const bezierAt = (
  p0: number,
  p1: number,
  p2: number,
  p3: number,
  t: number,
) => {
  const u = 1 - t;
  return (
    u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3
  );
};

export interface LaidEdge {
  rel: GraphRelation;
  d: string;
  /** 标签中心与宽度（文本已按可用宽度截断） */
  mid: Pt;
  label: string;
  labelW: number;
  /** 为破环而反向排布的边：箭头画在路径起点 */
  reversed: boolean;
}

/**
 * 布局：
 * 1. 有关联的模型：DFS 破环 → 最长路径分层（无入边的源点贴近其下游）→ 跨层边插入占位槽
 *    → 重心法往返扫描减少交叉 → 每层居中排布；分层方向 orient 可为左→右 / 上→下；
 * 2. 未关联的模型：下方网格（按分组顺序）；
 * 3. 边：相邻层间贝塞尔，经占位槽时走直线；同一节点的多条边端口沿卡片边错开。
 */
export const buildLayout = (
  models: GraphModel[],
  relations: GraphRelation[],
  groupOrder: string[] | undefined,
  orient: 'LR' | 'TB',
) => {
  const rank = new Map((groupOrder ?? []).map((g, i) => [g, i]));
  const ordered = models
    .map((m, i) => ({ m, i }))
    .sort(
      (a, b) =>
        (rank.get(a.m.category) ?? 1e9) - (rank.get(b.m.category) ?? 1e9) ||
        a.i - b.i,
    )
    .map((x) => x.m);
  const byCode = new Map(ordered.map((m) => [m.code, m]));
  const rels = relations.filter(
    (r) =>
      r.srcModel !== CMDB_ANY_MODEL &&
      r.dstModel !== CMDB_ANY_MODEL &&
      r.srcModel !== r.dstModel &&
      byCode.has(r.srcModel) &&
      byCode.has(r.dstModel),
  );
  const linkedSet = new Set(rels.flatMap((r) => [r.srcModel, r.dstModel]));
  const linked = ordered.filter((m) => linkedSet.has(m.code));
  const unlinked = ordered.filter((m) => !linkedSet.has(m.code));

  // 1) 破环（Eades 贪心排序）：反复摘掉汇点（放右）/ 源点（放左），都没有时摘
  //    出度 - 入度最大的点；排序中从右指向左的边在分层时反向，反向边数量尽量少
  const outs = new Map<string, string[]>(linked.map((m) => [m.code, []]));
  const ins = new Map<string, string[]>(linked.map((m) => [m.code, []]));
  for (const r of rels) {
    outs.get(r.srcModel)?.push(r.dstModel);
    ins.get(r.dstModel)?.push(r.srcModel);
  }
  const remaining = new Set(linked.map((m) => m.code));
  const degree = (nb: Map<string, string[]>, v: string) =>
    (nb.get(v) ?? []).filter((x) => remaining.has(x)).length;
  const left: string[] = [];
  const right: string[] = [];
  while (remaining.size) {
    let moved = true;
    while (moved) {
      moved = false;
      for (const v of [...remaining]) {
        if (degree(outs, v) === 0) {
          right.unshift(v);
          remaining.delete(v);
          moved = true;
        }
      }
      for (const v of [...remaining]) {
        if (degree(ins, v) === 0) {
          left.push(v);
          remaining.delete(v);
          moved = true;
        }
      }
    }
    let best: string | null = null;
    let bestScore = Number.NEGATIVE_INFINITY;
    for (const v of remaining) {
      const score = degree(outs, v) - degree(ins, v);
      if (score > bestScore) {
        best = v;
        bestScore = score;
      }
    }
    if (best !== null) {
      left.push(best);
      remaining.delete(best);
    }
  }
  const seq = new Map([...left, ...right].map((code, i) => [code, i]));
  /** 每条关系在图上的起 → 止端点（反向边起止对调） */
  const spans = rels.map((r) => {
    const reversed = (seq.get(r.srcModel) ?? 0) > (seq.get(r.dstModel) ?? 0);
    return {
      rel: r,
      reversed,
      a: reversed ? r.dstModel : r.srcModel,
      b: reversed ? r.srcModel : r.dstModel,
    };
  });

  // 2) 最长路径分层
  const preds = new Map<string, string[]>(linked.map((m) => [m.code, []]));
  const succs = new Map<string, string[]>(linked.map((m) => [m.code, []]));
  for (const s of spans) {
    preds.get(s.b)?.push(s.a);
    succs.get(s.a)?.push(s.b);
  }
  const layerOf = new Map<string, number>();
  const calc = (v: string): number => {
    const known = layerOf.get(v);
    if (known !== undefined) return known;
    let l = 0;
    for (const u of preds.get(v) ?? []) l = Math.max(l, calc(u) + 1);
    layerOf.set(v, l);
    return l;
  };
  for (const m of linked) calc(m.code);
  // 源点贴近下游，缩短跨层边
  for (const m of linked) {
    const ss = succs.get(m.code) ?? [];
    if (!(preds.get(m.code) ?? []).length && ss.length) {
      layerOf.set(m.code, Math.min(...ss.map((v) => layerOf.get(v) ?? 1)) - 1);
    }
  }
  const layerCount = linked.length
    ? Math.max(...linked.map((m) => layerOf.get(m.code) ?? 0)) + 1
    : 0;
  const layers: string[][] = Array.from({ length: layerCount }, () => []);
  for (const m of linked) layers[layerOf.get(m.code) ?? 0].push(m.code);

  // 3) 跨层边的占位槽（id 以 ~ 开头）+ 相邻层邻接
  const up = new Map<string, string[]>();
  const down = new Map<string, string[]>();
  const connect = (x: string, y: string) => {
    down.set(x, [...(down.get(x) ?? []), y]);
    up.set(y, [...(up.get(y) ?? []), x]);
  };
  const chains = spans.map((s) => {
    const la = layerOf.get(s.a) ?? 0;
    const lb = layerOf.get(s.b) ?? 0;
    const chain = [s.a];
    for (let l = la + 1; l < lb; l++) {
      const id = `~${s.rel.code}~${l}`;
      layers[l].push(id);
      chain.push(id);
    }
    chain.push(s.b);
    for (let i = 1; i < chain.length; i++) connect(chain[i - 1], chain[i]);
    return chain;
  });

  // 4) 重心法：按相邻层邻居的平均位置排序，往返 4 轮
  const sweep = (layer: string[], ref: string[], nb: Map<string, string[]>) => {
    const refIdx = new Map(ref.map((id, i) => [id, i]));
    const key = new Map(
      layer.map((id, i) => {
        const ns = (nb.get(id) ?? [])
          .map((n) => refIdx.get(n))
          .filter((x): x is number => x !== undefined);
        return [
          id,
          ns.length
            ? ns.reduce((p, c) => p + c, 0) / ns.length
            : (i / Math.max(1, layer.length - 1)) * Math.max(0, ref.length - 1),
        ];
      }),
    );
    const idx = new Map(layer.map((id, i) => [id, i]));
    layer.sort(
      (x, y) =>
        (key.get(x) ?? 0) - (key.get(y) ?? 0) ||
        (idx.get(x) ?? 0) - (idx.get(y) ?? 0),
    );
  };
  for (let round = 0; round < 4; round++) {
    for (let l = 1; l < layerCount; l++) sweep(layers[l], layers[l - 1], up);
    for (let l = layerCount - 2; l >= 0; l--)
      sweep(layers[l], layers[l + 1], down);
  }

  // 5) 坐标（抽象轴：main = 分层方向，cross = 层内方向；LR 时 main 为 x，TB 时为 y）
  const lr = orient === 'LR';
  const mainSize = lr ? NODE_W : NODE_H;
  const crossSize = lr ? NODE_H : NODE_W;
  const mainGap = lr ? GAP_LR : GAP_TB;
  const crossGap = lr ? 18 : 28;
  /** 跨层边在中间层占的槽宽 */
  const slotSize = lr ? 26 : 28;
  const isSlot = (id: string) => id.startsWith('~');
  /** id → main 起点、cross 中线（相对关系图块） */
  const place = new Map<string, { m: number; c: number }>();
  let lo = 0;
  let hi = 0;
  layers.forEach((layer, l) => {
    const sizes = layer.map((id) => (isSlot(id) ? slotSize : crossSize));
    const total =
      sizes.reduce((p, c) => p + c, 0) +
      crossGap * Math.max(0, layer.length - 1);
    let c = -total / 2;
    lo = Math.min(lo, c);
    hi = Math.max(hi, c + total);
    layer.forEach((id, i) => {
      place.set(id, { m: l * (mainSize + mainGap), c: c + sizes[i] / 2 });
      c += sizes[i] + crossGap;
    });
  });
  const mainLen = layerCount
    ? layerCount * mainSize + (layerCount - 1) * mainGap
    : 0;
  const linkedW = lr ? mainLen : hi - lo;
  const linkedH = lr ? hi - lo : mainLen;

  // 未关联网格
  const cols = unlinked.length
    ? Math.min(
        unlinked.length,
        linked.length
          ? clamp(Math.floor((linkedW + GRID_GAP) / (NODE_W + GRID_GAP)), 3, 6)
          : clamp(Math.ceil(Math.sqrt(unlinked.length * 1.5)), 1, 5),
      )
    : 0;
  const gridRows = cols ? Math.ceil(unlinked.length / cols) : 0;
  const gridW = cols ? cols * NODE_W + (cols - 1) * GRID_GAP : 0;
  const gridH = gridRows ? gridRows * NODE_H + (gridRows - 1) * GRID_GAP : 0;
  const innerW = Math.max(linkedW, gridW);
  const linkedX = PAD + (innerW - linkedW) / 2;
  const gridX = PAD + (innerW - gridW) / 2;
  const sectionY = PAD + linkedH + (linked.length ? SECTION_GAP : 0);
  const gridY = sectionY + SECTION_HEAD;
  const toXY = (m: number, c: number): Pt =>
    lr
      ? { x: linkedX + m, y: PAD + c - lo }
      : { x: linkedX + c - lo, y: PAD + m };

  const nodes = new Map<string, { model: GraphModel; x: number; y: number }>();
  for (const m of linked) {
    const p = place.get(m.code);
    if (!p) continue;
    const o = toXY(p.m, p.c);
    nodes.set(m.code, {
      model: m,
      x: lr ? o.x : o.x - NODE_W / 2,
      y: lr ? o.y - NODE_H / 2 : o.y,
    });
  }
  unlinked.forEach((m, i) => {
    nodes.set(m.code, {
      model: m,
      x: gridX + (i % cols) * (NODE_W + GRID_GAP),
      y: gridY + Math.floor(i / cols) * (NODE_H + GRID_GAP),
    });
  });

  // 6) 端口：同一节点同侧的多条边按对端位置排序，沿卡片边均匀错开
  const startOff = new Array<number>(spans.length).fill(0);
  const endOff = new Array<number>(spans.length).fill(0);
  const outPorts = new Map<string, { si: number; c: number }[]>();
  const inPorts = new Map<string, { si: number; c: number }[]>();
  spans.forEach((s, si) => {
    const chain = chains[si];
    const next = place.get(chain[1]);
    const prev = place.get(chain[chain.length - 2]);
    if (next)
      outPorts.set(s.a, [...(outPorts.get(s.a) ?? []), { si, c: next.c }]);
    if (prev)
      inPorts.set(s.b, [...(inPorts.get(s.b) ?? []), { si, c: prev.c }]);
  });
  const spread = (
    ports: Map<string, { si: number; c: number }[]>,
    target: number[],
  ) => {
    for (const list of ports.values()) {
      const n = list.length;
      if (n < 2) continue;
      const step = Math.min(lr ? 10 : 22, (crossSize * 0.6) / (n - 1));
      list
        .sort((x, y) => x.c - y.c || x.si - y.si)
        .forEach((p, i) => {
          target[p.si] = (i - (n - 1) / 2) * step;
        });
    }
  };
  spread(outPorts, startOff);
  spread(inPorts, endOff);

  // 7) 边几何
  const outDeg = new Map<string, number>();
  const inDeg = new Map<string, number>();
  for (const s of spans) {
    outDeg.set(s.a, (outDeg.get(s.a) ?? 0) + 1);
    inDeg.set(s.b, (inDeg.get(s.b) ?? 0) + 1);
  }
  const maxLabelW = lr ? GAP_LR - 24 : 150;
  /** 已放置的标签（中心 + 宽），用于避让 */
  const placed: { x: number; y: number; w: number }[] = [];
  const collides = (p: Pt, w: number) =>
    placed.some(
      (q) =>
        Math.abs(q.y - p.y) < 20 && Math.abs(q.x - p.x) < (q.w + w) / 2 + 4,
    );
  const edges: LaidEdge[] = [];
  spans.forEach((s, si) => {
    const chain = chains[si];
    const pa = place.get(s.a);
    const pb = place.get(s.b);
    if (!pa || !pb) return;
    // 箭头端留 3px 空隙
    const start = {
      m: pa.m + mainSize + (s.reversed ? 3 : 0),
      c: pa.c + startOff[si],
    };
    const end = { m: pb.m - (s.reversed ? 0 : 3), c: pb.c + endOff[si] };
    const o = toXY(start.m, start.c);
    let d = `M${o.x},${o.y}`;
    let cur = start;
    const label = truncate(
      `${s.rel.forwardName} · ${CARDINALITY_TEXT[s.rel.cardinality]}`,
      maxLabelW,
      11,
    );
    const labelW = textWidth(label, 11) + 16;
    /** 标签候选位（按优先级）：依次为各段曲线上的点、占位槽直线段中点 */
    const cands: Pt[] = [];
    const curveTo = (to: { m: number; c: number }, t: number) => {
      const from = cur;
      const mm = (from.m + to.m) / 2;
      const c1 = toXY(mm, from.c);
      const c2 = toXY(mm, to.c);
      const p = toXY(to.m, to.c);
      d += ` C${c1.x},${c1.y} ${c2.x},${c2.y} ${p.x},${p.y}`;
      // 标签候选位：本段曲线上首选 t，其次沿曲线换位
      for (const tt of [t, 0.5, 0.36, 0.64, 0.26, 0.74]) {
        cands.push(
          toXY(
            bezierAt(from.m, mm, mm, to.m, tt),
            bezierAt(from.c, from.c, to.c, to.c, tt),
          ),
        );
      }
    };
    // 标签偏向分叉更少的一端，避免扇形边的标签叠在出口处
    const fanOut = outDeg.get(s.a) ?? 1;
    const fanIn = inDeg.get(s.b) ?? 1;
    const t = fanIn > fanOut ? 0.36 : fanOut > fanIn ? 0.64 : 0.5;
    for (const id of chain.slice(1, -1)) {
      const p = place.get(id);
      if (!p) continue;
      curveTo({ m: p.m, c: p.c }, 0.5);
      const exit = toXY(p.m + mainSize, p.c);
      d += ` L${exit.x},${exit.y}`;
      cands.push(toXY(p.m + mainSize / 2, p.c));
      cur = { m: p.m + mainSize, c: p.c };
    }
    curveTo(end, t);
    // 取第一个不与已放置标签重叠的候选位；都重叠则用首选位
    const mid = cands.find((q) => !collides(q, labelW)) ?? cands[0];
    placed.push({ ...mid, w: labelW });
    edges.push({
      rel: s.rel,
      d,
      mid,
      label,
      labelW,
      reversed: s.reversed,
    });
  });

  return {
    nodes,
    edges,
    /** 未关联区（无则 null）：标题位置与分隔线范围 */
    section: unlinked.length
      ? {
          x: PAD,
          y: sectionY,
          w: innerW,
          count: unlinked.length,
          showHead: linked.length > 0,
        }
      : null,
    contentW: innerW + PAD * 2,
    contentH: (unlinked.length ? gridY + gridH : PAD + linkedH) + PAD,
  };
};
