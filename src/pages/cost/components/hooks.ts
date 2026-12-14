/** 成本管理页面共用的参考数据：报表筛选项、账单账号选项。失败按空处理（请求层不提示）。 */
import { useQuery } from '@umijs/max';
import { type UserOption, userLabel } from '@/components/UserSelect';
import { listCostAccounts } from '@/services/cost/account';
import { listCostFilterOptions } from '@/services/cost/report';
import type { CostAccount, CostFilterOptions } from '@/services/cost/typings';
import { listDeptUserCandidates } from '@/services/system/dept';
import { fetchAllPages } from '@/utils/paging';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

const NO_OPTIONS: CostFilterOptions = {};
const NO_ACCOUNTS: CostAccount[] = [];

/** 报表筛选项：本人可见范围内出现过的账号、产品、地域、项目、部门与币种 */
export const useCostFilterOptions = (): CostFilterOptions => {
  const { data } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cost', 'filter-options'],
    queryFn: () =>
      listCostFilterOptions({ silent: true }).catch(() => NO_OPTIONS),
  });
  return data ?? NO_OPTIONS;
};

/** 全部账单账号（预算的范围、分摊条件里选账号）；enabled=false 时不请求 */
export const useCostAccounts = (enabled = true): CostAccount[] => {
  const { data } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cost', 'accounts'],
    enabled,
    queryFn: () =>
      fetchAllPages((page, pageSize) =>
        listCostAccounts({ page, pageSize }, { silent: true }),
      ).catch(() => NO_ACCOUNTS),
  });
  return data ?? NO_ACCOUNTS;
};

/** 通知对象的用户候选（稳定引用，可直接传给 UserSelect）：可用的系统用户，仅 ID 与显示名 */
export const fetchCostUsers = async (
  keyword: string,
): Promise<UserOption[]> => {
  const { items } = await listDeptUserCandidates(keyword);
  return (items ?? []).map((user) => ({ id: user.id, label: userLabel(user) }));
};
