/** 保密字典：Secret。值默认掩码，持有权限时可在详情里查看明文（记入审计） */
import type React from 'react';
import { GVRS } from '@/features/k8s/meta';
import { type KindDef, KindPage } from '../../components/KindPage';

const KINDS: KindDef[] = [{ key: 'secret', gvr: GVRS.secret }];

const Page: React.FC = () => <KindPage kinds={KINDS} />;

export default Page;
