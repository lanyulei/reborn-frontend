/** 角色：Role（命名空间级）/ ClusterRole（集群级） */
import type React from 'react';
import { GVRS } from '@/features/k8s/meta';
import { type KindDef, KindPage } from '../../components/KindPage';

const KINDS: KindDef[] = [
  { key: 'role', gvr: GVRS.role },
  { key: 'clusterrole', gvr: GVRS.clusterRole, namespaced: false },
];

const Page: React.FC = () => <KindPage kinds={KINDS} />;

export default Page;
