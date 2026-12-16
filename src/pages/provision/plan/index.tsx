/** 变更计划：每次变更先生成一份计划，批准后执行的就是被批准的那一份。 */
import type React from 'react';
import { RouteTabsPage } from '@/components/RouteTabs';
import { CHANGE_TABS } from '../components/groups';
import { PlanTable } from '../components/PlanTable';

const ProvisionPlanPage: React.FC = () => (
  <RouteTabsPage tabs={CHANGE_TABS}>
    <PlanTable />
  </RouteTabsPage>
);

export default ProvisionPlanPage;
