/** 自动伸缩：HorizontalPodAutoscaler */
import type React from 'react';
import { GVRS } from '@/features/k8s/meta';
import { type KindDef, KindPage } from '../../components/KindPage';

const KINDS: KindDef[] = [{ key: 'hpa', gvr: GVRS.hpa }];

const Page: React.FC = () => <KindPage kinds={KINDS} />;

export default Page;
