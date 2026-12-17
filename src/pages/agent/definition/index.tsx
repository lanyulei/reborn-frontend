import type { ActionType, ProColumns } from '@ant-design/pro-components';
import {
  DrawerForm,
  ModalForm,
  PageContainer,
  ProFormTextArea,
  ProTable,
} from '@ant-design/pro-components';
import { useModel } from '@umijs/max';
import { App, Space, Tag } from 'antd';
import React, { useCallback, useRef, useState } from 'react';
import { HintIcon } from '@/components/HintIcon';
import {
  ConfirmLink,
  CreateButton,
  DeleteConfirmLink,
} from '@/components/TableActions';
import { userLabel } from '@/components/UserSelect';
import { ENABLED_META } from '@/constants';
import {
  createAgent,
  deleteAgent,
  getAgent,
  listAgents,
  setAgentEnabled,
  startRun,
  updateAgent,
} from '@/services/agent/agent';
import type { AgentDefinition, AutoToolOption } from '@/services/agent/typings';
import { usePermissions } from '@/services/system/permissions';
import { listUsers } from '@/services/system/user';
import { useSubmitter, useT, useValueEnum } from '@/utils/i18n';
import { parseBoolParam, toTableResult, updateTimeColumn } from '@/utils/table';
import { WRITE_POLICY_META } from '../meta';
import {
  AgentFormFields,
  type AgentFormValues,
  toPayload,
} from './AgentFormFields';
import { TriggersDrawer } from './TriggersDrawer';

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
  const fetchUsers = useCallback(async (keyword: string) => {
    const result = await listUsers(
      { page: 1, pageSize: 20, keyword: keyword || undefined },
      { silent: true },
    );
    return (result.items ?? []).map((user) => ({
      id: user.id,
      label: userLabel(user),
    }));
  }, []);
  const t = useT();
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
    updateTimeColumn(t),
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
        width={720}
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
        <AgentFormFields
          editing={false}
          autoOptions={autoOptions}
          fetchAccounts={fetchAccounts}
          fetchUsers={fetchUsers}
          isSuperAdmin={isSuperAdmin}
        />
      </DrawerForm>

      {editRow && (
        <DrawerForm<AgentFormValues>
          key={`edit-agent-${editRow.id}`}
          title={t('pages.agent.definition.edit.title', { name: editRow.name })}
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
          <AgentFormFields
            editing
            current={editRow}
            autoOptions={autoOptions}
            fetchAccounts={fetchAccounts}
            fetchUsers={fetchUsers}
            isSuperAdmin={isSuperAdmin}
          />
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
