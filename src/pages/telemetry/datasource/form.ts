/**
 * 数据源表单值 ↔ 接口的 spec。表单按分节平铺连接字段，其余（映射、限额、各类型专属项）与 spec 同构。
 * 凭据只写不读：密码 / 令牌留空即不携带（沿用已保存的）；请求头的值是掩码，留空的行把掩码原样传回。
 */
import { isKept, type KeyValue, recordToKv } from '@/components/KeyValueEditor';
import {
  FORBIDDEN_HEADERS,
  HEADER_NAME_REGEX,
  KIND_META,
  URL_REGEX,
} from '@/features/telemetry/meta';
import { HEADER_VALUE_MASK } from '@/services/telemetry/datasource';
import type {
  TelemetryAuthType,
  TelemetryClickhouseSpec,
  TelemetryConnection,
  TelemetryDatasourceSpec,
  TelemetryEsSpec,
  TelemetryKind,
  TelemetryLimits,
  TelemetryLinkSpec,
  TelemetryLokiSpec,
  TelemetryMapping,
  TelemetryTempoSpec,
} from '@/services/telemetry/typings';

export { FORBIDDEN_HEADERS, HEADER_NAME_REGEX, URL_REGEX };

/**
 * 后端地址的形态问题（与后端 checkBackendURL 一致）：http(s)、有主机、不带用户名密码、查询参数与 # 片段——
 * 地址原样落库并随详情返回，夹在里面的令牌就成了明文凭据。返回文案键；没有问题返回 undefined。
 * 不符合 URL_REGEX 的交给 pattern 规则提示，这里不重复。
 */
export const urlProblem = (url?: string): string | undefined => {
  const raw = (url ?? '').trim();
  if (!raw || !URL_REGEX.test(raw)) return undefined;
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    return 'pages.telemetry.datasource.form.url.rule';
  }
  if (!parsed.hostname) return 'pages.telemetry.datasource.form.url.rule';
  if (
    parsed.username ||
    parsed.password ||
    parsed.search ||
    raw.includes('?') ||
    parsed.hash ||
    raw.includes('#')
  ) {
    return 'pages.telemetry.datasource.form.url.noExtras';
  }
  return undefined;
};

/** 四段点分 IPv4 → 数值；不是 IPv4 返回 undefined */
const ipv4Of = (host: string): number | undefined => {
  const parts = host.split('.');
  if (parts.length !== 4) return undefined;
  const nums = parts.map((p) => (/^\d{1,3}$/.test(p) ? Number(p) : Number.NaN));
  if (nums.some((n) => Number.isNaN(n) || n > 255)) return undefined;
  return ((nums[0] << 24) | (nums[1] << 16) | (nums[2] << 8) | nums[3]) >>> 0;
};

const inRange = (ip: number, base: string, bits: number) => {
  const b = ipv4Of(base);
  if (b === undefined) return false;
  const mask = bits === 0 ? 0 : (0xffffffff << (32 - bits)) >>> 0;
  return (ip & mask) >>> 0 === (b & mask) >>> 0;
};

/**
 * 地址的主机是字面的本机 / 内网 / 链路本地 / 元数据地址（localhost、127.0.0.0/8、10.0.0.0/8、172.16.0.0/12、
 * 192.168.0.0/16、169.254.0.0/16、::1、fc00::/7、fe80::/10）。只做提前提示，不拦：能否访问由平台的出站访问策略决定，
 * 后端保存时按策略拒绝（TELEMETRY_DATASOURCE_ADDRESS_BLOCKED）。主机名解析出的地址在这里看不到。
 */
export const isLiteralPrivateHost = (url?: string): boolean => {
  let host: string;
  try {
    host = new URL((url ?? '').trim()).hostname.toLowerCase();
  } catch {
    return false;
  }
  if (!host) return false;
  if (host === 'localhost' || host.endsWith('.localhost')) return true;
  if (host.startsWith('[') && host.endsWith(']')) host = host.slice(1, -1);
  if (host.includes(':')) {
    return (
      host === '::1' ||
      host === '::' ||
      /^f[cd][0-9a-f]{2}:/.test(host) ||
      /^fe[89ab][0-9a-f]:/.test(host) ||
      host.startsWith('::ffff:')
    );
  }
  const ip = ipv4Of(host);
  if (ip === undefined) return false;
  return (
    inRange(ip, '127.0.0.0', 8) ||
    inRange(ip, '10.0.0.0', 8) ||
    inRange(ip, '172.16.0.0', 12) ||
    inRange(ip, '192.168.0.0', 16) ||
    inRange(ip, '169.254.0.0', 16) ||
    inRange(ip, '0.0.0.0', 8)
  );
};

export interface DatasourceFormValues {
  name: string;
  kind: TelemetryKind;
  env?: string;
  description?: string;
  enabled?: boolean;
  // 连接
  url?: string;
  authType?: TelemetryAuthType;
  username?: string;
  secret?: string;
  headers?: KeyValue[];
  timeoutMs?: number;
  tlsSkipVerify?: boolean;
  // 字段映射 / 限额 / 数据范围
  mapping?: TelemetryMapping;
  limits?: TelemetryLimits;
  k8sScope?: boolean;
  k8sCluster?: string;
  // 各类型专属
  es?: Partial<TelemetryEsSpec>;
  loki?: TelemetryLokiSpec;
  clickhouse?: Partial<TelemetryClickhouseSpec>;
  tempo?: TelemetryTempoSpec;
  link?: TelemetryLinkSpec;
}

/** 新建缺省值 */
export const CREATE_VALUES: DatasourceFormValues = {
  name: '',
  kind: 'elasticsearch',
  enabled: true,
  authType: 1,
  timeoutMs: 10000,
};

/** 与连接测试有关的表单项（测试前只校验它们：名称等未填也能先测连接） */
export const CONNECTION_FIELDS = [
  'kind',
  'url',
  'authType',
  'username',
  'secret',
  'headers',
  'timeoutMs',
  ['es', 'index'],
  ['es', 'flavor'],
  ['loki', 'parser'],
  ['loki', 'tenant'],
  ['clickhouse', 'database'],
  ['clickhouse', 'table'],
  ['clickhouse', 'schema'],
  ['clickhouse', 'attrsColumn'],
  ['clickhouse', 'resourceColumn'],
  ['tempo', 'tenant'],
  'mapping',
];

/** 地址的「协议 + 主机 + 端口」；不是合法地址时为 undefined */
export const originOf = (url?: string): string | undefined => {
  try {
    const parsed = new URL((url ?? '').trim());
    return `${parsed.protocol}//${parsed.host}`;
  } catch {
    return undefined;
  }
};

/** 已保存的请求头 → 表单行：值是掩码（不回显），留空并记下键名 = 沿用该键已保存的值 */
const headersToRows = (headers?: Record<string, string>): KeyValue[] =>
  recordToKv(headers).map((row) =>
    row.value === HEADER_VALUE_MASK
      ? { key: row.key, value: '', savedKey: row.key }
      : row,
  );

/** 表单行 → 请求头：沿用的行（键名未改、值留空）把掩码原样传回，其余传填写的值 */
const rowsToHeaders = (rows?: KeyValue[]): Record<string, string> =>
  Object.fromEntries(
    (rows ?? []).map((row) => [
      row.key.trim(),
      isKept(row) ? HEADER_VALUE_MASK : row.value,
    ]),
  );

/**
 * 不沿用已保存值的行（新增、改了键名、改了值）的值问题：留空会把请求头存成空值；等于掩码字面量
 * 会被后端当作「沿用」。返回对应的文案键，没有问题返回 undefined。
 */
export const headerValueProblem = (rows?: KeyValue[]): string | undefined => {
  const values = (rows ?? [])
    .filter((row) => !isKept(row))
    .map((row) => (row.value ?? '').trim());
  if (values.some((value) => value === '')) {
    return 'pages.telemetry.datasource.form.headers.valueRequired';
  }
  if (values.some((value) => value === HEADER_VALUE_MASK)) {
    return 'pages.telemetry.datasource.form.headers.maskLiteral';
  }
  return undefined;
};

const trimmed = (value?: string) => value?.trim() ?? '';

const trimMapping = (mapping?: TelemetryMapping): TelemetryMapping =>
  Object.fromEntries(
    Object.entries(mapping ?? {})
      .map(([key, value]) => [key, trimmed(value as string | undefined)])
      .filter(([, value]) => value !== ''),
  );

const buildConnection = (values: DatasourceFormValues): TelemetryConnection => {
  const authType = values.authType ?? 1;
  return {
    url: trimmed(values.url),
    authType,
    username: authType === 2 ? trimmed(values.username) : '',
    // 凭据留空即不携带（编辑 / 测试时沿用已保存的）
    ...(authType !== 1 && values.secret ? { secret: values.secret } : {}),
    headers: rowsToHeaders(values.headers),
    timeoutMs: values.timeoutMs,
    tlsSkipVerify: values.tlsSkipVerify ?? false,
  };
};

/** 表单值 → spec：只带当前类型用得到的部分（外链型没有连接、映射、限额与数据范围） */
export const buildSpec = (
  values: DatasourceFormValues,
): TelemetryDatasourceSpec => {
  const { kind } = values;
  const base: TelemetryDatasourceSpec = {
    name: trimmed(values.name),
    kind,
    env: trimmed(values.env),
    description: trimmed(values.description),
    enabled: values.enabled ?? false,
  };
  if (kind === 'link') {
    return {
      ...base,
      link: {
        logUrlTemplate: trimmed(values.link?.logUrlTemplate),
        traceUrlTemplate: trimmed(values.link?.traceUrlTemplate),
      },
    };
  }
  const isLog = KIND_META[kind].signal === 1;
  const limits = values.limits ?? {};
  return {
    ...base,
    connection: buildConnection(values),
    mapping: trimMapping(values.mapping),
    limits: {
      maxRangeHours: limits.maxRangeHours ?? 0,
      concurrency: limits.concurrency ?? 0,
      ...(isLog
        ? { pageSize: limits.pageSize ?? 0, maxRows: limits.maxRows ?? 0 }
        : {}),
    },
    k8sScope: values.k8sScope ?? false,
    k8sCluster: trimmed(values.k8sCluster),
    ...(kind === 'elasticsearch'
      ? {
          es: {
            index: trimmed(values.es?.index),
            flavor: values.es?.flavor || 'elasticsearch',
          },
        }
      : {}),
    ...(kind === 'loki'
      ? {
          loki: {
            parser: values.loki?.parser || 'none',
            tenant: trimmed(values.loki?.tenant),
          },
        }
      : {}),
    ...(kind === 'clickhouse'
      ? {
          clickhouse: {
            database: trimmed(values.clickhouse?.database),
            table: trimmed(values.clickhouse?.table),
            schema: values.clickhouse?.schema || 'otel',
            attrsColumn: trimmed(values.clickhouse?.attrsColumn),
            resourceColumn: trimmed(values.clickhouse?.resourceColumn),
          },
        }
      : {}),
    ...(kind === 'tempo'
      ? { tempo: { tenant: trimmed(values.tempo?.tenant) } }
      : {}),
  };
};

/** 已保存的 spec → 表单值；限额里的 0（未设置）显示为空，占位提示缺省值 */
export const specToValues = (
  spec: TelemetryDatasourceSpec,
): DatasourceFormValues => {
  const connection = spec.connection;
  const limits = spec.limits ?? {};
  return {
    name: spec.name,
    kind: spec.kind,
    env: spec.env,
    description: spec.description,
    enabled: spec.enabled ?? false,
    url: connection?.url,
    authType: connection?.authType ?? 1,
    username: connection?.username,
    headers: headersToRows(connection?.headers),
    timeoutMs: connection?.timeoutMs || 10000,
    tlsSkipVerify: connection?.tlsSkipVerify ?? false,
    mapping: spec.mapping,
    limits: {
      maxRangeHours: limits.maxRangeHours || undefined,
      pageSize: limits.pageSize || undefined,
      maxRows: limits.maxRows || undefined,
      concurrency: limits.concurrency || undefined,
    },
    k8sScope: spec.k8sScope ?? false,
    k8sCluster: spec.k8sCluster,
    es: spec.es,
    loki: spec.loki,
    clickhouse: spec.clickhouse,
    tempo: spec.tempo,
    link: spec.link,
  };
};
