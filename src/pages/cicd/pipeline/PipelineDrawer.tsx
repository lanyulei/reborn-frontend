/**
 * 新建 / 编辑流水线抽屉（基本信息）：项目、绑定的应用、名称、定义来源（平台编辑 / 仓库文件）、仓库文件路径、
 * 分组、标签、负责人、变量、启用、主流水线。新建时定义取内置「从零开始」骨架，详情页里再编辑 YAML。
 */

import { RobotOutlined } from '@ant-design/icons';
import {
  DrawerForm,
  ProFormDependency,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import { App, Button, Col, Form, Space, Typography } from 'antd';
import type React from 'react';
import { useState } from 'react';
import {
  type KeyValue,
  KeyValueEditor,
  kvToRecord,
  recordToKv,
  validateKeyValues,
} from '@/components/KeyValueEditor';
import { SectionTitle } from '@/components/SectionTitle';
import { UserSelect } from '@/components/UserSelect';
import { fetchWorkflowUsers } from '@/components/UserSelect/sources';
import { FULL, HALF } from '@/constants/layout';
import { GeneratePipelineModal } from '@/features/cicd/GeneratePipelineModal';
import { useProjectOptions } from '@/features/cicd/hooks';
import {
  CICD_LIMITS,
  PIPELINE_SOURCE_META,
  PIPELINE_SOURCE_ORDER,
  VAR_NAME_REGEX,
} from '@/features/cicd/meta';
import { listCicdApplications } from '@/services/cicd/application';
import {
  createCicdPipeline,
  updateCicdPipeline,
} from '@/services/cicd/pipeline';
import type { CicdPipeline, PipelineSource } from '@/services/cicd/typings';
import { usePermissions } from '@/services/system/permissions';
import { useFormRules, useOptions, useSubmitter, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

/** 新建时的最小定义：一个阶段、一个作业、一句脚本 */
const STARTER_YAML = `version: 1
on:
  push:
    branches: [main]
  manual: {}
stages: [build]
jobs:
  build:
    stage: build
    image: alpine:3.20
    steps:
      - name: hello
        run: echo "hello from reborn"
`;

interface Values {
  projectId: string;
  appId?: string;
  name: string;
  source: PipelineSource;
  repoPath?: string;
  groupName?: string;
  tags?: string[];
  ownerId?: string;
  enabled: boolean;
  isMain: boolean;
  badge: boolean;
  description?: string;
  variables?: KeyValue[];
}

export const PipelineDrawer: React.FC<{
  row: CicdPipeline | null;
  /** 新建时预选的项目 / 应用 */
  preset?: { projectId?: string; appId?: string };
  onClose: () => void;
  onSaved: (pipeline: CicdPipeline) => void;
}> = ({ row, preset, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const projects = useProjectOptions();
  const sourceOptions = useOptions(PIPELINE_SOURCE_META, PIPELINE_SOURCE_ORDER);
  const has = usePermissions();
  const [form] = Form.useForm<Values>();
  // 新建时「让助手生成」的定义；为空则用内置骨架
  const [generated, setGenerated] = useState<string>();
  const [generating, setGenerating] = useState(false);
  const appId = Form.useWatch('appId', form);
  const projectId =
    Form.useWatch('projectId', form) ??
    row?.spec.projectId ??
    preset?.projectId;
  const apps = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'pipeline-drawer', 'apps', projectId ?? ''],
    queryFn: async () =>
      (
        await listCicdApplications(
          { page: 1, pageSize: 100, projectId },
          { silent: true },
        )
      ).items ?? [],
    enabled: Boolean(projectId),
  });

  return (
    <DrawerForm<Values>
      form={form}
      title={
        row
          ? t('pages.cicd.pipeline.edit.title', { name: row.spec.name })
          : t('pages.cicd.pipeline.create')
      }
      width={720}
      grid
      rowProps={{ gutter: 16 }}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      drawerProps={{ destroyOnHidden: true }}
      initialValues={
        row
          ? {
              projectId: row.spec.projectId,
              appId: row.spec.appId || undefined,
              name: row.spec.name,
              source: row.spec.source,
              repoPath: row.spec.repoPath,
              groupName: row.spec.groupName,
              tags: row.spec.tags,
              ownerId: row.spec.ownerId,
              enabled: row.spec.enabled !== false,
              isMain: row.spec.isMain ?? false,
              badge: row.spec.badge ?? false,
              description: row.spec.description,
              variables: recordToKv(row.spec.variables),
            }
          : {
              projectId: preset?.projectId,
              appId: preset?.appId,
              source: 1,
              enabled: true,
              isMain: false,
              badge: false,
              repoPath: '.reborn/pipeline.yaml',
            }
      }
      submitter={row ? submitter.save : submitter.create}
      onFinish={async (values) => {
        const spec = {
          projectId: values.projectId,
          appId: values.appId || undefined,
          name: values.name.trim(),
          source: values.source,
          yaml:
            values.source === 1
              ? (row?.spec.yaml ?? generated ?? STARTER_YAML)
              : undefined,
          repoPath: values.source === 2 ? values.repoPath?.trim() : undefined,
          variables: kvToRecord(values.variables),
          groupName: values.groupName?.trim() || undefined,
          tags: values.tags,
          ownerId: values.ownerId || undefined,
          enabled: values.enabled,
          isMain: Boolean(values.appId) && values.isMain,
          badge: values.badge,
          description: values.description?.trim() || undefined,
        };
        const result = row
          ? await updateCicdPipeline(row.id, { spec, version: row.version })
          : await createCicdPipeline(spec);
        message.success(t(row ? 'common.msg.saved' : 'common.msg.created'));
        onSaved(result.pipeline);
        return true;
      }}
    >
      <ProFormSelect
        name="projectId"
        label={t('pages.cicd.common.project')}
        colProps={HALF}
        disabled={Boolean(row)}
        options={projects
          .filter((p) => (p.level ?? 0) >= 2)
          .map((p) => ({ value: p.id, label: p.name }))}
        rules={[rules.select(t('pages.cicd.common.project'))]}
        fieldProps={{
          showSearch: true,
          optionFilterProp: 'label',
          onChange: () => form.setFieldValue('appId', undefined),
        }}
      />
      <ProFormSelect
        name="appId"
        label={t('pages.cicd.pipeline.form.app')}
        tooltip={t('pages.cicd.pipeline.form.app.tooltip')}
        colProps={HALF}
        options={(apps.data ?? []).map((a) => ({
          value: a.id,
          label: a.spec.name,
        }))}
        fieldProps={{
          showSearch: true,
          optionFilterProp: 'label',
          loading: apps.isLoading,
        }}
      />
      <ProFormText
        name="name"
        label={t('pages.cicd.common.name')}
        colProps={HALF}
        rules={[
          rules.required(t('pages.cicd.common.name')),
          rules.max(CICD_LIMITS.nameMax),
        ]}
      />
      <ProFormSelect
        name="source"
        label={t('pages.cicd.pipeline.form.source')}
        tooltip={t('pages.cicd.pipeline.form.source.tooltip')}
        colProps={HALF}
        options={sourceOptions}
        allowClear={false}
      />
      <ProFormDependency name={['source']}>
        {({ source }) =>
          source === 2 ? (
            <ProFormText
              name="repoPath"
              label={t('pages.cicd.pipeline.form.repoPath')}
              colProps={FULL}
              rules={[rules.required(t('pages.cicd.pipeline.form.repoPath'))]}
              fieldProps={{ maxLength: 255 }}
            />
          ) : null
        }
      </ProFormDependency>
      {!row && has('cicd.pipeline.generate') && (
        <ProFormDependency name={['source']}>
          {({ source }) =>
            source === 1 ? (
              <Col span={24} style={{ marginBottom: 24 }}>
                <Space>
                  <Button
                    icon={<RobotOutlined />}
                    disabled={!projectId}
                    onClick={() => setGenerating(true)}
                  >
                    {t('pages.cicd.assist.generate')}
                  </Button>
                  {generated && (
                    <Typography.Text type="secondary">
                      {t('pages.cicd.assist.generate.drawerHint')}
                    </Typography.Text>
                  )}
                </Space>
              </Col>
            ) : null
          }
        </ProFormDependency>
      )}
      <ProFormText
        name="groupName"
        label={t('pages.cicd.pipeline.column.group')}
        colProps={HALF}
        fieldProps={{ maxLength: 64 }}
      />
      <ProFormSelect
        name="tags"
        label={t('pages.cicd.pipeline.column.tag')}
        colProps={HALF}
        mode="tags"
        fieldProps={{
          maxCount: CICD_LIMITS.tagsMax,
          tokenSeparators: [',', ' '],
        }}
      />
      <Col span={12}>
        <Form.Item
          name="ownerId"
          label={t('pages.cicd.pipeline.column.owner')}
          tooltip={t('pages.cicd.pipeline.form.owner.tooltip')}
        >
          <UserSelect
            fetchUsers={fetchWorkflowUsers}
            knownUsers={
              row?.spec.ownerId
                ? [
                    {
                      id: row.spec.ownerId,
                      label: row.ownerName ?? row.spec.ownerId,
                    },
                  ]
                : undefined
            }
          />
        </Form.Item>
      </Col>
      <ProFormTextArea
        name="description"
        label={t('pages.cicd.common.description')}
        colProps={FULL}
        fieldProps={{
          rows: 2,
          maxLength: CICD_LIMITS.descMax,
          showCount: true,
        }}
      />
      <ProFormSwitch
        name="enabled"
        label={t('common.column.enabled')}
        colProps={HALF}
      />
      <ProFormSwitch
        name="badge"
        label={t('pages.cicd.pipeline.badge')}
        tooltip={t('pages.cicd.pipeline.form.badge.tooltip')}
        colProps={HALF}
      />
      <ProFormDependency name={['appId']}>
        {({ appId }) =>
          appId ? (
            <ProFormSwitch
              name="isMain"
              label={t('pages.cicd.pipeline.main')}
              tooltip={t('pages.cicd.pipeline.form.main.tooltip')}
              colProps={HALF}
            />
          ) : null
        }
      </ProFormDependency>
      <Col span={24}>
        <SectionTitle>{t('pages.cicd.common.variables')}</SectionTitle>
        <Form.Item
          name="variables"
          rules={[
            {
              validator: (_, rows: KeyValue[] | undefined) =>
                validateKeyValues(rows, {
                  keyPattern: VAR_NAME_REGEX,
                  keyMax: 64,
                  valueMax: 4096,
                })
                  ? Promise.resolve()
                  : Promise.reject(
                      new Error(t('pages.cicd.variables.invalid')),
                    ),
            },
          ]}
        >
          <KeyValueEditor
            max={CICD_LIMITS.variablesMax}
            keyPlaceholder="KEY"
            valuePlaceholder="value"
            addText={t('pages.cicd.variables.add')}
          />
        </Form.Item>
      </Col>
      {generating && projectId && (
        <GeneratePipelineModal
          projectId={projectId}
          appId={appId}
          onClose={() => setGenerating(false)}
          onApply={(yaml) => {
            setGenerated(yaml);
            setGenerating(false);
            message.success(t('pages.cicd.assist.generate.applied'));
          }}
        />
      )}
    </DrawerForm>
  );
};
