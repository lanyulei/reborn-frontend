/**
 * 云账号表单抽屉（新建 / 编辑）。凭据是两组环境变量：只读凭据给计划与核对用，写凭据只在执行时下发。
 * 凭据只写不读：编辑时某一组留空 = 保留原值；填了就整组替换。
 */
import {
  DrawerForm,
  ProFormDependency,
  ProFormDigit,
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
  validateKeyValues,
} from '@/components/KeyValueEditor';
import { SectionTitle } from '@/components/SectionTitle';
import { FULL, HALF } from '@/constants/layout';
import {
  createProvisionAccount,
  updateProvisionAccount,
} from '@/services/provision/account';
import type {
  ProvisionAccount,
  ProvisionAccountSpec,
} from '@/services/provision/typings';
import { useFormRules, useSubmitter, useT } from '@/utils/i18n';
import {
  ENV_NAME_REGEX,
  PROVIDER_REGEX,
  PROVISION_LIMITS,
} from '../components/meta';

interface AccountFormValues {
  name: string;
  provider: string;
  description?: string;
  readEnv?: KeyValue[];
  writeEnv?: KeyValue[];
  writeFenceable?: boolean;
  allowProduction?: boolean;
  maxConcurrency?: number;
  paused?: boolean;
  pauseReason?: string;
}

const ENV_RULE = {
  keyPattern: ENV_NAME_REGEX,
  keyMax: 64,
  valueMax: 8192,
  valueRequired: true,
};

export const AccountDrawer: React.FC<{
  row: ProvisionAccount | null;
  onClose: () => void;
  onSaved: () => void;
}> = ({ row, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const submitter = useSubmitter();

  const envField = (name: 'readEnv' | 'writeEnv', labelId: string) => {
    const label = t(labelId);
    return (
      <Col span={24}>
        <Form.Item
          name={name}
          label={label}
          tooltip={t(`${labelId}.tooltip`)}
          extra={row ? t('pages.provision.account.form.env.keep') : undefined}
          rules={[
            {
              validator: async (_, value?: KeyValue[]) => {
                if (!value?.length) {
                  if (row) return;
                  throw new Error(t('common.validation.required', { label }));
                }
                if (!validateKeyValues(value, ENV_RULE)) {
                  throw new Error(t('pages.provision.account.form.env.rule'));
                }
              },
            },
          ]}
        >
          <KeyValueEditor
            max={PROVISION_LIMITS.envVars}
            keyPlaceholder={t('pages.provision.account.form.env.key')}
            valuePlaceholder={t('pages.provision.account.form.env.value')}
            addText={t('pages.provision.account.form.env.add')}
          />
        </Form.Item>
      </Col>
    );
  };

  return (
    <DrawerForm<AccountFormValues>
      title={t(
        row
          ? 'pages.provision.account.edit.title'
          : 'pages.provision.account.create.title',
      )}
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
              name: row.spec.name,
              provider: row.spec.provider,
              description: row.spec.description,
              writeFenceable: row.spec.writeFenceable ?? false,
              allowProduction: row.spec.allowProduction ?? false,
              maxConcurrency: row.spec.maxConcurrency || 3,
              paused: row.spec.paused ?? false,
              pauseReason: row.spec.pauseReason,
            }
          : { maxConcurrency: 3 }
      }
      submitter={row ? submitter.save : submitter.create}
      onFinish={async (values) => {
        const spec: ProvisionAccountSpec = {
          name: values.name.trim(),
          provider: values.provider.trim(),
          description: values.description?.trim() ?? '',
          writeFenceable: values.writeFenceable ?? false,
          allowProduction: values.allowProduction ?? false,
          maxConcurrency: values.maxConcurrency ?? 3,
          paused: values.paused ?? false,
          pauseReason: values.paused ? (values.pauseReason?.trim() ?? '') : '',
          ...(values.readEnv?.length
            ? { readEnvSecret: kvToRecord(values.readEnv) }
            : {}),
          ...(values.writeEnv?.length
            ? { writeEnvSecret: kvToRecord(values.writeEnv) }
            : {}),
        };
        try {
          if (row) {
            await updateProvisionAccount(row.id, spec, row.version);
            message.success(t('common.msg.saved'));
          } else {
            await createProvisionAccount(spec);
            message.success(t('common.msg.created'));
          }
          onSaved();
          return true;
        } catch {
          return false;
        }
      }}
    >
      <ProFormText
        name="name"
        label={t('pages.provision.common.name')}
        colProps={HALF}
        rules={[
          rules.required(t('pages.provision.common.name')),
          rules.max(PROVISION_LIMITS.nameMax),
        ]}
      />
      <ProFormText
        name="provider"
        label={t('pages.provision.account.column.provider')}
        tooltip={t('pages.provision.account.form.provider.tooltip')}
        colProps={HALF}
        placeholder="alicloud"
        rules={[
          rules.required(t('pages.provision.account.column.provider')),
          {
            pattern: PROVIDER_REGEX,
            message: t('pages.provision.account.form.provider.rule'),
          },
        ]}
      />
      <ProFormTextArea
        name="description"
        label={t('pages.provision.common.description')}
        colProps={FULL}
        fieldProps={{
          rows: 2,
          maxLength: PROVISION_LIMITS.descriptionMax,
          showCount: true,
        }}
      />
      <Col span={24}>
        <SectionTitle>
          {t('pages.provision.account.form.section.env')}
        </SectionTitle>
      </Col>
      {envField('readEnv', 'pages.provision.account.form.readEnv')}
      {envField('writeEnv', 'pages.provision.account.form.writeEnv')}
      <Col span={24}>
        <SectionTitle>
          {t('pages.provision.account.form.section.safety')}
        </SectionTitle>
      </Col>
      <ProFormSwitch
        name="writeFenceable"
        label={t('pages.provision.account.form.writeFenceable')}
        tooltip={t('pages.provision.account.form.writeFenceable.tooltip')}
        colProps={HALF}
      />
      <ProFormSwitch
        name="allowProduction"
        label={t('pages.provision.account.form.allowProduction')}
        tooltip={t('pages.provision.account.form.allowProduction.tooltip')}
        colProps={HALF}
      />
      <ProFormDigit
        name="maxConcurrency"
        label={t('pages.provision.account.form.maxConcurrency')}
        tooltip={t('pages.provision.account.form.maxConcurrency.tooltip')}
        colProps={HALF}
        min={1}
        max={PROVISION_LIMITS.maxConcurrency}
        fieldProps={{ precision: 0 }}
      />
      <ProFormSwitch
        name="paused"
        label={t('pages.provision.account.form.paused')}
        tooltip={t('pages.provision.account.form.paused.tooltip')}
        colProps={HALF}
      />
      <ProFormDependency name={['paused']}>
        {({ paused }) =>
          paused ? (
            <ProFormText
              name="pauseReason"
              label={t('pages.provision.account.form.pauseReason')}
              colProps={FULL}
              rules={[rules.max(PROVISION_LIMITS.descriptionMax)]}
            />
          ) : null
        }
      </ProFormDependency>
    </DrawerForm>
  );
};
