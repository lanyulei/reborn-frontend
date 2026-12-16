/**
 * 操作审计（只读）：变更记录（全部写操作、Secret 明文查看、集群与授权的配置变更）│ 终端会话。
 * 缺省只回看 7 天，跨度上限 90 天。
 */
import type { ProColumns, ProFormInstance } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { useModel, useQuery, useSearchParams } from '@umijs/max';
import {
  Alert,
  Badge,
  Descriptions,
  Drawer,
  Spin,
  Tag,
  Typography,
} from 'antd';
import dayjs from 'dayjs';
import type React from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import SectionTitle from '@/components/SectionTitle';
import { ExportButton } from '@/components/TableActions';
import { formatTime } from '@/features/k8s/cells';
import {
  OperationLogLink,
  useOperationLogLinkable,
} from '@/features/system/OperationLogLink';
import { getAudit, listAudits, listExecSessions } from '@/services/k8s/audit';
import type { ExecSession, K8sAudit } from '@/services/k8s/typings';
import { useClusterOptions } from '@/services/k8s/useClusterOptions';
import { requestLinkInitialValues } from '@/services/system/operationLog';
import { usePermissions } from '@/services/system/permissions';
import { useCsvExport } from '@/utils/csv';
import { formatBytes } from '@/utils/format';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { timeRangeColumn, toTableResult } from '@/utils/table';
import { RecordPlayer } from '../components/RecordPlayer';
import { K8sPage } from '../components/scope';
import { useK8sStyles } from '../components/styles';
import { YamlDiff, YamlEditor } from '../components/YamlEditor';

/** 审计动作（k8scontract.Action*）；筛选下拉与展示共用 */
const ACTIONS = [
  'create',
  'update',
  'delete',
  'scale',
  'restart',
  'set_image',
  'rollback',
  'pause',
  'resume',
  'trigger',
  'suspend',
  'unsuspend',
  'evict',
  'cordon',
  'uncordon',
  'drain',
  'secret_reveal',
  'exec',
  'agent_install',
  'agent_revoke',
  'scope_replace',
  'debug',
  'file_upload',
  'file_download',
  'exec_replay',
  'kubeconfig_issue',
  'kubeconfig_revoke',
  'inspect',
  'helm_install',
  'helm_upgrade',
  'helm_rollback',
  'helm_uninstall',
  'rollout_promote',
  'rollout_promote_full',
  'rollout_abort',
  'rollout_retry',
];

/** 集群筛选下拉：当前用户可见的集群（共享缓存，见 useClusterOptions） */
const useClusterEnum = () => {
  const { data: clusterItems } = useClusterOptions();
  return useMemo<Record<string, { text: string }>>(
    () =>
      Object.fromEntries(
        (clusterItems ?? []).map((item) => [item.id, { text: item.name }]),
      ),
    [clusterItems],
  );
};

const prettyJson = (text: string): string => {
  try {
    return JSON.stringify(JSON.parse(text), null, 2);
  } catch {
    return text;
  }
};

const AuditDetail: React.FC<{ id: string; onClose: () => void }> = ({
  id,
  onClose,
}) => {
  const t = useT();
  const { styles } = useK8sStyles();
  const linkable = useOperationLogLinkable();
  const { data: audit, isError } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['k8s', 'audit', 'detail', id],
    queryFn: async () => (await getAudit(id)).audit,
  });
  // 读取失败（请求层已提示）：直接关闭抽屉
  useEffect(() => {
    if (isError) onClose();
  }, [isError]);

  const actionText = (action?: string) =>
    action && ACTIONS.includes(action)
      ? t(`pages.k8s.audit.action.${action}`)
      : action;

  return (
    <Drawer
      open
      size={1080}
      destroyOnHidden
      title={t('pages.k8s.audit.detail.title')}
      onClose={onClose}
    >
      {!audit ? (
        <Spin style={{ display: 'block', margin: '80px auto' }} />
      ) : (
        <>
          <Descriptions
            bordered
            size="small"
            column={2}
            styles={{ label: { width: 120, whiteSpace: 'nowrap' } }}
            items={[
              {
                key: 'time',
                label: t('pages.k8s.audit.time'),
                children: formatTime(audit.createTime),
              },
              {
                key: 'user',
                label: t('pages.k8s.audit.user'),
                children: `${audit.username ?? ''}${audit.clientIp ? `（${audit.clientIp}）` : ''}`,
              },
              {
                key: 'cluster',
                label: t('pages.k8s.scope.cluster'),
                children: audit.clusterName || t('common.empty'),
              },
              {
                key: 'namespace',
                label: t('pages.k8s.column.namespace'),
                children: audit.namespace || t('common.empty'),
              },
              {
                key: 'object',
                label: t('pages.k8s.audit.object'),
                children: `${audit.kind || audit.resource || ''} / ${audit.name ?? ''}`,
              },
              {
                key: 'action',
                label: t('pages.k8s.audit.action'),
                children: (
                  <span>
                    {actionText(audit.action)}
                    {audit.emergency && (
                      <Tag color="error" style={{ marginInlineStart: 8 }}>
                        {t('pages.k8s.audit.emergency')}
                      </Tag>
                    )}
                  </span>
                ),
              },
              {
                key: 'result',
                label: t('pages.k8s.audit.result'),
                span: 2,
                children:
                  audit.result === 2 ? (
                    <span>
                      <Badge
                        status="error"
                        text={t('pages.k8s.audit.result.2')}
                      />
                      {audit.error ? `：${audit.error}` : ''}
                    </span>
                  ) : (
                    <Badge
                      status="success"
                      text={t('pages.k8s.audit.result.1')}
                    />
                  ),
              },
              // 界面 / 接口发起的操作：跳到那次调用的操作日志（请求参数、来源、耗时）
              ...(linkable(audit.requestId)
                ? [
                    {
                      key: 'operationLog',
                      label: t('pages.system.operationLog.column.id'),
                      span: 2,
                      children: (
                        <OperationLogLink requestId={audit.requestId} />
                      ),
                    },
                  ]
                : []),
            ]}
          />
          {audit.truncated && (
            <Alert
              type="warning"
              showIcon
              style={{ marginTop: 16 }}
              title={t('pages.k8s.audit.truncated')}
            />
          )}
          {audit.patch && (
            <>
              <SectionTitle style={{ margin: '24px 0 12px' }}>
                {t('pages.k8s.audit.patch')}
              </SectionTitle>
              <Typography.Paragraph className={styles.codeBlock}>
                {prettyJson(audit.patch)}
              </Typography.Paragraph>
            </>
          )}
          {audit.beforeYaml && audit.afterYaml ? (
            <>
              <SectionTitle style={{ margin: '24px 0 12px' }}>
                {t('pages.k8s.audit.diff')}
              </SectionTitle>
              <YamlDiff
                before={audit.beforeYaml}
                after={audit.afterYaml}
                maxHeight={560}
              />
            </>
          ) : (
            (audit.beforeYaml || audit.afterYaml) && (
              <>
                <SectionTitle style={{ margin: '24px 0 12px' }}>
                  {t(
                    audit.afterYaml
                      ? 'pages.k8s.audit.after'
                      : 'pages.k8s.audit.before',
                  )}
                </SectionTitle>
                <YamlEditor
                  value={audit.afterYaml || audit.beforeYaml || ''}
                  readOnly
                  height={480}
                />
              </>
            )
          )}
        </>
      )}
    </Drawer>
  );
};

const Audits: React.FC = () => {
  const t = useT();
  const clusterEnum = useClusterEnum();
  const [searchParams] = useSearchParams();
  // 从操作日志跳过来：地址上带请求 ID 与那次调用的时间，作为搜索表单的初始值
  const linkInitial = requestLinkInitialValues(searchParams);
  const [detailId, setDetailId] = useState<string>();
  const formRef = useRef<ProFormInstance>(undefined);
  const { exporting, exportCsv } = useCsvExport<K8sAudit>({
    filename: 'k8s-audits',
    headers: [
      t('pages.k8s.audit.time'),
      t('pages.k8s.audit.user'),
      t('pages.k8s.scope.cluster'),
      t('pages.k8s.column.namespace'),
      t('pages.k8s.audit.resource'),
      t('pages.k8s.column.name'),
      t('pages.k8s.audit.action'),
      t('pages.k8s.audit.result'),
      t('pages.k8s.audit.clientIp'),
      t('pages.system.operationLog.requestId'),
    ],
    toRow: (r) => [
      formatTime(r.createTime),
      r.username,
      r.clusterName || '',
      r.namespace || '',
      r.kind || r.resource || '',
      r.name || r.id,
      [
        r.action && actionEnum[r.action] ? actionEnum[r.action].text : r.action,
        r.emergency ? t('pages.k8s.audit.emergency') : '',
      ]
        .filter(Boolean)
        .join(' '),
      r.result === 2
        ? t('pages.k8s.audit.result.2')
        : t('pages.k8s.audit.result.1'),
      r.clientIp,
      r.requestId || '',
    ],
    fetchPage: (page, pageSize) => {
      const values = formRef.current?.getFieldsValue() ?? {};
      const range = values.timeRange as [string, string] | undefined;
      return listAudits({
        page,
        pageSize,
        createTimeStart: range?.[0] ? dayjs(range[0]).toISOString() : undefined,
        createTimeEnd: range?.[1] ? dayjs(range[1]).toISOString() : undefined,
        clusterId: values.clusterId || undefined,
        namespace: values.namespace?.trim() || undefined,
        resource: values.resource?.trim() || undefined,
        name: values.name?.trim() || undefined,
        action: values.action || undefined,
        result: values.result ? Number(values.result) : undefined,
        keyword: values.keyword?.trim() || undefined,
        requestId: values.requestId?.trim() || undefined,
      });
    },
  });

  const actionEnum = useMemo(
    () =>
      Object.fromEntries(
        ACTIONS.map((action) => [
          action,
          { text: t(`pages.k8s.audit.action.${action}`) },
        ]),
      ),
    [t],
  );

  const columns: ProColumns<K8sAudit>[] = [
    timeRangeColumn<K8sAudit>(t, {
      start: 'createTimeStart',
      end: 'createTimeEnd',
    }),
    {
      title: t('pages.system.operationLog.requestId'),
      dataIndex: 'requestId',
      hideInTable: true,
      fieldProps: {
        placeholder: t('pages.system.operationLog.requestId.placeholder'),
        maxLength: 64,
      },
    },
    {
      title: t('common.column.keyword'),
      dataIndex: 'keyword',
      hideInTable: true,
      fieldProps: { placeholder: t('pages.k8s.audit.search'), maxLength: 64 },
    },
    {
      title: t('pages.k8s.audit.time'),
      dataIndex: 'createTime',
      search: false,
      width: 170,
      renderText: (_, row) => formatTime(row.createTime),
    },
    {
      title: t('pages.k8s.audit.user'),
      dataIndex: 'username',
      search: false,
      width: 120,
    },
    {
      title: t('pages.k8s.scope.cluster'),
      dataIndex: 'clusterId',
      width: 140,
      valueType: 'select',
      valueEnum: clusterEnum,
      fieldProps: { showSearch: true },
      renderText: (_, row) => row.clusterName || t('common.empty'),
    },
    {
      title: t('pages.k8s.column.namespace'),
      dataIndex: 'namespace',
      width: 140,
      fieldProps: { maxLength: 63 },
      renderText: (_, row) => row.namespace || t('common.empty'),
    },
    {
      title: t('pages.k8s.audit.resource'),
      dataIndex: 'resource',
      width: 140,
      fieldProps: { maxLength: 128, placeholder: 'deployments' },
      renderText: (_, row) => row.kind || row.resource,
    },
    {
      title: t('pages.k8s.column.name'),
      dataIndex: 'name',
      fieldProps: { maxLength: 253 },
      render: (_, row) => (
        <a onClick={() => setDetailId(row.id)}>{row.name || row.id}</a>
      ),
    },
    {
      title: t('pages.k8s.audit.action'),
      dataIndex: 'action',
      width: 130,
      valueType: 'select',
      valueEnum: actionEnum,
      render: (_, row) => (
        <span>
          {row.action && actionEnum[row.action]
            ? actionEnum[row.action].text
            : row.action}
          {row.emergency && (
            <Tag color="error" style={{ marginInlineStart: 8 }}>
              {t('pages.k8s.audit.emergency')}
            </Tag>
          )}
        </span>
      ),
    },
    {
      title: t('pages.k8s.audit.result'),
      dataIndex: 'result',
      width: 100,
      valueType: 'select',
      valueEnum: {
        1: { text: t('pages.k8s.audit.result.1'), status: 'Success' },
        2: { text: t('pages.k8s.audit.result.2'), status: 'Error' },
      },
    },
    {
      title: t('pages.k8s.audit.clientIp'),
      dataIndex: 'clientIp',
      search: false,
      width: 130,
    },
  ];

  return (
    <>
      <ProTable<K8sAudit>
        cardBordered
        rowKey="id"
        headerTitle={<ExportButton loading={exporting} onClick={exportCsv} />}
        formRef={formRef}
        search={{ labelWidth: 'auto' }}
        form={{ initialValues: linkInitial }}
        columns={columns}
        scroll={{ x: 'max-content' }}
        request={async (params) =>
          toTableResult(
            await listAudits({
              page: params.current,
              pageSize: params.pageSize,
              createTimeStart: params.createTimeStart,
              createTimeEnd: params.createTimeEnd,
              clusterId: params.clusterId || undefined,
              namespace: params.namespace?.trim() || undefined,
              resource: params.resource?.trim() || undefined,
              name: params.name?.trim() || undefined,
              action: params.action || undefined,
              result: params.result ? Number(params.result) : undefined,
              keyword: params.keyword?.trim() || undefined,
              requestId: params.requestId?.trim() || undefined,
            }),
          )
        }
      />
      {detailId && (
        <AuditDetail
          key={detailId}
          id={detailId}
          onClose={() => setDetailId(undefined)}
        />
      )}
    </>
  );
};

const END_REASONS = [
  'client_close',
  'idle_timeout',
  'max_duration',
  'detach_timeout',
  'container_exit',
  'shutdown',
  'error',
];

const Sessions: React.FC = () => {
  const t = useT();
  const clusterEnum = useClusterEnum();
  const has = usePermissions();
  const { initialState } = useModel('@@initialState');
  const me = initialState?.currentUser;
  const [replay, setReplay] = useState<ExecSession>();
  const formRef = useRef<ProFormInstance>(undefined);
  const { exporting, exportCsv } = useCsvExport<ExecSession>({
    filename: 'k8s-exec-sessions',
    headers: [
      t('pages.k8s.session.startTime'),
      t('pages.k8s.audit.user'),
      t('pages.k8s.scope.cluster'),
      t('pages.k8s.session.kind'),
      t('pages.k8s.column.namespace'),
      t('pages.k8s.kind.Pod'),
      t('pages.k8s.column.container'),
      t('pages.k8s.session.endTime'),
      t('pages.k8s.session.endReason'),
      t('pages.k8s.session.bytes'),
      t('pages.k8s.audit.clientIp'),
    ],
    toRow: (r) => [
      formatTime(r.startTime),
      r.username,
      r.clusterName || '',
      t(`pages.k8s.session.kind.${[2, 3].includes(r.kind ?? 1) ? r.kind : 1}`),
      r.namespace || '',
      r.pod || '',
      r.container || '',
      formatTime(r.endTime) || t('pages.k8s.session.active'),
      r.endReason && END_REASONS.includes(r.endReason)
        ? t(`pages.k8s.session.end.${r.endReason}`)
        : r.endReason || '',
      `${formatBytes(r.bytesIn) || '0 B'} / ${formatBytes(r.bytesOut) || '0 B'}`,
      r.clientIp || '',
    ],
    fetchPage: (page, pageSize) => {
      const values = formRef.current?.getFieldsValue() ?? {};
      const range = values.timeRange as [string, string] | undefined;
      return listExecSessions({
        page,
        pageSize,
        startTimeStart: range?.[0] ? dayjs(range[0]).toISOString() : undefined,
        startTimeEnd: range?.[1] ? dayjs(range[1]).toISOString() : undefined,
        clusterId: values.clusterId || undefined,
        keyword: values.keyword?.trim() || undefined,
      });
    },
  });
  // 集群终端里能看到的范围就是本人的全部权限，它的录像只有超级管理员与本人可回放（后端同样校验）
  const canReplay = (row: ExecSession) =>
    row.kind !== 3 ||
    me?.isAdmin === true ||
    (!!me?.id && me.id === row.userId);

  const columns: ProColumns<ExecSession>[] = [
    timeRangeColumn<ExecSession>(t, {
      start: 'startTimeStart',
      end: 'startTimeEnd',
    }),
    {
      title: t('common.column.keyword'),
      dataIndex: 'keyword',
      hideInTable: true,
      fieldProps: { placeholder: t('pages.k8s.session.search'), maxLength: 64 },
    },
    {
      title: t('pages.k8s.session.startTime'),
      dataIndex: 'startTime',
      search: false,
      width: 170,
      renderText: (_, row) => formatTime(row.startTime),
    },
    {
      title: t('pages.k8s.audit.user'),
      dataIndex: 'username',
      search: false,
      width: 120,
    },
    {
      title: t('pages.k8s.scope.cluster'),
      dataIndex: 'clusterId',
      width: 140,
      valueType: 'select',
      valueEnum: clusterEnum,
      fieldProps: { showSearch: true },
      renderText: (_, row) => row.clusterName || t('common.empty'),
    },
    {
      title: t('pages.k8s.session.kind'),
      dataIndex: 'kind',
      search: false,
      width: 110,
      renderText: (_, row) =>
        t(
          `pages.k8s.session.kind.${[2, 3].includes(row.kind ?? 1) ? row.kind : 1}`,
        ),
    },
    {
      title: t('pages.k8s.column.namespace'),
      dataIndex: 'namespace',
      search: false,
      width: 140,
    },
    { title: t('pages.k8s.kind.Pod'), dataIndex: 'pod', search: false },
    {
      title: t('pages.k8s.column.container'),
      dataIndex: 'container',
      search: false,
      width: 140,
    },
    {
      title: t('pages.k8s.session.endTime'),
      dataIndex: 'endTime',
      search: false,
      width: 170,
      render: (_, row) =>
        row.endTime ? (
          formatTime(row.endTime)
        ) : (
          <Badge status="processing" text={t('pages.k8s.session.active')} />
        ),
    },
    {
      title: t('pages.k8s.session.endReason'),
      dataIndex: 'endReason',
      search: false,
      width: 140,
      renderText: (_, row) =>
        row.endReason && END_REASONS.includes(row.endReason)
          ? t(`pages.k8s.session.end.${row.endReason}`)
          : row.endReason || t('common.empty'),
    },
    {
      title: t('pages.k8s.session.bytes'),
      key: 'bytes',
      search: false,
      width: 160,
      tooltip: t('pages.k8s.session.bytes.tooltip'),
      renderText: (_, row) =>
        `${formatBytes(row.bytesIn) || '0 B'} / ${formatBytes(row.bytesOut) || '0 B'}`,
    },
    {
      title: t('pages.k8s.audit.clientIp'),
      dataIndex: 'clientIp',
      search: false,
      width: 130,
    },
    {
      title: t('common.column.action'),
      key: 'action',
      search: false,
      width: 90,
      hideInTable: !has('audit.k8s.replay'),
      render: (_, row) =>
        row.recorded && canReplay(row) ? (
          <a onClick={() => setReplay(row)}>{t('pages.k8s.record.replay')}</a>
        ) : (
          t('common.empty')
        ),
    },
  ];

  return (
    <>
      {replay && (
        <RecordPlayer session={replay} onClose={() => setReplay(undefined)} />
      )}
      <ProTable<ExecSession>
        cardBordered
        rowKey="id"
        headerTitle={<ExportButton loading={exporting} onClick={exportCsv} />}
        formRef={formRef}
        search={{ labelWidth: 'auto' }}
        columns={columns}
        scroll={{ x: 'max-content' }}
        request={async (params) =>
          toTableResult(
            await listExecSessions({
              page: params.current,
              pageSize: params.pageSize,
              startTimeStart: params.startTimeStart,
              startTimeEnd: params.startTimeEnd,
              clusterId: params.clusterId || undefined,
              keyword: params.keyword?.trim() || undefined,
            }),
          )
        }
      />
    </>
  );
};

const Audit: React.FC = () => {
  const t = useT();
  return (
    <K8sPage
      tabs={[
        {
          key: 'audit',
          label: t('pages.k8s.audit.tab.audit'),
          scope: 'none',
          render: () => <Audits />,
        },
        {
          key: 'session',
          label: t('pages.k8s.audit.tab.session'),
          scope: 'none',
          render: () => <Sessions />,
        },
      ]}
    />
  );
};

export default Audit;
