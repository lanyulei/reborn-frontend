/** 资源编排页面共用的参考数据与小工具。参考数据失败按空处理（请求层不提示）。 */
import { useQuery } from '@umijs/max';
import { useEffect, useState } from 'react';
import { type UserOption, userLabel } from '@/components/UserSelect';
import { useUserNames } from '@/features/system/useUserNames';
import { listProvisionAccounts } from '@/services/provision/account';
import { getProvisionControl } from '@/services/provision/control';
import { listProvisionStacks } from '@/services/provision/stack';
import { listProvisionTemplates } from '@/services/provision/template';
import type {
  ProvisionAccount,
  ProvisionControl,
  ProvisionTemplate,
} from '@/services/provision/typings';
import { listDeptUserCandidates } from '@/services/system/dept';
import { fetchAllPages } from '@/utils/paging';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

const NO_ACCOUNTS: ProvisionAccount[] = [];
const NO_TEMPLATES: ProvisionTemplate[] = [];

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
export const useProvisionTemplates = (): ProvisionTemplate[] => {
  const { data } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'templates'],
    queryFn: () =>
      fetchAllPages((page, pageSize) =>
        listProvisionTemplates({ page, pageSize }, { silent: true }),
      ).catch(() => NO_TEMPLATES),
  });
  return data ?? NO_TEMPLATES;
};

/** 全局开关（是否暂停派发、恢复纪元）；读不到时按未暂停处理 */
export const useProvisionControl = (): {
  control?: ProvisionControl;
  refetch: () => void;
} => {
  const { data, refetch } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'control'],
    queryFn: () =>
      getProvisionControl({ silent: true })
        .then((result) => result.control ?? {})
        .catch(() => undefined),
  });
  return { control: data, refetch: () => void refetch() };
};

/** 栈的下拉候选（按名称搜索，稳定引用，可直接作 ProTable 列的 request） */
export const fetchStackOptions = async ({
  keyWords,
}: {
  keyWords?: string;
}): Promise<{ label: string; value: string }[]> => {
  try {
    const { items } = await listProvisionStacks(
      { page: 1, pageSize: 50, keyword: keyWords?.trim() || undefined },
      { silent: true },
    );
    return (items ?? []).map((stack) => ({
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
