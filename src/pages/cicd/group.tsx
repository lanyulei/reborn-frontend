/**
 * 菜单分组入口（/cicd/admin）：跳到分组里第一个有权限的页面。
 */
import type React from 'react';
import { RouteGroupLanding } from '@/components/RouteTabs';
import { GROUPS } from '@/features/cicd/groups';

const CicdGroup: React.FC = () => <RouteGroupLanding groups={GROUPS} />;

export default CicdGroup;
