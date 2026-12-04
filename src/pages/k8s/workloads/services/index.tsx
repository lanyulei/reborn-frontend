/** 服务：Service */
import type React from 'react';
import { GVRS } from '@/features/k8s/meta';
import { type KindDef, KindPage } from '../../components/KindPage';

const KINDS: KindDef[] = [{ key: 'service', gvr: GVRS.service }];

const Page: React.FC = () => <KindPage kinds={KINDS} />;

export default Page;
