/**
 * 交付集成（/cicd/integration，独立菜单项）：代码源 / 镜像仓库 / 全局凭据 / webhook 投递 / 评论命令五个页签（?tab=）。
 * 各页签的实现分别在同目录的 ScmTab / RegistryTab / WebhookTab / IdentityTab / MrCommandTab 里。
 */
import { PageContainer } from '@ant-design/pro-components';
import type React from 'react';
import { usePermissions } from '@/services/system/permissions';
import { useT } from '@/utils/i18n';
import { useUrlParams } from '@/utils/urlState';
import { CredentialTable } from './CredentialTable';
import { IdentityTab } from './IdentityTab';
import { MrCommandHelp, MrCommandTab } from './MrCommandTab';
import { RegistryTab } from './RegistryTab';
import { ScmTab } from './ScmTab';
import { WebhookTab } from './WebhookTab';

const IntegrationPage: React.FC = () => {
  const t = useT();
  const has = usePermissions();
  const [params, patch] = useUrlParams();
  const items = [
    {
      key: 'scm',
      label: t('pages.cicd.integration.tab.scm'),
      children: <ScmTab />,
    },
    {
      key: 'registry',
      label: t('pages.cicd.integration.tab.registry'),
      children: <RegistryTab />,
    },
    {
      key: 'credential',
      label: t('pages.cicd.integration.tab.credential'),
      children: (
        <CredentialTable page canManage={has('cicd.integration.credential')} />
      ),
    },
    {
      key: 'webhook',
      label: t('pages.cicd.integration.tab.webhook'),
      children: <WebhookTab />,
    },
    {
      key: 'mr-command',
      label: (
        <span>
          {t('pages.cicd.mrCommand.tab')}
          <MrCommandHelp />
        </span>
      ),
      children: <MrCommandTab />,
    },
    ...(has('cicd.integration.identity')
      ? [
          {
            key: 'identity',
            label: t('pages.cicd.integration.tab.identity'),
            children: <IdentityTab />,
          },
        ]
      : []),
  ];
  // 与交付管理各页同一种外壳：无标题的 PageContainer，页签放在页头（这里的页签是本页的四个分区，按 ?tab= 切换）
  const active = items.find((it) => it.key === params.get('tab')) ?? items[0];
  return (
    <PageContainer
      title={false}
      tabList={items.map((it) => ({ key: it.key, tab: it.label }))}
      tabActiveKey={active.key}
      onTabChange={(key) => patch({ tab: key === 'scm' ? undefined : key })}
    >
      {active.children}
    </PageContainer>
  );
};

export default IntegrationPage;
