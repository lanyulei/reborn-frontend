/** 定时任务：CronJob */
import type React from 'react';
import { GVRS } from '@/features/k8s/meta';
import { type KindDef, KindPage } from '../../components/KindPage';

const KINDS: KindDef[] = [{ key: 'cronjob', gvr: GVRS.cronJob }];

const Page: React.FC = () => <KindPage kinds={KINDS} />;

export default Page;
