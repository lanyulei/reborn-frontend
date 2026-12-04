/** 工作负载：Deployment / StatefulSet / DaemonSet */
import type React from 'react';
import { GVRS } from '@/features/k8s/meta';
import { type KindDef, KindPage } from '../../components/KindPage';

const KINDS: KindDef[] = [
  { key: 'deployment', gvr: GVRS.deployment },
  { key: 'statefulset', gvr: GVRS.statefulSet },
  { key: 'daemonset', gvr: GVRS.daemonSet },
];

const Page: React.FC = () => <KindPage kinds={KINDS} />;

export default Page;
