/**
 * 顶部导航分组：一级模块太多，按使用场景归成几组——顶栏显示分组，侧栏只显示当前分组下的模块
 * （ProLayout 的 mix 布局 + splitMenus）。
 *
 * 只改菜单的呈现层级：路由、页面地址、路由级权限（access）都不动。分组不是路由，没有自己的权限——
 * 组里有可见的模块才显示这个分组；点分组进它的第一个可见模块（有入口页用入口页，没有就进第一个可见页面）。
 */
import {
  BulbOutlined,
  CloudServerOutlined,
  ControlOutlined,
  CustomerServiceOutlined,
  RadarChartOutlined,
} from '@ant-design/icons';
import type { MenuDataItem } from '@ant-design/pro-components';
import { type ComponentType, createElement } from 'react';

/** 分组与组内模块（模块 = 一级路由的第一段路径），顺序即显示顺序；icon 显示在顶栏分组上（组内模块图标之外另选，不重复） */
export const MENU_GROUPS: {
  key: string;
  icon: ComponentType;
  modules: string[];
}[] = [
  {
    // 资源全生命周期：资产纳管 → 编排 → 容器 → 交付 → 作业 → 成本
    key: 'delivery',
    icon: CloudServerOutlined,
    modules: ['cmdb', 'provision', 'k8s', 'cicd', 'job', 'cost'],
  },
  {
    // 监控告警 → 日志链路 → 故障 → 值班：可观测的发现与响应闭环
    key: 'observe',
    icon: RadarChartOutlined,
    modules: ['monitor', 'telemetry', 'incident', 'oncall'],
  },
  {
    // 工单 → 流程 → 知识库：面向服务台与协作
    key: 'service',
    icon: CustomerServiceOutlined,
    modules: ['ticket', 'workflow', 'knowledge'],
  },
  {
    // 智能体 → 智能助手（成员图标是实验瓶与机器人，分组取「智能」的灯泡）
    key: 'ai',
    icon: BulbOutlined,
    modules: ['agent', 'assistant'],
  },
  {
    // 通知 → 审计 → 系统管理：平台自身的治理
    key: 'platform',
    icon: ControlOutlined,
    modules: ['notify', 'audit', 'system'],
  },
];

const GROUP_KEY_PREFIX = 'menu-group:';

/** 分组菜单项上记着的落点（见 landingPath） */
export const menuGroupTarget = (item: MenuDataItem): string | undefined =>
  typeof item.key === 'string' && item.key.startsWith(GROUP_KEY_PREFIX)
    ? (item.groupTarget as string | undefined)
    : undefined;

const moduleOf = (path?: string) => path?.split('/')[1] ?? '';

const visible = (item: MenuDataItem) => !!item.name && !item.hideInMenu;

/**
 * 当前页所在的模块在侧栏菜单里的 key。模块是一级路由，菜单项的 key 就是它的地址；
 * 不属于任何模块的页面（首页等）没有对应项
 */
export const moduleKeyOf = (pathname: string): string | undefined => {
  const module = moduleOf(pathname);
  return module ? `/${module}` : undefined;
};

/**
 * 点分组时进模块的哪个地址。模块有自己的入口页（与模块同地址的子路由，按权限落到合适的子页）就用它；
 * 没有入口页的模块（通知管理、系统管理——/notify、/system 本身打开是空白）取它第一个可见的叶子页面。
 * 菜单数据已按权限过滤，取到的一定是当前用户能进的页面。
 */
const landingPath = (item: MenuDataItem): string | undefined => {
  const children = item.children ?? [];
  if (children.some((child) => child.path === item.path)) return item.path;
  const child = children.find(visible);
  return child ? landingPath(child) : item.path;
};

/**
 * 把一级菜单归进分组。不属于任何分组的（首页、个人设置、免登录页等）原样留在一级、排在前面；
 * 一个可见模块都没有的分组不生成，它的（隐藏的）路由同样原样留在一级。
 */
export const groupMenuData = (menuData: MenuDataItem[]): MenuDataItem[] => {
  const position = new Map<string, [group: number, index: number]>();
  MENU_GROUPS.forEach((group, g) => {
    group.modules.forEach((name, i) => {
      position.set(name, [g, i]);
    });
  });

  const rest: MenuDataItem[] = [];
  const buckets: { item: MenuDataItem; index: number }[][] = MENU_GROUPS.map(
    () => [],
  );
  for (const item of menuData) {
    const at = position.get(moduleOf(item.path));
    if (at) buckets[at[0]].push({ item, index: at[1] });
    else rest.push(item);
  }

  const groups: MenuDataItem[] = [];
  MENU_GROUPS.forEach((group, g) => {
    // 稳定排序：同一模块的几条路由（模块本身 + 挂在它名下的隐藏详情页）保持原有先后
    const children = buckets[g]
      .map((entry, order) => ({ ...entry, order }))
      .sort((a, b) => a.index - b.index || a.order - b.order)
      .map((entry) => entry.item);
    const first = children.find(visible);
    if (!first) {
      rest.push(...children);
      return;
    }
    groups.push({
      key: `${GROUP_KEY_PREFIX}${group.key}`,
      // 分组不是路由：这个地址只用来区分菜单项，不会被导航到（点击走 groupTarget）
      path: `/~group/${group.key}`,
      name: group.key,
      locale: `menu.group.${group.key}`,
      icon: createElement(group.icon),
      groupTarget: landingPath(first),
      children,
    });
  });
  return [...rest, ...groups];
};
