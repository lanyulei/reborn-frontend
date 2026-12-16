/** 执行记录：计划、执行、只读核对、状态同步的每一次运行。有未结束的运行时每 10 秒刷新。 */
import type React from 'react';
import { RouteTabsPage } from '@/components/RouteTabs';
import { usePageVisible } from '@/utils/usePageVisible';
import { CHANGE_TABS } from '../components/groups';
import { RunTable } from '../components/RunTable';

const ProvisionRunPage: React.FC = () => {
  const visible = usePageVisible();
  return (
    <RouteTabsPage tabs={CHANGE_TABS}>
      <RunTable polling={visible ? 10_000 : undefined} />
    </RouteTabsPage>
  );
};

export default ProvisionRunPage;
