/** 变更计划列表：变更记录页与资源栈详情共用（给了 stackId 即只看这个栈的，不带筛选栏）。 */
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { Link } from '@umijs/max';
import { Tag } from 'antd';
import type React from 'react';
import { listProvisionPlans } from '@/services/provision/plan';
import {
  PROVISION_PLAN_STATUSES,
  type ProvisionPlan,
  type ProvisionPlanStatus,
} from '@/services/provision/typings';
import { useOptions, useT } from '@/utils/i18n';
import { toTableResult } from '@/utils/table';
import { fetchStackOptions, useUserText } from './hooks';
import { PLAN_STATUS_META } from './meta';
import { Counts, EnumBadge } from './tags';

export const PlanTable: React.FC<{
  stackId?: string;
  actionRef?: React.Ref<ActionType | undefined>;
  /** 自动刷新间隔（毫秒）；不给不刷新 */
  polling?: number;
}> = ({ stackId, actionRef, polling }) => {
  const t = useT();
  const userText = useUserText();
  const statusOptions = useOptions(PLAN_STATUS_META, PROVISION_PLAN_STATUSES);
  const embedded = Boolean(stackId);

  const columns: ProColumns<ProvisionPlan>[] = [
    {
      title: t('pages.provision.common.stack'),
      dataIndex: 'stackId',
      valueType: 'select',
      request: fetchStackOptions,
      fieldProps: { showSearch: true },
      hideInTable: embedded,
      render: (_, record) => (
        <Link to={`/provision/stack/${record.stackId}`}>
          {record.stackName || record.stackId.slice(0, 8)}
        </Link>
      ),
    },
    {
      title: t('pages.provision.plan.column.kind'),
      dataIndex: 'destroy',
      search: false,
      width: 110,
      render: (_, record) =>
        record.destroy ? (
          <Tag color="error">{t('pages.provision.plan.kind.destroy')}</Tag>
        ) : (
          <Tag>{t('pages.provision.plan.kind.change')}</Tag>
        ),
    },
    {
      title: t('common.column.status'),
      dataIndex: 'status',
      valueType: 'select',
      fieldProps: { options: statusOptions },
      width: 130,
      render: (_, record) => (
        <>
          <EnumBadge meta={PLAN_STATUS_META} value={record.status} />
          {record.elevated && record.status === 'pending' && (
            <Tag color="warning" style={{ marginInlineStart: 8 }}>
              {t('pages.provision.plan.elevated')}
            </Tag>
          )}
        </>
      ),
    },
    {
      title: t('pages.provision.plan.column.counts'),
      dataIndex: 'counts',
      search: false,
      width: 150,
      render: (_, record) => <Counts counts={record.counts} />,
    },
    {
      title: t('pages.provision.common.creator'),
      dataIndex: 'creator',
      search: false,
      width: 140,
      renderText: (_, record) => userText(record.creator),
    },
    {
      title: t('common.column.createTime'),
      dataIndex: 'createTime',
      valueType: 'dateTime',
      search: false,
      width: 170,
    },
    {
      title: t('pages.provision.plan.column.expireTime'),
      dataIndex: 'expireTime',
      valueType: 'dateTime',
      search: false,
      width: 170,
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 80,
      render: (_, record) => (
        <Link to={`/provision/plan/${record.id}`}>
          {t('common.action.view')}
        </Link>
      ),
    },
  ];

  return (
    <ProTable<ProvisionPlan>
      cardBordered={!embedded}
      ghost={embedded}
      size={embedded ? 'small' : undefined}
      rowKey="id"
      actionRef={actionRef}
      search={embedded ? false : { labelWidth: 'auto' }}
      options={embedded ? false : undefined}
      columns={columns}
      columnEmptyText={t('common.empty')}
      scroll={{ x: 'max-content' }}
      polling={polling}
      request={async (params) =>
        toTableResult(
          await listProvisionPlans({
            page: params.current,
            pageSize: params.pageSize,
            stackId: stackId ?? (params.stackId || undefined),
            status: (params.status as ProvisionPlanStatus) || undefined,
          }),
        )
      }
    />
  );
};
