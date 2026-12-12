/**
 * 链路详情的视图状态（纯 UI 状态）：成树只在 span 列表变化时做一次；折叠、只看错误、搜索、选中都只是
 * 在结果上取可见行。定位（搜索跳转）时先展开目标的祖先，再让瀑布图滚到它。
 */
import { useCallback, useMemo, useState } from 'react';
import type { TraceSpan } from '@/services/telemetry/typings';
import {
  ancestorsOf,
  buildTraceModel,
  collapsibleNodes,
  matchSpans,
  visibleRows,
} from '../lib/tree';

const NONE: ReadonlySet<number> = new Set();

export const useTraceView = (spans: readonly TraceSpan[]) => {
  const model = useMemo(() => buildTraceModel(spans), [spans]);
  const [collapsed, setCollapsed] = useState<ReadonlySet<number>>(NONE);
  const [errorsOnly, setErrorsOnly] = useState(false);
  const [keyword, setKeywordState] = useState('');
  /** 当前定位到第几个匹配；-1 = 还没定位 */
  const [cursor, setCursor] = useState(-1);
  const [selected, setSelected] = useState<number>();
  /** 让瀑布图滚到某一行；seq 每次递增，同一行可以重复定位 */
  const [focus, setFocus] = useState<{ index: number; seq: number }>();

  const rows = useMemo(
    () => visibleRows(model, collapsed, errorsOnly),
    [model, collapsed, errorsOnly],
  );
  const matches = useMemo(() => matchSpans(model, keyword), [model, keyword]);
  const matchSet = useMemo(() => new Set(matches), [matches]);

  const toggle = useCallback((index: number) => {
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (!next.delete(index)) next.add(index);
      return next;
    });
  }, []);

  const reveal = useCallback(
    (index: number) => {
      const ancestors = ancestorsOf(model, index);
      setCollapsed((prev) => {
        if (!ancestors.some((ancestor) => prev.has(ancestor))) return prev;
        const next = new Set(prev);
        for (const ancestor of ancestors) next.delete(ancestor);
        return next;
      });
      // 只看错误时目标不在可见行里：退出该模式
      if (!model.nodes[index]?.errorInSubtree) setErrorsOnly(false);
      setSelected(index);
      setFocus((prev) => ({ index, seq: (prev?.seq ?? 0) + 1 }));
    },
    [model],
  );

  const setKeyword = (next: string) => {
    setKeywordState(next);
    setCursor(-1);
  };

  /** 跳到下一个（1）/ 上一个（-1）匹配，首尾相接 */
  const jump = (delta: 1 | -1) => {
    if (matches.length === 0) return;
    const next =
      cursor < 0
        ? delta > 0
          ? 0
          : matches.length - 1
        : (cursor + delta + matches.length) % matches.length;
    setCursor(next);
    reveal(matches[next]);
  };

  return {
    model,
    rows,
    collapsed,
    errorsOnly,
    setErrorsOnly,
    keyword,
    setKeyword,
    matches,
    matchSet,
    cursor,
    currentMatch: cursor >= 0 ? matches[cursor] : undefined,
    jump,
    selected,
    select: setSelected,
    focus,
    toggle,
    expandAll: () => setCollapsed(NONE),
    collapseAll: () => setCollapsed(new Set(collapsibleNodes(model))),
  };
};

export type TraceView = ReturnType<typeof useTraceView>;
