/**
 * 模型目录统一加载：模型 + 分组 + 我的数据范围 + 收藏。
 * 分组与收藏接口对存量角色可能 403（角色重新保存授权前），全部按可降级处理：
 * - 分组失败：由模型 category 推导分组（内置分类用 i18n 文案），并置 groupsEditable
 *   = false，调用方隐藏分组管理入口
 * - 收藏失败：favorites = null，调用方隐藏收藏入口
 * - 范围失败：视为不受限（数据接口由后端守卫兜底）
 */
import { useQuery, useQueryClient } from '@umijs/max';
import { useCallback, useId, useMemo, useRef } from 'react';
import { CMDB_CATEGORY_META, CMDB_CATEGORY_ORDER } from '@/features/cmdb/meta';
import { listFavorites, listModelGroups } from '@/services/cmdb/insight';
import { listAllModels } from '@/services/cmdb/model';
import { getMyScope, type MyScope } from '@/services/cmdb/scope';
import type {
  CmdbModel,
  CmdbModelCategory,
  CmdbModelGroup,
} from '@/services/cmdb/typings';
import { useEnumText } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

/** 分组（name 已解析：内置分组优先 i18n，其余用服务端名；modelCount 为前端统计） */
export type CatalogGroup = Omit<CmdbModelGroup, 'modelCount'> & {
  modelCount: number;
};

export interface UseCatalogResult {
  loading: boolean;
  /** 全部模型（模型管理用，不按数据范围过滤） */
  allModels: CmdbModel[];
  /** 数据范围内可见的模型（实例列表用） */
  models: CmdbModel[];
  groups: CatalogGroup[];
  /** 分组接口可用；false = 由 category 推导，隐藏分组管理入口 */
  groupsEditable: boolean;
  /** 收藏的模型 code；null 表示收藏能力不可用（隐藏星标） */
  favorites: string[] | null;
  reload: () => void;
  /** 仅刷新模型实例数（比 reload 轻：只发模型请求） */
  refreshCounts: () => void;
}

/** 一次目录加载的结果（四个接口合为一份，reload 时整份替换） */
interface CatalogData {
  allModels: CmdbModel[];
  scope: MyScope;
  serverGroups: CmdbModelGroup[] | null;
  favorites: string[] | null;
}

const NO_MODELS: CmdbModel[] = [];
const UNRESTRICTED_SCOPE: MyScope = {
  unrestricted: true,
  modelCodes: [],
  envs: [],
};

export function useCatalog(): UseCatalogResult {
  const categoryText = useEnumText(CMDB_CATEGORY_META);
  const queryClient = useQueryClient();
  // 每个调用方各自一份（键里带实例 id）：各页面各请求各的，切换页面时不会先闪出上一个页面的目录
  const instanceId = useId();
  const queryKey = useMemo(
    () => ['cmdb', 'catalog', instanceId] as const,
    [instanceId],
  );
  // 显式 reload 过之后，模型清单一律跳过服务层的短缓存拿最新数据
  const reloadedRef = useRef(false);

  // reload 期间继续展示上一份目录（同一个键上重新请求，旧数据保留到新数据到达）
  const {
    data,
    isFetching: loading,
    refetch,
  } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey,
    queryFn: async (): Promise<CatalogData> => {
      const [modelsRes, scopeRes, groupsRes, favRes] = await Promise.all([
        // 模型翻页取全
        listAllModels({ fresh: reloadedRef.current }),
        getMyScope().catch(() => null),
        listModelGroups().catch(() => null),
        listFavorites().catch(() => null),
      ]);
      return {
        allModels: modelsRes.items,
        // 范围取不到：沿用上一次取到的范围（首次即失败则视为不受限）
        scope:
          scopeRes ??
          queryClient.getQueryData<CatalogData>(queryKey)?.scope ??
          UNRESTRICTED_SCOPE,
        serverGroups: groupsRes?.items ?? null,
        favorites: favRes ? favRes.modelCodes : null,
      };
    },
  });
  const allModels = data?.allModels ?? NO_MODELS;
  const scope = data?.scope ?? UNRESTRICTED_SCOPE;
  const serverGroups = data?.serverGroups ?? null;
  const favorites = data?.favorites ?? null;

  const groups = useMemo<Omit<CmdbModelGroup, 'modelCount'>[]>(() => {
    const categoryMeta = CMDB_CATEGORY_META as Record<
      string,
      { textId: string }
    >;
    const list = (serverGroups ?? []).map(
      (g): Omit<CmdbModelGroup, 'modelCount'> => ({
        ...g,
        name:
          g.builtin && categoryMeta[g.code]
            ? categoryText(g.code as CmdbModelCategory)
            : g.name,
      }),
    );
    // 兜底：模型引用了分组接口未返回（或不可用）的分组时，按 category 推导
    const known = new Set(list.map((g) => g.code));
    const missing: Omit<CmdbModelGroup, 'modelCount'>[] = [];
    for (const code of CMDB_CATEGORY_ORDER) {
      if (known.has(code)) continue;
      if (allModels.some((m) => m.category === code)) {
        missing.push({
          code,
          name: categoryText(code),
          sort: 500,
          builtin: true,
        });
        known.add(code);
      }
    }
    for (const m of allModels) {
      if (known.has(m.category)) continue;
      missing.push({
        code: m.category,
        name: m.category,
        sort: 900,
        builtin: false,
      });
      known.add(m.category);
    }
    return [...list, ...missing];
  }, [serverGroups, allModels, categoryText]);

  // modelCount 由前端统计（服务端分组不带计数时同样成立）
  const groupsWithCount = useMemo<CatalogGroup[]>(
    () =>
      groups.map((g) => ({
        ...g,
        modelCount: allModels.filter((m) => m.category === g.code).length,
      })),
    [groups, allModels],
  );

  const models = useMemo(
    () =>
      scope.unrestricted
        ? allModels
        : allModels.filter((m) => scope.modelCodes.includes(m.code)),
    [allModels, scope],
  );

  const reload = useCallback(() => {
    reloadedRef.current = true;
    void refetch();
  }, [refetch]);

  // 只刷新模型（实例数）：行操作后用它，不必连同范围 / 分组 / 收藏一起重拉
  const refreshCounts = useCallback(() => {
    listAllModels({ fresh: true })
      .then((res) =>
        queryClient.setQueryData<CatalogData>(queryKey, (prev) => ({
          scope: UNRESTRICTED_SCOPE,
          serverGroups: null,
          favorites: null,
          ...prev,
          allModels: res.items,
        })),
      )
      .catch(() => undefined);
  }, [queryClient, queryKey]);

  return {
    loading,
    allModels,
    models,
    groups: groupsWithCount,
    groupsEditable: serverGroups !== null,
    favorites,
    reload,
    refreshCounts,
  };
}
