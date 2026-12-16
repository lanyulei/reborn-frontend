/**
 * Agent 定义的新建 / 编辑表单块 + 表单值 → 提交入参。
 * 从 index.tsx 原样搬出（纯代码移动，行为不变）；作为 DrawerForm 的子组件使用，
 * ProForm 字段经 Form 上下文绑定到外层的表单实例。
 */
import {
  ProFormCheckbox,
  ProFormDependency,
  ProFormDigit,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { Col, Form } from 'antd';
import type React from 'react';
import { UserSelect } from '@/components/UserSelect';
import type {
  AgentDefinition,
  AutoToolOption,
  NotifyEvent,
  WritePolicy,
} from '@/services/agent/typings';
import { useFormRules, useT, useValueEnum } from '@/utils/i18n';
import { operationTitle } from '@/utils/operationTitle';
import { NOTIFY_EVENTS, splitNames, WRITE_POLICY_META } from '../meta';

const NAME_PATTERN = /^[a-z][a-z0-9_-]{1,63}$/;

export interface AgentFormValues {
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

export const AgentFormFields: React.FC<{
  editing: boolean;
  current?: AgentDefinition;
  /** 可登记为自动放行的写工具：随列表接口带回（平台点名的低风险操作 ∩ 工具目录） */
  autoOptions: AutoToolOption[];
  /** 机器账号候选（超级管理员搜全量，其余只能绑自己） */
  fetchAccounts: (keyword: string) => Promise<{ id: string; label: string }[]>;
  /** 通知人选：全量用户搜索 */
  fetchUsers: (keyword: string) => Promise<{ id: string; label: string }[]>;
  isSuperAdmin: boolean;
}> = ({
  editing,
  current,
  autoOptions,
  fetchAccounts,
  fetchUsers,
  isSuperAdmin,
}) => {
  const t = useT();
  const rules = useFormRules();
  const policyEnum = useValueEnum(WRITE_POLICY_META);

  return (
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
};

/** 表单值 → 新建 / 更新共有的入参 */
export const toPayload = (values: AgentFormValues) => ({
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
