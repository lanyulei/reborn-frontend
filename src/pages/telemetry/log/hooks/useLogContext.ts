/**
 * 一行日志的上下文：同一来源里它前后的若干行。双向的 useInfiniteQuery——首页以目标行为中心各取一段，
 * 之后以已加载的首行 / 末行为新的定位行，继续向前 / 向后取。
 */
import { useInfiniteQuery } from '@umijs/max';
import { useMemo } from 'react';
import { getLogContext } from '@/services/telemetry/log';
import type { LogContextResult, LogRow } from '@/services/telemetry/typings';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { flattenPages } from '../lib/rows';

/** 首次打开时前后各取多少行 */
export const CONTEXT_INITIAL = 20;
/** 继续加载时每次取多少行（接口上限 100） */
export const CONTEXT_STEP = 50;

interface ContextParam {
  /** 定位行 */
  contextKey: string;
  tsNs: string;
  id: string;
  before: number;
  after: number;
}

/** 这一页里定位行之前 / 之后各有多少行 */
const around = (page: LogContextResult, param: ContextParam) => {
  const rows = page.rows ?? [];
  const at = rows.findIndex((row) => row.id === param.id);
  // 结果里没有定位行（只向一侧取时后端可能不带它）：整页都算在所取的那一侧
  if (at < 0) {
    return param.after > 0
      ? { before: 0, after: rows.length }
      : { before: rows.length, after: 0 };
  }
  return { before: at, after: rows.length - at - 1 };
};

export const useLogContext = (
  datasourceId: string | undefined,
  anchor: LogRow | undefined,
  unmask: boolean,
) => {
  const query = useInfiniteQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: [
      'telemetry',
      'log',
      'context',
      datasourceId,
      anchor?.contextKey,
      anchor?.tsNs,
      anchor?.id,
      unmask,
    ],
    enabled: !!datasourceId && !!anchor?.contextKey,
    initialPageParam: {
      contextKey: anchor?.contextKey ?? '',
      tsNs: anchor?.tsNs ?? '',
      id: anchor?.id ?? '',
      before: CONTEXT_INITIAL,
      after: CONTEXT_INITIAL,
    } as ContextParam,
    queryFn: ({ pageParam, signal }): Promise<LogContextResult> =>
      getLogContext(
        {
          datasourceId: datasourceId ?? '',
          ...pageParam,
          ...(unmask ? { unmask: true } : {}),
        },
        { signal, silent: true },
      ),
    // 这一侧取回的行数不足所要的行数，说明到头了
    getPreviousPageParam: (first, _pages, param): ContextParam | undefined => {
      const edge = first.rows?.[0];
      if (!edge || param.before === 0) return undefined;
      if (around(first, param).before < param.before) return undefined;
      return {
        contextKey: edge.contextKey || param.contextKey,
        tsNs: edge.tsNs,
        id: edge.id,
        before: CONTEXT_STEP,
        after: 0,
      };
    },
    getNextPageParam: (last, _pages, param): ContextParam | undefined => {
      const edge = last.rows?.[last.rows.length - 1];
      if (!edge || param.after === 0) return undefined;
      if (around(last, param).after < param.after) return undefined;
      return {
        contextKey: edge.contextKey || param.contextKey,
        tsNs: edge.tsNs,
        id: edge.id,
        before: 0,
        after: CONTEXT_STEP,
      };
    },
  });

  const pages = query.data?.pages;
  const rows = useMemo(() => flattenPages(pages), [pages]);
  const dropped = useMemo(
    () => (pages ?? []).reduce((sum, page) => sum + (page.dropped ?? 0), 0),
    [pages],
  );
  const failedMore =
    query.isFetchNextPageError || query.isFetchPreviousPageError;

  return {
    rows,
    dropped,
    loading: query.isLoading,
    error: query.isError && !failedMore ? query.error : undefined,
    moreError: failedMore ? query.error : undefined,
    hasPrevious: query.hasPreviousPage === true,
    hasNext: query.hasNextPage === true,
    loadingPrevious: query.isFetchingPreviousPage,
    loadingNext: query.isFetchingNextPage,
    loadPrevious: () => void query.fetchPreviousPage(),
    loadNext: () => void query.fetchNextPage(),
  };
};
