/**
 * 触发器抽屉：某个 Agent 的触发器列表 + 新建 / 编辑 / 删除。
 * 从 index.tsx 原样搬出（纯代码移动，行为不变）。
 */
import {
  ModalForm,
  ProFormDependency,
  ProFormDigit,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import {
  Alert,
  App,
  Button,
  Drawer,
  Space,
  Spin,
  Table,
  Tag,
  Typography,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type React from 'react';
import { useState } from 'react';
import { DeleteConfirmLink } from '@/components/TableActions';
import {
  createTrigger,
  deleteTrigger,
  getAgent,
  listAgents,
  updateTrigger,
} from '@/services/agent/agent';
import type {
  AgentDefinition,
  AgentTrigger,
  TriggerKind,
} from '@/services/agent/typings';
import {
  useEnumText,
  useFormRules,
  useSubmitter,
  useT,
  useValueEnum,
} from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import {
  FEED_MIN_COOLDOWN,
  formatMatch,
  INCIDENT_SEVERITIES,
  isFeedKind,
  parseMatch,
  splitNames,
  TRIGGER_KIND_META,
} from '../meta';

/** 定时触发器时区的缺省值：取浏览器时区（后端要求显式给出，不缺省 UTC）。 */
const BROWSER_TIMEZONE =
  Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';

export interface TriggerFormValues {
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

export const TriggersDrawer: React.FC<{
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
