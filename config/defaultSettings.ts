import type { ProLayoutProps } from '@ant-design/pro-components';

/**
 * @name
 */
const Settings: ProLayoutProps & {
  logo?: string;
} = {
  navTheme: 'light',
  colorPrimary: '#1677ff',
  layout: 'mix',
  // 顶栏显示一级分组，侧栏显示当前分组下的菜单（分组见 src/features/layout/menuGroups.ts）
  splitMenus: true,
  contentWidth: 'Fluid',
  fixedHeader: false,
  fixSiderbar: true,
  colorWeak: false,
  title: 'LanYuLei',
  logo: 'https://gw.alipayobjects.com/zos/rmsportal/KDpgvguMpGfqaHPjicRK.svg',
  iconfontUrl: '',
  token: {
    // 顶栏分组的选中态：主题色文字 + 主题色浅底，与侧栏的选中项一致（缺省只是略深的文字，不明显）。
    // 用 CSS 变量而不是固定色值：跟随「主题色」设置与暗色主题
    header: {
      colorTextMenuSelected: 'var(--ant-color-primary)',
      colorBgMenuItemSelected: 'var(--ant-color-primary-bg)',
    },
  },
};

export default Settings;
