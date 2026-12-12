/**
 * 日志链路设置：关联规则 / 脱敏规则 / 限额三个页签，当前页签记在地址的 ?tab= 里。
 */
import { PageContainer } from '@ant-design/pro-components';
import { useSearchParams } from '@umijs/max';
import type React from 'react';
import { TelemetryUnavailableAlert } from '@/features/telemetry/UnavailableAlert';
import { useT } from '@/utils/i18n';
import { LimitsForm } from './LimitsForm';
import { LinkRules } from './LinkRules';
import { MaskRules } from './MaskRules';

const TABS = ['link', 'mask', 'limits'] as const;
type TabKey = (typeof TABS)[number];

const SettingPage: React.FC = () => {
  const t = useT();
  const [searchParams, setSearchParams] = useSearchParams();
  const param = searchParams.get('tab');
  const active: TabKey = TABS.includes(param as TabKey)
    ? (param as TabKey)
    : 'link';

  return (
    <PageContainer
      title={false}
      tabList={TABS.map((key) => ({
        key,
        tab: t(`pages.telemetry.setting.tab.${key}`),
      }))}
      tabActiveKey={active}
      onTabChange={(key) => setSearchParams({ tab: key }, { replace: true })}
    >
      <TelemetryUnavailableAlert />
      {active === 'link' && <LinkRules />}
      {active === 'mask' && <MaskRules />}
      {active === 'limits' && <LimitsForm />}
    </PageContainer>
  );
};

export default SettingPage;
