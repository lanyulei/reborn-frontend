/**
 * 故障页面共享的数据 hook：选项（值班表 / 业务 / 根因 / 工单模板 / 预案）、用户候选、资源检索。
 */
import { useQuery } from '@umijs/max';
import { useCallback, useId } from 'react';
import { userLabel } from '@/components/UserSelect';
import { listCIs } from '@/services/cmdb/ci';
import { listIncidentOptions } from '@/services/incident/incident';
import type { IncidentOptions, NamedRef } from '@/services/incident/typings';
import { listWorkflowUserCandidates } from '@/services/workflow/runtime';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { utf8Length } from './meta';

const NO_OPTIONS: IncidentOptions = {};

/** 选项加载（一次）；失败为空对象，不弹提示 */
export const useIncidentOptions = (kinds?: string[], enabled = true) => {
  // 每个调用方各取各的（键里带实例 id）：同屏的多个调用方不合并请求、互不牵动加载态
  const instance = useId();
  const key = kinds?.join(',') ?? '';
  const { data, isFetching } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['incident', 'options', instance, key],
    enabled,
    // 失败按空对象处理（作为这次查询的结果，下一次加载期间沿用的也是它）
    queryFn: async (): Promise<IncidentOptions> => {
      try {
        return (
          (await listIncidentOptions(key ? key.split(',') : undefined)) ??
          NO_OPTIONS
        );
      } catch {
        return NO_OPTIONS;
      }
    },
    // 换一组选项时先沿用上一份，取到后再替换
    placeholderData: (previous) => previous,
  });
  return {
    options: data ?? NO_OPTIONS,
    loading: isFetching,
  };
};

/** 用户候选（流程域的用户目录：工单 / 流程选人同一来源） */
export const fetchIncidentUsers = async (keyword: string) => {
  const { items } = await listWorkflowUserCandidates(keyword);
  return (items ?? []).map((u) => ({ id: u.id, label: userLabel(u) }));
};

/** CMDB 资源候选（名称 / 外部标识模糊搜索，受数据范围约束） */
export const fetchCIs = async (
  keyword: string,
): Promise<{ id: string; label: string }[]> => {
  const result = await listCIs({
    page: 1,
    pageSize: 20,
    keyword: keyword || undefined,
  });
  return (result.items ?? []).map((item) => ({
    id: item.id,
    label: `${item.name}（${item.modelName ?? item.modelCode}）`,
  }));
};

/** NamedRef 列表 → 选择器的已知显示名 */
export const refsToKnown = (refs?: readonly NamedRef[]) =>
  (refs ?? []).map((ref) => ({ id: ref.id, label: ref.name || ref.id }));

/** NamedRef 列表 → Select options */
export const refOptions = (refs?: readonly NamedRef[]) =>
  (refs ?? []).map((ref) => ({ value: ref.id, label: ref.name || ref.id }));

/** 表单规则：按 UTF-8 字节数限制长度（后端按字节校验的字段用） */
export const useMaxBytesRule = () => {
  const t = useT();
  return useCallback(
    (max: number) => ({
      validator: (_: unknown, value?: string) => {
        const size = utf8Length(value ?? '');
        return size <= max
          ? Promise.resolve()
          : Promise.reject(
              new Error(t('pages.incident.validation.maxBytes', { max, size })),
            );
      },
    }),
    [t],
  );
};
