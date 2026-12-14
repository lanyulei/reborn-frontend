/**
 * /cost 落地：按权限跳到第一个可访问的子页（同 /telemetry 的落地方式）。
 */
import type React from 'react';
import { AccessLanding, type Landing } from '@/components/RouteTabs';

const LANDINGS: Landing[] = [
  ['canCostOverview', '/cost/overview'],
  ['canCostResource', '/cost/resource'],
  ['canCostAnomaly', '/cost/anomaly'],
  ['canCostAdvisor', '/cost/advisor'],
  ['canCostBudget', '/cost/budget'],
  ['canCostDigest', '/cost/digest'],
  ['canCostAllocation', '/cost/allocation'],
  ['canCostAccount', '/cost/account'],
];

const CostIndex: React.FC = () => <AccessLanding landings={LANDINGS} />;

export default CostIndex;
