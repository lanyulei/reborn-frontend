/** 菜单分组：管理端（项目 / 执行节点 / 总览 / 策略 / 模板）在页头用路由页签切换（见 @/components/RouteTabs）。交付集成是独立菜单项，不在分组里。 */
import type { RouteTab } from '@/components/RouteTabs';

/** 交付管理：项目 / 执行节点 / 总览 / 策略 / 模板 */
export const ADMIN_TABS: RouteTab[] = [
  {
    key: 'project',
    path: '/cicd/project',
    labelKey: 'menu.cicd.project',
    accessKey: 'canCicdProject',
  },
  {
    key: 'runner',
    path: '/cicd/runner',
    labelKey: 'menu.cicd.runner',
    accessKey: 'canCicdRunner',
  },
  {
    key: 'overview',
    path: '/cicd/overview',
    labelKey: 'menu.cicd.overview',
    accessKey: 'canCicdOverview',
  },
  {
    key: 'policy',
    path: '/cicd/policy',
    labelKey: 'menu.cicd.policy',
    accessKey: 'canCicdPolicy',
  },
  {
    key: 'template',
    path: '/cicd/template',
    labelKey: 'menu.cicd.template',
    accessKey: 'canCicdTemplate',
  },
  // P2:policy tabs
  // P2:insight tabs
];

/** 分组入口路由 → 页签 */
export const GROUPS: Record<string, RouteTab[]> = {
  '/cicd/admin': ADMIN_TABS,
};
