/** 通知渠道表单：表单值类型与提交体组装（headers 转换、按类型组装 config、限流、签名密钥） */
import {
  NOTIFY_CHANNEL_TYPE_META,
  NOTIFY_WEBHOOK_TIMEOUT_DEFAULT_S,
} from '@/constants';
import type { NotifyChannelType } from '@/services/notify/typings';

/** 渠道表单值（扁平结构，按 type 取对应分支字段；int64 限流以 number 承接、提交转字符串） */
export interface ChannelFormValues {
  /** 业务（仅创建；留空 = default，受限用户必选） */
  bizId?: string;
  name: string;
  type: NotifyChannelType;
  enabled?: boolean;
  secret?: string;
  /** 机器人签名密钥（钉钉/飞书）；编辑留空 = 保留 */
  signSecret?: string;
  /** 编辑态：清除签名密钥（停用加签），优先于 signSecret 输入 */
  clearSignSecret?: boolean;
  /** 令牌桶：每秒补充令牌速率，0 = 不限 */
  qps?: number;
  /** 令牌桶：容量（突发上限），0 = 不限 */
  burst?: number;
  /** 每分钟配额（qps=0 时生效），0 = 按渠道类型缺省 */
  perMinute?: number;
  // email（type=EMAIL）
  host?: string;
  port?: number;
  username?: string;
  fromAddr?: string;
  starttls?: boolean;
  // webhook（type=WEBHOOK）
  url?: string;
  headers?: { headerKey: string; headerValue: string }[];
  timeoutS?: number;
  // robot（type=DINGTALK/WECOM/FEISHU）
  atMobiles?: string[];
  /** 卡片消息（模板 format=card）跳转链接，须 https */
  cardUrl?: string;
  /** 卡片按钮文字（须同时配置 cardUrl） */
  cardButton?: string;
  // plugin（type=PLUGIN）
  /** 插件名（创建后不可改） */
  pluginName?: string;
  /** 插件自己定义的配置：JSON 对象文本 */
  pluginConfigText?: string;
}

/** 插件渠道配置的字节上限（与后端 kit/notifycontract.PluginChannelConfigMaxBytes 一致） */
export const PLUGIN_CONFIG_MAX_BYTES = 64 * 1024;

/** 插件渠道的配置文本 → 对象；留空按空对象；不是 JSON 对象返回 undefined */
export const parsePluginChannelConfig = (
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

/** 表单 headers 键值对列表 → API map（过滤未填名称的行） */
const headersListToMap = (
  list?: ChannelFormValues['headers'],
): Record<string, string> | undefined => {
  if (!list?.length) return undefined;
  const map: Record<string, string> = {};
  for (const item of list) {
    if (item?.headerKey) map[item.headerKey] = item.headerValue ?? '';
  }
  return Object.keys(map).length ? map : undefined;
};

/** API map → 表单键值对列表（编辑回显） */
export const headersMapToList = (map?: Record<string, string>) =>
  map
    ? Object.entries(map).map(([headerKey, headerValue]) => ({
        headerKey,
        headerValue,
      }))
    : undefined;

/** 按类型组装 config 字段（恰好一种，整体替换语义；可选子字段不落空值） */
export const buildChannelConfig = (values: ChannelFormValues) => {
  const { kind } = NOTIFY_CHANNEL_TYPE_META[values.type];
  if (kind === 'email') {
    return {
      email: {
        host: values.host ?? '',
        port: values.port ?? 0,
        username: values.username ?? '',
        fromAddr: values.fromAddr ?? '',
        starttls: values.starttls ?? false,
      },
    };
  }
  if (kind === 'webhook') {
    const headers = headersListToMap(values.headers);
    return {
      webhook: {
        url: values.url ?? '',
        // v1 仅支持 POST
        method: 'POST',
        ...(headers && { headers }),
        // 表单必填且带缺省值；兜底仍落缺省，与后端 biz.DefaultWebhookTimeoutS 一致
        timeoutS: values.timeoutS ?? NOTIFY_WEBHOOK_TIMEOUT_DEFAULT_S,
      },
    };
  }
  if (kind === 'plugin') {
    return {
      plugin: {
        plugin: values.pluginName ?? '',
        // 表单校验已保证是 JSON 对象
        config: parsePluginChannelConfig(values.pluginConfigText) ?? {},
      },
    };
  }
  const atMobiles = values.atMobiles?.filter(Boolean) ?? [];
  const cardUrl = values.cardUrl?.trim();
  const cardButton = values.cardButton?.trim();
  return {
    robot: {
      ...(atMobiles.length && { atMobiles }),
      ...(cardUrl && { cardUrl }),
      ...(cardUrl && cardButton && { cardButton }),
    },
  };
};

/** 限流参数（任一填写即携带；int64 转字符串，0 = 不限） */
export const buildRateLimit = (values: ChannelFormValues) =>
  values.qps != null || values.burst != null || values.perMinute != null
    ? {
        rateLimit: {
          qps: String(values.qps ?? 0),
          burst: String(values.burst ?? 0),
          perMinute: String(values.perMinute ?? 0),
        },
      }
    : {};

/**
 * 签名密钥提交语义（仅钉钉/飞书）：创建仅在填写时携带；编辑时
 * 清除开关 → 空串（停用加签）、填写 → 轮换、留空 → 不传（保留）。
 */
export const buildSignSecret = (
  values: ChannelFormValues,
  editing: boolean,
) => {
  if (!NOTIFY_CHANNEL_TYPE_META[values.type].signSecretSupported) return {};
  if (editing && values.clearSignSecret) return { signSecret: '' };
  return values.signSecret ? { signSecret: values.signSecret } : {};
};
