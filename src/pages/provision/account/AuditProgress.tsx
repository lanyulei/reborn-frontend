/** 云账号审计日志的接入进度：每个地域读到了哪个时间、最近一次拉取是否出错。点开云账号列表里的「已接入」时加载。 */
import { useQuery } from '@umijs/max';
import { Spin, Table, Tooltip } from 'antd';
import type React from 'react';
import { listProvisionAuditCursors } from '@/services/provision/drift';
import type { ProvisionAuditCursor } from '@/services/provision/typings';
import { formatTime } from '@/utils/format';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { useProvisionStyles } from '../components/styles';

export const AuditProgress: React.FC<{ accountId: string }> = ({
  accountId,
}) => {
  const t = useT();
  const { styles } = useProvisionStyles();
  const { data, isLoading } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'audit-cursors', accountId],
    queryFn: () =>
      listProvisionAuditCursors(accountId, { silent: true })
        .then((res) => res.items ?? [])
        .catch(() => [] as ProvisionAuditCursor[]),
  });
  if (isLoading) return <Spin size="small" />;
  if (!data?.length) {
    return (
      <span className={styles.hint}>
        {t('pages.provision.account.audit.none')}
      </span>
    );
  }
  return (
    <Table<ProvisionAuditCursor>
      size="small"
      rowKey="region"
      pagination={false}
      style={{ width: 560 }}
      dataSource={data}
      columns={[
        {
          title: t('pages.provision.stack.column.region'),
          dataIndex: 'region',
        },
        {
          title: t('pages.provision.account.audit.cursor'),
          render: (_, row) => formatTime(row.cursorTime) || t('common.empty'),
        },
        {
          title: t('pages.provision.account.audit.lastPull'),
          render: (_, row) => formatTime(row.lastPullTime) || t('common.empty'),
        },
        {
          title: t('pages.provision.account.audit.events'),
          align: 'right',
          render: (_, row) => row.events ?? '0',
        },
        {
          title: t('common.column.status'),
          render: (_, row) =>
            row.lastError ? (
              <Tooltip title={row.lastError}>
                <span className={styles.delete}>
                  {t('pages.provision.account.audit.failed', {
                    count: row.failCount ?? 1,
                  })}
                </span>
              </Tooltip>
            ) : (
              t('pages.provision.account.audit.ok')
            ),
        },
      ]}
    />
  );
};
