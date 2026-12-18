/** 执行记录列表：变更记录页与资源栈详情共用（给了 stackId 即只看这个栈的，不带筛选栏）。 */
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { Link } from '@umijs/max';
import { App, Tag } from 'antd';
import type React from 'react';
import { useRef } from 'react';
import { ConfirmLink } from '@/components/TableActions';
import {
  cancelProvisionRun,
  listProvisionRuns,
  stopProvisionRun,
} from '@/services/provision/run';
import {
  PROVISION_RUN_KINDS,
  PROVISION_RUN_STATUSES,
  type ProvisionRun,
  type ProvisionRunKind,
  type ProvisionRunStatus,
} from '@/services/provision/typings';
import { usePermissions } from '@/services/system/permissions';
import { useEnumText, useOptions, useT } from '@/utils/i18n';
import { toTableResult } from '@/utils/table';
import { formatDuration, secondsBetween } from './format';
import { fetchStackOptions, useUserText } from './hooks';
import { RUN_KIND_META, RUN_STATUS_META, TRIGGER_META } from './meta';
import { Counts, EnumBadge } from './tags';

export const RunTable: React.FC<{
  stackId?: string;
  polling?: number;
}> = ({ stackId, polling }) => {
  const t = useT();
  const { message } = App.useApp();
  const has = usePermissions();
  const userText = useUserText();
  const actionRef = useRef<ActionType>(null);
  const kindText = useEnumText(RUN_KIND_META);
  const triggerText = useEnumText(TRIGGER_META);
  const kindOptions = useOptions(RUN_KIND_META, PROVISION_RUN_KINDS);
  const statusOptions = useOptions(RUN_STATUS_META, PROVISION_RUN_STATUSES);
  const embedded = Boolean(stackId);
  const reload = () => actionRef.current?.reload();

  const columns: ProColumns<ProvisionRun>[] = [
    {
      title: t('pages.provision.common.stack'),
      dataIndex: 'stackId',
      valueType: 'select',
      request: fetchStackOptions,
      fieldProps: { showSearch: true },
      hideInTable: embedded,
      render: (_, record) =>
        // 模板校验的运行不属于任何栈
        record.stackId ? (
          <Link to={`/provision/stack/${record.stackId}`}>
            {record.stackName || record.stackId.slice(0, 8)}
          </Link>
        ) : (
          t('common.empty')
        ),
    },
    {
      title: t('pages.provision.run.column.kind'),
      dataIndex: 'kind',
      valueType: 'select',
      fieldProps: { options: kindOptions },
      width: 150,
      render: (_, record) => (
        <>
          <Tag>{kindText(record.kind)}</Tag>
          {record.destroy && (
            <Tag color="error">{t('pages.provision.plan.kind.destroy')}</Tag>
          )}
          {record.revert && (
            <Tag color="warning">{t('pages.provision.plan.kind.revert')}</Tag>
          )}
        </>
      ),
    },
    {
      title: t('common.column.status'),
      dataIndex: 'status',
      valueType: 'select',
      fieldProps: { options: statusOptions },
      width: 120,
      render: (_, record) => (
        <EnumBadge meta={RUN_STATUS_META} value={record.status} />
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
      renderText: (_, record) =>
        userText(record.creator) ||
        (record.trigger && record.trigger !== 'manual'
          ? triggerText(record.trigger)
          : t('pages.provision.run.bySystem')),
    },
    {
      title: t('common.column.createTime'),
      dataIndex: 'createTime',
      valueType: 'dateTime',
      search: false,
      width: 170,
    },
    {
      title: t('pages.provision.run.column.duration'),
      dataIndex: 'duration',
      search: false,
      width: 110,
      renderText: (_, record) => {
        const seconds = secondsBetween(
          record.startTime,
          record.finishTime,
          Date.now(),
        );
        return seconds === undefined ? '' : formatDuration(seconds, t);
      },
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 150,
      render: (_, record) => [
        <Link key="view" to={`/provision/run/${record.id}`}>
          {t('common.action.view')}
        </Link>,
        record.status === 'queued' && has('provision.plan.cancel_run') && (
          <ConfirmLink
            key="cancel"
            title={t('pages.provision.run.cancel.title')}
            description={t('pages.provision.run.cancel.description')}
            onConfirm={async () => {
              await cancelProvisionRun(record.id);
              message.success(t('pages.provision.run.canceled'));
              reload();
            }}
          >
            {t('pages.provision.run.action.cancel')}
          </ConfirmLink>
        ),
        record.status === 'running' &&
          !record.stopRequested &&
          has('provision.plan.stop_run') && (
            <ConfirmLink
              key="stop"
              danger
              title={t('pages.provision.run.stop.title')}
              description={t('pages.provision.run.stop.description')}
              onConfirm={async () => {
                await stopProvisionRun(record.id);
                message.success(t('pages.provision.run.stopRequested'));
                reload();
              }}
            >
              {t('pages.provision.run.action.stop')}
            </ConfirmLink>
          ),
      ],
    },
  ];

  return (
    <ProTable<ProvisionRun>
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
          await listProvisionRuns({
            page: params.current,
            pageSize: params.pageSize,
            stackId: stackId ?? (params.stackId || undefined),
            kind: (params.kind as ProvisionRunKind) || undefined,
            status: (params.status as ProvisionRunStatus) || undefined,
          }),
        )
      }
    />
  );
};
