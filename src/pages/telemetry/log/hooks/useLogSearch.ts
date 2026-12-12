/**
 * 日志检索与翻页：按时间倒序，游标翻页（useInfiniteQuery）。换条件、切数据源、离开页面时 react-query
 * 通过 signal 取消在途请求。失败不弹全局提示，错误交给结果区呈现。
 */
import { useInfiniteQuery, useQueryClient } from '@umijs/max';
import { useCallback, useMemo } from 'react';
import { searchLogs } from '@/services/telemetry/log';
import type {
  LogQueryBase,
  SearchLogsResult,
} from '@/services/telemetry/typings';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { flattenPages } from '../lib/rows';

export const useLogSearch = (
  base: LogQueryBase | undefined,
  options: {
    /** 返回未脱敏的内容 */
    unmask: boolean;
    /** 提交查询的时刻：同样的条件再次提交也重新检索 */
    runAt: number;
    enabled: boolean;
  },
) => {
  const { unmask, runAt, enabled } = options;
  const queryClient = useQueryClient();
  const queryKey = ['telemetry', 'log', 'search', base, unmask, runAt];
  const query = useInfiniteQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey,
    enabled: enabled && !!base,
    initialPageParam: '',
    queryFn: ({ pageParam, signal }): Promise<SearchLogsResult> => {
      if (!base) return Promise.resolve({});
      return searchLogs(
        {
          ...base,
          direction: 'desc',
          ...(pageParam ? { cursor: pageParam } : {}),
          ...(unmask ? { unmask: true } : {}),
        },
        { signal, silent: true },
      );
    },
    getNextPageParam: (last) => last.nextCursor || undefined,
  });

  const pages = query.data?.pages;
  const rows = useMemo(() => flattenPages(pages), [pages]);
  const summary = useMemo(() => {
    let dropped = 0;
    let truncated = false;
    for (const page of pages ?? []) {
      dropped += page.dropped ?? 0;
      truncated = truncated || page.truncated === true;
    }
    return { dropped, truncated, tookMs: pages?.[0]?.tookMs };
  }, [pages]);

  const { fetchNextPage, hasNextPage, isFetchingNextPage, isFetching } = query;
  const loadMore = useCallback(() => {
    if (hasNextPage && !isFetching) void fetchNextPage();
  }, [fetchNextPage, hasNextPage, isFetching]);

  /** 取消在途的检索（首页或翻页）；已有的行保留 */
  const cancel = () => void queryClient.cancelQueries({ queryKey });

  return {
    rows,
    ...summary,
    cancel,
    /** 有请求在途（首页或翻页） */
    fetching: isFetching,
    /** 首页还没回来 */
    loading: query.isLoading,
    /** 首页失败 */
    error:
      query.isError && !query.isFetchNextPageError ? query.error : undefined,
    /** 翻页失败（已有的行保留，可以重试） */
    moreError: query.isFetchNextPageError ? query.error : undefined,
    hasMore: hasNextPage === true,
    loadingMore: isFetchingNextPage,
    loadMore,
    /** 已有首页结果 */
    loaded: pages !== undefined,
  };
};

export type LogSearchState = ReturnType<typeof useLogSearch>;
