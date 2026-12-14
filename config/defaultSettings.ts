import type { ProLayoutProps } from '@ant-design/pro-components';

/**
 * @name
 */
const Settings: ProLayoutProps & {
  logo?: string;
} = {
  navTheme: 'light',
  colorPrimary: '#2468f2',
  layout: 'mix',
  // 顶栏显示一级分组，侧栏显示当前分组下的菜单（分组见 src/features/layout/menuGroups.ts）
  splitMenus: true,
  contentWidth: 'Fluid',
  fixedHeader: false,
  fixSiderbar: true,
  colorWeak: false,
  title: 'Reborn',
  // 缺省 logo 用自带的 public/logo.svg（不依赖外部地址）；系统配置里上传了 logo 时以它为准（见 app.tsx）
  logo: '/logo.svg',
  iconfontUrl: '',
  token: {
    // 顶栏自己不铺底色：它的底是与页面底同一张渐变（见 global.less 的 --shell-bg）；
    // 分组的选中态是一层很淡的主题色底 + 主题色文字（不加投影，融在顶栏的渐变里）
    header: {
      colorBgHeader: 'transparent',
      colorTextMenuSelected: 'var(--ant-color-primary)',
      colorBgMenuItemSelected:
        'color-mix(in srgb, var(--ant-color-primary) 12%, transparent)',
    },
    // 侧栏同样透明；选中项是实心主题色 + 白字（底色的渐变见 global.less）
    sider: {
      colorMenuBackground: 'transparent',
      colorBgMenuItemSelected: 'var(--ant-color-primary)',
      colorTextMenuSelected: '#fff',
    },
  },
};

export default Settings;
