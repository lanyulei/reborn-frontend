/**
 * 集群列表：集群的接入 / 连通性 / Agent，面向集群管理员，不受作用域栏约束。
 * 同文件里还有命名空间页的内容（NamespaceList），由 /k8s/namespaces 使用。
 */
import { DownOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { history, useQuery, useQueryClient, useSearchParams } from '@umijs/max';
import {
  Alert,
  App,
  Badge,
  Button,
  Drawer,
  Dropdown,
  Form,
  Input,
  type MenuProps,
  Modal,
  Popover,
  Progress,
  Space,
  Spin,
  Tag,
  Tooltip,
  Typography,
  theme,
} from 'antd';
import { createStyles } from 'antd-style';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { EmptyGuide } from '@/components/EmptyGuide';
import SectionTitle from '@/components/SectionTitle';
import { CreateButton } from '@/components/TableActions';
import { AgeText, formatTime } from '@/features/k8s/cells';
import { GVRS, isProdEnv, NAME_REGEX } from '@/features/k8s/meta';
import {
  checkCluster,
  deleteCluster,
  installAgent,
  listClusters,
  revokeAgent,
} from '@/services/k8s/cluster';
import {
  listNamespaceQuotas,
  type NamespaceQuota,
  type QuotaUsage,
} from '@/services/k8s/helm';
import type {
  AgentInstall,
  Cluster,
  TestClusterResult,
} from '@/services/k8s/typings';
import { CLUSTER_OPTIONS_KEY } from '@/services/k8s/useClusterOptions';
import { usePermissions } from '@/services/system/permissions';
import { inputPlaceholder, useT } from '@/utils/i18n';
import { toTableResult } from '@/utils/table';
import { usePageVisible } from '@/utils/usePageVisible';
import {
  ChangeSettingsButton,
  NamespaceRequestButton,
  useChangeSettings,
} from '../change/requests';
import { ManifestModal } from '../components/ChangePreview';
import { ResourceView } from '../components/ResourceView';
import { K8sPage, useK8sScope } from '../components/scope';
import { useK8sStyles } from '../components/styles';
import { useTerminal } from '../components/Terminal';
import { parseQuantity } from '../forms/workload/quantity';
import { ClusterDrawer, TestResult } from './ClusterDrawer';

const STATUS_BADGE = ['default', 'success', 'error'] as const;

/** Agent 安装命令：一次性注册令牌，过期前未安装需重新生成 */
const AgentModal: React.FC<{
  name: string;
  info: AgentInstall;
  onClose: () => void;
}> = ({ name, info, onClose }) => {
  const t = useT();
  const { styles } = useK8sStyles();
  const inCluster = info.location !== 2;
  const content = (inCluster ? info.manifest : info.command) ?? '';
  return (
    <Modal
      open
      width={960}
      title={t('pages.k8s.agent.title', { name })}
      okText={t('pages.k8s.change.close')}
      cancelButtonProps={{ style: { display: 'none' } }}
      mask={{ closable: false }}
      // 安装命令里的注册令牌只显示这一次：只能点按钮关闭
      keyboard={false}
      closable={false}
      onOk={onClose}
      onCancel={onClose}
    >
      <Alert
        type="warning"
        showIcon
        style={{ marginBottom: 12 }}
        title={t('pages.k8s.agent.warning', {
          time: formatTime(info.expireTime),
        })}
        description={t(
          inCluster
            ? 'pages.k8s.agent.hint.inCluster'
            : 'pages.k8s.agent.hint.relay',
        )}
      />
      <Typography.Paragraph
        className={styles.codeBlock}
        copyable={{ text: content }}
        style={{ marginBottom: 0 }}
      >
        {content}
      </Typography.Paragraph>
    </Modal>
  );
};

const ClusterList: React.FC = () => {
  const { token } = theme.useToken();
  const t = useT();
  const has = usePermissions();
  const { message, modal } = App.useApp();
  const terminal = useTerminal();
  const queryClient = useQueryClient();
  const actionRef = useRef<ActionType>(null);
  const pageVisible = usePageVisible(() => actionRef.current?.reload());
  // undefined = 抽屉关闭；null = 接入；对象 = 编辑
  const [formRow, setFormRow] = useState<Cluster | null | undefined>(undefined);
  // 空表引导：区分「加载完成且没有集群」与「还有数据/还没加载完」
  const [rowsEmpty, setRowsEmpty] = useState(false);
  const [agent, setAgent] = useState<{ name: string; info: AgentInstall }>();
  const [envs, setEnvs] = useState<string[]>([]);
  // 操作列「测试连接」的校验弹窗：running = 走实际接入路径校验中；result = 校验结果
  const [check, setCheck] = useState<{
    name: string;
    running: boolean;
    result?: TestClusterResult;
  }>();

  // 表格刷新 + 共享集群选项缓存失效：接入 / 删除 / Agent 变更后，scope 栏与
  // 其他页面的集群下拉（useClusterOptions 共享缓存）同步看到最新列表
  const reload = () => {
    actionRef.current?.reload();
    void queryClient.invalidateQueries({ queryKey: CLUSTER_OPTIONS_KEY });
  };

  // 确认弹窗里的操作：失败已由请求层提示，这里吞掉让弹窗照常关闭（与 ConfirmLink 一致）
  const settle = (run: () => Promise<void>) => run().catch(console.error);

  const openAgent = async (cluster: Cluster) => {
    try {
      const info = await installAgent(cluster.id);
      setAgent({ name: cluster.spec.name, info });
      reload();
    } catch {
      // 已由请求层提示
    }
  };

  // 操作列「测试连接」：按已保存配置走实际接入路径（直连或 Agent 隧道）校验连通性
  const runCheck = async (cluster: Cluster) => {
    setCheck({ name: cluster.spec.name, running: true });
    try {
      const result = await checkCluster(cluster.id);
      setCheck({ name: cluster.spec.name, running: false, result });
    } catch {
      // 请求本身失败（权限 / 数据面不可达）已由请求层提示，关闭弹窗
      setCheck(undefined);
    }
  };

  const columns: ProColumns<Cluster>[] = [
    {
      title: t('common.column.keyword'),
      dataIndex: 'keyword',
      hideInTable: true,
      fieldProps: { placeholder: t('pages.k8s.cluster.search'), maxLength: 64 },
    },
    {
      title: t('pages.k8s.cluster.name'),
      dataIndex: ['spec', 'name'],
      search: false,
      render: (_, row) => (
        <div>
          <div>
            {row.spec.name}
            {row.spec.enabled === false && (
              <Tag style={{ marginInlineStart: 8 }}>
                {t('enum.enabled.false')}
              </Tag>
            )}
          </div>
          {(row.spec.displayName || row.spec.description) && (
            <Typography.Text
              type="secondary"
              style={{ fontSize: token.fontSizeSM }}
            >
              {[row.spec.displayName, row.spec.description]
                .filter(Boolean)
                .join(' · ')}
            </Typography.Text>
          )}
        </div>
      ),
    },
    {
      title: t('pages.k8s.cluster.env'),
      dataIndex: 'env',
      width: 110,
      fieldProps: { maxLength: 32 },
      render: (_, row) =>
        row.spec.env ? (
          <Tag color={isProdEnv(row.spec.env) ? 'red' : undefined}>
            {row.spec.env}
          </Tag>
        ) : (
          t('common.empty')
        ),
    },
    {
      title: t('common.column.status'),
      dataIndex: 'status',
      width: 120,
      valueType: 'select',
      valueEnum: {
        0: { text: t('pages.k8s.cluster.status.0') },
        1: { text: t('pages.k8s.cluster.status.1') },
        2: { text: t('pages.k8s.cluster.status.2') },
      },
      render: (_, row) => {
        const status = row.runtime?.status ?? 0;
        const badge = (
          <Badge
            status={STATUS_BADGE[status]}
            text={t(`pages.k8s.cluster.status.${status}`)}
          />
        );
        return row.runtime?.lastError ? (
          <Tooltip title={row.runtime.lastError}>{badge}</Tooltip>
        ) : (
          badge
        );
      },
    },
    {
      title: t('pages.k8s.cluster.accessMode'),
      key: 'accessMode',
      search: false,
      width: 150,
      render: (_, row) =>
        row.spec.accessMode === 1 ? (
          <Tooltip
            title={
              row.runtime?.agentLastSeen
                ? t('pages.k8s.cluster.agent.lastSeen', {
                    time: formatTime(row.runtime.agentLastSeen),
                  })
                : t('pages.k8s.cluster.agent.never')
            }
          >
            <span>
              {t(
                `pages.k8s.cluster.agentLocation.${row.spec.agentLocation || 1}`,
              )}
              {row.runtime?.agentVersion
                ? ` · ${row.runtime.agentVersion}`
                : ''}
            </span>
          </Tooltip>
        ) : (
          t('pages.k8s.cluster.accessMode.2')
        ),
    },
    {
      title: t('pages.k8s.cluster.version'),
      key: 'version',
      search: false,
      width: 110,
      renderText: (_, row) => row.runtime?.k8sVersion || t('common.empty'),
    },
    {
      title: t('pages.k8s.cluster.nodes'),
      key: 'nodes',
      search: false,
      width: 100,
      tooltip: t('pages.k8s.cluster.nodes.tooltip'),
      renderText: (_, row) =>
        row.runtime?.status
          ? `${row.runtime.nodeReady ?? 0} / ${row.runtime.nodeTotal ?? 0}`
          : t('common.empty'),
    },
    {
      title: t('pages.k8s.cluster.scope'),
      key: 'scope',
      search: false,
      width: 110,
      render: (_, row) =>
        row.runtime?.scopeError ? (
          <Tooltip title={row.runtime.scopeError}>
            <Badge status="error" text={t('pages.k8s.cluster.scope.error')} />
          </Tooltip>
        ) : row.runtime?.scopeSynced ? (
          <Badge status="success" text={t('pages.k8s.cluster.scope.synced')} />
        ) : (
          <Badge
            status="processing"
            text={t('pages.k8s.cluster.scope.syncing')}
          />
        ),
    },
    {
      title: t('pages.k8s.cluster.probeTime'),
      key: 'probeTime',
      search: false,
      width: 100,
      render: (_, row) => <AgeText value={row.runtime?.probeTime} />,
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 230,
      render: (_, row) => {
        const actions: React.ReactNode[] = [];
        if (has('k8s.cluster.create') || has('k8s.cluster.edit')) {
          actions.push(
            <a key="check" onClick={() => void runCheck(row)}>
              {t('pages.k8s.cluster.test')}
            </a>,
          );
        }
        if (has('k8s.cluster.terminal')) {
          // 不可用时说明原因，而不是把入口藏起来
          const blocked = !row.spec.enabled
            ? 'disabled'
            : row.spec.execDisabled
              ? 'execDisabled'
              : row.runtime?.status !== 1
                ? 'offline'
                : undefined;
          actions.push(
            blocked ? (
              <Tooltip
                key="terminal"
                title={t(`pages.k8s.cluster.terminal.blocked.${blocked}`)}
              >
                <Typography.Link disabled>
                  {t('pages.k8s.cluster.terminal')}
                </Typography.Link>
              </Tooltip>
            ) : (
              <a
                key="terminal"
                onClick={() =>
                  terminal.open({
                    clusterId: row.id,
                    cluster: true,
                    clusterName: row.spec.name,
                    prod: isProdEnv(row.spec.env),
                  })
                }
              >
                {t('pages.k8s.cluster.terminal')}
              </a>
            ),
          );
        }
        if (has('k8s.cluster.edit')) {
          actions.push(
            <a key="edit" onClick={() => setFormRow(row)}>
              {t('common.action.edit')}
            </a>,
          );
        }
        // 不常用的收进「更多」：Agent 安装 / 吊销、移除
        const items: NonNullable<MenuProps['items']> = [];
        if (row.spec.accessMode === 1 && has('k8s.cluster.agent')) {
          const installed = (row.agentTokens ?? 0) > 0;
          items.push({
            key: 'install',
            label: t('pages.k8s.agent.install'),
            onClick: () => {
              if (!installed) return void openAgent(row);
              modal.confirm({
                title: t('pages.k8s.agent.install.title', {
                  name: row.spec.name,
                }),
                content: t('pages.k8s.agent.install.again'),
                onOk: () => openAgent(row),
              });
            },
          });
          if (installed) {
            items.push({
              key: 'revoke',
              danger: true,
              label: t('pages.k8s.agent.revoke'),
              onClick: () =>
                modal.confirm({
                  title: t('pages.k8s.agent.revoke.title', {
                    name: row.spec.name,
                  }),
                  content: t('pages.k8s.agent.revoke.content'),
                  okButtonProps: { danger: true },
                  onOk: () =>
                    settle(async () => {
                      await revokeAgent(row.id);
                      message.success(t('pages.k8s.agent.revoke.done'));
                      reload();
                    }),
                }),
            });
          }
        }
        if (has('k8s.cluster.delete')) {
          if (items.length > 0) items.push({ type: 'divider' });
          items.push({
            key: 'delete',
            danger: true,
            label: t('pages.k8s.cluster.delete'),
            onClick: () =>
              modal.confirm({
                title: t('pages.k8s.cluster.delete.title', {
                  name: row.spec.name,
                }),
                content: t('pages.k8s.cluster.delete.content'),
                okButtonProps: { danger: true },
                onOk: () =>
                  settle(async () => {
                    await deleteCluster(row.id);
                    message.success(t('common.msg.deleted'));
                    reload();
                  }),
              }),
          });
        }
        if (items.length > 0) {
          actions.push(
            <Dropdown key="more" menu={{ items }}>
              <a>
                {t('common.action.more')} <DownOutlined />
              </a>
            </Dropdown>,
          );
        }
        return actions;
      },
    },
  ];

  return (
    <>
      <ProTable<Cluster>
        columnEmptyText={t('common.empty')}
        cardBordered
        onLoad={(rows) => setRowsEmpty(rows.length === 0)}
        locale={
          rowsEmpty
            ? {
                emptyText: (
                  <EmptyGuide
                    description={t('pages.k8s.cluster.empty.new')}
                    actions={
                      has('k8s.cluster.create')
                        ? [
                            {
                              text: t('pages.k8s.cluster.create.title'),
                              onClick: () => setFormRow(null),
                            },
                          ]
                        : undefined
                    }
                  />
                ),
              }
            : undefined
        }
        rowKey="id"
        actionRef={actionRef}
        search={{ labelWidth: 'auto' }}
        columns={columns}
        scroll={{ x: 'max-content' }}
        // 状态由数据面探活维护：定时刷新（后台标签页不刷，恢复可见时刷新一次）
        polling={pageVisible ? 15_000 : undefined}
        headerTitle={
          (has('k8s.cluster.create') || has('k8s.cluster.edit')) && (
            <Space>
              {has('k8s.cluster.create') && (
                <CreateButton onClick={() => setFormRow(null)}>
                  {t('pages.k8s.cluster.create.title')}
                </CreateButton>
              )}
              {has('k8s.cluster.edit') && <ChangeSettingsButton />}
            </Space>
          )
        }
        request={async (params) => {
          const res = await listClusters(
            {
              page: params.current,
              pageSize: params.pageSize,
              keyword: params.keyword || undefined,
              env: params.env || undefined,
              status:
                params.status === undefined ? undefined : Number(params.status),
            },
            { silent: true },
          ).catch(() => undefined);
          if (!res) return { data: [], total: 0, success: false };
          setEnvs((prev) => [
            ...new Set([
              ...prev,
              ...(res.items ?? [])
                .map((item) => item.spec.env ?? '')
                .filter(Boolean),
            ]),
          ]);
          return toTableResult(res);
        }}
      />
      {formRow !== undefined && (
        <ClusterDrawer
          key={formRow?.id ?? 'create'}
          row={formRow}
          envOptions={envs}
          onClose={() => setFormRow(undefined)}
          onSaved={(cluster, created) => {
            reload();
            if (
              created &&
              cluster.spec.accessMode === 1 &&
              has('k8s.cluster.agent')
            ) {
              void openAgent(cluster);
            }
          }}
        />
      )}
      {agent && (
        <AgentModal
          name={agent.name}
          info={agent.info}
          onClose={() => setAgent(undefined)}
        />
      )}
      {check && (
        <Modal
          open
          width={720}
          title={t('pages.k8s.cluster.check.title', { name: check.name })}
          okText={t('pages.k8s.change.close')}
          cancelButtonProps={{ style: { display: 'none' } }}
          onOk={() => setCheck(undefined)}
          onCancel={() => setCheck(undefined)}
        >
          {check.running ? (
            <div style={{ padding: '32px 0', textAlign: 'center' }}>
              <Spin />
            </div>
          ) : (
            check.result && <TestResult result={check.result} />
          )}
        </Modal>
      )}
    </>
  );
};

interface NamespaceForm {
  name: string;
  cpuRequests?: string;
  memoryRequests?: string;
  cpuLimits?: string;
  memoryLimits?: string;
  pods?: string;
  defaultCpuRequest?: string;
  defaultMemoryRequest?: string;
  defaultCpuLimit?: string;
  defaultMemoryLimit?: string;
}

const QUANTITY_REGEX = /^[0-9]+(\.[0-9]+)?(m|k|Ki|M|Mi|G|Gi|T|Ti)?$/;

/** 表单 → 清单：Namespace，以及可选的 ResourceQuota 与 LimitRange（值都加引号，避免被当成数字） */
const namespaceManifest = (values: NamespaceForm): string => {
  const name = values.name.trim();
  const pairs = (entries: [string, string | undefined][], indent: string) =>
    entries
      .filter(([, value]) => value?.trim())
      .map(([key, value]) => `${indent}${key}: "${value?.trim()}"`)
      .join('\n');
  const docs = [
    `apiVersion: v1\nkind: Namespace\nmetadata:\n  name: ${name}\n`,
  ];
  const hard = pairs(
    [
      ['requests.cpu', values.cpuRequests],
      ['requests.memory', values.memoryRequests],
      ['limits.cpu', values.cpuLimits],
      ['limits.memory', values.memoryLimits],
      ['pods', values.pods],
    ],
    '    ',
  );
  if (hard) {
    docs.push(
      `apiVersion: v1\nkind: ResourceQuota\nmetadata:\n  name: default\n  namespace: ${name}\nspec:\n  hard:\n${hard}\n`,
    );
  }
  const request = pairs(
    [
      ['cpu', values.defaultCpuRequest],
      ['memory', values.defaultMemoryRequest],
    ],
    '        ',
  );
  const limit = pairs(
    [
      ['cpu', values.defaultCpuLimit],
      ['memory', values.defaultMemoryLimit],
    ],
    '        ',
  );
  if (request || limit) {
    docs.push(
      `apiVersion: v1\nkind: LimitRange\nmetadata:\n  name: default\n  namespace: ${name}\nspec:\n  limits:\n    - type: Container\n${
        request ? `      defaultRequest:\n${request}\n` : ''
      }${limit ? `      default:\n${limit}\n` : ''}`,
    );
  }
  return docs.join('---\n');
};

/** 新建命名空间：可同时设定配额与容器缺省资源；生成清单后走统一的预检与提交 */
const NamespaceCreate: React.FC<{ onDone: () => void }> = ({ onDone }) => {
  const t = useT();
  const scope = useK8sScope();
  const [open, setOpen] = useState(false);
  const [manifest, setManifest] = useState<string>();
  const [form] = Form.useForm<NamespaceForm>();

  const quantity = {
    pattern: QUANTITY_REGEX,
    message: t('pages.k8s.namespace.quantity.rule'),
  };
  const field = (name: keyof NamespaceForm, placeholder: string) => (
    <Form.Item
      name={name}
      label={t(`pages.k8s.namespace.${name}`)}
      rules={[quantity]}
      style={{ flex: 1, minWidth: 180 }}
    >
      <Input placeholder={placeholder} maxLength={32} />
    </Form.Item>
  );

  return (
    <>
      <CreateButton onClick={() => setOpen(true)}>
        {t('common.action.create')}
      </CreateButton>
      <Drawer
        open={open}
        title={t('pages.k8s.namespace.create')}
        destroyOnHidden
        mask={{ closable: false }}
        keyboard={false}
        size="max(800px, 50vw)"
        onClose={() => setOpen(false)}
        footer={
          <div className="flex justify-end gap-2">
            <Button onClick={() => setOpen(false)}>
              {t('common.action.cancel')}
            </Button>
            <Button
              type="primary"
              onClick={async () => {
                const values = await form.validateFields();
                setManifest(namespaceManifest(values));
                setOpen(false);
              }}
            >
              {t('pages.k8s.change.preview')}
            </Button>
          </div>
        }
      >
        <Form form={form} layout="vertical" preserve={false}>
          <Form.Item
            name="name"
            label={t('pages.k8s.column.name')}
            rules={[
              {
                required: true,
                message: t('pages.k8s.namespace.name.required'),
              },
              {
                pattern: NAME_REGEX,
                message: t('pages.k8s.cluster.name.rule'),
              },
            ]}
          >
            <Input placeholder={inputPlaceholder()} maxLength={63} />
          </Form.Item>
          <SectionTitle style={{ margin: '0 0 12px' }}>
            {t('pages.k8s.namespace.quota')}
          </SectionTitle>
          <Typography.Paragraph type="secondary">
            {t('pages.k8s.namespace.quota.hint')}
          </Typography.Paragraph>
          <div className="flex flex-wrap gap-x-4">
            {field('cpuRequests', '8')}
            {field('memoryRequests', '16Gi')}
            {field('cpuLimits', '16')}
            {field('memoryLimits', '32Gi')}
            {field('pods', '100')}
          </div>
          <SectionTitle style={{ margin: '0 0 12px' }}>
            {t('pages.k8s.namespace.limitRange')}
          </SectionTitle>
          <Typography.Paragraph type="secondary">
            {t('pages.k8s.namespace.limitRange.hint')}
          </Typography.Paragraph>
          <div className="flex flex-wrap gap-x-4">
            {field('defaultCpuRequest', '100m')}
            {field('defaultMemoryRequest', '128Mi')}
            {field('defaultCpuLimit', '500m')}
            {field('defaultMemoryLimit', '512Mi')}
          </div>
        </Form>
      </Drawer>
      {manifest && (
        <ManifestModal
          clusterId={scope.clusterId}
          title={t('pages.k8s.namespace.create')}
          initialYaml={manifest}
          onClose={() => setManifest(undefined)}
          onDone={() => {
            onDone();
            // 新命名空间要出现在切换器里
            scope.reload();
          }}
        />
      )}
    </>
  );
};

/** 配额用量列里直接显示的行数：其余收进悬停卡片 */
const QUOTA_ROWS = 2;

/** 配额项的展示：短名称的文案键与数值单位 */
const QUOTA_META: Record<
  string,
  { labelId: string; unit: 'cpu' | 'memory' | 'count' }
> = {
  'requests.cpu': { labelId: 'pages.k8s.detail.quota.cpuRequest', unit: 'cpu' },
  'requests.memory': {
    labelId: 'pages.k8s.detail.quota.memoryRequest',
    unit: 'memory',
  },
  'limits.cpu': { labelId: 'pages.k8s.detail.quota.cpuLimit', unit: 'cpu' },
  'limits.memory': {
    labelId: 'pages.k8s.detail.quota.memoryLimit',
    unit: 'memory',
  },
  pods: { labelId: 'pages.k8s.metrics.panel.pods', unit: 'count' },
};

/** 最多两位小数，去掉末尾的 0 */
const trimNumber = (value: number) => String(Number(value.toFixed(2)));

const MEMORY_UNITS = ['Ki', 'Mi', 'Gi', 'Ti'] as const;

/**
 * 「已用 / 上限」的文字：CPU 统一成核，内存按上限挑一个单位（两边同单位才好比较），个数原样。
 * 数量解析不了时退回接口给的原文。
 */
const quotaAmount = (item: QuotaUsage, coreUnit: string): string => {
  const raw = `${item.used} / ${item.hard}`;
  const unit = QUOTA_META[item.resource]?.unit;
  const used = parseQuantity(item.used);
  const hard = parseQuantity(item.hard);
  if (used === undefined || hard === undefined) return raw;
  if (unit === 'cpu')
    return `${trimNumber(used)} / ${trimNumber(hard)} ${coreUnit}`;
  if (unit === 'memory') {
    let index = 0;
    while (index < MEMORY_UNITS.length - 1 && hard >= 1024 ** (index + 2))
      index += 1;
    const base = 1024 ** (index + 1);
    return `${trimNumber(used / base)} / ${trimNumber(hard / base)} ${MEMORY_UNITS[index]}`;
  }
  return raw;
};

const useQuotaStyles = createStyles(({ token, css }) => ({
  cell: css`
    display: grid;
    grid-template-columns: max-content minmax(56px, 1fr) max-content;
    align-items: center;
    column-gap: 8px;
    min-width: 260px;
    max-width: 360px;
    font-size: ${token.fontSizeSM}px;
    line-height: ${token.lineHeightSM};
  `,
  /** 悬停卡片里多一列百分比 */
  card: css`
    grid-template-columns: max-content 120px max-content max-content;
    max-width: none;
    row-gap: 6px;
  `,
  name: css`
    color: ${token.colorTextSecondary};
    white-space: nowrap;
  `,
  amount: css`
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  `,
  percent: css`
    color: ${token.colorTextTertiary};
    text-align: right;
    font-variant-numeric: tabular-nums;
  `,
  more: css`
    margin-inline-start: 6px;
    color: ${token.colorTextTertiary};
  `,
}));

/**
 * 配额用量：按使用率从高到低，直接显示最紧张的两项（名称、进度条、已用 / 上限），
 * 其余收成 +N；悬停卡片列出全部项并带百分比。颜色三档：正常、75% 起警示、90% 起告急。
 * 没有配额的命名空间显示 -
 */
const QuotaCell: React.FC<{ quota?: NamespaceQuota }> = ({ quota }) => {
  const t = useT();
  const { token } = theme.useToken();
  const { styles, cx } = useQuotaStyles();
  const items = (quota?.items ?? [])
    .filter((item) => item.resource in QUOTA_META)
    .sort((a, b) => b.ratio - a.ratio);
  if (items.length === 0) return <>-</>;
  const coreUnit = t('pages.k8s.quota.unit.core');
  const rest = items.length - QUOTA_ROWS;
  const rows = (list: QuotaUsage[], card: boolean) =>
    list.map((item, index) => {
      const percent = Math.round(item.ratio * 100);
      return (
        <React.Fragment key={item.resource}>
          <span className={styles.name}>
            {t(QUOTA_META[item.resource].labelId)}
          </span>
          <Progress
            size="small"
            showInfo={false}
            style={{ margin: 0 }}
            percent={Math.min(100, percent)}
            strokeColor={
              item.ratio >= 0.9
                ? token.colorError
                : item.ratio >= 0.75
                  ? token.colorWarning
                  : token.colorPrimary
            }
          />
          <span className={styles.amount}>
            {quotaAmount(item, coreUnit)}
            {!card && rest > 0 && index === list.length - 1 && (
              <span className={styles.more}>+{rest}</span>
            )}
          </span>
          {card && <span className={styles.percent}>{percent}%</span>}
        </React.Fragment>
      );
    });
  return (
    <Popover
      placement="topLeft"
      content={
        <div className={cx(styles.cell, styles.card)}>{rows(items, true)}</div>
      }
    >
      <div className={styles.cell}>
        {rows(items.slice(0, QUOTA_ROWS), false)}
      </div>
    </Popover>
  );
};

const Namespaces: React.FC = () => {
  const t = useT();
  const has = usePermissions();
  const scope = useK8sScope();
  const [tick, setTick] = useState(0);
  const settings = useChangeSettings();
  const clusterId = scope.clusterId;

  // 配额用量是列表之外的附加信息：取不到（无权限等）不影响列表；随列表每次加载一起刷新。
  // queryKey 带集群 ID：切换集群时旧响应只会写进旧 key 的缓存，不再需要手写序号防竞态；失败保留已有数据
  const { data: quotas, refetch: refetchQuotas } = useQuery({
    queryKey: ['k8s', 'namespace-quotas', clusterId],
    queryFn: async (): Promise<Record<string, NamespaceQuota>> => {
      if (!clusterId) return {};
      const res = await listNamespaceQuotas(clusterId, undefined, {
        silent: true,
      });
      return Object.fromEntries(
        (res.items ?? []).map((item) => [item.namespace, item]),
      );
    },
    enabled: clusterId !== undefined,
    retry: false,
  });

  const extraColumns = useMemo(
    () => [
      {
        key: '__quota',
        title: t('pages.k8s.quota.usage'),
        render: (row: { name: string }) => (
          <QuotaCell quota={quotas?.[row.name]} />
        ),
        onLoaded: () => void refetchQuotas(),
      },
    ],
    [quotas, t, refetchQuotas],
  );
  return (
    <ResourceView
      key={tick}
      gvr={GVRS.namespace}
      namespaced={false}
      creatable={false}
      extraColumns={extraColumns}
      labelRows={2}
      extra={
        <Space>
          {settings.namespaceRequestTemplateId && (
            <NamespaceRequestButton clusterId={scope.clusterId} />
          )}
          {has('k8s.cluster.namespace_create') && (
            <NamespaceCreate onDone={() => setTick((n) => n + 1)} />
          )}
        </Space>
      }
    />
  );
};

/** 命名空间页（/k8s/namespaces）的内容：通用资源视图 + 配额用量列 + 创建 / 申请 */
export const NamespaceList = Namespaces;

/** 集群列表（/k8s/cluster）：接入 / 连通性 / Agent，面向集群管理员，不受作用域约束 */
const ClusterPage: React.FC = () => {
  const [params] = useSearchParams();
  // 旧链接 /k8s/cluster?tab=node|namespace：节点与命名空间已是独立菜单页
  const legacy = params.get('tab');
  useEffect(() => {
    if (legacy !== 'node' && legacy !== 'namespace') return;
    const next = new URLSearchParams(params);
    next.delete('tab');
    const query = next.toString();
    history.replace(
      `${legacy === 'node' ? '/k8s/node' : '/k8s/namespaces'}${query ? `?${query}` : ''}`,
    );
  }, [legacy, params]);
  const tabs = useMemo(
    () => [
      {
        key: 'cluster',
        label: '',
        scope: 'none' as const,
        render: () => <ClusterList />,
      },
    ],
    [],
  );
  if (legacy === 'node' || legacy === 'namespace') return null;
  return <K8sPage tabs={tabs} />;
};

export default ClusterPage;
