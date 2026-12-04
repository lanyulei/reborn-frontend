/** 存储类：StorageClass（集群级） */
import type React from 'react';
import { GVRS } from '@/features/k8s/meta';
import { type KindDef, KindPage } from '../../components/KindPage';

const KINDS: KindDef[] = [
  { key: 'storageclass', gvr: GVRS.storageClass, namespaced: false },
];

const Page: React.FC = () => <KindPage kinds={KINDS} />;

export default Page;
