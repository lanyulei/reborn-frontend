/**
 * 资源栈详情的「带外变更」页签：漂移项（只读核对读到的差异、受管资源上的非平台写操作、孤儿资源）、
 * 处理申请与生效中的豁免。
 * 四种处理：采纳实际（状态跟随云上）、回滚（生成回滚计划，随计划审批执行）、豁免（所选属性以后不算漂移）、
 * 关闭（外部写操作 / 孤儿资源已人工确认）。采纳、豁免、关闭须另一人批准；只有疑似项的关闭直接生效。
 */
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { Link, useModel, useQuery } from '@umijs/max';
import { Alert, App, Button, Space, Table, Tag, Tooltip } from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import { SectionTitle } from '@/components/SectionTitle';
import { ConfirmLink } from '@/components/TableActions';
import {
  approveProvisionDriftResolution,
  cancelProvisionDriftResolution,
  listProvisionDriftResolutions,
  listProvisionDrifts,
  listProvisionWaivers,
  rejectProvisionDriftResolution,
  removeProvisionWaiver,
  requestProvisionDriftResolution,
} from '@/services/provision/drift';
import { importProvisionOrphan } from '@/services/provision/stack';
import {
  PROVISION_DRIFT_KINDS,
  PROVISION_DRIFT_STATUSES,
  type ProvisionDrift,
  type ProvisionDriftKind,
  type ProvisionDriftResolution,
  type ProvisionDriftResolutionKind,
  type ProvisionDriftStatus,
  type ProvisionStack,
  type ProvisionWaiver,
} from '@/services/provision/typings';
import { usePermissions } from '@/services/system/permissions';
import { formatTime } from '@/utils/format';
import { useEnumText, useOptions, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { toTableResult } from '@/utils/table';
import { CommentModal } from '../components/dialogs';
import { useUserText } from '../components/hooks';
import {
  DRIFT_KIND_META,
  DRIFT_STATUS_META,
  PROVISION_LIMITS,
  RESOLUTION_KIND_META,
  RESOLUTION_STATUS_META,
  stateOpRegisterBlocker,
} from '../components/meta';
import { useProvisionStyles } from '../components/styles';
import { Code, EnumBadge } from '../components/tags';

/** 最近的处理申请只取这么多条（页面上是一张小表，不翻页） */
const RESOLUTION_PAGE_SIZE = 20;

type Dialog =
  | { kind: 'request'; verb: ProvisionDriftResolutionKind; ids?: string[] }
  | { kind: 'approve' | 'reject'; resolution: ProvisionDriftResolution };

const isOpen = (r: ProvisionDriftResolution): boolean =>
  r.status === 'pending' || r.status === 'running';

/** 能不能豁免：只有只读核对读到的「属性被改」才行（孤儿、外部写操作、带外删除都不行） */
const waivable = (d: ProvisionDrift): boolean =>
  d.status === 'open' &&
  d.kind === 'attribute' &&
  d.action === 'update' &&
  (d.attributes?.length ?? 0) > 0;

/** 能不能关闭：核对读到的差异不能关（要采纳、回滚或豁免），其余待处理项可以 */
const closable = (d: ProvisionDrift): boolean =>
  d.status === 'open' && d.kind !== 'attribute';

/** 能不能导入到状态：待处理的孤儿资源，且知道它的资源地址与云上标识（导入用的就是这两项） */
const importable = (d: ProvisionDrift): boolean =>
  d.status === 'open' &&
  d.kind === 'orphan' &&
  Boolean(d.address) &&
  Boolean(d.externalId);

/** JSON 对象文本 → 键值对（值按 JSON 字面量显示）；空对象、解析不了都得空数组 */
const jsonEntries = (text?: string): [string, string][] => {
  if (!text) return [];
  try {
    const parsed: unknown = JSON.parse(text);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return [];
    }
    return Object.entries(parsed as Record<string, unknown>).map(
      ([key, value]) => [
        key,
        typeof value === 'string' ? value : JSON.stringify(value),
      ],
    );
  } catch {
    return [];
  }
};

/** 采纳要写回的变量：一行一个「变量 = 取值」 */
const VariableValues: React.FC<{ text?: string }> = ({ text }) => (
  <>
    {jsonEntries(text).map(([name, value]) => (
      <div key={name}>
        <Code>{`${name} = ${value}`}</Code>
      </div>
    ))}
  </>
);

/** 审计事件摘要（后端给的是 JSON 对象文本）：展开成一行行的键值；解析不了就原样显示 */
const DriftDetail: React.FC<{ drift: ProvisionDrift }> = ({ drift }) => {
  const t = useT();
  const { styles } = useProvisionStyles();
  const userText = useUserText();
  let entries: [string, string][] = [];
  let raw = '';
  if (drift.detail) {
    try {
      const parsed: unknown = JSON.parse(drift.detail);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        entries = Object.entries(parsed as Record<string, unknown>).map(
          ([key, value]) => [
            key,
            typeof value === 'string' ? value : JSON.stringify(value),
          ],
        );
      } else {
        raw = drift.detail;
      }
    } catch {
      raw = drift.detail;
    }
  }
  return (
    <div>
      {drift.attributes && drift.attributes.length > 0 && (
        <div>
          {t('pages.provision.drift.attributes')}：
          {drift.attributes.map((name) => (
            <Tag key={name}>{name}</Tag>
          ))}
        </div>
      )}
      {drift.externalId && (
        <div>
          {t('pages.provision.drift.externalId')}：
          <Code copyable>{drift.externalId}</Code>
        </div>
      )}
      {entries.map(([key, value]) => (
        <div key={key}>
          <span className={styles.hint}>{key}</span>
          {`：${value}`}
        </div>
      ))}
      {raw && <pre className={styles.codeBlock}>{raw}</pre>}
      {jsonEntries(drift.adoptValues).length > 0 && (
        <div>
          {t('pages.provision.drift.adopt.values')}：
          <VariableValues text={drift.adoptValues} />
        </div>
      )}
      {drift.adoptBlocker && (
        <div>
          {t('pages.provision.drift.adopt.blocker')}：{drift.adoptBlocker}
          <div className={styles.hint}>
            {t('pages.provision.drift.adopt.blocker.hint')}
          </div>
        </div>
      )}
      {drift.runId && (
        <div>
          {t('pages.provision.drift.lastRun')}：
          <Link to={`/provision/run/${drift.runId}`}>
            {drift.runId.slice(0, 8)}
          </Link>
        </div>
      )}
      {drift.resolution && (
        <div>
          {t(`pages.provision.enum.resolutionKind.${drift.resolution}`)}
          {drift.resolveUser && ` · ${userText(drift.resolveUser)}`}
          {drift.resolveTime && ` · ${formatTime(drift.resolveTime)}`}
          {drift.resolveNote && (
            <div className={styles.hint}>{drift.resolveNote}</div>
          )}
        </div>
      )}
    </div>
  );
};

export const DriftTab: React.FC<{
  stack: ProvisionStack;
  /** 栈上有在途的运行或计划：不能发起采纳 / 回滚 */
  busy: boolean;
  /** 申请、审批、撤销豁免之后刷新栈详情（会改变栈的状态或待处理数） */
  onChanged: () => void;
  /** 把孤儿资源登记为导入之后：刷新栈详情，并提示「生成变更计划后生效」 */
  onRegistered: () => void;
}> = ({ stack, busy, onChanged, onRegistered }) => {
  const t = useT();
  const { message, modal } = App.useApp();
  const { styles } = useProvisionStyles();
  const has = usePermissions();
  const userText = useUserText();
  const kindText = useEnumText(DRIFT_KIND_META);
  const kindOptions = useOptions(DRIFT_KIND_META, PROVISION_DRIFT_KINDS);
  const statusOptions = useOptions(DRIFT_STATUS_META, PROVISION_DRIFT_STATUSES);
  const { initialState } = useModel('@@initialState');
  const me = initialState?.currentUser?.id;
  const actionRef = useRef<ActionType>(null);
  const [dialog, setDialog] = useState<Dialog>();
  const [selected, setSelected] = useState<ProvisionDrift[]>([]);
  const destroyed = stack.status === 'destroyed';

  const { data: resolutions, refetch: refetchResolutions } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'drift-resolutions', stack.id, stack.updateTime],
    queryFn: () =>
      listProvisionDriftResolutions({
        stackId: stack.id,
        page: 1,
        pageSize: RESOLUTION_PAGE_SIZE,
      })
        .then((res) => res.items ?? [])
        .catch(() => [] as ProvisionDriftResolution[]),
  });
  const { data: waivers, refetch: refetchWaivers } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'waivers', stack.id, stack.updateTime],
    queryFn: () =>
      listProvisionWaivers(stack.id, { silent: true })
        .then((res) => res.items ?? [])
        .catch(() => [] as ProvisionWaiver[]),
  });
  const open = resolutions?.find(isOpen);

  const canResolve = has('provision.stack.resolve_drift') && !destroyed;
  const canReview = has('provision.stack.review_drift');
  const canImport = has('provision.stack.import') && !destroyed;
  const importBlocker = stateOpRegisterBlocker(stack);
  // 采纳与回滚针对栈当前全部差异，只在「漂移待处理」且没有未了结申请、没有在途运行时可用
  const canWhole = canResolve && !open && !busy && stack.status === 'drifted';
  const selectedWaivable =
    selected.length > 0 && selected.every(waivable) && !open;
  const selectedClosable =
    selected.length > 0 && selected.every(closable) && !open;

  const done = () => {
    message.success(t('common.msg.updated'));
    setSelected([]);
    void refetchResolutions();
    void refetchWaivers();
    actionRef.current?.reload();
    onChanged();
  };

  const columns: ProColumns<ProvisionDrift>[] = [
    {
      title: t('pages.provision.drift.column.kind'),
      dataIndex: 'kind',
      valueType: 'select',
      fieldProps: { options: kindOptions },
      width: 150,
      render: (_, row) => (
        <>
          <Tag>{kindText(row.kind)}</Tag>
          {row.certainty === 'suspected' && (
            <Tag color="default">{t('pages.provision.drift.suspected')}</Tag>
          )}
        </>
      ),
    },
    {
      title: t('pages.provision.drift.column.target'),
      dataIndex: 'address',
      search: false,
      render: (_, row) => (
        <div>
          {row.address ? (
            <Code>{row.address}</Code>
          ) : (
            <Code>{row.externalId || row.resourceType}</Code>
          )}
          <div className={styles.sub}>
            {row.resourceType}
            {row.action === 'delete' &&
              ` · ${t('pages.provision.drift.action.delete')}`}
            {row.action === 'update' && row.attributes?.length
              ? ` · ${row.attributes.join(', ')}`
              : null}
          </div>
        </div>
      ),
    },
    {
      title: t('pages.provision.drift.column.source'),
      dataIndex: 'source',
      search: false,
      width: 110,
      renderText: (_, row) =>
        row.source ? t(`pages.provision.drift.source.${row.source}`) : '',
    },
    {
      title: t('common.column.status'),
      dataIndex: 'status',
      valueType: 'select',
      fieldProps: { options: statusOptions },
      initialValue: 'open',
      width: 110,
      render: (_, row) => (
        <EnumBadge meta={DRIFT_STATUS_META} value={row.status} />
      ),
    },
    {
      title: t('pages.provision.drift.column.seen'),
      dataIndex: 'seenCount',
      search: false,
      align: 'right',
      width: 70,
    },
    {
      title: t('pages.provision.drift.column.lastTime'),
      dataIndex: 'lastTime',
      search: false,
      width: 170,
      renderText: (_, row) => formatTime(row.lastTime),
    },
    ...(canImport
      ? [
          {
            title: t('common.column.action'),
            valueType: 'option',
            width: 110,
            render: (_, row) =>
              importable(row) ? (
                <Tooltip title={importBlocker ? t(importBlocker) : undefined}>
                  <span>
                    <ConfirmLink
                      disabled={Boolean(importBlocker)}
                      title={t('pages.provision.stateOp.orphan.title')}
                      description={t(
                        'pages.provision.stateOp.orphan.description',
                        { address: row.address, externalId: row.externalId },
                      )}
                      onConfirm={async () => {
                        await importProvisionOrphan(stack.id, row.id);
                        actionRef.current?.reload();
                        onRegistered();
                      }}
                    >
                      {t('pages.provision.stateOp.orphan')}
                    </ConfirmLink>
                  </span>
                </Tooltip>
              ) : null,
          } satisfies ProColumns<ProvisionDrift>,
        ]
      : []),
  ];

  return (
    <div>
      {open && (
        <Alert
          type="warning"
          showIcon
          style={{ marginBottom: 12 }}
          title={t(`pages.provision.drift.open.${open.status}`, {
            kind: t(RESOLUTION_KIND_META[open.kind].textId),
            user: userText(open.requestUser),
          })}
          description={
            <>
              {open.reason}
              {jsonEntries(open.variables).length > 0 && (
                <div>
                  {t('pages.provision.drift.variables')}：
                  <VariableValues text={open.variables} />
                </div>
              )}
              {open.runId && (
                <div>
                  <Link to={`/provision/run/${open.runId}`}>
                    {t('pages.provision.stack.notice.viewRun')}
                  </Link>
                </div>
              )}
              {open.planId && (
                <div>
                  <Link to={`/provision/plan/${open.planId}`}>
                    {t('pages.provision.stack.notice.viewPlan')}
                  </Link>
                </div>
              )}
            </>
          }
          action={
            open.status === 'pending' && (
              <Space>
                {canReview && open.requestUser !== me && (
                  <Button
                    size="small"
                    type="primary"
                    onClick={() =>
                      setDialog({ kind: 'approve', resolution: open })
                    }
                  >
                    {t('pages.provision.drift.approve')}
                  </Button>
                )}
                {canReview && (
                  <Button
                    size="small"
                    onClick={() =>
                      setDialog({ kind: 'reject', resolution: open })
                    }
                  >
                    {t('pages.provision.drift.reject')}
                  </Button>
                )}
                {!canReview && canResolve && open.requestUser === me && (
                  <Button
                    size="small"
                    onClick={() =>
                      modal.confirm({
                        title: t('pages.provision.drift.cancel.title'),
                        okButtonProps: { danger: true },
                        onOk: async () => {
                          try {
                            await cancelProvisionDriftResolution(open.id);
                            done();
                          } catch {
                            // 失败由请求层提示
                          }
                        },
                      })
                    }
                  >
                    {t('pages.provision.drift.cancel')}
                  </Button>
                )}
              </Space>
            )
          }
        />
      )}
      <ProTable<ProvisionDrift>
        ghost
        size="small"
        className={styles.tabTable}
        rowKey="id"
        actionRef={actionRef}
        options={false}
        search={{ labelWidth: 'auto' }}
        columnEmptyText={t('common.empty')}
        columns={columns}
        rowSelection={
          canResolve
            ? {
                selectedRowKeys: selected.map((d) => d.id),
                onChange: (_, rows) =>
                  setSelected(rows.slice(0, PROVISION_LIMITS.driftSelect)),
                getCheckboxProps: (row) => ({
                  disabled: row.status !== 'open',
                }),
              }
            : undefined
        }
        tableAlertRender={false}
        headerTitle={
          canResolve && (
            <Space>
              <Button
                type="primary"
                disabled={!canWhole}
                onClick={() => setDialog({ kind: 'request', verb: 'adopt' })}
              >
                {t('pages.provision.drift.request.adopt')}
              </Button>
              <Button
                disabled={!canWhole}
                onClick={() => setDialog({ kind: 'request', verb: 'revert' })}
              >
                {t('pages.provision.drift.request.revert')}
              </Button>
              <Button
                disabled={!selectedWaivable}
                onClick={() =>
                  setDialog({
                    kind: 'request',
                    verb: 'waive',
                    ids: selected.map((d) => d.id),
                  })
                }
              >
                {t('pages.provision.drift.request.waive')}
              </Button>
              <Button
                disabled={!selectedClosable}
                onClick={() =>
                  setDialog({
                    kind: 'request',
                    verb: 'close',
                    ids: selected.map((d) => d.id),
                  })
                }
              >
                {t('pages.provision.drift.request.close')}
              </Button>
            </Space>
          )
        }
        expandable={{
          expandedRowRender: (row) => <DriftDetail drift={row} />,
        }}
        request={async (params) =>
          toTableResult(
            await listProvisionDrifts({
              stackId: stack.id,
              page: params.current,
              pageSize: params.pageSize,
              kind: (params.kind as ProvisionDriftKind) || undefined,
              status: (params.status as ProvisionDriftStatus) || undefined,
            }),
          )
        }
      />

      {waivers && waivers.length > 0 && (
        <>
          <SectionTitle>{t('pages.provision.drift.waivers')}</SectionTitle>
          <Table<ProvisionWaiver>
            size="small"
            rowKey={(row) => `${row.address}#${row.attribute}`}
            pagination={false}
            dataSource={waivers}
            columns={[
              {
                title: t('pages.provision.drift.column.target'),
                render: (_, row) => <Code>{row.address}</Code>,
              },
              {
                title: t('pages.provision.drift.attribute'),
                dataIndex: 'attribute',
                width: 200,
              },
              {
                title: t('pages.provision.common.creator'),
                width: 120,
                render: (_, row) => userText(row.createUser),
              },
              {
                title: t('common.column.createTime'),
                width: 170,
                render: (_, row) => formatTime(row.createTime),
              },
              ...(has('provision.stack.remove_waiver') && !destroyed
                ? [
                    {
                      title: t('common.column.action'),
                      width: 90,
                      render: (_: unknown, row: ProvisionWaiver) => (
                        <ConfirmLink
                          danger
                          title={t('pages.provision.drift.removeWaiver.title')}
                          description={t(
                            'pages.provision.drift.removeWaiver.description',
                          )}
                          onConfirm={async () => {
                            await removeProvisionWaiver(
                              stack.id,
                              row.address,
                              row.attribute,
                            );
                            done();
                          }}
                        >
                          {t('common.action.remove')}
                        </ConfirmLink>
                      ),
                    },
                  ]
                : []),
            ]}
          />
        </>
      )}

      {resolutions && resolutions.length > 0 && (
        <>
          <SectionTitle>{t('pages.provision.drift.resolutions')}</SectionTitle>
          <Table<ProvisionDriftResolution>
            size="small"
            rowKey="id"
            pagination={false}
            dataSource={resolutions}
            columns={[
              {
                title: t('pages.provision.drift.column.resolution'),
                width: 120,
                render: (_, row) => t(RESOLUTION_KIND_META[row.kind].textId),
              },
              {
                title: t('common.column.status'),
                width: 120,
                render: (_, row) => (
                  <EnumBadge meta={RESOLUTION_STATUS_META} value={row.status} />
                ),
              },
              {
                title: t('pages.provision.drift.column.scope'),
                width: 110,
                render: (_, row) =>
                  row.kind === 'adopt' || row.kind === 'revert'
                    ? t('pages.provision.drift.scope.all')
                    : t('pages.provision.drift.scope.items', {
                        count: row.driftIds?.length ?? 0,
                      }),
              },
              {
                title: t('pages.provision.drift.reason'),
                render: (_, row) => (
                  <>
                    {row.reason}
                    {row.failReason && (
                      <div className={styles.hint}>{row.failReason}</div>
                    )}
                    {row.waivers?.map((group) => (
                      <div key={group.address} className={styles.hint}>
                        <Code>{group.address}</Code>
                        {` · ${(group.attributes ?? []).join(', ')}`}
                      </div>
                    ))}
                  </>
                ),
              },
              {
                title: t('pages.provision.common.creator'),
                width: 120,
                render: (_, row) => userText(row.requestUser),
              },
              {
                title: t('pages.provision.drift.review'),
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
                title: t('pages.provision.drift.column.link'),
                width: 100,
                render: (_, row) =>
                  row.planId ? (
                    <Link to={`/provision/plan/${row.planId}`}>
                      {t('pages.provision.stack.notice.viewPlan')}
                    </Link>
                  ) : row.runId ? (
                    <Tooltip
                      title={
                        jsonEntries(row.variables).length > 0 ? (
                          <>
                            {t(
                              row.revisionId
                                ? 'pages.provision.drift.revision'
                                : 'pages.provision.drift.variables',
                            )}
                            <VariableValues text={row.variables} />
                          </>
                        ) : undefined
                      }
                    >
                      <Link to={`/provision/run/${row.runId}`}>
                        {t('pages.provision.stack.notice.viewRun')}
                      </Link>
                    </Tooltip>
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
          danger={dialog.verb === 'adopt' || dialog.verb === 'revert'}
          max={PROVISION_LIMITS.reasonMax}
          title={t(`pages.provision.drift.request.${dialog.verb}.title`, {
            count: dialog.ids?.length ?? 0,
          })}
          description={t(
            `pages.provision.drift.request.${dialog.verb}.description`,
          )}
          label={t('pages.provision.drift.reason')}
          onClose={() => setDialog(undefined)}
          onSubmit={async (reason) => {
            await requestProvisionDriftResolution(stack.id, {
              kind: dialog.verb,
              driftIds: dialog.ids,
              reason,
            });
            done();
          }}
        />
      )}
      {dialog?.kind === 'approve' && (
        <CommentModal
          danger={dialog.resolution.kind === 'adopt'}
          max={PROVISION_LIMITS.reasonMax}
          title={t('pages.provision.drift.approve.title', {
            kind: t(RESOLUTION_KIND_META[dialog.resolution.kind].textId),
          })}
          description={t(
            `pages.provision.drift.approve.${dialog.resolution.kind}.description`,
          )}
          label={t('pages.provision.drift.note')}
          onClose={() => setDialog(undefined)}
          onSubmit={async (note) => {
            await approveProvisionDriftResolution(dialog.resolution.id, note);
            done();
          }}
        />
      )}
      {dialog?.kind === 'reject' && (
        <CommentModal
          required
          max={PROVISION_LIMITS.reasonMax}
          title={t('pages.provision.drift.reject.title')}
          description={t('pages.provision.drift.reject.description')}
          label={t('pages.provision.drift.note')}
          onClose={() => setDialog(undefined)}
          onSubmit={async (note) => {
            await rejectProvisionDriftResolution(dialog.resolution.id, note);
            done();
          }}
        />
      )}
    </div>
  );
};
