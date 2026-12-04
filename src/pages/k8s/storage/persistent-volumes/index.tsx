/** 持久卷：PersistentVolume（集群级） */
import type React from 'react';
import { GVRS } from '@/features/k8s/meta';
import { type KindDef, KindPage } from '../../components/KindPage';

const KINDS: KindDef[] = [{ key: 'pv', gvr: GVRS.pv, namespaced: false }];

const Page: React.FC = () => <KindPage kinds={KINDS} />;

export default Page;
