/** 菜单分组：一个菜单入口下的几个平级页面，页头用路由页签切换（见 @/components/RouteTabs）。 */
import type { RouteTab } from '@/components/RouteTabs';

/** 变更记录：变更计划 / 执行记录 / 未采纳的状态 */
export const CHANGE_TABS: RouteTab[] = [
  {
    key: 'plan',
    path: '/provision/plan',
    labelKey: 'menu.provision.plan',
    accessKey: 'canProvisionPlan',
  },
  {
    key: 'run',
    path: '/provision/run',
    labelKey: 'menu.provision.run',
    accessKey: 'canProvisionPlan',
  },
  {
    key: 'pending-state',
    path: '/provision/pending-state',
    labelKey: 'menu.provision.pending-state',
    accessKey: 'canProvisionPlan',
  },
];

/** 分组入口路径 → 页签 */
export const GROUPS: Record<string, RouteTab[]> = {
  '/provision/change': CHANGE_TABS,
};
