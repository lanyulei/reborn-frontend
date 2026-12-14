/** 采集源表单：表单值与提供方配置的互转、提供方配置字段、公共字段（新建 / 编辑共用）。 */
import {
  ProFormDigit,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { Alert, Col } from 'antd';
import type React from 'react';
import { HALF } from '@/constants/layout';
import { listAllModels } from '@/services/cmdb/model';
import {
  type CmdbProvider,
  isBuiltinProvider,
  type SyncSource,
} from '@/services/cmdb/sync';
import { listClusterOptions } from '@/services/k8s/cluster';
import { useFormRules, useT } from '@/utils/i18n';
import { EnvFormItem } from '../components/EnvSelect';
import { PLUGIN_CONFIG_MAX_BYTES, parsePluginConfig } from './meta';

/** 一个采集源最多配置的地域数、地域标识的格式与长度（与 kit/cmdbcontract 一致） */
const MAX_REGIONS = 32;
const REGION_MAX_LENGTH = 64;
const REGION_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
/** 通用配置的云厂商的地域格式：多允许大写字母（移动云的资源池 ID 是大写的） */
const CLOUD_REGION_PATTERN = /^[A-Za-z0-9]+(-[A-Za-z0-9]+)*$/;

/** 配置结构沿用至今的三朵云（各有自己的键名，单地域时写单地域键） */
type LegacyCloud = 'aliyun' | 'tencent' | 'aws';
/** 共用一种配置结构的云厂商（地域一律写 regions，账号标识是 access_key_id） */
const GENERIC_CLOUDS = [
  'huawei',
  'baidu',
  'volcengine',
  'ksyun',
  'ctyun',
  'ecloud',
] as const;
type GenericCloud = (typeof GENERIC_CLOUDS)[number];
/** 云厂商提供方（采集源上可以选地域与要采集的资源类型） */
type CloudProvider = LegacyCloud | GenericCloud;

const isGenericCloud = (provider: string): provider is GenericCloud =>
  (GENERIC_CLOUDS as readonly string[]).includes(provider);
const isCloudProvider = (provider: string): provider is CloudProvider =>
  provider === 'aliyun' ||
  provider === 'tencent' ||
  provider === 'aws' ||
  isGenericCloud(provider);

/** 地域填的是资源池 ID 的厂商（没有通行的地域代码） */
const POOL_REGION_PROVIDERS: readonly string[] = ['ctyun', 'ecloud'];

/**
 * 云采集源能采集的资源类型（平台的模型编码，与 kit/cmdbcontract 的 ProviderModels 一致，顺序即展示顺序）。
 * 同一类资源各家产品名不同，平台里一律按资源类型称呼；产品名只作为选项上的提示。
 */
export const CLOUD_RESOURCES = [
  'cloud_host',
  'cloud_database',
  'cloud_disk',
  'cloud_vpc',
  'cloud_subnet',
  'cloud_eip',
  'cloud_security_group',
] as const;
type CloudResource = (typeof CLOUD_RESOURCES)[number];

/** 不配置时采集的资源类型（沿用至今的行为：只采云主机） */
const DEFAULT_RESOURCES: readonly string[] = ['cloud_host'];

/** 各家对应的产品名（专有名词，不翻译） */
const RESOURCE_PRODUCTS: Record<
  CloudProvider,
  Partial<Record<CloudResource, string>>
> = {
  aliyun: {
    cloud_host: 'ECS',
    cloud_database: 'RDS',
    cloud_disk: 'ECS Disk',
    cloud_vpc: 'VPC',
    cloud_subnet: 'vSwitch',
    cloud_eip: 'EIP',
    cloud_security_group: 'Security Group',
  },
  tencent: {
    cloud_host: 'CVM',
    cloud_database: 'TencentDB for MySQL',
    cloud_disk: 'CBS',
    cloud_vpc: 'VPC',
    cloud_subnet: 'Subnet',
    cloud_eip: 'EIP',
    cloud_security_group: 'Security Group',
  },
  aws: {
    cloud_host: 'EC2',
    cloud_database: 'RDS',
    cloud_disk: 'EBS',
    cloud_vpc: 'VPC',
    cloud_subnet: 'Subnet',
    cloud_eip: 'Elastic IP',
    cloud_security_group: 'Security Group',
  },
  huawei: {
    cloud_host: 'ECS',
    cloud_database: 'RDS',
    cloud_disk: 'EVS',
    cloud_vpc: 'VPC',
    cloud_subnet: 'Subnet',
    cloud_eip: 'EIP',
    cloud_security_group: 'Security Group',
  },
  baidu: {
    cloud_host: 'BCC',
    cloud_database: 'RDS',
    cloud_disk: 'CDS',
    cloud_vpc: 'VPC',
    cloud_subnet: 'Subnet',
    cloud_eip: 'EIP',
    cloud_security_group: 'Security Group',
  },
  volcengine: {
    cloud_host: 'ECS',
    cloud_database: 'RDS for MySQL',
    cloud_disk: 'EBS',
    cloud_vpc: 'VPC',
    cloud_subnet: 'Subnet',
    cloud_eip: 'EIP',
    cloud_security_group: 'Security Group',
  },
  ksyun: {
    cloud_host: 'KEC',
    cloud_database: 'KRDS',
    cloud_disk: 'EBS',
    cloud_vpc: 'VPC',
    cloud_subnet: 'Subnet',
    cloud_eip: 'EIP',
    cloud_security_group: 'Security Group',
  },
  ctyun: {
    cloud_host: 'ECS',
    cloud_database: 'RDS for MySQL',
    cloud_disk: 'EBS',
    cloud_vpc: 'VPC',
    cloud_subnet: 'Subnet',
    cloud_eip: 'EIP',
    cloud_security_group: 'Security Group',
  },
  ecloud: {
    cloud_host: 'ECS',
    cloud_database: 'MySQL',
    cloud_disk: 'EBS',
    cloud_vpc: 'VPC',
    cloud_subnet: 'Subnet',
    cloud_eip: 'EIP',
    cloud_security_group: 'Security Group',
  },
};

/** 各云厂商的常用地域，只作下拉候选；不在其中的地域可以直接输入 */
const REGION_OPTIONS: Record<CloudProvider, string[]> = {
  aliyun: [
    'cn-hangzhou',
    'cn-shanghai',
    'cn-beijing',
    'cn-shenzhen',
    'cn-guangzhou',
    'cn-chengdu',
    'cn-qingdao',
    'cn-zhangjiakou',
    'cn-huhehaote',
    'cn-wulanchabu',
    'cn-hongkong',
    'ap-southeast-1',
    'ap-northeast-1',
    'us-west-1',
    'us-east-1',
    'eu-central-1',
  ],
  tencent: [
    'ap-guangzhou',
    'ap-shanghai',
    'ap-nanjing',
    'ap-beijing',
    'ap-chengdu',
    'ap-chongqing',
    'ap-hongkong',
    'ap-singapore',
    'ap-tokyo',
    'ap-seoul',
    'na-siliconvalley',
    'na-ashburn',
    'eu-frankfurt',
  ],
  aws: [
    'us-east-1',
    'us-east-2',
    'us-west-1',
    'us-west-2',
    'ap-southeast-1',
    'ap-southeast-2',
    'ap-northeast-1',
    'ap-northeast-2',
    'ap-south-1',
    'eu-west-1',
    'eu-central-1',
    'cn-north-1',
    'cn-northwest-1',
  ],
  huawei: [
    'cn-north-4',
    'cn-north-1',
    'cn-north-9',
    'cn-east-3',
    'cn-east-2',
    'cn-south-1',
    'cn-southwest-2',
    'ap-southeast-1',
    'ap-southeast-3',
  ],
  baidu: ['bj', 'gz', 'su', 'bd', 'fwh', 'hkg', 'cd', 'nj'],
  volcengine: [
    'cn-beijing',
    'cn-shanghai',
    'cn-guangzhou',
    'cn-hongkong',
    'ap-southeast-1',
  ],
  ksyun: [
    'cn-beijing-6',
    'cn-shanghai-2',
    'cn-guangzhou-1',
    'cn-northwest-1',
    'ap-singapore-1',
  ],
  // 天翼云、移动云的地域是资源池 ID，因账号而异，不给候选
  ctyun: [],
  ecloud: [],
};

/** 地域输入框的示例（没有候选的厂商给一个资源池 ID 的样子） */
const REGION_PLACEHOLDER: Partial<Record<CloudProvider, string>> = {
  ctyun: 'bb9fdb42056f11eda1610242ac110002',
  ecloud: 'CIDC-RP-25',
};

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
  /** 地域：一个或多个（保存时一个写成单地域键，多个写成 regions） */
  regions?: string[];
  /** 编辑时：原配置是不是 regions 写法（保存时保持原写法；不是表单项） */
  regionsAsList?: boolean;
  /** 要采集的资源类型（模型编码）；保存时只有云主机就不写（与不配置等价） */
  resources?: string[];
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
  // 推送型：登记会写入的资源类型
  push_models?: string[];
  // 容器平台：圈定的集群（空 = 全部已启用的集群）
  container_cluster_ids?: string[];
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

/**
 * 地域 → 配置键：只有一个地域时写成沿用至今的单地域键（配置内容与采集行为都和以前一样），
 * 多个时写成 regions；两者后端只接受其一。
 */
const regionConfig = (
  singleKey: 'region_id' | 'region',
  regions?: string[],
  keepList?: boolean,
): Record<string, unknown> => {
  const list = (regions ?? []).map((r) => r.trim()).filter(Boolean);
  // 原来就是 regions 写法的采集源（只剩一个地域也一样）保持原样：阿里云两种写法的缺省接入地址不同
  return list.length > 1 || (keepList && list.length === 1)
    ? { regions: list }
    : { [singleKey]: list[0] };
};

/**
 * 资源类型 → 配置键：只选了云主机时不写（与不配置等价，存量采集源的配置内容不变），否则按界面顺序写 resources。
 */
const resourceConfig = (
  provider: CloudProvider,
  resources?: string[],
): Record<string, unknown> => {
  const picked = new Set(resources ?? []);
  // 只保留该厂商能采集的：新建时切换过提供方的话，表单里可能留着上一个厂商的选项
  const list = CLOUD_RESOURCES.filter(
    (code) => picked.has(code) && RESOURCE_PRODUCTS[provider][code],
  );
  const isDefault =
    list.length === 0 ||
    (list.length === DEFAULT_RESOURCES.length &&
      list.every((code) => DEFAULT_RESOURCES.includes(code)));
  return isDefault ? {} : { resources: list };
};

/** 配置 → 要采集的资源类型（没有配置时是云主机）；只对云厂商有意义 */
export const configResources = (config?: Record<string, unknown>): string[] => {
  const list = config?.resources;
  return Array.isArray(list) && list.length > 0
    ? list.map(String)
    : [...DEFAULT_RESOURCES];
};

/** 配置 → 地域列表（多地域的 regions，或单地域键） */
export const configRegions = (config?: Record<string, unknown>): string[] => {
  const list = config?.regions;
  if (Array.isArray(list) && list.length > 0) return list.map(String);
  const single = config?.region_id ?? config?.region;
  return typeof single === 'string' && single ? [single] : [];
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
        ...regionConfig('region_id', values.regions, values.regionsAsList),
        ...resourceConfig(values.provider, values.resources),
        access_key_id: values.access_key_id,
        ...extra,
      };
    case 'tencent':
      return {
        ...regionConfig('region', values.regions, values.regionsAsList),
        ...resourceConfig(values.provider, values.resources),
        secret_id: values.secret_id,
        ...extra,
      };
    case 'aws':
      return {
        ...regionConfig('region', values.regions, values.regionsAsList),
        ...resourceConfig(values.provider, values.resources),
        access_key_id: values.access_key_id,
        ...extra,
      };
    case 'vmware':
      return {
        url: values.url,
        username: values.username,
        ...(values.insecure ? { insecure: true } : {}),
        ...(fieldMap ? { field_map: fieldMap } : {}),
      };
    case 'push':
      return { models: values.push_models ?? [] };
    case 'container':
      return values.container_cluster_ids?.length
        ? { cluster_ids: values.container_cluster_ids }
        : {};
    default:
      if (!isGenericCloud(values.provider)) return {};
      // 共用配置结构的云厂商：地域一律写 regions
      return {
        regions: (values.regions ?? []).map((r) => r.trim()).filter(Boolean),
        ...resourceConfig(values.provider, values.resources),
        access_key_id: values.access_key_id,
        ...extra,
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
  regions: configRegions(src.config),
  regionsAsList:
    Array.isArray(src.config.regions) && src.config.regions.length > 0,
  resources: configResources(src.config),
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
  push_models: Array.isArray(src.config.models)
    ? (src.config.models as string[])
    : undefined,
  container_cluster_ids: Array.isArray(src.config.cluster_ids)
    ? (src.config.cluster_ids as string[])
    : undefined,
});

/** 容器平台采集源的字段：圈定集群（空 = 全部已启用的集群）；没有凭据（数据来自本平台的容器管理） */
const ContainerProviderFields: React.FC = () => {
  const t = useT();
  return (
    <>
      <ProFormSelect
        name="container_cluster_ids"
        label={t('pages.cmdb.sync.form.containerClusters')}
        tooltip={t('pages.cmdb.sync.form.containerClusters.tooltip')}
        placeholder={t('pages.cmdb.sync.form.containerClusters.placeholder')}
        mode="multiple"
        colProps={{ span: 24 }}
        request={async () => {
          const result = await listClusterOptions({ silent: true });
          return (result.items ?? []).map((c) => ({
            label: c.displayName ? `${c.displayName} (${c.name})` : c.name,
            value: c.id,
          }));
        }}
      />
      <Col span={24}>
        <Alert
          type="info"
          showIcon
          title={t('pages.cmdb.sync.form.container.hint')}
        />
      </Col>
    </>
  );
};

/** 推送型采集源的字段：登记会写入的资源类型；没有凭据（推送方持有回调令牌） */
const PushProviderFields: React.FC = () => {
  const t = useT();
  const rules = useFormRules();
  return (
    <>
      <ProFormSelect
        name="push_models"
        label={t('pages.cmdb.sync.form.pushModels')}
        tooltip={t('pages.cmdb.sync.form.pushModels.tooltip')}
        mode="multiple"
        colProps={{ span: 24 }}
        request={async () => {
          const result = await listAllModels();
          return result.items.map((m) => ({
            label: `${m.name} (${m.code})`,
            value: m.code,
          }));
        }}
        rules={[rules.required(t('pages.cmdb.sync.form.pushModels'))]}
      />
      <Col span={24}>
        <Alert
          type="info"
          showIcon
          title={t('pages.cmdb.sync.form.push.hint')}
        />
      </Col>
    </>
  );
};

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
  provider === 'push' ? (
    <PushProviderFields />
  ) : provider === 'container' ? (
    <ContainerProviderFields />
  ) : isBuiltinProvider(provider) ? (
    <BuiltinProviderFields provider={provider} editing={editing} />
  ) : (
    <PluginProviderFields editing={editing} />
  );

/** 要采集的资源类型（云厂商）：按平台的资源类型选，选项上带该厂商对应的产品名 */
const ResourceField: React.FC<{ provider: CloudProvider }> = ({ provider }) => {
  const t = useT();
  const rules = useFormRules();
  return (
    <ProFormSelect
      name="resources"
      label={t('pages.cmdb.sync.form.resources')}
      mode="multiple"
      tooltip={t('pages.cmdb.sync.form.resources.tooltip')}
      // 只列该厂商能采集的类型
      options={CLOUD_RESOURCES.filter(
        (code) => RESOURCE_PRODUCTS[provider][code],
      ).map((code) => ({
        value: code,
        label: `${t(`pages.cmdb.sync.resource.${code}`)}（${RESOURCE_PRODUCTS[provider][code]}）`,
      }))}
      rules={[rules.required(t('pages.cmdb.sync.form.resources'))]}
    />
  );
};

/** 账号标识字段的名称（各家的叫法，专有名词不翻译） */
const accountLabel = (provider: CloudProvider): string =>
  provider === 'tencent'
    ? 'SecretId'
    : provider === 'aliyun'
      ? 'AccessKey ID'
      : 'Access Key ID';

/** 内置提供方的配置字段 */
const BuiltinProviderFields: React.FC<{
  provider: CmdbProvider;
  editing?: boolean;
}> = ({ provider, editing }) => {
  const t = useT();
  const rules = useFormRules();
  const credentialLabel = t(
    provider === 'aliyun' || provider === 'aws' || isGenericCloud(provider)
      ? 'pages.cmdb.sync.form.accessKeySecret'
      : provider === 'tencent'
        ? 'pages.cmdb.sync.form.secretKey'
        : 'pages.cmdb.sync.form.password',
  );
  return (
    <>
      {isCloudProvider(provider) ? (
        <>
          <ProFormSelect
            name="regions"
            label={t('pages.cmdb.sync.form.regionId')}
            colProps={HALF}
            mode="tags"
            tooltip={t(
              POOL_REGION_PROVIDERS.includes(provider)
                ? 'pages.cmdb.sync.form.regions.poolTooltip'
                : 'pages.cmdb.sync.form.regions.tooltip',
            )}
            placeholder={
              REGION_PLACEHOLDER[provider] ?? REGION_OPTIONS[provider][0]
            }
            options={REGION_OPTIONS[provider]}
            fieldProps={{
              maxCount: MAX_REGIONS,
              tokenSeparators: [',', ' '],
            }}
            rules={[
              rules.required(t('pages.cmdb.sync.form.regionId')),
              {
                validator: (_: unknown, value?: string[]) => {
                  const generic = isGenericCloud(provider);
                  const pattern = generic
                    ? CLOUD_REGION_PATTERN
                    : REGION_PATTERN;
                  return (value ?? []).every(
                    (r) => r.length <= REGION_MAX_LENGTH && pattern.test(r),
                  )
                    ? Promise.resolve()
                    : Promise.reject(
                        new Error(
                          t(
                            generic
                              ? 'pages.cmdb.sync.form.regions.cloudRule'
                              : 'pages.cmdb.sync.form.regions.rule',
                          ),
                        ),
                      );
                },
              },
            ]}
          />
          <ProFormText
            name="endpoint"
            label={t('pages.cmdb.sync.form.endpoint')}
            colProps={HALF}
            tooltip={t('pages.cmdb.sync.form.endpoint.tooltip')}
            dependencies={['regions']}
            rules={[
              rules.max(512),
              ({ getFieldValue }) => ({
                // 百度智能云的接口不带地域参数：自定义接入地址下分不出地域，只能配一个（与后端一致）
                validator: (_: unknown, value?: string) =>
                  provider === 'baidu' &&
                  value &&
                  ((getFieldValue('regions') as string[] | undefined) ?? [])
                    .length > 1
                    ? Promise.reject(
                        new Error(
                          t('pages.cmdb.sync.form.endpoint.singleRegion'),
                        ),
                      )
                    : Promise.resolve(),
              }),
            ]}
          />
          <ResourceField provider={provider} />
          <ProFormText
            name={provider === 'tencent' ? 'secret_id' : 'access_key_id'}
            label={accountLabel(provider)}
            colProps={HALF}
            rules={[rules.required(accountLabel(provider)), rules.max(128)]}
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
        placeholder={
          provider === 'vmware'
            ? 'cpu_cores=cpu\nvirtual_machine.vcpu=cpu'
            : 'cpu_cores=cpu\ncloud_database.instance_type=spec'
        }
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
      <EnvFormItem
        label={t('pages.cmdb.sync.form.env')}
        colProps={HALF}
        placeholder={t('common.optional')}
        tooltip={t('pages.cmdb.sync.form.env.tooltip')}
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
