import {
  LogoutOutlined,
  QuestionCircleOutlined,
  UserOutlined,
} from '@ant-design/icons';
import { history, useModel } from '@umijs/max';
import type { MenuProps } from 'antd';
import { App, Spin } from 'antd';
import React, { startTransition } from 'react';
import { logout } from '@/services/system/auth';
import { redirectToLogin } from '@/services/system/request';
import { useT } from '@/utils/i18n';
import HeaderDropdown from '../HeaderDropdown';

type GlobalHeaderRightProps = {
  children?: React.ReactNode;
};

const loginOut = async () => {
  try {
    // 吊销服务端刷新令牌；失败不阻塞本地登出
    await logout();
  } catch {
    // ignore
  }
  // 与请求层 401 处理同一套：清令牌并带 redirect 回到登录页
  redirectToLogin();
};

export const AvatarDropdown: React.FC<GlobalHeaderRightProps> = ({
  children,
}) => {
  const { initialState, setInitialState } = useModel('@@initialState');
  const { modal } = App.useApp();
  const t = useT();

  const menuItems: MenuProps['items'] = [
    {
      key: 'settings',
      icon: <UserOutlined />,
      label: t('component.avatar.settings'),
    },
    {
      key: 'help',
      icon: <QuestionCircleOutlined />,
      label: t('help.title'),
    },
    { type: 'divider' },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: t('component.avatar.logout'),
    },
  ];

  const onMenuClick: MenuProps['onClick'] = (event) => {
    const { key } = event;
    if (key === 'settings') {
      history.push('/account/settings');
      return;
    }
    if (key === 'help') {
      // 新标签页打开，不打断当前页面（与顶栏的帮助图标一致）
      window.open(history.createHref('/help'), '_blank', 'noopener');
      return;
    }
    if (key === 'logout') {
      // 二次确认后再退出，避免误触
      modal.confirm({
        title: t('component.avatar.logout'),
        content: t('component.avatar.logout.confirm'),
        onOk: async () => {
          startTransition(() => {
            setInitialState((s) => ({ ...s, currentUser: undefined }));
          });
          await loginOut();
        },
      });
    }
  };

  if (!initialState) {
    return <Spin size="small" />;
  }

  const { currentUser } = initialState;

  if (!currentUser) {
    return <Spin size="small" />;
  }

  return (
    <HeaderDropdown
      placement="bottomRight"
      menu={{
        selectedKeys: [],
        onClick: onMenuClick,
        items: menuItems,
      }}
      arrow
    >
      {children}
    </HeaderDropdown>
  );
};
