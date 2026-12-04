/**
 * 流程设计器配置面板要的候选数据：角色、值班组与值班表、Webhook 端点、可作子流程的流程，
 * 以及绑定了这个流程的工单模板的表单字段。都只是辅助——没有权限或取不到时静默留空
 * （配置面板里仍能看到已配置的值），不影响设计器本身。
 */
import { useQuery } from '@umijs/max';
import type { FieldGroup, OncallGroupOption } from '@/components/FlowDesigner';
import { listGroups } from '@/services/oncall/group';
import { listSchedules } from '@/services/oncall/schedule';
import { listRoles } from '@/services/system/role';
import { getTemplate, listManagedCatalog } from '@/services/ticket';
import { listWebhooks } from '@/services/workflow/config';
import { listDefinitions } from '@/services/workflow/definition';
import { fetchAllPages } from '@/utils/paging';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

const NO_ROLES: { code: string; name: string }[] = [];
const NO_ONCALL_GROUPS: OncallGroupOption[] = [];
const NO_DEFINITIONS: { key: string; name: string }[] = [];
const NO_FIELD_GROUPS: FieldGroup[] = [];

/** 换一个流程（路由参数变化）重新取数期间，上一份候选留在原处 */
const CANDIDATE_QUERY_OPTIONS = {
  ...PAGE_QUERY_OPTIONS,
  placeholderData: <T>(previous: T | undefined) => previous,
} as const;

/**
 * @param id 正在设计的流程定义 ID（每进入一个流程各取一次）
 * @param definitionKey 流程定义的 key（定义加载出来后才有；据此找绑定它的工单模板）
 */
export const useDesignCandidates = (id: string, definitionKey?: string) => {
  // 角色候选：无权限时静默为空（仍可使用其他处理人规则）
  const { data: roles = NO_ROLES } = useQuery({
    ...CANDIDATE_QUERY_OPTIONS,
    queryKey: ['workflow', 'design', 'roles', id],
    queryFn: async () => {
      const items = await fetchAllPages((page, pageSize) =>
        listRoles({ page, pageSize, status: 1 }, { silent: true }),
      );
      return items.map((r) => ({ code: r.code, name: r.name }));
    },
  });

  // 值班组与其下的值班表（值班人规则的候选）：没有权限时值班人规则只回显已配置的名称
  const { data: oncallGroups = NO_ONCALL_GROUPS } = useQuery({
    ...CANDIDATE_QUERY_OPTIONS,
    queryKey: ['workflow', 'design', 'oncallGroups', id],
    queryFn: async (): Promise<OncallGroupOption[]> => {
      const [groups, { items }] = await Promise.all([
        fetchAllPages((page, pageSize) =>
          listGroups({ page, pageSize }, { silent: true }),
        ),
        listSchedules(undefined, { silent: true }),
      ]);
      return groups.map((g) => ({
        id: g.id,
        name: g.name,
        schedules: (items ?? [])
          .filter((s) => s.groupId === g.id)
          .map((s) => ({
            id: s.id,
            name: s.config.name,
            enabled: s.status === 1,
          })),
      }));
    },
  });

  // 自动任务可选的 Webhook 端点：取到之前 / 取不到为 undefined
  const { data: webhooks } = useQuery({
    ...CANDIDATE_QUERY_OPTIONS,
    queryKey: ['workflow', 'design', 'webhooks', id],
    queryFn: async () => {
      const items = await listWebhooks({ silent: true });
      return items.map((w) => ({
        id: w.id,
        name: w.name,
        enabled: w.status === 1,
      }));
    },
  });

  // 子流程可选的流程（不含正在设计的这一个）
  const { data: definitions = NO_DEFINITIONS } = useQuery({
    ...CANDIDATE_QUERY_OPTIONS,
    queryKey: ['workflow', 'design', 'definitions', id],
    queryFn: async () => {
      const items = await fetchAllPages((page, pageSize) =>
        listDefinitions({ page, pageSize }, { silent: true }),
      );
      return items
        .filter((d) => d.id !== id)
        .map((d) => ({ key: d.key, name: d.name }));
    },
  });

  // 绑定了这个流程的工单模板及其表单字段：配置表单权限时按模板挑字段。
  // 没有工单模板权限时静默为空，表单权限里退回手工填写字段码
  const { data: fieldGroups = NO_FIELD_GROUPS } = useQuery({
    ...CANDIDATE_QUERY_OPTIONS,
    queryKey: ['workflow', 'design', 'fieldGroups', definitionKey],
    queryFn: async (): Promise<FieldGroup[]> => {
      const { items } = await listManagedCatalog({ silent: true });
      const bound = (items ?? [])
        .flatMap((category) => category.templates ?? [])
        .filter((template) => template.workflowKey === definitionKey);
      const details = await Promise.all(
        bound.map((template) => getTemplate(template.id, { silent: true })),
      );
      return details.map(({ template }) => ({
        key: template.id,
        name: template.name,
        fields: (template.form ?? []).map((f) => ({
          code: f.code,
          name: f.name,
        })),
      }));
    },
    enabled: !!definitionKey,
  });

  return { roles, oncallGroups, webhooks, definitions, fieldGroups };
};
