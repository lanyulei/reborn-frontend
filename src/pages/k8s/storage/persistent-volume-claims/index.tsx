/** 持久卷声明：PersistentVolumeClaim */
import type React from 'react';
import { GVRS } from '@/features/k8s/meta';
import { type KindDef, KindPage } from '../../components/KindPage';

const KINDS: KindDef[] = [{ key: 'pvc', gvr: GVRS.pvc }];

const Page: React.FC = () => <KindPage kinds={KINDS} />;

export default Page;
