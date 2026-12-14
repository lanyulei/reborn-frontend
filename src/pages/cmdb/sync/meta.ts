/** 资源同步的枚举元数据（提供方 / 运行状态）与插件配置解析。 */
import {
  CMDB_BUILTIN_PROVIDERS,
  type CmdbProvider,
  type CmdbRunStatus,
} from '@/services/cmdb/sync';
import type { EnumMeta } from '@/utils/i18n';

export const CMDB_PROVIDER_META: EnumMeta<CmdbProvider> = {
  aliyun: { textId: 'enum.cmdb.provider.aliyun', status: 'Processing' },
  tencent: { textId: 'enum.cmdb.provider.tencent', status: 'Processing' },
  huawei: { textId: 'enum.cmdb.provider.huawei', status: 'Processing' },
  baidu: { textId: 'enum.cmdb.provider.baidu', status: 'Processing' },
  volcengine: {
    textId: 'enum.cmdb.provider.volcengine',
    status: 'Processing',
  },
  ksyun: { textId: 'enum.cmdb.provider.ksyun', status: 'Processing' },
  ctyun: { textId: 'enum.cmdb.provider.ctyun', status: 'Processing' },
  ecloud: { textId: 'enum.cmdb.provider.ecloud', status: 'Processing' },
  aws: { textId: 'enum.cmdb.provider.aws', status: 'Warning' },
  vmware: { textId: 'enum.cmdb.provider.vmware', status: 'Default' },
  container: { textId: 'enum.cmdb.provider.container', status: 'Processing' },
  push: { textId: 'enum.cmdb.provider.push', status: 'Success' },
};
export const CMDB_PROVIDER_ORDER = CMDB_BUILTIN_PROVIDERS;

/** 插件提供方配置的字节上限（与后端 kit/cmdbcontract.PluginConfigMaxBytes 一致） */
export const PLUGIN_CONFIG_MAX_BYTES = 64 * 1024;

/** 插件提供方的配置文本 → 对象；不是 JSON 对象返回 undefined */
export const parsePluginConfig = (
  text?: string,
): Record<string, unknown> | undefined => {
  try {
    const value: unknown = JSON.parse(text?.trim() || '{}');
    return value !== null && typeof value === 'object' && !Array.isArray(value)
      ? (value as Record<string, unknown>)
      : undefined;
  } catch {
    return undefined;
  }
};

export const CMDB_RUN_STATUS_META: EnumMeta<CmdbRunStatus> = {
  never: { textId: 'enum.cmdb.runStatus.never', status: 'Default' },
  running: { textId: 'enum.cmdb.runStatus.running', status: 'Processing' },
  succeeded: { textId: 'enum.cmdb.runStatus.succeeded', status: 'Success' },
  failed: { textId: 'enum.cmdb.runStatus.failed', status: 'Error' },
};
