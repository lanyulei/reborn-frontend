/** 采集源表单：表单值与提供方配置的互转、提供方配置字段、公共字段（新建 / 编辑共用）。 */
import {
  ProFormDigit,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import type React from 'react';
import { HALF } from '@/constants/layout';
import {
  type CmdbProvider,
  isBuiltinProvider,
  type SyncSource,
} from '@/services/cmdb/sync';
import { useFormRules, useT } from '@/utils/i18n';
import { PLUGIN_CONFIG_MAX_BYTES, parsePluginConfig } from './meta';

/** 表单值：平铺的提供方配置 + 公共字段 */
export interface SourceFormValues {
  name: string;
  /** 内置提供方，或采集器插件名 */
  provider: string;
  credential?: string;
  env?: string;
  intervalMinutes: number;
  graceHours: number;
  enabled: boolean;
  // aliyun / tencent / aws
  region_id?: string;
  region?: string;
  access_key_id?: string;
  secret_id?: string;
  endpoint?: string;
  field_map_text?: string;
  // vmware
  url?: string;
  username?: string;
  insecure?: boolean;
  // 插件提供方：配置是插件自己定义的 JSON 对象
  plugin_config_text?: string;
}

/** 提供方配置的 jsonb 结构（与 kit/cmdbcontract 一致） */
/** 字段映射文本（每行 a=b）→ 对象 */
const parseFieldMap = (text?: string): Record<string, string> | undefined => {
  const entries = (text ?? '')
    .split(/\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => line.split('=').map((s) => s.trim()))
    .filter((kv) => kv.length === 2 && kv[0] && kv[1]) as [string, string][];
  return entries.length ? Object.fromEntries(entries) : undefined;
};

export const buildConfig = (
  values: SourceFormValues,
): Record<string, unknown> => {
  if (!isBuiltinProvider(values.provider)) {
    // 表单校验已保证是 JSON 对象
    return parsePluginConfig(values.plugin_config_text) ?? {};
  }
  const fieldMap = parseFieldMap(values.field_map_text);
  const extra = {
    ...(values.endpoint ? { endpoint: values.endpoint } : {}),
    ...(fieldMap ? { field_map: fieldMap } : {}),
  };
  switch (values.provider) {
    case 'aliyun':
      return {
        region_id: values.region_id,
        access_key_id: values.access_key_id,
        ...extra,
      };
    case 'tencent':
      return { region: values.region, secret_id: values.secret_id, ...extra };
    case 'aws':
      return {
        region: values.region,
        access_key_id: values.access_key_id,
        ...extra,
      };
    default:
      return {
        url: values.url,
        username: values.username,
        ...(values.insecure ? { insecure: true } : {}),
        ...(fieldMap ? { field_map: fieldMap } : {}),
      };
  }
};

export const toFormValues = (src: SyncSource): SourceFormValues => ({
  name: src.name,
  provider: src.provider,
  env: src.env,
  intervalMinutes: Math.round(src.intervalSeconds / 60),
  graceHours: Math.round(src.gracePeriodSeconds / 3600),
  enabled: src.enabled,
  region_id: src.config.region_id as string | undefined,
  region: src.config.region as string | undefined,
  access_key_id: src.config.access_key_id as string | undefined,
  secret_id: src.config.secret_id as string | undefined,
  endpoint: src.config.endpoint as string | undefined,
  field_map_text: Object.entries(
    (src.config.field_map as Record<string, string> | undefined) ?? {},
  )
    .map(([k, v]) => `${k}=${v}`)
    .join('\n'),
  url: src.config.url as string | undefined,
  username: src.config.username as string | undefined,
  insecure: src.config.insecure as boolean | undefined,
  plugin_config_text: isBuiltinProvider(src.provider)
    ? undefined
    : JSON.stringify(src.config ?? {}, null, 2),
});

/** 插件提供方的字段：配置（JSON 对象，结构由插件定义）+ 凭据 */
const PluginProviderFields: React.FC<{ editing?: boolean }> = ({ editing }) => {
  const t = useT();
  const rules = useFormRules();
  const credentialLabel = t('pages.cmdb.sync.form.pluginCredential');
  return (
    <>
      <ProFormTextArea
        name="plugin_config_text"
        label={t('pages.cmdb.sync.form.pluginConfig')}
        tooltip={t('pages.cmdb.sync.form.pluginConfig.tooltip')}
        colProps={{ span: 24 }}
        placeholder={'{\n  "region": "cn-north-4"\n}'}
        fieldProps={{ rows: 6, style: { fontFamily: 'monospace' } }}
        rules={[
          {
            validator: (_: unknown, value?: string) => {
              if (new Blob([value ?? '']).size > PLUGIN_CONFIG_MAX_BYTES) {
                return Promise.reject(
                  new Error(t('pages.cmdb.sync.form.pluginConfig.tooLarge')),
                );
              }
              return parsePluginConfig(value)
                ? Promise.resolve()
                : Promise.reject(
                    new Error(t('pages.cmdb.sync.form.pluginConfig.rule')),
                  );
            },
          },
        ]}
      />
      <ProFormText.Password
        name="credential"
        label={credentialLabel}
        colProps={HALF}
        tooltip={t('pages.cmdb.sync.form.pluginCredential.tooltip')}
        placeholder={
          editing ? t('pages.cmdb.sync.form.credential.editPlaceholder') : ''
        }
        // 新凭据而不是登录密码：不让浏览器自动填充
        fieldProps={{ autoComplete: 'new-password' }}
        rules={[
          {
            required: !editing,
            message: t('common.validation.required', {
              label: credentialLabel,
            }),
          },
          rules.lengthRange(1, 512),
        ]}
      />
    </>
  );
};

/** 提供方配置字段（新建/编辑共用）；editing 时凭据可选 */
export const ProviderFields: React.FC<{
  provider: string;
  editing?: boolean;
}> = ({ provider, editing }) =>
  isBuiltinProvider(provider) ? (
    <BuiltinProviderFields provider={provider} editing={editing} />
  ) : (
    <PluginProviderFields editing={editing} />
  );

/** 内置提供方的配置字段 */
const BuiltinProviderFields: React.FC<{
  provider: CmdbProvider;
  editing?: boolean;
}> = ({ provider, editing }) => {
  const t = useT();
  const rules = useFormRules();
  const credentialLabel = t(
    provider === 'aliyun' || provider === 'aws'
      ? 'pages.cmdb.sync.form.accessKeySecret'
      : provider === 'tencent'
        ? 'pages.cmdb.sync.form.secretKey'
        : 'pages.cmdb.sync.form.password',
  );
  return (
    <>
      {provider === 'tencent' || provider === 'aws' ? (
        <>
          <ProFormText
            name="region"
            label={t('pages.cmdb.sync.form.regionId')}
            colProps={HALF}
            placeholder={provider === 'aws' ? 'us-east-1' : 'ap-guangzhou'}
            rules={[
              rules.required(t('pages.cmdb.sync.form.regionId')),
              rules.max(64),
            ]}
          />
          <ProFormText
            name="endpoint"
            label={t('pages.cmdb.sync.form.endpoint')}
            colProps={HALF}
            tooltip={t('pages.cmdb.sync.form.endpoint.tooltip')}
            rules={[rules.max(512)]}
          />
          <ProFormText
            name={provider === 'aws' ? 'access_key_id' : 'secret_id'}
            label={provider === 'aws' ? 'Access Key ID' : 'SecretId'}
            colProps={HALF}
            rules={[
              rules.required(provider === 'aws' ? 'Access Key ID' : 'SecretId'),
              rules.max(128),
            ]}
          />
        </>
      ) : provider === 'aliyun' ? (
        <>
          <ProFormText
            name="region_id"
            label={t('pages.cmdb.sync.form.regionId')}
            colProps={HALF}
            placeholder="cn-hangzhou"
            rules={[
              rules.required(t('pages.cmdb.sync.form.regionId')),
              rules.max(64),
            ]}
          />
          <ProFormText
            name="endpoint"
            label={t('pages.cmdb.sync.form.endpoint')}
            colProps={HALF}
            placeholder="https://ecs.aliyuncs.com"
            tooltip={t('pages.cmdb.sync.form.endpoint.tooltip')}
            rules={[rules.max(512)]}
          />
          <ProFormText
            name="access_key_id"
            label="AccessKey ID"
            colProps={HALF}
            rules={[rules.required('AccessKey ID'), rules.max(128)]}
          />
        </>
      ) : (
        <>
          <ProFormText
            name="url"
            label={t('pages.cmdb.sync.form.vcenterUrl')}
            colProps={HALF}
            placeholder="https://vcenter.example.com/sdk"
            rules={[
              rules.required(t('pages.cmdb.sync.form.vcenterUrl')),
              rules.max(512),
            ]}
          />
          <ProFormText
            name="username"
            label={t('pages.cmdb.sync.form.username')}
            colProps={HALF}
            placeholder="administrator@vsphere.local"
            rules={[
              rules.required(t('pages.cmdb.sync.form.username')),
              rules.max(128),
            ]}
          />
          <ProFormSwitch
            name="insecure"
            label={t('pages.cmdb.sync.form.insecure')}
            tooltip={t('pages.cmdb.sync.form.insecure.tooltip')}
            colProps={HALF}
          />
        </>
      )}
      <ProFormText.Password
        name="credential"
        label={credentialLabel}
        colProps={HALF}
        placeholder={
          editing ? t('pages.cmdb.sync.form.credential.editPlaceholder') : ''
        }
        // 新凭据而不是登录密码：不让浏览器自动填充
        fieldProps={{ autoComplete: 'new-password' }}
        rules={[
          {
            required: !editing,
            message: t('common.validation.required', {
              label: credentialLabel,
            }),
          },
          rules.lengthRange(1, 512),
        ]}
      />
      <ProFormTextArea
        name="field_map_text"
        label={t('pages.cmdb.sync.form.fieldMap')}
        tooltip={t('pages.cmdb.sync.form.fieldMap.tooltip')}
        placeholder={'cpu_cores=cpu\nprimary_ip=ip'}
        fieldProps={{ rows: 2 }}
      />
    </>
  );
};

/** 公共字段：环境 / 周期 / 宽限期 / 启用 */
export const CommonFields: React.FC = () => {
  const t = useT();
  const rules = useFormRules();
  return (
    <>
      <ProFormText
        name="env"
        label={t('pages.cmdb.sync.form.env')}
        colProps={HALF}
        placeholder={t('common.optional')}
        tooltip={t('pages.cmdb.sync.form.env.tooltip')}
        rules={[rules.max(32)]}
      />
      <ProFormDigit
        name="intervalMinutes"
        label={t('pages.cmdb.sync.form.interval')}
        colProps={HALF}
        min={5}
        max={10080}
        fieldProps={{ precision: 0 }}
        rules={[rules.required(t('pages.cmdb.sync.form.interval'))]}
      />
      <ProFormDigit
        name="graceHours"
        label={t('pages.cmdb.sync.form.grace')}
        colProps={HALF}
        min={0}
        max={720}
        fieldProps={{ precision: 0 }}
        tooltip={t('pages.cmdb.sync.form.grace.tooltip')}
        rules={[rules.required(t('pages.cmdb.sync.form.grace'))]}
      />
      <ProFormSwitch
        name="enabled"
        label={t('common.column.enabled')}
        colProps={HALF}
      />
    </>
  );
};
