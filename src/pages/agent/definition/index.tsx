import type { ActionType, ProColumns } from '@ant-design/pro-components';
import {
  DrawerForm,
  ModalForm,
  PageContainer,
  ProFormCheckbox,
  ProFormDependency,
  ProFormDigit,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
  ProTable,
} from '@ant-design/pro-components';
import { useModel, useQuery } from '@umijs/max';
import {
  Alert,
  App,
  Button,
  Col,
  Drawer,
  Form,
  Space,
  Spin,
  Table,
  Tag,
  Typography,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import React, { useCallback, useRef, useState } from 'react';
import { HintIcon } from '@/components/HintIcon';
import {
  ConfirmLink,
  CreateButton,
  DeleteConfirmLink,
} from '@/components/TableActions';
import { UserSelect, userLabel } from '@/components/UserSelect';
import { ENABLED_META } from '@/constants';
import {
  createAgent,
  createTrigger,
  deleteAgent,
  deleteTrigger,
  getAgent,
  listAgents,
  setAgentEnabled,
  startRun,
  updateAgent,
  updateTrigger,
} from '@/services/agent/agent';
import type {
  AgentDefinition,
  AgentTrigger,
  AutoToolOption,
  NotifyEvent,
  TriggerKind,
  WritePolicy,
} from '@/services/agent/typings';
import { usePermissions } from '@/services/system/permissions';
import { listUsers } from '@/services/system/user';
import {
  useEnumText,
  useFormRules,
  useSubmitter,
  useT,
  useValueEnum,
} from '@/utils/i18n';
import { operationTitle } from '@/utils/operationTitle';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { parseBoolParam, toTableResult } from '@/utils/table';
import {
  FEED_MIN_COOLDOWN,
  formatMatch,
  INCIDENT_SEVERITIES,
  isFeedKind,
  NOTIFY_EVENTS,
  parseMatch,
  splitNames,
  TRIGGER_KIND_META,
  WRITE_POLICY_META,
} from '../meta';

const NAME_PATTERN = /^[a-z][a-z0-9_-]{1,63}$/;

/** 定时触发器时区的缺省值：取浏览器时区（后端要求显式给出，不缺省 UTC）。 */
const BROWSER_TIMEZONE =
  Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';

interface AgentFormValues {
  name: string;
  title: string;
  description?: string;
  instructions?: string;
  userId: string;
  toolsText?: string;
  restrictSkills?: boolean;
  skillsText?: string;
  mcpText?: string;
  writePolicy: WritePolicy;
  maxSteps?: number;
  runTimeoutSeconds?: number;
  dailyTokenBudget?: number;
  autoTools?: string[];
  notifyUserIds?: string[];
  notifyEvents?: NotifyEvent[];
  maxFollowups?: number;
  postResult?: boolean;
  strongSteps?: number;
}

interface TriggerFormValues {
  name: string;
  kind: TriggerKind;
  prompt: string;
  cron?: string;
  timezone?: string;
  severities?: number[];
  businessIdsText?: string;
  cooldownSeconds?: number;
  enabled?: boolean;
  sourceAgentId?: string;
  matchText?: string;
  requireVerified?: boolean;
}

const fetchUsers = async (keyword: string) => {
  const result = await listUsers(
    { page: 1, pageSize: 20, keyword: keyword || undefined },
    { silent: true },
  );
  return (result.items ?? []).map((user) => ({
    id: user.id,
    label: userLabel(user),
  }));
};

/** 触发器抽屉：某个 Agent 的触发器列表 + 新建 / 编辑 / 删除。 */
const TriggersDrawer: React.FC<{
  agent: AgentDefinition | null;
  /** 新建触发器归「新建 Agent」权限，编辑 / 删除归「编辑 Agent」（与后端的权限目录一致） */
  canCreate: boolean;
  canEdit: boolean;
  onClose: () => void;
}> = ({ agent, canCreate, canEdit, onClose }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const kindEnum = useValueEnum(TRIGGER_KIND_META);
  const kindText = useEnumText(TRIGGER_KIND_META);
  const id = agent?.id;
  const { data, isLoading, refetch } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['agent', 'definition', id],
    queryFn: () => getAgent(id as string),
    enabled: !!id,
  });
  const [createOpen, setCreateOpen] = useState(false);
  const [editRow, setEditRow] = useState<AgentTrigger | null>(null);

  const triggerFields = (editing: boolean) => (
    <>
      <ProFormText
        name="name"
        label={t('pages.agent.trigger.form.name')}
        colProps={{ span: 12 }}
        rules={[
          rules.required(t('pages.agent.trigger.form.name')),
          rules.maxChars(64),
        ]}
      />
      <ProFormSelect
        name="kind"
        label={t('pages.agent.trigger.form.kind')}
        colProps={{ span: 12 }}
        valueEnum={kindEnum}
        disabled={editing}
        allowClear={false}
        rules={[rules.select(t('pages.agent.trigger.form.kind'))]}
      />
      <ProFormDependency name={['kind']}>
        {({ kind }) => (
          <>
            <ProFormTextArea
              name="prompt"
              label={t('pages.agent.trigger.form.prompt')}
              tooltip={
                kind === 'incident'
                  ? t('pages.agent.trigger.form.prompt.incident')
                  : isFeedKind(kind)
                    ? t('pages.agent.trigger.form.prompt.feed')
                    : t('pages.agent.trigger.form.prompt.tooltip')
              }
              fieldProps={{ rows: 5, maxLength: 65536 }}
              rules={[rules.required(t('pages.agent.trigger.form.prompt'))]}
            />
            {kind === 'schedule' && (
              <>
                <ProFormText
                  name="cron"
                  label={t('pages.agent.trigger.form.cron')}
                  colProps={{ span: 12 }}
                  placeholder="0 9 * * 1-5"
                  tooltip={t('pages.agent.trigger.form.cron.tooltip')}
                  rules={[rules.required(t('pages.agent.trigger.form.cron'))]}
                />
                <ProFormText
                  name="timezone"
                  label={t('pages.agent.trigger.form.timezone')}
                  colProps={{ span: 12 }}
                  placeholder="Asia/Shanghai"
                  tooltip={t('pages.agent.trigger.form.timezone.tooltip')}
                  rules={[
                    rules.required(t('pages.agent.trigger.form.timezone')),
                  ]}
                />
              </>
            )}
            {kind === 'incident' && (
              <>
                <ProFormSelect
                  name="severities"
                  label={t('pages.agent.trigger.form.severities')}
                  colProps={{ span: 12 }}
                  mode="multiple"
                  options={INCIDENT_SEVERITIES.map((s) => ({
                    label: `P${s}`,
                    value: s,
                  }))}
                  placeholder={t(
                    'pages.agent.trigger.form.severities.placeholder',
                  )}
                />
                <ProFormDigit
                  name="cooldownSeconds"
                  label={t('pages.agent.trigger.form.cooldown')}
                  colProps={{ span: 12 }}
                  min={0}
                  max={86400}
                  fieldProps={{ precision: 0 }}
                  tooltip={t('pages.agent.trigger.form.cooldown.tooltip')}
                />
                <ProFormTextArea
                  name="businessIdsText"
                  label={t('pages.agent.trigger.form.businessIds')}
                  tooltip={t('pages.agent.trigger.form.businessIds.tooltip')}
                  fieldProps={{ rows: 2 }}
                />
              </>
            )}
            {kind === 'agent' && (
              <>
                <ProFormSelect
                  name="sourceAgentId"
                  label={t('pages.agent.trigger.form.sourceAgent')}
                  colProps={{ span: 12 }}
                  disabled={editing}
                  tooltip={t('pages.agent.trigger.form.sourceAgent.tooltip')}
                  request={async () => {
                    const result = await listAgents({ page: 1, pageSize: 100 });
                    return (result.items ?? [])
                      .filter((a) => a.id !== agent?.id)
                      .map((a) => ({
                        label: `${a.title}（${a.name}）`,
                        value: a.id,
                      }));
                  }}
                  rules={[
                    rules.select(t('pages.agent.trigger.form.sourceAgent')),
                  ]}
                />
                <ProFormDigit
                  name="cooldownSeconds"
                  label={t('pages.agent.trigger.form.cooldown')}
                  colProps={{ span: 12 }}
                  min={FEED_MIN_COOLDOWN}
                  max={86400}
                  fieldProps={{ precision: 0 }}
                  initialValue={300}
                  tooltip={t('pages.agent.trigger.form.cooldown.feed')}
                  rules={[
                    rules.required(t('pages.agent.trigger.form.cooldown')),
                  ]}
                />
                <ProFormTextArea
                  name="matchText"
                  label={t('pages.agent.trigger.form.match')}
                  tooltip={t('pages.agent.trigger.form.match.tooltip')}
                  placeholder={'suggested_level=escalate\nknown_issue=false'}
                  fieldProps={{ autoSize: { minRows: 2, maxRows: 6 } }}
                />
                <ProFormSwitch
                  name="requireVerified"
                  label={t('pages.agent.trigger.form.requireVerified')}
                  tooltip={t(
                    'pages.agent.trigger.form.requireVerified.tooltip',
                  )}
                />
              </>
            )}
            {isFeedKind(kind) && (
              <>
                <ProFormSelect
                  name="severities"
                  label={
                    kind === 'alert'
                      ? t('pages.agent.trigger.form.alertSeverities')
                      : t('pages.agent.trigger.form.ticketPriorities')
                  }
                  colProps={{ span: 12 }}
                  mode="multiple"
                  options={INCIDENT_SEVERITIES.map((s) => ({
                    label:
                      kind === 'alert'
                        ? t(`pages.agent.trigger.alertSeverity.${s}`)
                        : t('pages.agent.trigger.ticketPriority', { n: s }),
                    value: s,
                  }))}
                  placeholder={t(
                    'pages.agent.trigger.form.severities.placeholder',
                  )}
                />
                <ProFormDigit
                  name="cooldownSeconds"
                  label={t('pages.agent.trigger.form.cooldown')}
                  colProps={{ span: 12 }}
                  min={FEED_MIN_COOLDOWN}
                  max={86400}
                  fieldProps={{ precision: 0 }}
                  initialValue={300}
                  tooltip={t('pages.agent.trigger.form.cooldown.feed')}
                  rules={[
                    rules.required(t('pages.agent.trigger.form.cooldown')),
                  ]}
                />
              </>
            )}
          </>
        )}
      </ProFormDependency>
      <ProFormSwitch
        name="enabled"
        label={t('common.column.enabled')}
        initialValue
      />
    </>
  );

  const columns: ColumnsType<AgentTrigger> = [
    {
      title: t('pages.agent.trigger.form.name'),
      dataIndex: 'name',
      width: 160,
    },
    {
      title: t('pages.agent.trigger.form.kind'),
      dataIndex: 'kind',
      width: 100,
      render: (_, row) => kindText(row.kind),
    },
    {
      title: t('pages.agent.trigger.column.detail'),
      dataIndex: 'prompt',
      ellipsis: true,
      render: (_, row) => (
        <Space vertical size={0}>
          {row.kind === 'schedule' && (
            <Typography.Text type="secondary">
              {row.cron} {row.timezone}{' '}
              {row.nextTime
                ? `→ ${new Date(row.nextTime).toLocaleString()}`
                : ''}
            </Typography.Text>
          )}
          {row.kind === 'incident' && (
            <Typography.Text type="secondary">
              {(row.severities ?? []).length > 0
                ? (row.severities ?? []).map((s) => `P${s}`).join(' ')
                : t('pages.agent.trigger.allSeverities')}
            </Typography.Text>
          )}
          {isFeedKind(row.kind) && (
            <Typography.Text type="secondary">
              {(row.severities ?? []).length > 0
                ? (row.severities ?? [])
                    .map((s) =>
                      row.kind === 'alert'
                        ? t(`pages.agent.trigger.alertSeverity.${s}`)
                        : t('pages.agent.trigger.ticketPriority', { n: s }),
                    )
                    .join(' ')
                : t('pages.agent.trigger.allSeverities')}
              {' · '}
              {t('pages.agent.trigger.cooldownText', {
                n: row.cooldownSeconds ?? 0,
              })}
            </Typography.Text>
          )}
          {row.kind === 'agent' && (
            <Typography.Text type="secondary">
              {t('pages.agent.trigger.sourceText', {
                name:
                  row.sourceAgentName || row.sourceAgentId || t('common.empty'),
              })}
              {Object.keys(row.match ?? {}).length > 0
                ? ` · ${formatMatch(row.match).replace(/\n/g, '，')}`
                : ''}
              {row.requireVerified
                ? ` · ${t('pages.agent.trigger.form.requireVerified')}`
                : ''}
            </Typography.Text>
          )}
          <Typography.Text ellipsis>{row.prompt}</Typography.Text>
        </Space>
      ),
    },
    {
      title: t('common.column.status'),
      dataIndex: 'enabled',
      width: 80,
      render: (_, row) =>
        row.enabled ? (
          <Tag color="success">{t('common.status.enabled')}</Tag>
        ) : (
          <Tag>{t('common.status.disabled')}</Tag>
        ),
    },
    {
      title: t('common.column.action'),
      key: 'action',
      width: 120,
      render: (_, row) =>
        canEdit ? (
          <Space size="middle">
            <a onClick={() => setEditRow(row)}>{t('common.action.edit')}</a>
            <DeleteConfirmLink
              title={t('pages.agent.trigger.delete.title', { name: row.name })}
              onConfirm={async () => {
                await deleteTrigger(row.id);
                message.success(t('common.msg.deleted'));
                await refetch();
              }}
            >
              {t('common.action.delete')}
            </DeleteConfirmLink>
          </Space>
        ) : null,
    },
  ];

  return (
    <Drawer
      title={agent ? t('pages.agent.trigger.title', { name: agent.name }) : ''}
      size={880}
      open={!!agent}
      onClose={onClose}
      destroyOnHidden
      extra={
        canCreate && (
          <Button type="primary" onClick={() => setCreateOpen(true)}>
            {t('pages.agent.trigger.action.create')}
          </Button>
        )
      }
    >
      <Alert
        type="info"
        showIcon
        style={{ marginBottom: 16 }}
        title={t('pages.agent.trigger.intro')}
      />
      <Spin spinning={isLoading}>
        <Table<AgentTrigger>
          size="small"
          rowKey="id"
          pagination={false}
          columns={columns}
          dataSource={data?.agent.triggers ?? []}
        />
      </Spin>
      {id && (
        <ModalForm<TriggerFormValues>
          title={t('pages.agent.trigger.action.create')}
          width={720}
          grid
          rowProps={{ gutter: 16 }}
          open={createOpen}
          onOpenChange={setCreateOpen}
          modalProps={{ destroyOnHidden: true }}
          submitter={submitter.create}
          initialValues={{ kind: 'manual', timezone: BROWSER_TIMEZONE }}
          onFinish={async (values) => {
            await createTrigger(id, {
              name: values.name,
              kind: values.kind,
              prompt: values.prompt,
              cron: values.cron,
              timezone: values.timezone,
              severities: values.severities,
              businessIds: splitNames(values.businessIdsText),
              cooldownSeconds: values.cooldownSeconds,
              enabled: values.enabled ?? true,
              sourceAgentId:
                values.kind === 'agent' ? values.sourceAgentId : undefined,
              match:
                values.kind === 'agent'
                  ? parseMatch(values.matchText)
                  : undefined,
              requireVerified:
                values.kind === 'agent' ? !!values.requireVerified : undefined,
            });
            message.success(t('common.msg.created'));
            await refetch();
            return true;
          }}
        >
          {triggerFields(false)}
        </ModalForm>
      )}
      {editRow && (
        <ModalForm<TriggerFormValues>
          key={`edit-trigger-${editRow.id}`}
          title={t('pages.agent.trigger.edit.title', { name: editRow.name })}
          width={720}
          grid
          rowProps={{ gutter: 16 }}
          open={!!editRow}
          onOpenChange={(open) => {
            if (!open) setEditRow(null);
          }}
          modalProps={{ destroyOnHidden: true }}
          initialValues={{
            name: editRow.name,
            kind: editRow.kind,
            prompt: editRow.prompt,
            cron: editRow.cron,
            timezone: editRow.timezone,
            severities: editRow.severities ?? [],
            businessIdsText: (editRow.businessIds ?? []).join(', '),
            cooldownSeconds: editRow.cooldownSeconds,
            enabled: editRow.enabled,
            sourceAgentId: editRow.sourceAgentId,
            matchText: formatMatch(editRow.match),
            requireVerified: !!editRow.requireVerified,
          }}
          submitter={submitter.save}
          onFinish={async (values) => {
            await updateTrigger(editRow.id, {
              name: values.name,
              prompt: values.prompt,
              cron: values.cron,
              timezone: values.timezone,
              severities: values.severities ?? [],
              replaceSeverities:
                editRow.kind === 'incident' || isFeedKind(editRow.kind),
              businessIds: splitNames(values.businessIdsText),
              replaceBusinessIds: editRow.kind === 'incident',
              cooldownSeconds: values.cooldownSeconds,
              enabled: values.enabled,
              ...(editRow.kind === 'agent'
                ? {
                    match: parseMatch(values.matchText),
                    replaceMatch: true,
                    requireVerified: !!values.requireVerified,
                  }
                : {}),
            });
            message.success(t('common.msg.saved'));
            await refetch();
            return true;
          }}
        >
          {triggerFields(true)}
        </ModalForm>
      )}
    </Drawer>
  );
};

/**
 * Agent 定义：以机器账号身份自主运行的助手配置。权限来自机器账号的角色；定义里的工具 / 技能 / MCP 白名单只收窄；
 * 写操作缺省挂起等人裁决。
 */
const AgentList: React.FC = () => {
  const actionRef = useRef<ActionType>(null);
  const { message } = App.useApp();
  const has = usePermissions();
  const { initialState } = useModel('@@initialState');
  const me = initialState?.currentUser;
  const isSuperAdmin = me?.isAdmin === true;
  // 机器账号候选，与后端同口径：账号须是可用的非超级管理员；只有超级管理员能把 Agent 绑到别人的账号上，
  // 其余操作者只能绑自己的账号（绑定即取得该账号的权限）。编辑时已绑定的账号由 knownUsers 回显，不改就不受限
  const fetchAccounts = useCallback(
    async (keyword: string) => {
      if (!isSuperAdmin) {
        if (!me) return [];
        const self = { id: me.id, label: userLabel(me) };
        const kw = keyword.toLowerCase();
        return !kw || self.label.toLowerCase().includes(kw) ? [self] : [];
      }
      const result = await listUsers(
        { page: 1, pageSize: 20, keyword: keyword || undefined, status: 1 },
        { silent: true },
      );
      return (result.items ?? [])
        .filter((user) => !user.isAdmin)
        .map((user) => ({ id: user.id, label: userLabel(user) }));
    },
    [isSuperAdmin, me],
  );
  const t = useT();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const enabledEnum = useValueEnum(ENABLED_META);
  const policyEnum = useValueEnum(WRITE_POLICY_META);
  const [createOpen, setCreateOpen] = useState(false);
  const [editRow, setEditRow] = useState<AgentDefinition | null>(null);
  const [triggersRow, setTriggersRow] = useState<AgentDefinition | null>(null);
  const [startRow, setStartRow] = useState<AgentDefinition | null>(null);
  // 可登记为自动放行的写工具：随列表接口带回（平台点名的低风险操作 ∩ 工具目录）
  const [autoOptions, setAutoOptions] = useState<AutoToolOption[]>([]);
  const canEdit = has('agent.agent.edit');

  const reload = () => actionRef.current?.reload();

  const columns: ProColumns<AgentDefinition>[] = [
    {
      title: t('common.column.keyword'),
      dataIndex: 'keyword',
      hideInTable: true,
      fieldProps: {
        placeholder: t('pages.agent.definition.search.placeholder'),
      },
    },
    {
      title: t('pages.agent.definition.column.name'),
      dataIndex: 'name',
      copyable: true,
      search: false,
      width: 160,
    },
    {
      title: t('pages.agent.definition.column.title'),
      dataIndex: 'title',
      search: false,
      ellipsis: true,
      width: 160,
    },
    {
      title: t('pages.agent.definition.column.user'),
      dataIndex: 'userName',
      search: false,
      width: 140,
      render: (_, record) => record.userName || record.userId,
    },
    {
      title: t('pages.agent.definition.column.writePolicy'),
      dataIndex: 'writePolicy',
      valueEnum: policyEnum,
      search: false,
      width: 120,
    },
    {
      title: t('pages.agent.definition.column.scope'),
      search: false,
      render: (_, record) => (
        <Space size={4} wrap>
          <Tag>
            {t('pages.agent.definition.scope.tools', {
              n: record.tools?.length ?? 0,
            })}
          </Tag>
          <Tag>
            {record.restrictSkills
              ? t('pages.agent.definition.scope.skills', {
                  n: record.skills?.length ?? 0,
                })
              : t('pages.agent.definition.scope.allSkills')}
          </Tag>
          <Tag>
            {t('pages.agent.definition.scope.mcp', {
              n: record.mcpServers?.length ?? 0,
            })}
          </Tag>
          {(record.autoTools?.length ?? 0) > 0 && (
            <Tag color="warning">
              {t('pages.agent.definition.scope.auto', {
                n: record.autoTools?.length ?? 0,
              })}
            </Tag>
          )}
        </Space>
      ),
    },
    {
      title: t('common.column.status'),
      dataIndex: 'enabled',
      valueEnum: enabledEnum,
      width: 90,
    },
    {
      title: t('common.column.updateTime'),
      dataIndex: 'updateTime',
      valueType: 'dateTime',
      search: false,
      width: 160,
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 240,
      render: (_, record) => {
        const actions: React.ReactNode[] = [
          <a key="triggers" onClick={() => setTriggersRow(record)}>
            {t('pages.agent.definition.action.triggers')}
          </a>,
        ];
        if (has('agent.run.start') && record.enabled) {
          actions.push(
            <a key="start" onClick={() => setStartRow(record)}>
              {t('pages.agent.definition.action.start')}
            </a>,
          );
        }
        if (canEdit) {
          actions.push(
            <a key="edit" onClick={() => setEditRow(record)}>
              {t('common.action.edit')}
            </a>,
          );
          actions.push(
            record.enabled ? (
              <ConfirmLink
                key="disable"
                danger
                title={t('pages.agent.definition.disable.title', {
                  name: record.name,
                })}
                description={t('pages.agent.definition.disable.description')}
                onConfirm={async () => {
                  await setAgentEnabled(record.id, false);
                  message.success(t('common.msg.saved'));
                  reload();
                }}
              >
                {t('common.status.disabled')}
              </ConfirmLink>
            ) : (
              <a
                key="enable"
                onClick={() => {
                  setAgentEnabled(record.id, true)
                    .then(() => message.success(t('common.msg.saved')))
                    .catch(() => {
                      // 请求层已提示
                    })
                    .finally(reload);
                }}
              >
                {t('common.status.enabled')}
              </a>
            ),
          );
        }
        if (has('agent.agent.delete')) {
          actions.push(
            <DeleteConfirmLink
              key="delete"
              title={t('pages.agent.definition.delete.title', {
                name: record.name,
              })}
              description={t('pages.agent.definition.delete.description')}
              onConfirm={async () => {
                await deleteAgent(record.id);
                message.success(t('common.msg.deleted'));
                reload();
              }}
            >
              {t('common.action.delete')}
            </DeleteConfirmLink>,
          );
        }
        return actions;
      },
    },
  ];

  const fields = (editing: boolean, current?: AgentDefinition) => (
    <>
      <ProFormText
        name="name"
        label={t('pages.agent.definition.column.name')}
        colProps={{ span: 12 }}
        disabled={editing}
        tooltip={t('pages.agent.definition.form.name.tooltip')}
        rules={
          editing
            ? []
            : [
                rules.required(t('pages.agent.definition.column.name')),
                {
                  pattern: NAME_PATTERN,
                  message: t('pages.agent.definition.form.name.pattern'),
                },
              ]
        }
      />
      <ProFormText
        name="title"
        label={t('pages.agent.definition.column.title')}
        colProps={{ span: 12 }}
        rules={[
          rules.required(t('pages.agent.definition.column.title')),
          rules.maxChars(64),
        ]}
      />
      <ProFormTextArea
        name="description"
        label={t('pages.agent.definition.form.description')}
        fieldProps={{ rows: 2, maxLength: 255 }}
      />
      {/* 原生选择器不在 Pro 的栅格里：显式占一整列，否则宽度跟着内容走 */}
      <Col span={24}>
        <Form.Item
          name="userId"
          label={t('pages.agent.definition.column.user')}
          tooltip={t('pages.agent.definition.form.user.tooltip')}
          extra={
            isSuperAdmin
              ? undefined
              : t('pages.agent.definition.form.user.selfOnly')
          }
          rules={[rules.select(t('pages.agent.definition.column.user'))]}
        >
          <UserSelect
            fetchUsers={fetchAccounts}
            style={{ width: '100%' }}
            knownUsers={
              current?.userId
                ? [
                    {
                      id: current.userId,
                      label: current.userName || current.userId,
                    },
                  ]
                : undefined
            }
            placeholder={t('pages.agent.definition.form.user.placeholder')}
          />
        </Form.Item>
      </Col>
      <ProFormTextArea
        name="instructions"
        label={t('pages.agent.definition.form.instructions')}
        tooltip={t('pages.agent.definition.form.instructions.tooltip')}
        fieldProps={{ autoSize: { minRows: 2, maxRows: 12 }, maxLength: 16384 }}
      />
      <ProFormTextArea
        name="toolsText"
        label={t('pages.agent.definition.form.tools')}
        tooltip={t('pages.agent.definition.form.tools.tooltip')}
        fieldProps={{ autoSize: { minRows: 2, maxRows: 6 } }}
      />
      <ProFormSwitch
        name="restrictSkills"
        label={t('pages.agent.definition.form.restrictSkills')}
        colProps={{ span: 8 }}
        tooltip={t('pages.agent.definition.form.restrictSkills.tooltip')}
      />
      <ProFormDependency name={['restrictSkills']}>
        {({ restrictSkills }) =>
          restrictSkills ? (
            <ProFormTextArea
              name="skillsText"
              label={t('pages.agent.definition.form.skills')}
              colProps={{ span: 16 }}
              fieldProps={{ autoSize: { minRows: 2, maxRows: 6 } }}
            />
          ) : null
        }
      </ProFormDependency>
      <ProFormTextArea
        name="mcpText"
        label={t('pages.agent.definition.form.mcp')}
        tooltip={t('pages.agent.definition.form.mcp.tooltip')}
        fieldProps={{ autoSize: { minRows: 2, maxRows: 6 } }}
      />
      <ProFormSelect
        name="writePolicy"
        label={t('pages.agent.definition.column.writePolicy')}
        colProps={{ span: 8 }}
        valueEnum={policyEnum}
        initialValue="propose"
        allowClear={false}
        tooltip={t('pages.agent.definition.form.writePolicy.tooltip')}
      />
      <ProFormDigit
        name="maxSteps"
        label={t('pages.agent.definition.form.maxSteps')}
        colProps={{ span: 8 }}
        min={1}
        max={100}
        fieldProps={{ precision: 0 }}
        placeholder="20"
      />
      <ProFormDigit
        name="runTimeoutSeconds"
        label={t('pages.agent.definition.form.timeout')}
        colProps={{ span: 8 }}
        min={30}
        max={3600}
        fieldProps={{ precision: 0 }}
        placeholder="600"
      />
      <ProFormDigit
        name="dailyTokenBudget"
        label={t('pages.agent.definition.form.budget')}
        colProps={{ span: 8 }}
        min={0}
        fieldProps={{ precision: 0 }}
        tooltip={t('pages.agent.definition.form.budget.tooltip')}
        placeholder="0"
      />
      <ProFormDependency name={['writePolicy']}>
        {({ writePolicy }) =>
          writePolicy === 'propose' ? (
            <ProFormSelect
              name="autoTools"
              label={t('pages.agent.definition.form.autoTools')}
              tooltip={t('pages.agent.definition.form.autoTools.tooltip')}
              extra={t('pages.agent.definition.form.autoTools.extra')}
              mode="multiple"
              options={autoOptions.map((o) => ({
                label: o.title
                  ? `${operationTitle(o.name, o.title)}（${o.name}）`
                  : o.name,
                value: o.name,
              }))}
              placeholder={t(
                'pages.agent.definition.form.autoTools.placeholder',
              )}
            />
          ) : null
        }
      </ProFormDependency>
      <Col span={24}>
        <Form.Item
          name="notifyUserIds"
          label={t('pages.agent.definition.form.notifyUsers')}
          tooltip={t('pages.agent.definition.form.notifyUsers.tooltip')}
        >
          <UserSelect
            multiple
            maxCount={20}
            fetchUsers={fetchUsers}
            style={{ width: '100%' }}
            knownUsers={(current?.notifyUserIds ?? []).map((id, i) => ({
              id,
              label: current?.notifyUserNames?.[i] || id,
            }))}
            placeholder={t(
              'pages.agent.definition.form.notifyUsers.placeholder',
            )}
          />
        </Form.Item>
      </Col>
      <ProFormDigit
        name="maxFollowups"
        label={t('pages.agent.definition.form.maxFollowups')}
        colProps={{ span: 8 }}
        min={0}
        max={10}
        fieldProps={{ precision: 0 }}
        placeholder="0"
        tooltip={t('pages.agent.definition.form.maxFollowups.tooltip')}
      />
      <ProFormDigit
        name="strongSteps"
        label={t('pages.agent.definition.form.strongSteps')}
        colProps={{ span: 8 }}
        min={-1}
        max={100}
        fieldProps={{ precision: 0 }}
        placeholder="0"
        tooltip={t('pages.agent.definition.form.strongSteps.tooltip')}
      />
      <ProFormSwitch
        name="postResult"
        label={t('pages.agent.definition.form.postResult')}
        colProps={{ span: 8 }}
        tooltip={t('pages.agent.definition.form.postResult.tooltip')}
      />
      <ProFormCheckbox.Group
        name="notifyEvents"
        label={t('pages.agent.definition.form.notifyEvents')}
        initialValue={['waiting', 'failed']}
        options={NOTIFY_EVENTS.map((e) => ({
          label: t(`pages.agent.definition.notifyEvent.${e}`),
          value: e,
        }))}
      />
    </>
  );

  const toPayload = (values: AgentFormValues) => ({
    title: values.title,
    description: values.description ?? '',
    instructions: values.instructions ?? '',
    userId: values.userId,
    tools: splitNames(values.toolsText),
    skills: values.restrictSkills ? splitNames(values.skillsText) : [],
    restrictSkills: !!values.restrictSkills,
    mcpServers: splitNames(values.mcpText),
    writePolicy: values.writePolicy,
    maxSteps: values.maxSteps,
    runTimeoutSeconds: values.runTimeoutSeconds,
    dailyTokenBudget: values.dailyTokenBudget ?? 0,
    // 只读的 Agent 没有写操作可放行
    autoTools: values.writePolicy === 'propose' ? (values.autoTools ?? []) : [],
    notifyUserIds: values.notifyUserIds ?? [],
    notifyEvents: values.notifyEvents ?? [],
    maxFollowups: values.maxFollowups ?? 0,
    postResult: !!values.postResult,
    strongSteps: values.strongSteps ?? 0,
  });

  return (
    <>
      <PageContainer title={false}>
        <ProTable<AgentDefinition>
          columnEmptyText={t('common.empty')}
          cardBordered
          headerTitle={
            <Space size={12}>
              {has('agent.agent.create') && (
                <CreateButton onClick={() => setCreateOpen(true)}>
                  {t('common.action.create')}
                </CreateButton>
              )}
              <HintIcon>{t('pages.agent.definition.intro')}</HintIcon>
            </Space>
          }
          rowKey="id"
          actionRef={actionRef}
          search={{ labelWidth: 'auto' }}
          columns={columns}
          scroll={{ x: 'max-content' }}
          request={async (params) => {
            const result = await listAgents({
              page: params.current,
              pageSize: params.pageSize,
              keyword: params.keyword || undefined,
              enabled: parseBoolParam(params.enabled),
            });
            setAutoOptions(result.autoToolOptions ?? []);
            return toTableResult(result);
          }}
        />
      </PageContainer>

      <DrawerForm<AgentFormValues>
        title={t('pages.agent.definition.create.title')}
        width={760}
        grid
        rowProps={{ gutter: 16 }}
        open={createOpen}
        onOpenChange={setCreateOpen}
        drawerProps={{ destroyOnHidden: true }}
        submitter={submitter.create}
        onFinish={async (values) => {
          await createAgent({
            name: values.name,
            ...toPayload(values),
            setNotifyEvents: true,
          });
          message.success(t('pages.agent.definition.create.success'));
          reload();
          return true;
        }}
      >
        {fields(false)}
      </DrawerForm>

      {editRow && (
        <DrawerForm<AgentFormValues>
          key={`edit-agent-${editRow.id}`}
          title={t('pages.agent.definition.edit.title', { name: editRow.name })}
          width={760}
          grid
          rowProps={{ gutter: 16 }}
          open={!!editRow}
          onOpenChange={(open) => {
            if (!open) setEditRow(null);
          }}
          drawerProps={{ destroyOnHidden: true }}
          params={{ id: editRow.id }}
          request={async ({ id }) => {
            const { agent } = await getAgent(id);
            return {
              name: agent.name,
              title: agent.title,
              description: agent.description,
              instructions: agent.instructions,
              userId: agent.userId,
              toolsText: (agent.tools ?? []).join(', '),
              restrictSkills: !!agent.restrictSkills,
              skillsText: (agent.skills ?? []).join(', '),
              mcpText: (agent.mcpServers ?? []).join(', '),
              writePolicy: agent.writePolicy,
              maxSteps: agent.maxSteps,
              runTimeoutSeconds: agent.runTimeoutSeconds,
              dailyTokenBudget: Number(agent.dailyTokenBudget ?? 0),
              autoTools: agent.autoTools ?? [],
              notifyUserIds: agent.notifyUserIds ?? [],
              notifyEvents: agent.notifyEvents ?? [],
              maxFollowups: agent.maxFollowups ?? 0,
              postResult: !!agent.postResult,
              strongSteps: agent.strongSteps ?? 0,
            };
          }}
          submitter={submitter.save}
          onFinish={async (values) => {
            await updateAgent(editRow.id, {
              ...toPayload(values),
              replaceTools: true,
              replaceSkills: true,
              replaceMcpServers: true,
              replaceAutoTools: true,
              replaceNotifyUserIds: true,
              replaceNotifyEvents: true,
            });
            message.success(t('common.msg.saved'));
            reload();
            return true;
          }}
        >
          {fields(true, editRow)}
        </DrawerForm>
      )}

      <TriggersDrawer
        agent={triggersRow}
        canCreate={has('agent.agent.create')}
        canEdit={canEdit}
        onClose={() => setTriggersRow(null)}
      />

      {startRow && (
        <ModalForm<{ prompt?: string }>
          key={`start-${startRow.id}`}
          title={t('pages.agent.definition.start.title', {
            name: startRow.name,
          })}
          open={!!startRow}
          onOpenChange={(open) => {
            if (!open) setStartRow(null);
          }}
          modalProps={{ destroyOnHidden: true }}
          submitter={submitter.create}
          onFinish={async (values) => {
            await startRun(startRow.id, values.prompt?.trim() || undefined);
            message.success(t('pages.agent.definition.start.success'));
            return true;
          }}
        >
          <ProFormTextArea
            name="prompt"
            label={t('pages.agent.definition.start.prompt')}
            tooltip={t('pages.agent.definition.start.prompt.tooltip')}
            fieldProps={{ rows: 6, maxLength: 65536 }}
          />
        </ModalForm>
      )}
    </>
  );
};

export default AgentList;
