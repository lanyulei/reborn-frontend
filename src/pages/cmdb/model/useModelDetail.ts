import { useQuery, useQueryClient } from '@umijs/max';
import type React from 'react';
import { useCallback, useMemo } from 'react';
import {
  getModel,
  getModelView,
  listAllModels,
  type ViewSection,
} from '@/services/cmdb/model';
import type {
  CmdbField,
  CmdbModel,
  CmdbRelationType,
  CmdbUniqueRule,
} from '@/services/cmdb/typings';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

/** 模型详情一次加载的结果（模型 + 字段 + 关联类型 + 唯一规则 + 详情布局 + 模型名称映射） */
export interface ModelDetailData {
  model: CmdbModel;
  fields: CmdbField[];
  relationTypes: CmdbRelationType[];
  uniqueRules: CmdbUniqueRule[];
  sections: ViewSection[];
  /** 详情布局是否已被显式配置过 */
  configured: boolean;
  modelNames: Record<string, string>;
}

const NO_FIELDS: CmdbField[] = [];
const NO_RELATION_TYPES: CmdbRelationType[] = [];
const NO_UNIQUE_RULES: CmdbUniqueRule[] = [];
const NO_SECTIONS: ViewSection[] = [];
const NO_MODEL_NAMES: Record<string, string> = {};

export function useModelDetail(code: string | undefined) {
  const queryClient = useQueryClient();
  // 模型编码进 queryKey：换了模型即重新整页加载，不沿用上一个模型的字段 / 布局
  const queryKey = useMemo(
    () => ['cmdb', 'model-detail', code] as const,
    [code],
  );
  // 首次加载才整页转圈（isPending）；之后的刷新（保存字段 / 布局后）静默进行，
  // 否则整页卸载会把当前标签跳回「模型字段」并重置折叠状态
  const {
    data: detail,
    isPending: loading,
    // authRequest 已提示；这里只把页面切到错误态
    isError: loadError,
    refetch,
  } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey,
    enabled: !!code,
    queryFn: async (): Promise<ModelDetailData> => {
      const modelCode = code ?? '';
      const [res, view, modelsRes] = await Promise.all([
        getModel(modelCode),
        getModelView(modelCode),
        listAllModels(),
      ]);
      return {
        model: res.model,
        fields: res.fields,
        relationTypes: res.relationTypes,
        uniqueRules: res.uniqueRules ?? [],
        sections: view.sections,
        configured: view.configured,
        modelNames: Object.fromEntries(
          modelsRes.items.map((m) => [m.code, m.name]),
        ),
      };
    },
  });
  const model = detail?.model ?? null;
  const fields = detail?.fields ?? NO_FIELDS;
  const relationTypes = detail?.relationTypes ?? NO_RELATION_TYPES;
  const uniqueRules = detail?.uniqueRules ?? NO_UNIQUE_RULES;
  const sections = detail?.sections ?? NO_SECTIONS;
  const modelNames = detail?.modelNames ?? NO_MODEL_NAMES;
  /** 保存接口返回的最新值直接写回已加载的数据（不必为此整页重拉） */
  const patchDetail = useCallback(
    (patch: Partial<ModelDetailData>) =>
      queryClient.setQueryData<ModelDetailData>(
        queryKey,
        (prev) => prev && { ...prev, ...patch },
      ),
    [queryClient, queryKey],
  );
  const setModel = (saved: CmdbModel) => patchDetail({ model: saved });
  const setSections = (saved: ViewSection[]) =>
    patchDetail({ sections: saved });
  /** 重新加载；成功时返回最新的详情布局（失败返回 undefined，页面保留当前展示） */
  const load = useCallback(async () => {
    if (!code) return undefined;
    const result = await refetch();
    return result.isError ? undefined : result.data?.sections;
  }, [code, refetch]);

  return {
    queryClient,
    queryKey,
    loading,
    loadError,
    model,
    fields,
    relationTypes,
    uniqueRules,
    sections,
    modelNames,
    patchDetail,
    setModel,
    setSections,
    load,
  };
}
