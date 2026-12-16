/**
 * 日志链路设置：关联规则 / 脱敏规则 / 限额三个页签，当前页签记在地址的 ?tab= 里。
 */
import { PageContainer } from '@ant-design/pro-components';
import type React from 'react';
import { useT } from '@/utils/i18n';
import { useEnumParam } from '@/utils/urlState';
import { LimitsForm } from './LimitsForm';
import { LinkRules } from './LinkRules';
import { MaskRules } from './MaskRules';

const TABS = ['link', 'mask', 'limits'] as const;
type TabKey = (typeof TABS)[number];

const SettingPage: React.FC = () => {
  const t = useT();
  const [active, setActive] = useEnumParam<TabKey>('tab', TABS, 'link');

  return (
    <PageContainer
      title={false}
      tabList={TABS.map((key) => ({
        key,
        tab: t(`pages.telemetry.setting.tab.${key}`),
      }))}
      tabActiveKey={active}
      onTabChange={(key) => setActive(key as TabKey)}
    >
      {active === 'link' && <LinkRules />}
      {active === 'mask' && <MaskRules />}
      {active === 'limits' && <LimitsForm />}
    </PageContainer>
  );
};

export default SettingPage;
