/** 资源编排页面共用的参考数据与小工具。参考数据失败按空处理（请求层不提示）。 */
import { useQuery } from '@umijs/max';
import { useEffect, useMemo, useState } from 'react';
import { type UserOption, userLabel } from '@/components/UserSelect';
import { useUserNames } from '@/features/system/useUserNames';
import { listProvisionAccounts } from '@/services/provision/account';
import { getProvisionControl } from '@/services/provision/control';
import {
  listProvisionProjects,
  listProvisionStacks,
} from '@/services/provision/stack';
import {
  listProvisionTemplateCatalog,
  listProvisionTemplates,
} from '@/services/provision/template';
import type {
  ProvisionAccount,
  ProvisionControl,
  ProvisionProject,
  ProvisionRunnerSummary,
  ProvisionTemplate,
  ProvisionTemplateVersion,
} from '@/services/provision/typings';
import { listDeptUserCandidates } from '@/services/system/dept';
import { useT } from '@/utils/i18n';
import { fetchAllPages } from '@/utils/paging';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { NO_PROJECT_FILTER } from './meta';
import { VALIDATE_STATUS_META, validateStatusOf } from './templateMeta';

const NO_ACCOUNTS: ProvisionAccount[] = [];
const NO_TEMPLATES: ProvisionTemplate[] = [];
const NO_PROJECTS: ProvisionProject[] = [];

/** 全部云账号（筛选、申请表单用） */
export const useProvisionAccounts = (): ProvisionAccount[] => {
  const { data } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'accounts'],
    queryFn: () =>
      fetchAllPages((page, pageSize) =>
        listProvisionAccounts({ page, pageSize }, { silent: true }),
      ).catch(() => NO_ACCOUNTS),
  });
  return data ?? NO_ACCOUNTS;
};

/** 全部资源模板（筛选、申请表单用） */
export const useProvisionTemplates = (enabled = true): ProvisionTemplate[] => {
  const { data } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'templates'],
    enabled,
    queryFn: () =>
      fetchAllPages((page, pageSize) =>
        listProvisionTemplates({ page, pageSize }, { silent: true }),
      ).catch(() => NO_TEMPLATES),
  });
  return data ?? NO_TEMPLATES;
};

/** 服务目录：启用中的、当前用户可申请的模板（申请表单用），按分类、名称排序 */
export const useProvisionCatalog = (): ProvisionTemplate[] => {
  const { data } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'template-catalog'],
    queryFn: () =>
      listProvisionTemplateCatalog(undefined, { silent: true })
        .then((result) => result.items ?? NO_TEMPLATES)
        .catch(() => NO_TEMPLATES),
  });
  return data ?? NO_TEMPLATES;
};

/**
 * 选择模板版本时的选项文字：版本号 · 说明；没有通过执行器校验的在后面标出状态（未校验 / 校验中 / 不通过）。
 * 平台打开了「只接受校验通过的模板」时，这样的版本不能用于新建栈或更换版本——开关前端读不到，所以只标注不禁选。
 */
export const useVersionOptionLabel = () => {
  const t = useT();
  return (version: ProvisionTemplateVersion): string => {
    const text = version.note
      ? `${version.label} · ${version.note}`
      : version.label;
    const status = validateStatusOf(version);
    return status === 'passed'
      ? text
      : `${text} (${t(VALIDATE_STATUS_META[status]?.textId ?? VALIDATE_STATUS_META.none.textId)})`;
  };
};

/** 可归属的交付项目（申请、编辑资源栈时选归属；列表按项目筛选）；没有数据范围里任何项目的用户得到空表 */
export const useProvisionProjects = (): ProvisionProject[] => {
  const { data } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'projects'],
    queryFn: () =>
      listProvisionProjects(undefined, { silent: true })
        .then((result) => result.items ?? NO_PROJECTS)
        .catch(() => NO_PROJECTS),
  });
  return data ?? NO_PROJECTS;
};

/**
 * 全局开关（是否暂停派发、恢复纪元）与执行节点概况；读不到时按未暂停、概况未知处理。
 * 没有任何启用的节点 = 还没部署执行引擎与节点（或都被停用）：提交的运行会一直排队。
 */
export const useProvisionControl = (): {
  control?: ProvisionControl;
  runners?: ProvisionRunnerSummary;
  /** 执行引擎与节点尚未就绪：一个启用的节点都没有 */
  notDeployed: boolean;
  refetch: () => void;
} => {
  const { data, refetch } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'control'],
    queryFn: () =>
      getProvisionControl({ silent: true })
        .then((result) => ({
          control: result.control ?? {},
          runners: result.runners,
        }))
        .catch(() => undefined),
  });
  return {
    control: data?.control,
    runners: data?.runners,
    notDeployed: data?.runners !== undefined && !data.runners.registered,
    refetch: () => void refetch(),
  };
};

/**
 * 归属项目下拉的选项（申请、编辑资源栈）：当前用户可用的交付项目。current 指向的项目不在可用清单里时
 * （项目已被删除，或自己在其下没有档位）补一项保证能回显——保存时后端仍会判定够不够档位。
 */
export const useProjectSelectOptions = (current?: {
  projectId?: string;
  projectName?: string;
}): { label: string; value: string }[] => {
  const projects = useProvisionProjects();
  return useMemo(() => {
    const options = projects.map((project) => ({
      label: project.name,
      value: project.id,
    }));
    if (
      current?.projectId &&
      !projects.some((project) => project.id === current.projectId)
    ) {
      options.push({
        label: current.projectName || current.projectId.slice(0, 8),
        value: current.projectId,
      });
    }
    return options;
  }, [projects, current?.projectId, current?.projectName]);
};

/** 按归属项目筛选的选项（列表页的筛选项）：没有归属项目的栈归「未归属」一项 */
export const projectFilterOptions = (
  projects: ProvisionProject[],
  noneLabel: string,
): { label: string; value: string }[] => [
  { label: noneLabel, value: NO_PROJECT_FILTER },
  ...projects.map((project) => ({ label: project.name, value: project.id })),
];

/** 栈的下拉候选（按名称搜索，稳定引用，可直接作 ProTable 列的 request）；exclude 排除的栈（如自己） */
export const fetchStackOptions = async ({
  keyWords,
  exclude,
}: {
  keyWords?: string;
  exclude?: string;
}): Promise<{ label: string; value: string }[]> => {
  try {
    const { items } = await listProvisionStacks(
      { page: 1, pageSize: 50, keyword: keyWords?.trim() || undefined },
      { silent: true },
    );
    return (items ?? [])
      .filter((stack) => stack.id !== exclude && stack.status !== 'destroyed')
      .map((stack) => ({
        value: stack.id,
        label: stack.name,
      }));
  } catch {
    return [];
  }
};

/** 负责人的用户候选（稳定引用，可直接传给 UserSelect）：可用的系统用户，仅 ID 与显示名 */
export const fetchProvisionUsers = async (
  keyword: string,
): Promise<UserOption[]> => {
  const { items } = await listDeptUserCandidates(keyword);
  return (items ?? []).map((user) => ({ id: user.id, label: userLabel(user) }));
};

/**
 * 用户 ID → 显示名。没有「用户管理」查看权限的访问者拿不到名单，这时显示 ID 的前 8 位，
 * 至少能看出两处是不是同一个人。
 */
export const useUserText = () => {
  const names = useUserNames();
  return (id?: string): string => (id ? (names[id] ?? id.slice(0, 8)) : '');
};

/** 每 intervalMs 更新一次的当前时刻（毫秒）；enabled 为 false 时停止跳动 */
export const useNow = (enabled = true, intervalMs = 1000): number => {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!enabled) return;
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(timer);
  }, [enabled, intervalMs]);
  return now;
};
