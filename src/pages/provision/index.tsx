/**
 * /provision 落地：按权限跳到第一个可访问的子页（同 /job 的落地方式）。
 */
import type React from 'react';
import { AccessLanding, type Landing } from '@/components/RouteTabs';

const LANDINGS: Landing[] = [
  ['canProvisionStack', '/provision/stack'],
  ['canProvisionPlan', '/provision/plan'],
  ['canProvisionPermit', '/provision/permit'],
  ['canProvisionTemplate', '/provision/template'],
  ['canProvisionAccount', '/provision/account'],
  ['canProvisionRunner', '/provision/runner'],
];

const ProvisionIndex: React.FC = () => <AccessLanding landings={LANDINGS} />;

export default ProvisionIndex;
