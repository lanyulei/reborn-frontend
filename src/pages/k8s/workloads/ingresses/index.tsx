/** 应用路由：Ingress */
import type React from 'react';
import { GVRS } from '@/features/k8s/meta';
import { type KindDef, KindPage } from '../../components/KindPage';

const KINDS: KindDef[] = [{ key: 'ingress', gvr: GVRS.ingress }];

const Page: React.FC = () => <KindPage kinds={KINDS} />;

export default Page;
