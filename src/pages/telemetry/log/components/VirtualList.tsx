/**
 * 轻量的窗口化列表：只渲染视口附近的行，行高按实测（展开、换行后高度不一），没测过的行用估计值。
 * 不引第三方库。一万行以内：每次行数变化重算一遍前缀和（O(n)），滚动时二分找起止行。
 *
 * - 行高由 ResizeObserver 实测并记在按 key 索引的表里；视口上方的行高度变了，同步修正 scrollTop，画面不跳；
 * - 头部的行被移除 / 插入（实时追踪裁掉旧行）时按视口顶部那一行锚定，同步修正 scrollTop，画面不跳；
 * - followEnd：行数增加时自动滚到底（实时追踪）；用户往上滚就暂停跟随，滚回底部恢复；
 * - onReachEnd：滚到接近底部时回调（滚动触底加载）。
 */
import { createStyles } from 'antd-style';
import type React from 'react';
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

const useStyles = createStyles(({ css }) => ({
  viewport: css`
    position: relative;
    overflow: auto;
    overflow-anchor: none;
  `,
  window: css`
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
  `,
}));

/** 视口上下各多渲染多少像素 */
const OVERSCAN_PX = 600;
/** 距底部多近算触底 */
const END_SLACK_PX = 240;
/** 距底部多近算「在底部」（跟随用） */
const FOLLOW_SLACK_PX = 32;

export interface VirtualListProps<T> {
  items: readonly T[];
  getKey: (item: T) => string;
  /** 没测过的行的估计高度（像素） */
  estimateHeight: number;
  renderItem: (item: T, index: number) => React.ReactNode;
  className?: string;
  /** 列表末尾之后的内容（加载更多、到头提示），随列表一起滚动 */
  footer?: React.ReactNode;
  /** 行数增加时自动滚到底 */
  followEnd?: boolean;
  onReachEnd?: () => void;
}

/** 第一个满足 offsets[i + 1] > y 的 i（y 落在哪一行） */
const rowAt = (offsets: Float64Array, count: number, y: number): number => {
  let low = 0;
  let high = count - 1;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (offsets[mid + 1] > y) high = mid;
    else low = mid + 1;
  }
  return Math.max(0, low);
};

export const VirtualList = <T,>({
  items,
  getKey,
  estimateHeight,
  renderItem,
  className,
  footer,
  followEnd = false,
  onReachEnd,
}: VirtualListProps<T>): React.ReactElement => {
  const { styles, cx } = useStyles();
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const heights = useRef(new Map<string, number>());
  // 行高表变了就加一，触发重算偏移
  const [measured, setMeasured] = useState(0);
  const [scroll, setScroll] = useState({ top: 0, height: 0 });
  const following = useRef(true);

  const count = items.length;
  // measured 是行高表的版本号：行高变了要重算
  const offsets = useMemo(() => {
    const out = new Float64Array(count + 1);
    for (let i = 0; i < count; i += 1) {
      out[i + 1] =
        out[i] + (heights.current.get(getKey(items[i])) ?? estimateHeight);
    }
    return out;
  }, [items, count, getKey, estimateHeight, measured]);
  const total = offsets[count];

  const start =
    count === 0 ? 0 : rowAt(offsets, count, scroll.top - OVERSCAN_PX);
  const end =
    count === 0
      ? 0
      : Math.min(
          count,
          rowAt(offsets, count, scroll.top + scroll.height + OVERSCAN_PX) + 1,
        );

  const latest = useRef({ offsets, items, getKey, onReachEnd, total });
  latest.current = { offsets, items, getKey, onReachEnd, total };

  const syncScroll = useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    setScroll((prev) =>
      prev.top === el.scrollTop && prev.height === el.clientHeight
        ? prev
        : { top: el.scrollTop, height: el.clientHeight },
    );
    const gap = el.scrollHeight - el.scrollTop - el.clientHeight;
    following.current = gap <= FOLLOW_SLACK_PX;
    if (gap <= END_SLACK_PX) latest.current.onReachEnd?.();
  }, []);

  // 视口尺寸变化（窗口缩放、侧栏开合）
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const observer = new ResizeObserver(syncScroll);
    observer.observe(el);
    return () => observer.disconnect();
  }, [syncScroll]);

  // 行高实测：一个 ResizeObserver 看住当前渲染的全部行
  const rowObserver = useRef<ResizeObserver | null>(null);
  const pendingFrame = useRef(0);
  if (!rowObserver.current && typeof ResizeObserver !== 'undefined') {
    rowObserver.current = new ResizeObserver((entries) => {
      const el = viewportRef.current;
      let changed = false;
      let shift = 0;
      for (const entry of entries) {
        const node = entry.target as HTMLElement;
        const key = node.dataset.key;
        // 已卸载的行（display 变化等）量出来是 0，不记
        if (key === undefined || !node.isConnected) continue;
        const height = node.offsetHeight;
        if (height === 0) continue;
        const known = heights.current.get(key);
        if (known === height) continue;
        heights.current.set(key, height);
        changed = true;
        // 这一行在视口上方：它长高 / 变矮多少，滚动位置就跟着挪多少
        const index = Number(node.dataset.index);
        const { offsets: current } = latest.current;
        if (el && index < current.length - 1) {
          const bottom = current[index] + (known ?? estimateHeight);
          if (bottom <= el.scrollTop)
            shift += height - (known ?? estimateHeight);
        }
      }
      if (shift !== 0 && el) el.scrollTop += shift;
      if (changed && !pendingFrame.current) {
        pendingFrame.current = requestAnimationFrame(() => {
          pendingFrame.current = 0;
          setMeasured((value) => value + 1);
        });
      }
    });
  }
  useEffect(
    () => () => {
      rowObserver.current?.disconnect();
      if (pendingFrame.current) cancelAnimationFrame(pendingFrame.current);
    },
    [],
  );
  // 行挂载时开始观察，卸载时停止（ref 回调返回清理函数）
  const observeRow = useCallback((node: HTMLDivElement | null) => {
    if (!node) return undefined;
    rowObserver.current?.observe(node);
    return () => rowObserver.current?.unobserve(node);
  }, []);

  // 行被移出列表后，行高表里对应的记录也清掉（只在表明显大于行数时做一次）
  useEffect(() => {
    if (heights.current.size <= count + 2000) return;
    const alive = new Set(items.map(getKey));
    for (const key of heights.current.keys()) {
      if (!alive.has(key)) heights.current.delete(key);
    }
  }, [items, count, getKey]);

  // 头部的行变了（实时追踪裁掉旧行、往前插入）：没在跟随时按视口顶部那一行锚定，滚动位置不跳
  const previous = useRef<{
    items: readonly T[];
    offsets: Float64Array;
    getKey: (item: T) => string;
  } | null>(null);
  useLayoutEffect(() => {
    const prev = previous.current;
    previous.current = { items, offsets, getKey };
    const el = viewportRef.current;
    if (!el || !prev || prev.items === items) return;
    if (followEnd && following.current) return;
    const prevCount = prev.items.length;
    if (prevCount === 0 || count === 0) return;
    if (prev.getKey(prev.items[0]) === getKey(items[0])) return;
    const top = el.scrollTop;
    const index = rowAt(prev.offsets, prevCount, top);
    const key = prev.getKey(prev.items[index]);
    const delta = top - prev.offsets[index];
    let next = -1;
    for (let i = 0; i < count; i += 1) {
      if (getKey(items[i]) === key) {
        next = i;
        break;
      }
    }
    // 锚定的那一行也被裁掉了：留在原位（通常是顶部）
    if (next < 0) return;
    const wanted = offsets[next] + delta;
    if (Math.abs(wanted - top) < 1) return;
    el.scrollTop = wanted;
    syncScroll();
  }, [items, offsets, count, getKey, followEnd, syncScroll]);

  // 跟随到底：行数或总高度变化后，如果之前就在底部，继续贴底
  useLayoutEffect(() => {
    const el = viewportRef.current;
    if (!el || !followEnd || !following.current) return;
    el.scrollTop = el.scrollHeight;
  }, [followEnd, count, total]);

  // 打开跟随时先回到底部
  useEffect(() => {
    if (followEnd) following.current = true;
  }, [followEnd]);

  // 内容不足一屏时也要能触发「触底」
  useEffect(() => {
    syncScroll();
  }, [syncScroll, count, total]);

  const rendered: React.ReactNode[] = [];
  for (let index = start; index < end; index += 1) {
    const item = items[index];
    const key = getKey(item);
    rendered.push(
      <div key={key} ref={observeRow} data-key={key} data-index={index}>
        {renderItem(item, index)}
      </div>,
    );
  }

  return (
    <div
      ref={viewportRef}
      className={cx(styles.viewport, className)}
      onScroll={syncScroll}
    >
      <div style={{ height: total }} />
      <div
        className={styles.window}
        style={{ transform: `translateY(${offsets[start] ?? 0}px)` }}
      >
        {rendered}
      </div>
      {footer}
    </div>
  );
};
