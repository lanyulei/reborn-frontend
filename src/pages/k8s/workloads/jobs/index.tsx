/** 任务：Job */
import type React from 'react';
import { GVRS } from '@/features/k8s/meta';
import { type KindDef, KindPage } from '../../components/KindPage';

const KINDS: KindDef[] = [{ key: 'job', gvr: GVRS.job }];

const Page: React.FC = () => <KindPage kinds={KINDS} />;

export default Page;
