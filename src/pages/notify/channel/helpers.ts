/** 通知渠道表单：表单值类型与提交体组装（headers 转换、按类型组装 config、限流、签名密钥） */
import {
  NOTIFY_CHANNEL_TYPE_META,
  NOTIFY_WEBHOOK_TIMEOUT_DEFAULT_S,
} from '@/constants';
import type {
  NotifyChannelType,
  TelecomChannelConfig,
  TelecomProvider,
  TelecomTemplateParam,
} from '@/services/notify/typings';

/** 模板变量的取值来源：前六种直接提交；payload / const 另带一段文字，提交时拼成 payload:<路径> / const:<文字> */
export const TELECOM_PLAIN_SOURCES = [
  'title',
  'subject',
  'body',
  'severity',
  'time',
  'count',
] as const;
export const TELECOM_SOURCE_KINDS = [
  ...TELECOM_PLAIN_SOURCES,
  'payload',
  'const',
] as const;
export type TelecomSourceKind = (typeof TELECOM_SOURCE_KINDS)[number];

/** 模板变量至多 16 个、取值至多 500 个字符（与后端 kit/notifycontract 一致） */
export const TELECOM_MAX_PARAMS = 16;
export const TELECOM_MAX_PARAM_LEN = 500;

/** 模板变量的一行表单值 */
export interface TelecomParamRow {
  name: string;
  sourceKind: TelecomSourceKind;
  /** 载荷字段的点分路径（sourceKind=payload）或固定文字（sourceKind=const） */
  sourceValue?: string;
  maxLen?: number;
}

/** 接口里的 source → 表单的两段；认不出的写法按固定文字回显，不丢内容 */
export const splitTelecomSource = (
  source: string,
): Pick<TelecomParamRow, 'sourceKind' | 'sourceValue'> => {
  if ((TELECOM_PLAIN_SOURCES as readonly string[]).includes(source)) {
    return { sourceKind: source as TelecomSourceKind };
  }
  if (source.startsWith('payload:')) {
    return { sourceKind: 'payload', sourceValue: source.slice(8) };
  }
  return {
    sourceKind: 'const',
    sourceValue: source.startsWith('const:') ? source.slice(6) : source,
  };
};

/** 表单的两段 → 接口里的 source */
export const joinTelecomSource = (row: TelecomParamRow): string => {
  if (row.sourceKind === 'payload') {
    return `payload:${(row.sourceValue ?? '').trim()}`;
  }
  if (row.sourceKind === 'const') return `const:${row.sourceValue ?? ''}`;
  return row.sourceKind;
};

/** 回调令牌的格式：24-128 位字母、数字、- _（与后端 ValidateCallbackToken 一致） */
export const TELECOM_CALLBACK_TOKEN_REGEX = /^[A-Za-z0-9_-]{24,128}$/;

/** 生成 32 位 URL 安全的随机回调令牌（24 个随机字节的 base64url） */
export const generateCallbackToken = (): string => {
  const bytes = crypto.getRandomValues(new Uint8Array(24));
  return btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
};

/** 是否语音渠道（短信、语音共用 telecom 配置，语音多出外呼与回调相关的项） */
export const isVoiceChannel = (type?: NotifyChannelType) =>
  type === 'NOTIFY_CHANNEL_TYPE_VOICE';

/** 渠道表单值（扁平结构，按 type 取对应分支字段；int64 限流以 number 承接、提交转字符串） */
export interface ChannelFormValues {
  /** 业务（仅创建；留空 = default，受限用户必选） */
  bizId?: string;
  name: string;
  type: NotifyChannelType;
  enabled?: boolean;
  secret?: string;
  /** 机器人签名密钥（钉钉/飞书）；语音渠道里是供应商回调令牌；编辑留空 = 保留 */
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
  // telecom（type=SMS/VOICE）；数值项留空 = 不提交，由后端补缺省值
  /** 供应商（创建后不可改） */
  tcProvider?: TelecomProvider;
  tcAccessKeyId?: string;
  tcRegion?: string;
  tcAppId?: string;
  tcSignName?: string;
  tcTemplateCode?: string;
  tcParams?: TelecomParamRow[];
  tcCountryCode?: string;
  tcDailyLimit?: number;
  tcRecipientIntervalS?: number;
  tcRecipientHourlyLimit?: number;
  // 仅语音
  tcShowNumber?: string;
  tcPlayTimes?: number;
  tcAckKey?: string;
  tcRedial?: number;
  tcRedialIntervalS?: number;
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

/** 短信 / 语音配置：不属于当前类型 / 供应商的项一律不带（后端会拒绝多余的项） */
const buildTelecomConfig = (
  values: ChannelFormValues,
): TelecomChannelConfig => {
  const voice = isVoiceChannel(values.type);
  const tencent = values.tcProvider === 'tencent';
  const region = values.tcRegion?.trim();
  const countryCode = values.tcCountryCode?.trim();
  const showNumber = values.tcShowNumber?.trim();
  const redial = voice ? (values.tcRedial ?? 0) : 0;
  const params: TelecomTemplateParam[] = (values.tcParams ?? []).map((row) => ({
    name: row.name,
    source: joinTelecomSource(row),
    ...(row.maxLen ? { maxLen: row.maxLen } : {}),
  }));
  return {
    provider: values.tcProvider ?? 'aliyun',
    accessKeyId: values.tcAccessKeyId?.trim() ?? '',
    ...(region && { region }),
    ...(tencent && { appId: values.tcAppId?.trim() ?? '' }),
    ...(!voice && { signName: values.tcSignName?.trim() ?? '' }),
    templateCode: values.tcTemplateCode?.trim() ?? '',
    params,
    ...(countryCode && { countryCode }),
    ...(voice && !tencent && showNumber && { showNumber }),
    ...(voice &&
      values.tcPlayTimes != null && { playTimes: values.tcPlayTimes }),
    ...(voice && values.tcAckKey && { ackKey: values.tcAckKey }),
    ...(voice && { redial }),
    // 没开重拨时不能带间隔
    ...(redial > 0 &&
      values.tcRedialIntervalS != null && {
        redialIntervalS: values.tcRedialIntervalS,
      }),
    ...(values.tcDailyLimit != null && { dailyLimit: values.tcDailyLimit }),
    ...(values.tcRecipientIntervalS != null && {
      recipientIntervalS: values.tcRecipientIntervalS,
    }),
    ...(values.tcRecipientHourlyLimit != null && {
      recipientHourlyLimit: values.tcRecipientHourlyLimit,
    }),
  };
};

/** 编辑回显：接口里的短信 / 语音配置 → 表单值 */
export const telecomConfigToForm = (
  config: TelecomChannelConfig,
): Partial<ChannelFormValues> => ({
  tcProvider: config.provider,
  tcAccessKeyId: config.accessKeyId,
  tcRegion: config.region,
  tcAppId: config.appId,
  tcSignName: config.signName,
  tcTemplateCode: config.templateCode,
  tcParams: (config.params ?? []).map((param) => ({
    name: param.name,
    ...splitTelecomSource(param.source),
    maxLen: param.maxLen || undefined,
  })),
  tcCountryCode: config.countryCode,
  tcDailyLimit: config.dailyLimit,
  tcRecipientIntervalS: config.recipientIntervalS,
  tcRecipientHourlyLimit: config.recipientHourlyLimit,
  tcShowNumber: config.showNumber,
  tcPlayTimes: config.playTimes,
  tcAckKey: config.ackKey || undefined,
  tcRedial: config.redial ?? 0,
  tcRedialIntervalS: config.redial ? config.redialIntervalS : undefined,
});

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
  if (kind === 'telecom') return { telecom: buildTelecomConfig(values) };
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
 * 签名密钥提交语义（钉钉/飞书的签名密钥、语音渠道的回调令牌）：创建仅在填写时携带；编辑时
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
