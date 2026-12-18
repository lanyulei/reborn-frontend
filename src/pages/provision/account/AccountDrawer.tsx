/**
 * 云账号表单抽屉（新建 / 编辑）。凭据是两组环境变量：只读凭据给计划与核对用，写凭据只在执行时下发。
 * 凭据只写不读：编辑时某一组留空 = 保留原值；填了就整组替换。
 * 写凭据可以改用临时凭据：配置签发后，长期密钥只由引擎用来换取每次运行专用的短期凭据。
 * 带外变更：可接入云操作审计日志（引擎用只读凭据定期拉取），登记自动化身份，并关联资源管理的云采集源。
 */
import {
  DrawerForm,
  ProForm,
  ProFormDependency,
  ProFormDigit,
  ProFormList,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import { App, Col, Form } from 'antd';
import type React from 'react';
import {
  type KeyValue,
  KeyValueEditor,
  kvToRecord,
  validateKeyValues,
} from '@/components/KeyValueEditor';
import { SectionTitle } from '@/components/SectionTitle';
import { listSources } from '@/services/cmdb/sync';
import {
  createProvisionAccount,
  updateProvisionAccount,
} from '@/services/provision/account';
import type {
  ProvisionAccount,
  ProvisionAccountSpec,
  ProvisionAuditIdentity,
} from '@/services/provision/typings';
import { useFormRules, useSubmitter, useT } from '@/utils/i18n';
import { fetchAllPages } from '@/utils/paging';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import {
  ACCOUNT_PROVIDERS,
  ENV_NAME_REGEX,
  PROVISION_LIMITS,
  type ProvisionStsKind,
  STS_KEY_ENV,
  STS_KINDS,
  STS_REGION_REGEX,
  STS_ROLE_ARN_EXAMPLE,
  STS_ROLE_ARN_REGEX,
} from '../components/meta';
import { useProvisionStyles } from '../components/styles';

interface AccountFormValues {
  name: string;
  provider: string;
  description?: string;
  readEnv?: KeyValue[];
  writeEnv?: KeyValue[];
  /** 用临时凭据执行：读写凭据里的长期密钥只由引擎用来换取临时凭据 */
  useSts?: boolean;
  stsKind?: ProvisionStsKind;
  stsRoleArn?: string;
  /** 角色最大会话时长（秒）；留空取缺省 */
  stsMaxDuration?: number;
  /** 接入地域，只有腾讯云用 */
  stsRegion?: string;
  allowProduction?: boolean;
  maxConcurrency?: number;
  paused?: boolean;
  pauseReason?: string;
  /** 接入云操作审计日志 */
  auditEnabled?: boolean;
  auditIdentities?: ProvisionAuditIdentity[];
  cmdbSourceId?: string;
}

const IDENTITY_MATCHES = ['principal', 'access_key', 'name'] as const;
const IDENTITY_VALUE_MAX = 128;

const ENV_RULE = {
  keyPattern: ENV_NAME_REGEX,
  keyMax: 64,
  valueMax: 8192,
  valueRequired: true,
};

export const AccountDrawer: React.FC<{
  row: ProvisionAccount | null;
  onClose: () => void;
  /** verify：这次保存新建或更换了凭据（或临时凭据的签发配置），值得检查一次连通性 */
  onSaved: (saved: { id: string; name: string; verify: boolean }) => void;
}> = ({ row, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const { styles } = useProvisionStyles();
  const rules = useFormRules();
  const submitter = useSubmitter();

  // 资源管理的采集源（没有采集源菜单权限时取不到，下拉为空；已选的值照常保留）
  const { data: sources = [] } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'cmdb-sources'],
    queryFn: () =>
      fetchAllPages((page, pageSize) =>
        listSources({ page, pageSize }, { silent: true }),
      )
        .then((items) =>
          items.map((item) => ({ value: item.id, label: item.name })),
        )
        .catch(() => []),
  });

  // 云厂商固定下拉；清单之外的旧值（早先可以手工填写）编辑时保留为一个选项，不让它被悄悄改掉
  const providerOptions: { value: string; label: string }[] =
    ACCOUNT_PROVIDERS.map((value) => ({
      value,
      label: `${t(`pages.provision.account.provider.${value}`)} (${value})`,
    }));
  const savedProvider = row?.spec.provider;
  if (
    savedProvider &&
    !providerOptions.some((item) => item.value === savedProvider)
  ) {
    providerOptions.push({ value: savedProvider, label: savedProvider });
  }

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
      colProps={{ span: 12 }}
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
              useSts: Boolean(row.spec.writeSts),
              stsKind: row.spec.writeSts?.kind,
              stsRoleArn: row.spec.writeSts?.roleArn,
              stsMaxDuration: row.spec.writeSts?.maxDurationSeconds,
              stsRegion: row.spec.writeSts?.region,
              allowProduction: row.spec.allowProduction ?? false,
              maxConcurrency: row.spec.maxConcurrency || 3,
              paused: row.spec.paused ?? false,
              pauseReason: row.spec.pauseReason,
              auditEnabled: row.spec.auditEnabled ?? false,
              auditIdentities: row.spec.auditIdentities ?? [],
              cmdbSourceId: row.spec.cmdbSourceId || undefined,
            }
          : { maxConcurrency: 3 }
      }
      submitter={row ? submitter.save : submitter.create}
      onFinish={async (values) => {
        const kind = values.useSts ? values.stsKind : undefined;
        // 首次启用临时凭据或更换签发方式时，库里的读写凭据是否含有对应的访问密钥无从核对
        // （凭据只写不读），必须一并重新填写
        if (kind && row && row.spec.writeSts?.kind !== kind) {
          const keys = (values.writeEnv ?? []).flatMap((item) => [
            item.key.trim(),
            item.savedKey ?? '',
          ]);
          const missing = STS_KEY_ENV[kind].filter(
            (name) => !keys.includes(name),
          );
          if (missing.length > 0) {
            message.error(
              t('pages.provision.account.form.sts.needWriteEnv', {
                keys: missing.join(', '),
              }),
            );
            return false;
          }
        }
        const spec: ProvisionAccountSpec = {
          name: values.name.trim(),
          provider: values.provider,
          description: values.description?.trim() ?? '',
          allowProduction: values.allowProduction ?? false,
          maxConcurrency: values.maxConcurrency ?? 3,
          paused: values.paused ?? false,
          pauseReason: values.paused ? (values.pauseReason?.trim() ?? '') : '',
          auditEnabled: values.auditEnabled ?? false,
          auditIdentities: (values.auditIdentities ?? []).map((item) => ({
            match: item.match,
            value: item.value.trim(),
            note: item.note?.trim() ?? '',
          })),
          cmdbSourceId: values.cmdbSourceId ?? '',
          ...(values.readEnv?.length
            ? { readEnvSecret: kvToRecord(values.readEnv) }
            : {}),
          ...(values.writeEnv?.length
            ? { writeEnvSecret: kvToRecord(values.writeEnv) }
            : {}),
          ...(kind
            ? {
                writeSts: {
                  kind,
                  roleArn: values.stsRoleArn?.trim() ?? '',
                  maxDurationSeconds: values.stsMaxDuration ?? 0,
                  ...(kind === 'tencent'
                    ? { region: values.stsRegion?.trim() ?? '' }
                    : {}),
                },
              }
            : {}),
        };
        try {
          if (row) {
            await updateProvisionAccount(row.id, spec, row.version);
            message.success(t('common.msg.saved'));
            onSaved({
              id: row.id,
              name: spec.name,
              verify:
                Boolean(spec.readEnvSecret || spec.writeEnvSecret) ||
                spec.provider !== row.spec.provider ||
                spec.writeSts?.region !== row.spec.writeSts?.region,
            });
          } else {
            const { account } = await createProvisionAccount(spec);
            message.success(t('common.msg.created'));
            onSaved({ id: account.id, name: spec.name, verify: true });
          }
          return true;
        } catch {
          return false;
        }
      }}
    >
      <ProFormText
        name="name"
        label={t('pages.provision.common.name')}
        rules={[
          rules.required(t('pages.provision.common.name')),
          rules.max(PROVISION_LIMITS.nameMax),
        ]}
      />
      <ProFormSelect
        name="provider"
        label={t('pages.provision.account.column.provider')}
        tooltip={t('pages.provision.account.form.provider.tooltip')}
        allowClear={false}
        showSearch
        options={providerOptions}
        rules={[rules.select(t('pages.provision.account.column.provider'))]}
      />
      <ProFormTextArea
        name="description"
        label={t('pages.provision.common.description')}
        colProps={{ span: 24 }}
        fieldProps={{
          rows: 2,
          maxLength: PROVISION_LIMITS.descriptionMax,
          showCount: true,
        }}
      />
      <Col span={24}>
        <SectionTitle style={{ marginTop: 4 }}>
          {t('pages.provision.account.form.section.env')}
        </SectionTitle>
      </Col>
      {envField('readEnv', 'pages.provision.account.form.readEnv')}
      {envField('writeEnv', 'pages.provision.account.form.writeEnv')}
      <Col span={24}>
        <SectionTitle style={{ marginTop: 4 }}>
          {t('pages.provision.account.form.section.safety')}
        </SectionTitle>
      </Col>
      <ProFormSwitch
        name="useSts"
        label={t('pages.provision.account.form.sts')}
        tooltip={t('pages.provision.account.form.sts.tooltip')}
      />
      <ProFormDependency name={['useSts', 'stsKind']}>
        {({ useSts, stsKind }) => {
          const kind: ProvisionStsKind = stsKind ?? 'aliyun';
          return useSts ? (
            <>
              <ProFormSelect
                name="stsKind"
                label={t('pages.provision.account.form.sts.kind')}
                allowClear={false}
                options={STS_KINDS.map((value) => ({
                  value,
                  label: t(`pages.provision.account.form.sts.kind.${value}`),
                }))}
                rules={[
                  rules.select(t('pages.provision.account.form.sts.kind')),
                ]}
              />
              <ProFormText
                name="stsRoleArn"
                label={t('pages.provision.account.form.sts.roleArn')}
                tooltip={t('pages.provision.account.form.sts.roleArn.tooltip')}
                placeholder={STS_ROLE_ARN_EXAMPLE[kind]}
                fieldProps={{ autoComplete: 'off' }}
                rules={[
                  rules.required(t('pages.provision.account.form.sts.roleArn')),
                  {
                    pattern: STS_ROLE_ARN_REGEX[kind],
                    message: t(
                      'pages.provision.account.form.sts.roleArn.rule',
                      {
                        example: STS_ROLE_ARN_EXAMPLE[kind],
                      },
                    ),
                  },
                ]}
              />
              <ProFormDigit
                name="stsMaxDuration"
                label={t('pages.provision.account.form.sts.maxDuration')}
                tooltip={t(
                  'pages.provision.account.form.sts.maxDuration.tooltip',
                )}
                min={PROVISION_LIMITS.stsDurationMin}
                max={PROVISION_LIMITS.stsDurationMax}
                fieldProps={{ precision: 0 }}
              />
              {kind === 'tencent' && (
                <ProFormText
                  name="stsRegion"
                  label={t('pages.provision.account.form.sts.region')}
                  placeholder="ap-guangzhou"
                  fieldProps={{ autoComplete: 'off' }}
                  rules={[
                    rules.required(
                      t('pages.provision.account.form.sts.region'),
                    ),
                    {
                      pattern: STS_REGION_REGEX,
                      message: t(
                        'pages.provision.account.form.sts.region.rule',
                      ),
                    },
                  ]}
                />
              )}
              <Col span={24}>
                <span className={styles.hint}>
                  {t('pages.provision.account.form.sts.writeEnvHint', {
                    keys: STS_KEY_ENV[kind].join(' / '),
                  })}
                </span>
              </Col>
            </>
          ) : null;
        }}
      </ProFormDependency>
      <ProFormSwitch
        name="allowProduction"
        label={t('pages.provision.account.form.allowProduction')}
        tooltip={t('pages.provision.account.form.allowProduction.tooltip')}
      />
      <ProFormDigit
        name="maxConcurrency"
        label={t('pages.provision.account.form.maxConcurrency')}
        tooltip={t('pages.provision.account.form.maxConcurrency.tooltip')}
        min={1}
        max={PROVISION_LIMITS.maxConcurrency}
        fieldProps={{ precision: 0 }}
      />
      <ProFormSwitch
        name="paused"
        label={t('pages.provision.account.form.paused')}
        tooltip={t('pages.provision.account.form.paused.tooltip')}
      />
      <ProFormDependency name={['paused']}>
        {({ paused }) =>
          paused ? (
            <ProFormText
              name="pauseReason"
              label={t('pages.provision.account.form.pauseReason')}
              colProps={{ span: 24 }}
              rules={[rules.max(PROVISION_LIMITS.descriptionMax)]}
            />
          ) : null
        }
      </ProFormDependency>
      <Col span={24}>
        <SectionTitle style={{ marginTop: 4 }}>
          {t('pages.provision.account.form.section.drift')}
        </SectionTitle>
      </Col>
      <ProFormSwitch
        name="auditEnabled"
        label={t('pages.provision.account.form.audit')}
        tooltip={t('pages.provision.account.form.audit.tooltip')}
      />
      <ProFormSelect
        name="cmdbSourceId"
        label={t('pages.provision.account.form.cmdbSource')}
        tooltip={t('pages.provision.account.form.cmdbSource.tooltip')}
        options={sources}
        showSearch
        allowClear
      />
      <ProFormDependency name={['auditEnabled']}>
        {({ auditEnabled }) =>
          auditEnabled ? (
            <ProFormList
              name="auditIdentities"
              label={t('pages.provision.account.form.identities')}
              tooltip={t('pages.provision.account.form.identities.tooltip')}
              colProps={{ span: 24 }}
              max={PROVISION_LIMITS.auditIdentities}
              creatorButtonProps={{
                creatorButtonText: t(
                  'pages.provision.account.form.identities.add',
                ),
              }}
            >
              <ProForm.Group colProps={{ span: 24 }} rowProps={{ gutter: 12 }}>
                <ProFormSelect
                  name="match"
                  colProps={{ span: 7 }}
                  allowClear={false}
                  placeholder={t(
                    'pages.provision.account.form.identities.match',
                  )}
                  options={IDENTITY_MATCHES.map((value) => ({
                    value,
                    label: t(
                      `pages.provision.account.form.identities.match.${value}`,
                    ),
                  }))}
                  rules={[
                    rules.select(
                      t('pages.provision.account.form.identities.match'),
                    ),
                  ]}
                />
                <ProFormText
                  name="value"
                  colProps={{ span: 9 }}
                  placeholder={t(
                    'pages.provision.account.form.identities.value',
                  )}
                  fieldProps={{ autoComplete: 'off' }}
                  rules={[
                    rules.required(
                      t('pages.provision.account.form.identities.value'),
                    ),
                    rules.max(IDENTITY_VALUE_MAX),
                  ]}
                />
                <ProFormText
                  name="note"
                  colProps={{ span: 8 }}
                  placeholder={t(
                    'pages.provision.account.form.identities.note',
                  )}
                  rules={[rules.max(PROVISION_LIMITS.descriptionMax)]}
                />
              </ProForm.Group>
            </ProFormList>
          ) : null
        }
      </ProFormDependency>
    </DrawerForm>
  );
};
