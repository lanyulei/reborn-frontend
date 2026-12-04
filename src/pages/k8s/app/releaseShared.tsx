// Release 列表与详情共用：状态徽标
import { Badge } from 'antd';
import type React from 'react';

const STATUS_BADGE: Record<
  string,
  'success' | 'processing' | 'error' | 'default' | 'warning'
> = {
  deployed: 'success',
  failed: 'error',
  superseded: 'default',
  uninstalled: 'default',
  uninstalling: 'processing',
  'pending-install': 'processing',
  'pending-upgrade': 'processing',
  'pending-rollback': 'processing',
};

export const ReleaseStatus: React.FC<{ status: string }> = ({ status }) => (
  <Badge status={STATUS_BADGE[status] ?? 'warning'} text={status} />
);
