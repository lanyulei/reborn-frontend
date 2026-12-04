/** 容器组：Pod */
import type React from 'react';
import { GVRS } from '@/features/k8s/meta';
import { type KindDef, KindPage } from '../../components/KindPage';

const KINDS: KindDef[] = [{ key: 'pod', gvr: GVRS.pod }];

const Page: React.FC = () => <KindPage kinds={KINDS} />;

export default Page;
