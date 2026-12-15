import type { ActionType, ProColumns } from '@ant-design/pro-components';
import {
  DrawerForm,
  PageContainer,
  ProFormDependency,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
  ProTable,
} from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import {
  Alert,
  App,
  Button,
  Checkbox,
  Drawer,
  Space,
  Spin,
  Table,
  Tag,
  Tooltip,
  Typography,
  theme,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import React, { useEffect, useRef, useState } from 'react';
import { HintIcon } from '@/components/HintIcon';
import {
  ConfirmLink,
  CreateButton,
  DeleteConfirmLink,
} from '@/components/TableActions';
import { ENABLED_META } from '@/constants';
import {
  createMcpServer,
  deleteMcpServer,
  getMcpServer,
  listMcpServers,
  type McpToolReview,
  reviewMcpServerTools,
  setMcpServerEnabled,
  syncMcpServerTools,
  updateMcpServer,
} from '@/services/agent/mcp';
import type { McpAuthType, McpServer, McpTool } from '@/services/agent/typings';
import { usePermissions } from '@/services/system/permissions';
import { listRoles } from '@/services/system/role';
import { useFormRules, useSubmitter, useT, useValueEnum } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { parseBoolParam, toTableResult } from '@/utils/table';
import { MCP_AUTH_META, MCP_SYNC_META } from '../meta';

const NAME_PATTERN = /^[a-z][a-z0-9_-]{1,31}$/;

interface McpFormValues {
  name: string;
  title: string;
  description?: string;
  url: string;
  authType: McpAuthType;
  authHeader?: string;
  credential?: string;
  roleIds?: string[];
}

/** 工具复核抽屉：同步快照、逐个批准并标注读写（缺省按写）。 */
const ToolsDrawer: React.FC<{
  server: McpServer | null;
  canEdit: boolean;
  onClose: () => void;
  onChanged: () => void;
}> = ({ server, canEdit, onClose, onChanged }) => {
  const t = useT();
  const { token } = theme.useToken();
  const { message } = App.useApp();
  const id = server?.id;
  const { data, isLoading, refetch } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['agent', 'mcp', 'server', id],
    queryFn: () => getMcpServer(id as string),
    enabled: !!id,
  });
  // 复核草稿：以快照为初值，提交时整组提交
  const [draft, setDraft] = useState<Record<string, McpToolReview>>({});
  const [syncing, setSyncing] = useState(false);
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    const next: Record<string, McpToolReview> = {};
    for (const tool of data?.server.tools ?? []) {
      next[tool.name] = {
        name: tool.name,
        approved: tool.approved,
        readOnly: tool.readOnly,
      };
    }
    setDraft(next);
  }, [data]);

  const columns: ColumnsType<McpTool> = [
    {
      title: t('pages.agent.mcp.tool.name'),
      dataIndex: 'name',
      render: (_, tool) => (
        <Space vertical size={0}>
          <Typography.Text strong={false}>{tool.name}</Typography.Text>
          <Typography.Text
            type="secondary"
            copyable
            style={{ fontSize: token.fontSizeSM }}
          >
            {tool.toolName}
          </Typography.Text>
        </Space>
      ),
    },
    {
      title: t('pages.agent.mcp.tool.description'),
      dataIndex: 'description',
      ellipsis: true,
      render: (_, tool) => (
        <Tooltip title={tool.description}>
          <span>{tool.description || tool.title || t('common.empty')}</span>
        </Tooltip>
      ),
    },
    {
      title: t('pages.agent.mcp.tool.hint'),
      dataIndex: 'readOnlyHint',
      width: 110,
      render: (_, tool) =>
        tool.readOnlyHint ? (
          <Tag>{t('pages.agent.mcp.tool.hint.readOnly')}</Tag>
        ) : (
          <Tag color="warning">{t('pages.agent.mcp.tool.hint.write')}</Tag>
        ),
    },
    {
      title: t('pages.agent.mcp.tool.readOnly'),
      dataIndex: 'readOnly',
      width: 90,
      render: (_, tool) => (
        <Checkbox
          disabled={!canEdit}
          checked={draft[tool.name]?.readOnly ?? tool.readOnly}
          onChange={(e) =>
            setDraft((prev) => ({
              ...prev,
              [tool.name]: {
                ...(prev[tool.name] ?? {
                  name: tool.name,
                  approved: tool.approved,
                  readOnly: tool.readOnly,
                }),
                readOnly: e.target.checked,
              },
            }))
          }
        />
      ),
    },
    {
      title: t('pages.agent.mcp.tool.approved'),
      dataIndex: 'approved',
      width: 90,
      render: (_, tool) => (
        <Checkbox
          disabled={!canEdit}
          checked={draft[tool.name]?.approved ?? tool.approved}
          onChange={(e) =>
            setDraft((prev) => ({
              ...prev,
              [tool.name]: {
                ...(prev[tool.name] ?? {
                  name: tool.name,
                  approved: tool.approved,
                  readOnly: tool.readOnly,
                }),
                approved: e.target.checked,
              },
            }))
          }
        />
      ),
    },
    {
      title: t('pages.agent.mcp.tool.changed'),
      dataIndex: 'changed',
      width: 90,
      render: (_, tool) =>
        tool.changed ? (
          <Tag color="error">{t('pages.agent.mcp.tool.changed.yes')}</Tag>
        ) : null,
    },
  ];

  return (
    <Drawer
      title={
        server ? t('pages.agent.mcp.tools.title', { name: server.name }) : ''
      }
      size={880}
      open={!!server}
      onClose={onClose}
      destroyOnHidden
      extra={
        canEdit && (
          <Space>
            <Button
              loading={syncing}
              onClick={async () => {
                if (!id) return;
                setSyncing(true);
                try {
                  await syncMcpServerTools(id);
                  message.success(t('pages.agent.mcp.sync.success'));
                  await refetch();
                  onChanged();
                } catch (err) {
                  console.error(err);
                } finally {
                  setSyncing(false);
                }
              }}
            >
              {t('pages.agent.mcp.action.sync')}
            </Button>
            <Button
              type="primary"
              loading={saving}
              disabled={Object.keys(draft).length === 0}
              onClick={async () => {
                if (!id) return;
                setSaving(true);
                try {
                  await reviewMcpServerTools(id, Object.values(draft));
                  message.success(t('common.msg.saved'));
                  await refetch();
                  onChanged();
                } catch (err) {
                  console.error(err);
                } finally {
                  setSaving(false);
                }
              }}
            >
              {t('pages.agent.mcp.action.review')}
            </Button>
          </Space>
        )
      }
    >
      <Alert
        type="info"
        showIcon
        style={{ marginBottom: 16 }}
        title={t('pages.agent.mcp.tools.intro')}
      />
      {data?.server.syncError && (
        <Alert
          type="warning"
          showIcon
          style={{ marginBottom: 16 }}
          title={data.server.syncError}
        />
      )}
      <Spin spinning={isLoading}>
        <Table<McpTool>
          size="small"
          rowKey="name"
          pagination={false}
          columns={columns}
          dataSource={data?.server.tools ?? []}
          locale={{ emptyText: t('pages.agent.mcp.tools.empty') }}
        />
      </Spin>
    </Drawer>
  );
};

/**
 * MCP 服务登记：远程 MCP 服务（Streamable HTTP）。缺省停用；凭据只写不读；工具由数据面发现后在这里登记快照，
 * 逐个批准并标注读写（缺省按写）；描述或入参变化即撤销批准。
 */
const McpList: React.FC = () => {
  const actionRef = useRef<ActionType>(null);
  const { message, modal } = App.useApp();
  const has = usePermissions();
  const t = useT();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const enabledEnum = useValueEnum(ENABLED_META);
  const authEnum = useValueEnum(MCP_AUTH_META);
  const syncEnum = useValueEnum(MCP_SYNC_META);
  const [createOpen, setCreateOpen] = useState(false);
  const [editRow, setEditRow] = useState<McpServer | null>(null);
  const [toolsRow, setToolsRow] = useState<McpServer | null>(null);
  /** 编辑表单回填时的连接目标：提交时据此判断地址 / 认证方式有没有变 */
  const editBaseRef = useRef<{ url: string; authType: McpAuthType }>(undefined);
  const canEdit = has('agent.mcp.edit');

  const reload = () => actionRef.current?.reload();

  const roleOptions = async () => {
    const result = await listRoles(
      { page: 1, pageSize: 100 },
      { silent: true },
    );
    return (result.items ?? []).map((role) => ({
      label: role.name,
      value: role.id,
    }));
  };

  const columns: ProColumns<McpServer>[] = [
    {
      title: t('common.column.keyword'),
      dataIndex: 'keyword',
      hideInTable: true,
      fieldProps: { placeholder: t('pages.agent.mcp.search.placeholder') },
    },
    {
      title: t('pages.agent.mcp.column.name'),
      dataIndex: 'name',
      copyable: true,
      search: false,
      width: 160,
    },
    {
      title: t('pages.agent.mcp.column.title'),
      dataIndex: 'title',
      search: false,
      ellipsis: true,
      width: 160,
    },
    {
      title: t('pages.agent.mcp.column.url'),
      dataIndex: 'url',
      search: false,
      ellipsis: true,
      copyable: true,
    },
    {
      title: t('pages.agent.mcp.column.auth'),
      dataIndex: 'authType',
      valueEnum: authEnum,
      search: false,
      width: 110,
    },
    {
      title: t('pages.agent.mcp.column.tools'),
      dataIndex: 'toolApproved',
      search: false,
      width: 120,
      render: (_, record) => (
        <a onClick={() => setToolsRow(record)}>
          {t('pages.agent.mcp.tools.count', {
            approved: record.toolApproved ?? 0,
            total: record.toolTotal ?? 0,
          })}
        </a>
      ),
    },
    {
      title: t('pages.agent.mcp.column.sync'),
      dataIndex: 'syncStatus',
      valueEnum: syncEnum,
      search: false,
      width: 110,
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
      width: 200,
      render: (_, record) => {
        const actions: React.ReactNode[] = [
          <a key="tools" onClick={() => setToolsRow(record)}>
            {t('pages.agent.mcp.action.tools')}
          </a>,
        ];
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
                title={t('pages.agent.mcp.disable.title', {
                  name: record.name,
                })}
                description={t('pages.agent.mcp.disable.description')}
                onConfirm={async () => {
                  await setMcpServerEnabled(record.id, false);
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
                  setMcpServerEnabled(record.id, true)
                    .then(() => message.success(t('common.msg.saved')))
                    .catch(() => {
                      // 请求层已提示（如没有已批准的工具）
                    })
                    .finally(reload);
                }}
              >
                {t('common.status.enabled')}
              </a>
            ),
          );
        }
        if (has('agent.mcp.delete')) {
          actions.push(
            <DeleteConfirmLink
              key="delete"
              title={t('pages.agent.mcp.delete.title', { name: record.name })}
              description={t('pages.agent.mcp.delete.description')}
              onConfirm={async () => {
                await deleteMcpServer(record.id);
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

  const fields = (editing: boolean) => (
    <>
      <ProFormText
        name="name"
        label={t('pages.agent.mcp.column.name')}
        colProps={{ span: 12 }}
        disabled={editing}
        tooltip={t('pages.agent.mcp.form.name.tooltip')}
        rules={
          editing
            ? []
            : [
                rules.required(t('pages.agent.mcp.column.name')),
                {
                  pattern: NAME_PATTERN,
                  message: t('pages.agent.mcp.form.name.pattern'),
                },
              ]
        }
      />
      <ProFormText
        name="title"
        label={t('pages.agent.mcp.column.title')}
        colProps={{ span: 12 }}
        rules={[
          rules.required(t('pages.agent.mcp.column.title')),
          rules.maxChars(64),
        ]}
      />
      <ProFormText
        name="url"
        label={t('pages.agent.mcp.column.url')}
        tooltip={t('pages.agent.mcp.form.url.tooltip')}
        placeholder="https://mcp.example.com/mcp"
        rules={[
          rules.required(t('pages.agent.mcp.column.url')),
          rules.maxChars(512),
        ]}
      />
      <ProFormTextArea
        name="description"
        label={t('pages.agent.mcp.column.description')}
        fieldProps={{ rows: 2, maxLength: 255 }}
      />
      <ProFormSelect
        name="authType"
        label={t('pages.agent.mcp.column.auth')}
        colProps={{ span: 12 }}
        valueEnum={authEnum}
        initialValue="none"
        allowClear={false}
      />
      <ProFormDependency name={['authType']}>
        {({ authType }) => (
          <>
            {authType === 'header' && (
              <ProFormText
                name="authHeader"
                label={t('pages.agent.mcp.form.authHeader')}
                colProps={{ span: 12 }}
                placeholder="X-API-Key"
                rules={[rules.required(t('pages.agent.mcp.form.authHeader'))]}
              />
            )}
            {authType !== 'none' && (
              <ProFormText.Password
                name="credential"
                label={t('pages.agent.mcp.form.credential')}
                tooltip={
                  editing
                    ? t('pages.agent.mcp.form.credential.keep')
                    : undefined
                }
                placeholder={
                  editing
                    ? t('pages.agent.mcp.form.credential.keep')
                    : undefined
                }
                rules={
                  editing
                    ? []
                    : [rules.required(t('pages.agent.mcp.form.credential'))]
                }
                fieldProps={{ autoComplete: 'new-password' }}
              />
            )}
          </>
        )}
      </ProFormDependency>
      <ProFormSelect
        name="roleIds"
        label={t('pages.agent.mcp.form.roles')}
        tooltip={t('pages.agent.mcp.form.roles.tooltip')}
        mode="multiple"
        request={roleOptions}
        placeholder={t('pages.agent.mcp.form.roles.placeholder')}
      />
    </>
  );

  return (
    <>
      <PageContainer title={false}>
        <ProTable<McpServer>
          columnEmptyText={t('common.empty')}
          cardBordered
          headerTitle={
            <Space size={12}>
              {has('agent.mcp.create') && (
                <CreateButton onClick={() => setCreateOpen(true)}>
                  {t('pages.agent.mcp.action.create')}
                </CreateButton>
              )}
              <HintIcon>{t('pages.agent.mcp.intro')}</HintIcon>
            </Space>
          }
          rowKey="id"
          actionRef={actionRef}
          search={{ labelWidth: 'auto' }}
          columns={columns}
          scroll={{ x: 'max-content' }}
          request={async (params) => {
            const result = await listMcpServers({
              page: params.current,
              pageSize: params.pageSize,
              keyword: params.keyword || undefined,
              enabled: parseBoolParam(params.enabled),
            });
            return toTableResult(result);
          }}
        />
      </PageContainer>

      <DrawerForm<McpFormValues>
        title={t('pages.agent.mcp.create.title')}
        width={720}
        grid
        rowProps={{ gutter: 16 }}
        open={createOpen}
        onOpenChange={setCreateOpen}
        drawerProps={{ destroyOnHidden: true }}
        submitter={submitter.create}
        onFinish={async (values) => {
          await createMcpServer({
            name: values.name,
            title: values.title,
            description: values.description,
            url: values.url,
            authType: values.authType,
            authHeader: values.authHeader,
            credential: values.credential,
            roleIds: values.roleIds ?? [],
          });
          message.success(t('pages.agent.mcp.create.success'));
          reload();
          return true;
        }}
      >
        {fields(false)}
      </DrawerForm>

      {editRow && (
        <DrawerForm<McpFormValues>
          key={`edit-mcp-${editRow.id}`}
          title={t('pages.agent.mcp.edit.title', { name: editRow.name })}
          width={720}
          grid
          rowProps={{ gutter: 16 }}
          open={!!editRow}
          onOpenChange={(open) => {
            if (!open) setEditRow(null);
          }}
          drawerProps={{ destroyOnHidden: true }}
          params={{ id: editRow.id }}
          request={async ({ id }) => {
            const { server } = await getMcpServer(id);
            editBaseRef.current = {
              url: server.url,
              authType: server.authType,
            };
            return {
              name: server.name,
              title: server.title,
              description: server.description,
              url: server.url,
              authType: server.authType,
              authHeader: server.authHeader,
              roleIds: server.roleIds ?? [],
            };
          }}
          submitter={submitter.save}
          onFinish={async (values) => {
            // 与后端同口径：地址或认证方式变了，后端会停用服务并撤销全部工具的批准（快照可能已不对应
            // 新的连接目标）。这是安全属性，不绕过，但要让人在保存前知道
            const base = editBaseRef.current;
            const retargeted =
              !!base &&
              (values.url.trim() !== base.url ||
                values.authType !== base.authType);
            if (retargeted) {
              const confirmed = await new Promise<boolean>((resolve) => {
                modal.confirm({
                  title: t('pages.agent.mcp.edit.retarget.title'),
                  content: t('pages.agent.mcp.edit.retarget.description'),
                  okButtonProps: { danger: true },
                  onOk: () => resolve(true),
                  onCancel: () => resolve(false),
                });
              });
              if (!confirmed) return false;
            }
            await updateMcpServer(editRow.id, {
              title: values.title,
              description: values.description ?? '',
              url: values.url,
              authType: values.authType,
              authHeader: values.authHeader ?? '',
              credential: values.credential || undefined,
              roleIds: values.roleIds ?? [],
              replaceRoles: true,
            });
            message.success(
              retargeted
                ? t('pages.agent.mcp.edit.retarget.success')
                : t('common.msg.saved'),
            );
            reload();
            return true;
          }}
        >
          {fields(true)}
        </DrawerForm>
      )}

      <ToolsDrawer
        server={toolsRow}
        canEdit={canEdit}
        onClose={() => setToolsRow(null)}
        onChanged={reload}
      />
    </>
  );
};

export default McpList;
