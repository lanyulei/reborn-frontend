/**
 * 账单账号表单抽屉（新建 / 编辑）。密钥只写不读：编辑时留空 = 保留原密钥，改了 AccessKey ID 必须重填。
 * 云厂商、币种、起始日创建后不可改。文件导入账号没有凭据，也不回填。
 */
import {
  DrawerForm,
  ProFormDatePicker,
  ProFormDependency,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { Alert, App, Col } from 'antd';
import dayjs, { type Dayjs } from 'dayjs';
import type React from 'react';
import { FULL, HALF } from '@/constants/layout';
import {
  COST_LIMITS,
  COST_PROVIDER_META,
  COST_PROVIDERS,
} from '@/features/cost/meta';
import { createCostAccount, updateCostAccount } from '@/services/cost/account';
import type {
  CostAccount,
  CostAccountSpec,
  CostProvider,
} from '@/services/cost/typings';
import { useFormRules, useOptions, useSubmitter, useT } from '@/utils/i18n';

interface AccountFormValues {
  name: string;
  provider: CostProvider;
  accessKeyId?: string;
  secret?: string;
  currency: string;
  syncFrom?: string | Dayjs;
  enabled?: boolean;
  description?: string;
}

const DAY = 'YYYY-MM-DD';
const CURRENCY_PATTERN = /^[A-Z]{3}$/;

/** 各云厂商的凭据字段名与需要的只读权限说明 */
const PROVIDER_FORM: Record<
  Exclude<CostProvider, 'file'>,
  { keyId: string; secret: string; hint: string }
> = {
  aliyun: {
    keyId: 'AccessKey ID',
    secret: 'AccessKey Secret',
    hint: 'pages.cost.account.form.hint.aliyun',
  },
  tencent: {
    keyId: 'SecretId',
    secret: 'SecretKey',
    hint: 'pages.cost.account.form.hint.tencent',
  },
  aws: {
    keyId: 'Access key ID',
    secret: 'Secret access key',
    hint: 'pages.cost.account.form.hint.aws',
  },
  huawei: {
    keyId: 'Access Key ID',
    secret: 'Secret Access Key',
    hint: 'pages.cost.account.form.hint.huawei',
  },
};

export const AccountDrawer: React.FC<{
  row: CostAccount | null;
  onClose: () => void;
  onSaved: () => void;
}> = ({ row, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const providerOptions = useOptions(COST_PROVIDER_META, COST_PROVIDERS);
  const earliest = dayjs()
    .startOf('month')
    .subtract(COST_LIMITS.backfillMonths, 'month');

  return (
    <DrawerForm<AccountFormValues>
      title={t(
        row
          ? 'pages.cost.account.edit.title'
          : 'pages.cost.account.create.title',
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
              accessKeyId: row.spec.accessKeyId,
              currency: row.spec.currency || 'CNY',
              syncFrom: row.spec.syncFrom,
              enabled: row.spec.enabled ?? false,
              description: row.spec.description,
            }
          : { provider: 'aliyun', currency: 'CNY', enabled: true }
      }
      submitter={row ? submitter.save : submitter.create}
      onFinish={async (values) => {
        const isFile = values.provider === 'file';
        const spec: CostAccountSpec = {
          name: values.name.trim(),
          provider: values.provider,
          accessKeyId: isFile ? '' : (values.accessKeyId ?? '').trim(),
          currency: values.currency,
          enabled: values.enabled ?? false,
          description: values.description?.trim() ?? '',
          // 不可改的项原样带回；新建时不填 = 后端取上个月 1 日
          syncFrom: row
            ? (row.spec.syncFrom ?? '')
            : values.syncFrom
              ? dayjs(values.syncFrom).format(DAY)
              : '',
        };
        const secret = isFile ? undefined : values.secret || undefined;
        if (row) {
          await updateCostAccount(row.id, spec, row.version, secret);
          message.success(t('common.msg.saved'));
        } else {
          await createCostAccount(spec, secret);
          message.success(t('pages.cost.account.created'));
        }
        onSaved();
        return true;
      }}
    >
      <ProFormText
        name="name"
        label={t('pages.cost.account.column.name')}
        colProps={HALF}
        fieldProps={{ maxLength: COST_LIMITS.nameMax }}
        rules={[rules.required(t('pages.cost.account.column.name'))]}
      />
      <ProFormSelect
        name="provider"
        label={t('pages.cost.account.column.provider')}
        colProps={HALF}
        allowClear={false}
        disabled={!!row}
        options={providerOptions}
        tooltip={t('pages.cost.account.form.provider.tooltip')}
      />
      <ProFormDependency name={['provider', 'accessKeyId']}>
        {({
          provider,
          accessKeyId,
        }: {
          provider?: CostProvider;
          accessKeyId?: string;
        }) => {
          if (!provider || provider === 'file') {
            return (
              <Col span={24}>
                <Alert
                  type="info"
                  showIcon
                  style={{ marginBottom: 16 }}
                  title={t('pages.cost.account.form.hint.file')}
                />
              </Col>
            );
          }
          const names = PROVIDER_FORM[provider];
          const keyChanged =
            !!row &&
            (accessKeyId ?? '').trim() !== (row.spec.accessKeyId ?? '');
          // 新建、原先没有密钥、或改了 AccessKey ID 时必须填密钥
          const secretRequired = !row?.hasSecret || keyChanged;
          return (
            <>
              <Col span={24}>
                <Alert
                  type="info"
                  showIcon
                  style={{ marginBottom: 16 }}
                  title={t(names.hint)}
                />
              </Col>
              <ProFormText
                name="accessKeyId"
                label={names.keyId}
                colProps={HALF}
                fieldProps={{
                  maxLength: COST_LIMITS.accessKeyMax,
                  autoComplete: 'off',
                }}
                rules={[rules.required(names.keyId)]}
              />
              <ProFormText.Password
                name="secret"
                label={names.secret}
                colProps={HALF}
                placeholder={
                  secretRequired
                    ? undefined
                    : t('pages.cost.account.form.secret.kept')
                }
                fieldProps={{
                  maxLength: COST_LIMITS.secretMax,
                  autoComplete: 'new-password',
                }}
                rules={[
                  {
                    required: secretRequired,
                    message: t(
                      keyChanged
                        ? 'pages.cost.account.form.secret.keyChanged'
                        : 'pages.cost.account.form.secret.required',
                    ),
                  },
                ]}
              />
            </>
          );
        }}
      </ProFormDependency>
      <ProFormText
        name="currency"
        label={t('pages.cost.currency')}
        colProps={HALF}
        disabled={!!row}
        tooltip={t('pages.cost.account.form.currency.tooltip')}
        fieldProps={{ maxLength: 3 }}
        normalize={(value?: string) => (value ?? '').toUpperCase()}
        rules={[
          {
            required: true,
            pattern: CURRENCY_PATTERN,
            message: t('pages.cost.form.currency.rule'),
          },
        ]}
      />
      <ProFormDependency name={['provider']}>
        {({ provider }: { provider?: CostProvider }) =>
          provider === 'file' ? (
            <Col span={12} />
          ) : (
            <ProFormDatePicker
              name="syncFrom"
              label={t('pages.cost.account.form.syncFrom')}
              colProps={HALF}
              disabled={!!row}
              tooltip={t('pages.cost.account.form.syncFrom.tooltip', {
                months: COST_LIMITS.backfillMonths,
              })}
              placeholder={t('pages.cost.account.form.syncFrom.placeholder')}
              fieldProps={{
                style: { width: '100%' },
                disabledDate: (date: Dayjs) =>
                  date.isBefore(earliest, 'day') ||
                  date.isAfter(dayjs(), 'day'),
              }}
            />
          )
        }
      </ProFormDependency>
      <ProFormSwitch
        name="enabled"
        label={t('common.column.enabled')}
        colProps={FULL}
        tooltip={t('pages.cost.account.form.enabled.tooltip')}
      />
      <ProFormTextArea
        name="description"
        label={t('pages.cost.description')}
        colProps={FULL}
        fieldProps={{
          rows: 2,
          maxLength: COST_LIMITS.descMax,
          showCount: true,
        }}
      />
    </DrawerForm>
  );
};

export default AccountDrawer;
