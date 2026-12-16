/**
 * 未采纳的状态：执行节点上传了、但平台没有直接采纳的状态文件（序号对不上、谱系不同、资源数骤减等）。
 * 由人判断：采纳 = 写成栈的新状态；丢弃 = 不用它。两者都要写明理由。
 */
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { Link } from '@umijs/max';
import { App, Tooltip } from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import { RouteTabsPage } from '@/components/RouteTabs';
import {
  approveProvisionPendingState,
  discardProvisionPendingState,
  listProvisionPendingStates,
} from '@/services/provision/pendingState';
import {
  PROVISION_PENDING_STATE_STATUSES,
  type ProvisionPendingState,
  type ProvisionPendingStateStatus,
} from '@/services/provision/typings';
import { usePermissions } from '@/services/system/permissions';
import { formatBytes, formatTime } from '@/utils/format';
import { useOptions, useT } from '@/utils/i18n';
import { toTableResult } from '@/utils/table';
import { CommentModal } from '../components/dialogs';
import { CHANGE_TABS } from '../components/groups';
import { fetchStackOptions, useUserText } from '../components/hooks';
import { PENDING_STATE_STATUS_META } from '../components/meta';
import { useProvisionStyles } from '../components/styles';
import { Code, EnumBadge } from '../components/tags';

const ProvisionPendingStatePage: React.FC = () => {
  const t = useT();
  const { message } = App.useApp();
  const { styles } = useProvisionStyles();
  const has = usePermissions();
  const userText = useUserText();
  const actionRef = useRef<ActionType>(null);
  const statusOptions = useOptions(
    PENDING_STATE_STATUS_META,
    PROVISION_PENDING_STATE_STATUSES,
  );
  const [dialog, setDialog] = useState<{
    kind: 'approve' | 'discard';
    row: ProvisionPendingState;
  }>();

  const columns: ProColumns<ProvisionPendingState>[] = [
    {
      title: t('pages.provision.common.stack'),
      dataIndex: 'stackId',
      valueType: 'select',
      request: fetchStackOptions,
      fieldProps: { showSearch: true },
      render: (_, record) => (
        <Link to={`/provision/stack/${record.stackId}`}>
          {t('pages.provision.pending.viewStack')}
        </Link>
      ),
    },
    {
      title: t('common.column.status'),
      dataIndex: 'status',
      valueType: 'select',
      fieldProps: { options: statusOptions },
      width: 120,
      render: (_, record) => (
        <EnumBadge meta={PENDING_STATE_STATUS_META} value={record.status} />
      ),
    },
    {
      title: t('pages.provision.pending.column.reason'),
      dataIndex: 'reason',
      search: false,
      render: (_, record) => (
        <Tooltip title={record.reason}>
          <div className={styles.sub} style={{ color: 'inherit' }}>
            {record.reason || t('common.empty')}
          </div>
        </Tooltip>
      ),
    },
    {
      title: t('pages.provision.pending.column.run'),
      dataIndex: 'runId',
      search: false,
      width: 100,
      render: (_, record) =>
        record.runId ? (
          <Link to={`/provision/run/${record.runId}`}>
            {record.runId.slice(0, 8)}
          </Link>
        ) : (
          t('common.empty')
        ),
    },
    {
      title: t('pages.provision.state.resourceCount'),
      dataIndex: 'resourceCount',
      search: false,
      align: 'right',
      width: 90,
    },
    {
      title: t('pages.provision.state.size'),
      dataIndex: 'size',
      search: false,
      align: 'right',
      width: 100,
      renderText: (_, record) => formatBytes(record.size ?? 0),
    },
    {
      title: t('pages.provision.state.sha256'),
      dataIndex: 'sha256',
      search: false,
      width: 120,
      render: (_, record) => <Code>{record.sha256?.slice(0, 12)}</Code>,
    },
    {
      title: t('common.column.createTime'),
      dataIndex: 'createTime',
      valueType: 'dateTime',
      search: false,
      width: 170,
    },
    {
      title: t('pages.provision.pending.column.review'),
      dataIndex: 'reviewUser',
      search: false,
      render: (_, record) =>
        record.reviewUser ? (
          <div>
            {userText(record.reviewUser)} {formatTime(record.reviewTime)}
            {record.reviewNote && (
              <div className={styles.sub} title={record.reviewNote}>
                {record.reviewNote}
              </div>
            )}
          </div>
        ) : (
          t('common.empty')
        ),
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 130,
      render: (_, record) =>
        record.status === 'pending' && has('provision.plan.pending_state')
          ? [
              <a
                key="approve"
                onClick={() => setDialog({ kind: 'approve', row: record })}
              >
                {t('pages.provision.pending.action.approve')}
              </a>,
              <a
                key="discard"
                onClick={() => setDialog({ kind: 'discard', row: record })}
              >
                {t('pages.provision.pending.action.discard')}
              </a>,
            ]
          : null,
    },
  ];

  return (
    <RouteTabsPage tabs={CHANGE_TABS}>
      <ProTable<ProvisionPendingState>
        cardBordered
        rowKey="id"
        actionRef={actionRef}
        search={{ labelWidth: 'auto' }}
        columns={columns}
        columnEmptyText={t('common.empty')}
        scroll={{ x: 'max-content' }}
        request={async (params) =>
          toTableResult(
            await listProvisionPendingStates({
              page: params.current,
              pageSize: params.pageSize,
              stackId: params.stackId || undefined,
              status:
                (params.status as ProvisionPendingStateStatus) || undefined,
            }),
          )
        }
      />
      {dialog && (
        <CommentModal
          required
          danger
          title={t(`pages.provision.pending.${dialog.kind}.title`)}
          description={t(`pages.provision.pending.${dialog.kind}.description`)}
          label={t('pages.provision.pending.note')}
          onClose={() => setDialog(undefined)}
          onSubmit={async (note) => {
            await (dialog.kind === 'approve'
              ? approveProvisionPendingState
              : discardProvisionPendingState)(dialog.row.id, note);
            message.success(t('common.msg.updated'));
            actionRef.current?.reload();
          }}
        />
      )}
    </RouteTabsPage>
  );
};

export default ProvisionPendingStatePage;
