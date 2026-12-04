/** 网络策略：NetworkPolicy */
import type React from 'react';
import { GVRS } from '@/features/k8s/meta';
import { type KindDef, KindPage } from '../../components/KindPage';

const KINDS: KindDef[] = [{ key: 'networkpolicy', gvr: GVRS.networkPolicy }];

const Page: React.FC = () => <KindPage kinds={KINDS} />;

export default Page;
