/** 模板设计器要的后端登记项（平台数据字段的来源 / 资源类型 / 角色、自动动作类型） */
import { useQuery } from '@umijs/max';
import { useId } from 'react';
import { REF_SOURCE_ORDER } from '@/features/ticket/meta';
import { listFieldSources } from '@/services/ticket';
import type {
  TicketActionKind,
  TicketFieldOption,
  TicketRefSource,
} from '@/services/ticket/typings';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

interface FieldSources {
  sources: readonly TicketRefSource[];
  models: TicketFieldOption[];
  roles: TicketFieldOption[];
  actionKinds: TicketActionKind[];
}

/** 加载完成前 / 查不到时的取值 */
const DEFAULT_FIELD_SOURCES: FieldSources = {
  sources: REF_SOURCE_ORDER,
  models: [],
  roles: [],
  actionKinds: [],
};

/** 平台数据字段可用的数据来源与可限定的资源类型；查不到（无权限等）时来源按全部给、资源类型为空 */
/** 模板设计器要的后端登记项：平台数据字段的来源 / 资源类型 / 角色，以及自动动作类型（接口不通时各自留空或缺省） */
export const useFieldSources = (): FieldSources => {
  // 每个使用处各取各的（抽屉与字段编辑器同时挂载时各发一次请求）：键里带上实例标识，不合并
  const instance = useId();
  const { data } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['ticket', 'fieldSources', instance],
    queryFn: async (): Promise<FieldSources> => {
      const result = await listFieldSources();
      return {
        sources: REF_SOURCE_ORDER.filter((s) => result.sources.includes(s)),
        models: result.models,
        roles: result.roles,
        actionKinds: result.actionKinds,
      };
    },
  });
  return data ?? DEFAULT_FIELD_SOURCES;
};
