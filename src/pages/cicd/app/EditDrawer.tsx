/**
 * 编辑应用抽屉：名称、类型、缺省分支、子目录、负责人、镜像仓库、镜像路径、CMDB 资源、变量、启用、说明。
 * 仓库与代码源创建后不可改。
 */
import {
  DrawerForm,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { App, Col, Form } from 'antd';
import type React from 'react';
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
import { useRegistries } from '@/features/cicd/hooks';
import {
  APP_KIND_META,
  APP_KIND_ORDER,
  APP_NAME_REGEX,
  CICD_LIMITS,
  VAR_NAME_REGEX,
} from '@/features/cicd/meta';
import { updateCicdApplication } from '@/services/cicd/application';
import type { AppKind, CicdApplication } from '@/services/cicd/typings';
import { useFormRules, useOptions, useSubmitter, useT } from '@/utils/i18n';

interface Values {
  name: string;
  kind: AppKind;
  defaultBranch: string;
  subdir?: string;
  ownerId?: string;
  registryId?: string;
  imageRepo?: string;
  cmdbCiId?: string;
  variables?: KeyValue[];
  enabled: boolean;
  description?: string;
}

export const EditDrawer: React.FC<{
  app: CicdApplication;
  onClose: () => void;
  onSaved: () => void;
}> = ({ app, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const registries = useRegistries();
  const kindOptions = useOptions(APP_KIND_META, APP_KIND_ORDER);

  return (
    <DrawerForm<Values>
      title={t('pages.cicd.app.edit.title', { name: app.spec.name })}
      width={720}
      grid
      rowProps={{ gutter: 16 }}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      drawerProps={{ destroyOnHidden: true }}
      initialValues={{
        name: app.spec.name,
        kind: app.spec.kind,
        defaultBranch: app.spec.defaultBranch,
        subdir: app.spec.subdir,
        ownerId: app.spec.ownerId,
        registryId: app.spec.registryId || undefined,
        imageRepo: app.spec.imageRepo,
        cmdbCiId: app.spec.cmdbCiId,
        variables: recordToKv(app.spec.variables),
        enabled: app.spec.enabled !== false,
        description: app.spec.description,
      }}
      submitter={submitter.save}
      onFinish={async (values) => {
        await updateCicdApplication(app.id, {
          spec: {
            ...app.spec,
            name: values.name.trim(),
            kind: values.kind,
            defaultBranch: values.defaultBranch.trim(),
            subdir: values.subdir?.trim() || undefined,
            ownerId: values.ownerId || undefined,
            registryId: values.registryId || undefined,
            imageRepo: values.imageRepo?.trim() || undefined,
            cmdbCiId: values.cmdbCiId?.trim() || undefined,
            variables: kvToRecord(values.variables),
            enabled: values.enabled,
            description: values.description?.trim() || undefined,
          },
          version: app.version,
        });
        message.success(t('common.msg.saved'));
        onSaved();
        return true;
      }}
    >
      <ProFormText
        name="name"
        label={t('pages.cicd.common.name')}
        colProps={HALF}
        rules={[
          rules.required(t('pages.cicd.common.name')),
          {
            pattern: APP_NAME_REGEX,
            message: t('pages.cicd.app.form.name.rule'),
          },
        ]}
        fieldProps={{ maxLength: CICD_LIMITS.nameMax }}
      />
      <ProFormSelect
        name="kind"
        label={t('pages.cicd.app.column.kind')}
        colProps={HALF}
        options={kindOptions}
        allowClear={false}
      />
      <ProFormText
        name="defaultBranch"
        label={t('pages.cicd.app.form.defaultBranch')}
        colProps={HALF}
        rules={[rules.required(t('pages.cicd.app.form.defaultBranch'))]}
        fieldProps={{ maxLength: 128 }}
      />
      <ProFormText
        name="subdir"
        label={t('pages.cicd.wizard.subdir')}
        colProps={HALF}
        fieldProps={{ maxLength: 255 }}
      />
      <Col span={12}>
        <Form.Item
          name="ownerId"
          label={t('pages.cicd.app.column.owner')}
          tooltip={t('pages.cicd.app.form.owner.tooltip')}
        >
          <UserSelect
            fetchUsers={fetchWorkflowUsers}
            knownUsers={
              app.spec.ownerId
                ? [
                    {
                      id: app.spec.ownerId,
                      label: app.ownerName ?? app.spec.ownerId,
                    },
                  ]
                : undefined
            }
          />
        </Form.Item>
      </Col>
      <ProFormSelect
        name="registryId"
        label={t('pages.cicd.app.form.registry')}
        colProps={HALF}
        options={registries.map((r) => ({
          value: r.id,
          label: `${r.spec.name}（${r.spec.server}）`,
        }))}
      />
      <ProFormText
        name="imageRepo"
        label={t('pages.cicd.app.form.imageRepo')}
        tooltip={t('pages.cicd.app.form.imageRepo.tooltip')}
        colProps={HALF}
        fieldProps={{ maxLength: 255 }}
      />
      <ProFormText
        name="cmdbCiId"
        label={t('pages.cicd.app.form.cmdbCi')}
        tooltip={t('pages.cicd.app.form.cmdbCi.tooltip')}
        colProps={HALF}
      />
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
        tooltip={t('pages.cicd.app.form.enabled.tooltip')}
        colProps={FULL}
      />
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
    </DrawerForm>
  );
};
