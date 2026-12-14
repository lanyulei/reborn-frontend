/**
 * 月度对账：月份结束且该月没有待处理任务后，比对云厂商给出的整月应付金额与平台明细合计
 * （差额不超过 1 个币种单位或万分之一视为一致）。最近的在前，至多 36 个月。
 */
import { useQuery } from '@umijs/max';
import { Alert, Badge, Drawer, Table } from 'antd';
import type React from 'react';
import { formatAmount } from '@/features/cost/format';
import { COST_CHECK_STATUS_META } from '@/features/cost/meta';
import { listCostMonthChecks } from '@/services/cost/account';
import type { CostAccount, CostMonthCheck } from '@/services/cost/typings';
import { formatTime } from '@/utils/format';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { useCostStyles } from '../style';

const NO_CHECKS: CostMonthCheck[] = [];
const BADGE = {
  Success: 'success',
  Error: 'error',
  Default: 'default',
  Processing: 'processing',
  Warning: 'warning',
} as const;

export const ChecksDrawer: React.FC<{
  account: CostAccount;
  onClose: () => void;
}> = ({ account, onClose }) => {
  const t = useT();
  const { styles } = useCostStyles();
  // 失败由请求层提示，这里按空列表显示
  const { data: items = NO_CHECKS, isFetching } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cost', 'month-checks', account.id],
    queryFn: () =>
      listCostMonthChecks(account.id)
        .then((res) => res.items ?? NO_CHECKS)
        .catch(() => NO_CHECKS),
  });

  const amount = (value?: string) =>
    value ? (
      <span className={styles.amount}>{formatAmount(value)}</span>
    ) : (
      t('common.empty')
    );

  return (
    <Drawer
      title={t('pages.cost.check.title', { name: account.spec.name })}
      size={900}
      open
      onClose={onClose}
      destroyOnHidden
    >
      <Alert
        className={styles.notice}
        type="info"
        showIcon
        title={t('pages.cost.check.intro')}
      />
      <Table<CostMonthCheck>
        size="small"
        rowKey="billingMonth"
        loading={isFetching}
        pagination={false}
        dataSource={items}
        columns={[
          {
            title: t('pages.cost.check.column.month'),
            dataIndex: 'billingMonth',
            width: 100,
          },
          {
            title: t('common.column.status'),
            width: 110,
            render: (_, record) => {
              const meta = COST_CHECK_STATUS_META[record.status ?? 3];
              return (
                <Badge
                  status={BADGE[meta?.status ?? 'Default']}
                  text={meta ? t(meta.textId) : record.status}
                />
              );
            },
          },
          {
            title: t('pages.cost.check.column.providerTotal'),
            align: 'right',
            render: (_, record) => amount(record.providerTotal),
          },
          {
            title: t('pages.cost.check.column.lineTotal'),
            align: 'right',
            render: (_, record) => amount(record.lineTotal),
          },
          {
            title: t('pages.cost.check.column.message'),
            dataIndex: 'message',
            ellipsis: true,
          },
          {
            title: t('pages.cost.check.column.checkTime'),
            width: 170,
            render: (_, record) =>
              formatTime(record.checkTime) || t('common.empty'),
          },
        ]}
      />
    </Drawer>
  );
};

export default ChecksDrawer;
