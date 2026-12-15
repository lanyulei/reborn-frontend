import type { ActionType, ProColumns } from '@ant-design/pro-components';
import {
  DrawerForm,
  PageContainer,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
  ProTable,
} from '@ant-design/pro-components';
import { App, Space, Tag, Tooltip, Typography } from 'antd';
import React, { useRef, useState } from 'react';
import { HintIcon } from '@/components/HintIcon';
import {
  ConfirmLink,
  CreateButton,
  DeleteConfirmLink,
} from '@/components/TableActions';
import { ENABLED_META } from '@/constants';
import {
  createSkill,
  deleteSkill,
  getSkill,
  listSkills,
  setSkillEnabled,
  updateSkill,
} from '@/services/agent/skill';
import type { AgentSkill } from '@/services/agent/typings';
import { usePermissions } from '@/services/system/permissions';
import { useFormRules, useSubmitter, useT, useValueEnum } from '@/utils/i18n';
import { parseBoolParam, toTableResult } from '@/utils/table';
import { splitNames } from '../meta';

/** 技能名：小写字母开头，只含小写字母 / 数字 / 下划线 / 连字符，2-64 字符（与后端一致）。 */
const NAME_PATTERN = /^[a-z][a-z0-9_-]{1,63}$/;

interface SkillFormValues {
  name: string;
  title: string;
  description: string;
  body: string;
  /** 建议工具名，逗号 / 换行分隔 */
  toolsText?: string;
  /** 顺带加载的模块名，逗号分隔 */
  modulesText?: string;
  /** 结论的 JSON Schema 文本 */
  outputSchema?: string;
  enabled?: boolean;
}

/** 结论 Schema 的字节上限（后端按 UTF-8 字节计，16 KiB） */
const SCHEMA_MAX_BYTES = 16384;

/** JSON Schema 文本的校验：空 = 不限定；否则须是 JSON 对象，且不超过字节上限。 */
const schemaRule = (tooLarge: string) => ({
  validator: (_: unknown, value?: string) => {
    const text = (value ?? '').trim();
    if (!text) return Promise.resolve();
    if (new TextEncoder().encode(text).length > SCHEMA_MAX_BYTES) {
      return Promise.reject(new Error(tooLarge));
    }
    try {
      const parsed: unknown = JSON.parse(text);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return Promise.reject(new Error('schema must be a JSON object'));
      }
      return Promise.resolve();
    } catch {
      return Promise.reject(new Error('invalid JSON'));
    }
  },
});

/**
 * 技能管理：Agent Skills 格式的处置手册（名称 + 一句描述 + 正文 + 建议工具）。助手在系统提示里只看到名称与描述，
 * 需要时经 load_skill 加载正文；建议工具只收窄模型的注意力，不放大权限。
 */
const SkillList: React.FC = () => {
  const actionRef = useRef<ActionType>(null);
  const { message } = App.useApp();
  const has = usePermissions();
  const t = useT();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const enabledEnum = useValueEnum(ENABLED_META);
  const [createOpen, setCreateOpen] = useState(false);
  const [editRow, setEditRow] = useState<AgentSkill | null>(null);

  const reload = () => actionRef.current?.reload();

  const columns: ProColumns<AgentSkill>[] = [
    {
      title: t('common.column.keyword'),
      dataIndex: 'keyword',
      hideInTable: true,
      fieldProps: { placeholder: t('pages.agent.skill.search.placeholder') },
    },
    {
      title: t('pages.agent.skill.column.name'),
      dataIndex: 'name',
      copyable: true,
      search: false,
      width: 200,
    },
    {
      title: t('pages.agent.skill.column.title'),
      dataIndex: 'title',
      search: false,
      ellipsis: true,
      width: 160,
    },
    {
      title: t('pages.agent.skill.column.description'),
      dataIndex: 'description',
      search: false,
      ellipsis: true,
    },
    {
      title: t('pages.agent.skill.column.tools'),
      dataIndex: 'tools',
      search: false,
      width: 400,
      render: (_, record) =>
        record.tools && record.tools.length > 0 ? (
          // 只露出前两个（名字过长的各自省略），其余收成「…」；悬停看全部，一行一个
          <Tooltip
            title={record.tools.map((tool) => <div key={tool}>{tool}</div>)}
            styles={{ root: { maxWidth: 420 } }}
          >
            <Space size={4}>
              {record.tools.slice(0, 2).map((tool) => (
                <Tag
                  key={tool}
                  style={{
                    maxWidth: 170,
                    marginInlineEnd: 0,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    verticalAlign: 'middle',
                  }}
                >
                  {tool}
                </Tag>
              ))}
              {record.tools.length > 2 && (
                <Tag style={{ marginInlineEnd: 0 }}>…</Tag>
              )}
            </Space>
          </Tooltip>
        ) : (
          <Typography.Text type="secondary">
            {t('common.empty')}
          </Typography.Text>
        ),
    },
    {
      title: t('pages.agent.skill.column.version'),
      dataIndex: 'version',
      search: false,
      width: 80,
    },
    {
      title: t('pages.agent.skill.column.source'),
      dataIndex: 'source',
      search: false,
      width: 100,
      render: (_, record) =>
        record.source === 'distilled' ? (
          <Tag color="purple">{t('pages.agent.skill.source.distilled')}</Tag>
        ) : (
          <Tag>{t('pages.agent.skill.source.manual')}</Tag>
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
      width: 160,
      render: (_, record) => {
        const actions: React.ReactNode[] = [];
        if (has('agent.skill.edit')) {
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
                title={t('pages.agent.skill.disable.title', {
                  name: record.name,
                })}
                description={t('pages.agent.skill.disable.description')}
                onConfirm={async () => {
                  await setSkillEnabled(record.id, false);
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
                  setSkillEnabled(record.id, true)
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
        if (has('agent.skill.delete')) {
          actions.push(
            <DeleteConfirmLink
              key="delete"
              title={t('pages.agent.skill.delete.title', { name: record.name })}
              description={t('pages.agent.skill.delete.description')}
              onConfirm={async () => {
                await deleteSkill(record.id);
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
        label={t('pages.agent.skill.column.name')}
        colProps={{ span: 12 }}
        disabled={editing}
        tooltip={t('pages.agent.skill.form.name.tooltip')}
        rules={
          editing
            ? []
            : [
                rules.required(t('pages.agent.skill.column.name')),
                {
                  pattern: NAME_PATTERN,
                  message: t('pages.agent.skill.form.name.pattern'),
                },
              ]
        }
      />
      <ProFormText
        name="title"
        label={t('pages.agent.skill.column.title')}
        colProps={{ span: 12 }}
        rules={[
          rules.required(t('pages.agent.skill.column.title')),
          rules.maxChars(64),
        ]}
      />
      <ProFormTextArea
        name="description"
        label={t('pages.agent.skill.column.description')}
        tooltip={t('pages.agent.skill.form.description.tooltip')}
        fieldProps={{ rows: 2, maxLength: 255, showCount: true }}
        rules={[rules.required(t('pages.agent.skill.column.description'))]}
      />
      <ProFormTextArea
        name="body"
        label={t('pages.agent.skill.form.body')}
        tooltip={t('pages.agent.skill.form.body.tooltip')}
        fieldProps={{ rows: 14, maxLength: 65536 }}
        rules={[rules.required(t('pages.agent.skill.form.body'))]}
      />
      <ProFormTextArea
        name="toolsText"
        label={t('pages.agent.skill.column.tools')}
        tooltip={t('pages.agent.skill.form.tools.tooltip')}
        placeholder={t('pages.agent.skill.form.tools.placeholder')}
        fieldProps={{ rows: 2 }}
      />
      <ProFormTextArea
        name="modulesText"
        label={t('pages.agent.skill.form.modules')}
        tooltip={t('pages.agent.skill.form.modules.tooltip')}
        placeholder="cmdb, monitor"
        fieldProps={{ rows: 1 }}
      />
      <ProFormTextArea
        name="outputSchema"
        label={t('pages.agent.skill.form.outputSchema')}
        tooltip={t('pages.agent.skill.form.outputSchema.tooltip')}
        placeholder='{"type":"object","properties":{"findings":{"type":"array"}},"required":["findings"]}'
        fieldProps={{ rows: 4, maxLength: 16384 }}
        rules={[schemaRule(t('pages.agent.skill.form.outputSchema.tooLarge'))]}
      />
      {!editing && (
        <ProFormSwitch
          name="enabled"
          label={t('common.column.enabled')}
          initialValue
        />
      )}
    </>
  );

  return (
    <>
      <PageContainer title={false}>
        <ProTable<AgentSkill>
          columnEmptyText={t('common.empty')}
          cardBordered
          headerTitle={
            <Space size={12}>
              {has('agent.skill.create') && (
                <CreateButton onClick={() => setCreateOpen(true)}>
                  {t('common.action.create')}
                </CreateButton>
              )}
              <HintIcon>{t('pages.agent.skill.intro')}</HintIcon>
            </Space>
          }
          rowKey="id"
          actionRef={actionRef}
          search={{ labelWidth: 'auto' }}
          columns={columns}
          scroll={{ x: 'max-content' }}
          request={async (params) => {
            const result = await listSkills({
              page: params.current,
              pageSize: params.pageSize,
              keyword: params.keyword || undefined,
              enabled: parseBoolParam(params.enabled),
            });
            return toTableResult(result);
          }}
        />
      </PageContainer>

      <DrawerForm<SkillFormValues>
        title={t('pages.agent.skill.create.title')}
        width={760}
        grid
        rowProps={{ gutter: 16 }}
        open={createOpen}
        onOpenChange={setCreateOpen}
        drawerProps={{ destroyOnHidden: true }}
        submitter={submitter.create}
        onFinish={async (values) => {
          await createSkill({
            name: values.name,
            title: values.title,
            description: values.description,
            body: values.body,
            tools: splitNames(values.toolsText),
            modules: splitNames(values.modulesText),
            outputSchema: values.outputSchema?.trim() || undefined,
            enabled: values.enabled ?? true,
          });
          message.success(t('common.msg.created'));
          reload();
          return true;
        }}
      >
        {fields(false)}
      </DrawerForm>

      {editRow && (
        <DrawerForm<SkillFormValues>
          key={`edit-skill-${editRow.id}`}
          title={t('pages.agent.skill.edit.title', { name: editRow.name })}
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
            const { skill } = await getSkill(id);
            return {
              name: skill.name,
              title: skill.title,
              description: skill.description,
              body: skill.body ?? '',
              toolsText: (skill.tools ?? []).join(', '),
              modulesText: (skill.modules ?? []).join(', '),
              outputSchema: skill.outputSchema ?? '',
            };
          }}
          submitter={submitter.save}
          onFinish={async (values) => {
            await updateSkill(editRow.id, {
              title: values.title,
              description: values.description,
              body: values.body,
              tools: splitNames(values.toolsText),
              replaceTools: true,
              modules: splitNames(values.modulesText),
              replaceModules: true,
              outputSchema: values.outputSchema?.trim() ?? '',
            });
            message.success(t('common.msg.saved'));
            reload();
            return true;
          }}
        >
          {fields(true)}
        </DrawerForm>
      )}
    </>
  );
};

export default SkillList;
