/** 资源拓扑（TopologyPanel）的几何：尺寸 / 缩放常量、文本估宽截断、贝塞尔与视口类型。 */

/** 画布最小高度（px）；实际高度随视口（挂载时取值） */
export const MIN_HEIGHT = 520;
/** 卡片节点 / 中心节点尺寸，列间距（容纳关系标签）与行间距 */
export const CARD_W = 212;
export const CARD_H = 46;
export const CENTER_W = 236;
export const CENTER_H = 60;
export const GAP_X = 112;
export const GAP_Y = 10;
/** 内容边界外的留白 */
export const PADDING = 36;
/** 缩放范围（px / 单位）；适应画布时不放大超过 1 */
export const K_MIN = 0.25;
export const K_MAX = 2;
/** 关系数不超过该值时边标签常显，否则仅悬停高亮时显示 */
export const LABEL_ALWAYS_MAX = 8;

/** 估宽（CJK 全宽 / 其余近似 0.58em），用于 SVG 文本截断 */
export const textWidth = (s: string, fs: number) => {
  let w = 0;
  for (const ch of s) w += ch.charCodeAt(0) > 0x2e7f ? fs : fs * 0.58;
  return w;
};
/** 按估宽截断：超出 maxW 时保留前缀 + 省略号 */
export const fitLabel = (s: string, maxW: number, fs: number) => {
  if (textWidth(s, fs) <= maxW) return s;
  let out = '';
  let w = 0;
  for (const ch of s) {
    const cw = ch.charCodeAt(0) > 0x2e7f ? fs : fs * 0.58;
    if (w + cw + fs > maxW) break;
    out += ch;
    w += cw;
  }
  return `${out}…`;
};

export const clamp = (v: number, lo: number, hi: number) =>
  Math.max(lo, Math.min(hi, v));

/** 三次贝塞尔在 t 处的分量值 */
export const bezierAt = (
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

export type HoverTarget = { kind: 'node' | 'edge'; id: string };
export type Point = { x: number; y: number };
/** 视口：中心点（图坐标）+ 缩放（px / 单位） */
export type View = { cx: number; cy: number; k: number };

export const halfSize = (depth: number) =>
  depth === 0
    ? { w: CENTER_W / 2, h: CENTER_H / 2 }
    : { w: CARD_W / 2, h: CARD_H / 2 };
