/**
 * /cicd 落地：按权限跳到第一个可访问的子页。
 */
import type React from 'react';
import { AccessLanding, type Landing } from '@/components/RouteTabs';

const LANDINGS: Landing[] = [
  ['canCicdWorkbench', '/cicd/workbench'],
  ['canCicdApp', '/cicd/app'],
  ['canCicdPipeline', '/cicd/pipeline'],
  ['canCicdRun', '/cicd/run'],
  ['canCicdRelease', '/cicd/release'],
  ['canCicdStats', '/cicd/stats'],
  ['canCicdIntegration', '/cicd/integration'],
  ['canCicdAdmin', '/cicd/admin'],
];

const CicdIndex: React.FC = () => <AccessLanding landings={LANDINGS} />;

export default CicdIndex;
