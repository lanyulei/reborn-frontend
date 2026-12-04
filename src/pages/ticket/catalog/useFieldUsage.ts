/** 所绑定流程里各字段的引用情况 */
import { useQuery } from '@umijs/max';
import { getDefinition, listDefinitions } from '@/services/workflow/definition';
import { fetchAllPages } from '@/utils/paging';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { fieldUsage } from './fieldUsage';

const NO_USAGE: ReadonlyMap<string, string[]> = new Map();

/** 所绑定流程里各字段的引用情况（字段码 → 引用它的节点名）；查不到（无权限等）时为空 */
export const useFieldUsage = (workflowKey?: string, templateId?: string) => {
  // 提醒只是辅助：查不到（或还没查到）就不提醒
  const { data } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['ticket', 'fieldUsage', workflowKey, templateId],
    queryFn: async () => {
      const items = await fetchAllPages((page, pageSize) =>
        listDefinitions({ page, pageSize }, { silent: true }),
      );
      const definition = items.find((d) => d.key === workflowKey);
      if (!definition) return NO_USAGE;
      const { draft } = await getDefinition(definition.id, { silent: true });
      return fieldUsage(draft, templateId);
    },
    enabled: !!workflowKey,
  });
  return data ?? NO_USAGE;
};
