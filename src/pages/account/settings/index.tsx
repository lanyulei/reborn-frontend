import { GridContent } from '@ant-design/pro-components';
import { useSearchParams } from '@umijs/max';
import { Menu } from 'antd';
import React, { useState } from 'react';
import { useT } from '@/utils/i18n';
import BaseView from './components/base';
import BindingView from './components/binding';
import SecurityView from './components/security';
import useStyles from './style';

type SettingsStateKeys = 'base' | 'security' | 'binding';

const MENU_KEYS: SettingsStateKeys[] = ['base', 'security', 'binding'];

const VIEWS: Record<SettingsStateKeys, React.FC> = {
  base: BaseView,
  security: SecurityView,
  binding: BindingView,
};

/** 个人设置：左侧分区菜单 + 右侧内容（参考 Ant Design Pro account/settings，按后端能力裁剪） */
const Settings: React.FC = () => {
  const { styles } = useStyles();
  const t = useT();
  // ?tab=security 直达安全设置（强制修改初始密码的跳转），?tab=binding 直达账号绑定
  // （三方登录回调页绑定完成后的落点）；代码平台授权绑定跳回时只带 state 与 code（或 error），
  // 也落到账号绑定；缺省仍是基本设置
  const [searchParams] = useSearchParams();
  const [selectKey, setSelectKey] = useState<SettingsStateKeys>(() => {
    const tab = searchParams.get('tab') as SettingsStateKeys;
    if (MENU_KEYS.includes(tab)) return tab;
    if (searchParams.has('state') || searchParams.has('error'))
      return 'binding';
    return 'base';
  });
  const View = VIEWS[selectKey];

  const menuLabel = (key: SettingsStateKeys) => t(`pages.account.menu.${key}`);

  return (
    <GridContent>
      <div className={styles.main}>
        <div className={styles.leftMenu}>
          <Menu
            mode="inline"
            selectedKeys={[selectKey]}
            onClick={({ key }) => {
              setSelectKey(key as SettingsStateKeys);
            }}
            items={MENU_KEYS.map((key) => ({ key, label: menuLabel(key) }))}
          />
        </div>
        <div className={styles.right}>
          <div className={styles.title}>{menuLabel(selectKey)}</div>
          <View />
        </div>
      </div>
    </GridContent>
  );
};

export default Settings;
