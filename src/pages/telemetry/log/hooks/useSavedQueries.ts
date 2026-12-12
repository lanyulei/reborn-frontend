/**
 * 保存的查询（日志）：列表走 react-query；保存、改名、删除是写操作，成功后让列表重新加载。
 * 请求失败由请求层提示。
 */
import { useQuery, useQueryClient } from '@umijs/max';
import { useCallback } from 'react';
import { SIGNAL_LOG } from '@/features/telemetry/meta';
import {
  createSavedQuery,
  deleteSavedQuery,
  listSavedQueries,
  updateSavedQuery,
} from '@/services/telemetry/savedQuery';
import type { SavedQuery } from '@/services/telemetry/typings';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

const QUERY_KEY = ['telemetry', 'saved-query', SIGNAL_LOG] as const;
const NO_ITEMS: SavedQuery[] = [];

export const useSavedQueries = (enabled: boolean) => {
  const queryClient = useQueryClient();
  const { data, isFetching } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: QUERY_KEY,
    enabled,
    queryFn: async (): Promise<SavedQuery[]> => {
      try {
        return await listSavedQueries(SIGNAL_LOG);
      } catch {
        return NO_ITEMS;
      }
    },
  });
  const reload = useCallback(
    () => queryClient.invalidateQueries({ queryKey: QUERY_KEY }),
    [queryClient],
  );

  /** 保存当前条件；shared = 公共查询（只有系统管理员可以） */
  const save = useCallback(
    async (input: {
      name: string;
      shared: boolean;
      datasourceId?: string;
      query: Record<string, unknown>;
    }) => {
      await createSavedQuery({ ...input, signal: SIGNAL_LOG });
      await reload();
    },
    [reload],
  );

  /** 改名：接口是整体替换，其余内容照原样带回去 */
  const rename = useCallback(
    async (item: SavedQuery, name: string) => {
      await updateSavedQuery(item.id, {
        ...item.spec,
        signal: SIGNAL_LOG,
        query: item.spec.query ?? {},
        name,
      });
      await reload();
    },
    [reload],
  );

  const remove = useCallback(
    async (item: SavedQuery) => {
      await deleteSavedQuery(item.id);
      await reload();
    },
    [reload],
  );

  return { items: data ?? NO_ITEMS, loading: isFetching, save, rename, remove };
};

export type SavedQueriesState = ReturnType<typeof useSavedQueries>;
