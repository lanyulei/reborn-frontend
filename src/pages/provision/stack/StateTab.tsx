/**
 * 资源栈详情的「状态版本」页签：每次写状态留一份，只展示元数据（状态内容不出平台）。
 * 恢复到旧版本是高危操作：申请 → 另一人批准（输入栈名称确认）→ 执行引擎把旧版本写成一个新的状态版本。
 * 批准后当前的变更计划作废、栈要重新核对；恢复完成之前不能提交新的运行。
 */
import type { ActionType } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { Link, useModel, useQuery } from '@umijs/max';
import { Alert, App, Button, Space, Table } from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import { SectionTitle } from '@/components/SectionTitle';
import {
  approveProvisionStateRestore,
  listProvisionStateRestores,
  listProvisionStateVersions,
  rejectProvisionStateRestore,
  requestProvisionStateRestore,
} from '@/services/provision/stack';
import type {
  ProvisionStateRestore,
  ProvisionStateVersion,
} from '@/services/provision/typings';
import { usePermissions } from '@/services/system/permissions';
import { formatBytes, formatTime } from '@/utils/format';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { toTableResult } from '@/utils/table';
import { CommentModal } from '../components/dialogs';
import { useUserText } from '../components/hooks';
import { RESTORE_STATUS_META } from '../components/meta';
import { useProvisionStyles } from '../components/styles';
import { Code, EnumBadge } from '../components/tags';

/** 最近的恢复申请只取这么多条（页面上是一张小表，不翻页） */
const RESTORE_PAGE_SIZE = 20;

type Dialog =
  | { kind: 'request'; version: ProvisionStateVersion }
  | { kind: 'approve' | 'reject'; restore: ProvisionStateRestore };

const isOpen = (restore: ProvisionStateRestore): boolean =>
  restore.status === 'pending' || restore.status === 'approved';

export const StateVersionsTab: React.FC<{
  stackId: string;
  stackName: string;
  /** 栈当前的状态版本序号 */
  currentSerial: number;
  destroyed: boolean;
  /** 申请、批准、驳回之后刷新栈详情（批准会改变栈的状态） */
  onChanged: () => void;
}> = ({ stackId, stackName, currentSerial, destroyed, onChanged }) => {
  const t = useT();
  const { styles } = useProvisionStyles();
  const { message } = App.useApp();
  const has = usePermissions();
  const userText = useUserText();
  const { initialState } = useModel('@@initialState');
  const me = initialState?.currentUser?.id;
  const actionRef = useRef<ActionType>(null);
  const [dialog, setDialog] = useState<Dialog>();

  const { data: restores, refetch } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'state-restores', stackId, currentSerial],
    queryFn: () =>
      listProvisionStateRestores(stackId, {
        page: 1,
        pageSize: RESTORE_PAGE_SIZE,
      })
        .then((res) => res.items ?? [])
        .catch(() => [] as ProvisionStateRestore[]),
  });
  const open = restores?.find(isOpen);
  const canRequest =
    has('provision.stack.restore_state') && !destroyed && !open;
  const canReview = has('provision.stack.review_state_restore');

  const done = () => {
    message.success(t('common.msg.updated'));
    void refetch();
    actionRef.current?.reload();
    onChanged();
  };

  return (
    <div>
      {open && (
        <Alert
          type="warning"
          showIcon
          style={{ marginBottom: 12 }}
          title={t(`pages.provision.restore.open.${open.status}`, {
            serial: open.serial,
            user: userText(open.requestUser),
          })}
          description={open.reason}
          action={
            canReview && (
              <Space>
                {open.status === 'pending' && open.requestUser !== me && (
                  <Button
                    size="small"
                    type="primary"
                    danger
                    onClick={() =>
                      setDialog({ kind: 'approve', restore: open })
                    }
                  >
                    {t('pages.provision.restore.approve')}
                  </Button>
                )}
                <Button
                  size="small"
                  onClick={() => setDialog({ kind: 'reject', restore: open })}
                >
                  {t(
                    open.status === 'pending'
                      ? 'pages.provision.restore.reject'
                      : 'pages.provision.restore.cancel',
                  )}
                </Button>
              </Space>
            )
          }
        />
      )}
      <ProTable<ProvisionStateVersion>
        ghost
        size="small"
        rowKey="id"
        actionRef={actionRef}
        options={false}
        search={false}
        columnEmptyText={t('common.empty')}
        columns={[
          {
            title: t('pages.provision.state.serial'),
            dataIndex: 'serial',
            width: 100,
          },
          {
            title: t('pages.provision.state.resourceCount'),
            dataIndex: 'resourceCount',
            align: 'right',
            width: 90,
          },
          {
            title: t('pages.provision.state.size'),
            align: 'right',
            width: 100,
            renderText: (_, row) => formatBytes(row.size ?? 0),
          },
          {
            title: t('pages.provision.state.sha256'),
            render: (_, row) => <Code>{row.sha256?.slice(0, 16)}</Code>,
          },
          {
            title: t('pages.provision.state.source'),
            render: (_, row) =>
              row.runId ? (
                <Link to={`/provision/run/${row.runId}`}>
                  {row.runId.slice(0, 8)}
                </Link>
              ) : (
                t('pages.provision.state.adopted')
              ),
          },
          {
            title: t('common.column.createTime'),
            dataIndex: 'createTime',
            valueType: 'dateTime',
            width: 170,
          },
          ...(canRequest
            ? [
                {
                  title: t('common.column.action'),
                  width: 130,
                  render: (_: unknown, row: ProvisionStateVersion) =>
                    Number(row.serial) < currentSerial ? (
                      <a
                        onClick={() =>
                          setDialog({ kind: 'request', version: row })
                        }
                      >
                        {t('pages.provision.restore.request')}
                      </a>
                    ) : null,
                },
              ]
            : []),
        ]}
        request={async (params) =>
          toTableResult(
            await listProvisionStateVersions(stackId, {
              page: params.current,
              pageSize: params.pageSize,
            }),
          )
        }
      />
      {restores && restores.length > 0 && (
        <>
          <SectionTitle>{t('pages.provision.restore.history')}</SectionTitle>
          <Table<ProvisionStateRestore>
            size="small"
            rowKey="id"
            pagination={false}
            dataSource={restores}
            columns={[
              {
                title: t('pages.provision.restore.target'),
                dataIndex: 'serial',
                width: 110,
              },
              {
                title: t('common.column.status'),
                width: 130,
                render: (_, row) => (
                  <EnumBadge meta={RESTORE_STATUS_META} value={row.status} />
                ),
              },
              {
                title: t('pages.provision.restore.result'),
                width: 110,
                render: (_, row) =>
                  row.status === 'restored' && Number(row.resultSerial) > 0
                    ? row.resultSerial
                    : t('common.empty'),
              },
              {
                title: t('pages.provision.restore.reason'),
                render: (_, row) => (
                  <>
                    {row.reason}
                    {row.failReason && (
                      <div className={styles.hint}>{row.failReason}</div>
                    )}
                  </>
                ),
              },
              {
                title: t('pages.provision.restore.requestUser'),
                width: 120,
                render: (_, row) => userText(row.requestUser),
              },
              {
                title: t('pages.provision.restore.review'),
                render: (_, row) =>
                  row.reviewUser ? (
                    <>
                      {userText(row.reviewUser)}
                      {row.reviewNote ? ` · ${row.reviewNote}` : ''}
                    </>
                  ) : (
                    t('common.empty')
                  ),
              },
              {
                title: t('common.column.createTime'),
                width: 170,
                render: (_, row) => formatTime(row.createTime),
              },
            ]}
          />
        </>
      )}
      {dialog?.kind === 'request' && (
        <CommentModal
          required
          danger
          max={512}
          title={t('pages.provision.restore.request.title', {
            serial: dialog.version.serial,
          })}
          description={t('pages.provision.restore.request.description')}
          label={t('pages.provision.restore.reason')}
          onClose={() => setDialog(undefined)}
          onSubmit={async (reason) => {
            await requestProvisionStateRestore(
              stackId,
              dialog.version.serial,
              reason,
            );
            done();
          }}
        />
      )}
      {dialog?.kind === 'approve' && (
        <CommentModal
          required
          danger
          max={512}
          confirmName={stackName}
          title={t('pages.provision.restore.approve.title', {
            serial: dialog.restore.serial,
          })}
          description={t('pages.provision.restore.approve.description')}
          label={t('pages.provision.restore.note')}
          onClose={() => setDialog(undefined)}
          onSubmit={async (note, confirmName) => {
            await approveProvisionStateRestore(
              dialog.restore.id,
              note,
              confirmName,
            );
            done();
          }}
        />
      )}
      {dialog?.kind === 'reject' && (
        <CommentModal
          required
          max={512}
          title={t(
            dialog.restore.status === 'pending'
              ? 'pages.provision.restore.reject.title'
              : 'pages.provision.restore.cancel.title',
          )}
          description={t('pages.provision.restore.reject.description')}
          label={t('pages.provision.restore.note')}
          onClose={() => setDialog(undefined)}
          onSubmit={async (note) => {
            await rejectProvisionStateRestore(dialog.restore.id, note);
            done();
          }}
        />
      )}
    </div>
  );
};
