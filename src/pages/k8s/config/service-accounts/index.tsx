/** 服务账号：ServiceAccount */
import type React from 'react';
import { GVRS } from '@/features/k8s/meta';
import { type KindDef, KindPage } from '../../components/KindPage';

const KINDS: KindDef[] = [{ key: 'serviceaccount', gvr: GVRS.serviceAccount }];

const Page: React.FC = () => <KindPage kinds={KINDS} />;

export default Page;
