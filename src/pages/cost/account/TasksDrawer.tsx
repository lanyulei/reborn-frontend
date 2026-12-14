/** 拉取记录：一个账单账号的拉取任务（一个计费日一条，最近的在前）。 */
import type { ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { Drawer } from 'antd';
import type React from 'react';
import { formatAmount } from '@/features/cost/format';
import {
  COST_TASK_REASON_META,
  COST_TASK_STATUS_META,
} from '@/features/cost/meta';
import { listCostSyncTasks } from '@/services/cost/account';
import type {
  CostAccount,
  CostSyncTask,
  CostTaskStatus,
} from '@/services/cost/typings';
import { useEnumText, useT, useValueEnum } from '@/utils/i18n';
import { toTableResult } from '@/utils/table';
import { useCostStyles } from '../style';

export const TasksDrawer: React.FC<{
  account: CostAccount;
  onClose: () => void;
}> = ({ account, onClose }) => {
  const t = useT();
  const { styles } = useCostStyles();
  const statusEnum = useValueEnum(COST_TASK_STATUS_META);
  const reasonText = useEnumText(COST_TASK_REASON_META);

  const columns: ProColumns<CostSyncTask>[] = [
    {
      title: t('pages.cost.task.column.billingDay'),
      dataIndex: 'billingDay',
      search: false,
      width: 120,
    },
    {
      title: t('pages.cost.task.column.reason'),
      dataIndex: 'reason',
      search: false,
      width: 100,
      render: (_, record) =>
        record.reason ? reasonText(record.reason) : t('common.empty'),
    },
    {
      title: t('common.column.status'),
      dataIndex: 'status',
      valueEnum: statusEnum,
      width: 100,
    },
    {
      title: t('pages.cost.task.column.attempts'),
      dataIndex: 'attempts',
      search: false,
      align: 'right',
      width: 90,
      renderText: (_, record) => record.attempts ?? 0,
    },
    {
      title: t('pages.cost.task.column.lineCount'),
      dataIndex: 'lineCount',
      search: false,
      align: 'right',
      width: 100,
      renderText: (_, record) => record.lineCount ?? 0,
    },
    {
      title: t('pages.cost.amountWithCurrency', {
        currency: account.spec.currency ?? '',
      }),
      dataIndex: 'billedCost',
      search: false,
      align: 'right',
      render: (_, record) =>
        record.status === 2 ? (
          <span className={styles.amount}>
            {formatAmount(record.billedCost)}
          </span>
        ) : (
          t('common.empty')
        ),
    },
    {
      title: t('pages.cost.task.column.lastError'),
      dataIndex: 'lastError',
      search: false,
      ellipsis: true,
      width: 240,
    },
    {
      title: t('pages.cost.task.column.doneTime'),
      dataIndex: 'doneTime',
      valueType: 'dateTime',
      search: false,
      width: 170,
    },
  ];

  return (
    <Drawer
      title={t('pages.cost.task.title', { name: account.spec.name })}
      size={1000}
      open
      onClose={onClose}
      destroyOnHidden
    >
      <ProTable<CostSyncTask>
        size="small"
        rowKey="id"
        ghost
        search={{ labelWidth: 'auto' }}
        options={{ density: false, setting: false }}
        columns={columns}
        columnEmptyText={t('common.empty')}
        scroll={{ x: 'max-content' }}
        pagination={{ defaultPageSize: 20 }}
        request={async (params) =>
          toTableResult(
            await listCostSyncTasks({
              page: params.current,
              pageSize: params.pageSize,
              accountId: account.id,
              status: params.status
                ? (Number(params.status) as CostTaskStatus)
                : undefined,
            }),
          )
        }
      />
    </Drawer>
  );
};

export default TasksDrawer;
