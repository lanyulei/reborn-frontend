import type { ProLayoutProps } from '@ant-design/pro-components';
import {
  cloneElement,
  createElement,
  isValidElement,
  type ReactNode,
  useState,
} from 'react';
import { moduleKeyOf } from './menuGroups';

type MenuContentRender = Exclude<
  ProLayoutProps['menuContentRender'],
  false | undefined
>;

interface OpenStateProps {
  /** ProLayout 渲染出来的侧栏菜单 */
  menu: ReactNode;
  pathname?: string;
}

/** 菜单组件（ProLayout 的 BaseMenu）接受的两项展开状态属性 */
interface SiderMenuProps {
  openKeys?: string[];
  onOpenChange?: (keys: string[]) => void;
}

/** 地址变了就只展开当前页所在的模块 */
const openKeysFor = (pathname?: string): string[] => {
  const key = moduleKeyOf(pathname ?? '');
  return key ? [key] : [];
};

/**
 * 侧栏展开哪些模块由这里管，受控地交给菜单组件。
 *
 * ProLayout 默认把展开状态存在菜单组件内部：地址变化后先按旧状态渲染一帧，提交之后才在 effect 里改成
 * 当前页所在的模块。同一分组内切模块，这只是正常的收起 / 展开动画；切顶部分组时整棵菜单都是新的，
 * 新菜单会先以「全部收起」的样子出现，再把选中的模块展开一次。这里在渲染时直接按当前地址算出来，
 * 新菜单第一帧就是展开的。地址不变期间沿用用户手动展开 / 收起的结果。
 *
 * 做法依赖 ProLayout 的 menuContentRender 给出的默认菜单接受 openKeys / onOpenChange（BaseMenu 的属性）；
 * 做不到时菜单退回组件内部管理展开状态，只是又会出现上面那段先收起再展开。
 */
const SiderMenuOpenState = ({ menu, pathname }: OpenStateProps) => {
  const [lastPathname, setLastPathname] = useState(pathname);
  const [openKeys, setOpenKeys] = useState(() => openKeysFor(pathname));
  let next = openKeys;
  if (pathname !== lastPathname) {
    // 在渲染期间同步 state（不经 effect），首帧就是结果
    next = openKeysFor(pathname);
    setLastPathname(pathname);
    setOpenKeys(next);
  }
  if (!isValidElement<SiderMenuProps>(menu)) return menu;
  return cloneElement(menu, { openKeys: next, onOpenChange: setOpenKeys });
};

/** 交给 ProLayout 的 menuContentRender */
export const siderMenuContentRender: MenuContentRender = (props, menu) =>
  createElement(SiderMenuOpenState, {
    menu,
    pathname: props.location?.pathname,
  });
