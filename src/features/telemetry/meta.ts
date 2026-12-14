/**
 * 日志与链路追踪域枚举元数据与表单上限：只保存结构与 i18n 键（文案在 locales/<lang>/telemetry.ts）。
 * 取值与后端 kit/telemetrycontract、core/api/telemetry/v1 的校验一致。
 */
import type {
  CollectLanguage,
  CollectMode,
  LogFilterOp,
  MaskMode,
  QueryAuditStatus,
  TelemetryAuthType,
  TelemetryHealthStatus,
  TelemetryKind,
  TelemetryQuerySignal,
  TelemetryScopeField,
  TelemetrySignal,
  TelemetryStdField,
} from '@/services/telemetry/typings';
import type { EnumMeta, ProBadgeStatus } from '@/utils/i18n';

export const SIGNAL_LOG = 1;
export const SIGNAL_TRACE = 2;
export const SIGNAL_LINK = 3;

export const SIGNAL_META: EnumMeta<TelemetrySignal> = {
  1: { textId: 'enum.telemetry.signal.1' },
  2: { textId: 'enum.telemetry.signal.2' },
  3: { textId: 'enum.telemetry.signal.3' },
};
/** 可查询的信号类型（关联规则、审计筛选） */
export const QUERY_SIGNAL_ORDER: readonly TelemetryQuerySignal[] = [1, 2];

export const KIND_META: Record<
  TelemetryKind,
  { textId: string; signal: TelemetrySignal }
> = {
  elasticsearch: { textId: 'enum.telemetry.kind.elasticsearch', signal: 1 },
  loki: { textId: 'enum.telemetry.kind.loki', signal: 1 },
  clickhouse: { textId: 'enum.telemetry.kind.clickhouse', signal: 1 },
  jaeger: { textId: 'enum.telemetry.kind.jaeger', signal: 2 },
  tempo: { textId: 'enum.telemetry.kind.tempo', signal: 2 },
  link: { textId: 'enum.telemetry.kind.link', signal: 3 },
};
export const KIND_ORDER: readonly TelemetryKind[] = [
  'elasticsearch',
  'loki',
  'clickhouse',
  'jaeger',
  'tempo',
  'link',
];

export const HEALTH_STATUS_META: EnumMeta<TelemetryHealthStatus> = {
  0: { textId: 'enum.telemetry.health.0', status: 'Default' },
  1: { textId: 'enum.telemetry.health.1', status: 'Success' },
  2: { textId: 'enum.telemetry.health.2', status: 'Error' },
};
/** 健康状态 → antd Badge 的 status */
export const HEALTH_BADGE: Record<
  TelemetryHealthStatus,
  'default' | 'success' | 'error'
> = { 0: 'default', 1: 'success', 2: 'error' };

export const AUTH_TYPE_META: EnumMeta<TelemetryAuthType> = {
  1: { textId: 'enum.telemetry.authType.1' },
  2: { textId: 'enum.telemetry.authType.2' },
  3: { textId: 'enum.telemetry.authType.3' },
};
export const AUTH_TYPE_ORDER: readonly TelemetryAuthType[] = [1, 2, 3];

/** 标准字段键，按展示顺序 */
export const STD_FIELDS: readonly TelemetryStdField[] = [
  'time',
  'level',
  'message',
  'service',
  'cluster',
  'namespace',
  'pod',
  'host',
  'trace_id',
];
export const STD_FIELD_META: Record<TelemetryStdField, { textId: string }> = {
  time: { textId: 'enum.telemetry.stdField.time' },
  level: { textId: 'enum.telemetry.stdField.level' },
  message: { textId: 'enum.telemetry.stdField.message' },
  service: { textId: 'enum.telemetry.stdField.service' },
  cluster: { textId: 'enum.telemetry.stdField.cluster' },
  namespace: { textId: 'enum.telemetry.stdField.namespace' },
  pod: { textId: 'enum.telemetry.stdField.pod' },
  host: { textId: 'enum.telemetry.stdField.host' },
  trace_id: { textId: 'enum.telemetry.stdField.trace_id' },
};

/** 可用于数据范围条件的标准字段 */
export const SCOPE_FIELDS: readonly TelemetryScopeField[] = [
  'cluster',
  'namespace',
  'service',
  'host',
  'pod',
];

export const FILTER_OP_ORDER: readonly LogFilterOp[] = [
  'eq',
  'ne',
  'in',
  'not_in',
  'contains',
  'not_contains',
  'regex',
  'not_regex',
  'exists',
  'not_exists',
];
export const FILTER_OP_META: Record<LogFilterOp, { textId: string }> = {
  eq: { textId: 'enum.telemetry.filterOp.eq' },
  ne: { textId: 'enum.telemetry.filterOp.ne' },
  in: { textId: 'enum.telemetry.filterOp.in' },
  not_in: { textId: 'enum.telemetry.filterOp.not_in' },
  contains: { textId: 'enum.telemetry.filterOp.contains' },
  not_contains: { textId: 'enum.telemetry.filterOp.not_contains' },
  regex: { textId: 'enum.telemetry.filterOp.regex' },
  not_regex: { textId: 'enum.telemetry.filterOp.not_regex' },
  exists: { textId: 'enum.telemetry.filterOp.exists' },
  not_exists: { textId: 'enum.telemetry.filterOp.not_exists' },
};

export const MASK_MODE_META: EnumMeta<MaskMode> = {
  1: { textId: 'enum.telemetry.maskMode.1' },
  2: { textId: 'enum.telemetry.maskMode.2' },
};
export const MASK_MODE_ORDER: readonly MaskMode[] = [1, 2];

export const AUDIT_STATUS_META: EnumMeta<QueryAuditStatus> = {
  1: { textId: 'enum.telemetry.auditStatus.1', status: 'Success' },
  2: { textId: 'enum.telemetry.auditStatus.2', status: 'Error' },
  3: { textId: 'enum.telemetry.auditStatus.3', status: 'Warning' },
};
export const AUDIT_STATUS_BADGE: Record<QueryAuditStatus, ProBadgeStatus> = {
  1: 'Success',
  2: 'Error',
  3: 'Warning',
};

/** 审计里的操作（op） */
export const AUDIT_OPS = [
  'log.search',
  'log.histogram',
  'log.fields',
  'log.field_values',
  'log.context',
  'trace.search',
  'trace.get',
  'trace.services',
  'trace.operations',
] as const;
export const AUDIT_OP_META: Record<string, { textId: string }> =
  Object.fromEntries(
    AUDIT_OPS.map((op) => [op, { textId: `enum.telemetry.auditOp.${op}` }]),
  );

export const COLLECT_MODE_ORDER: readonly CollectMode[] = [
  'otel_operator',
  'ebpf',
];
export const COLLECT_MODE_META: Record<CollectMode, { textId: string }> = {
  otel_operator: { textId: 'enum.telemetry.collectMode.otel_operator' },
  ebpf: { textId: 'enum.telemetry.collectMode.ebpf' },
};
export const COLLECT_LANGUAGES: readonly CollectLanguage[] = [
  'java',
  'python',
  'nodejs',
  'dotnet',
];

/** 字段名（标准字段映射、原始字段名、脱敏作用字段）：与后端校验一致 */
export const FIELD_NAME_REGEX = /^[A-Za-z_@][A-Za-z0-9_.@/-]{0,127}$/;
/** 上下文键（关联规则的匹配键、字段对应的键、跳转地址的 ctx.<key>） */
export const CTX_KEY_REGEX = /^[a-z][a-z0-9_]{0,31}$/;
/** 链路 ID：1-64 位十六进制 */
export const TRACE_ID_REGEX = /^[0-9a-fA-F]{1,64}$/;
/** 数据源地址与外链模板的形态：http(s) 开头、不含空白（与 proto 的 pattern 一致） */
export const URL_REGEX = /^https?:\/\/[^\s]+$/;
/** HTTP 头名（RFC 7230 token 字符集，与后端一致） */
export const HEADER_NAME_REGEX = /^[A-Za-z0-9!#$%&'*+.^_`|~-]+$/;
/**
 * 不允许自定义的请求头（小写；与后端 datasource_validate.go 的 forbiddenHeaders 一致，17 个）：
 * 凭据类走认证方式，逐跳头与由客户端自己决定的头交给出站客户端。
 */
export const FORBIDDEN_HEADERS: ReadonlySet<string> = new Set([
  'authorization',
  'proxy-authorization',
  'cookie',
  'set-cookie',
  'host',
  'content-type',
  'content-length',
  'content-encoding',
  'accept-encoding',
  'connection',
  'keep-alive',
  'proxy-connection',
  'transfer-encoding',
  'te',
  'trailer',
  'upgrade',
  'expect',
]);

/** 查询审计一次检索的最大跨度（天），与后端 MaxAuditWindow 一致 */
export const AUDIT_MAX_WINDOW_DAYS = 92;

/** 表单上限（与后端 proto 校验一致） */
export const TELEMETRY_LIMITS = {
  nameMax: 64,
  descMax: 255,
  urlMax: 512,
  usernameMax: 128,
  secretMax: 4096,
  headerMax: 20,
  headerKeyMax: 64,
  headerValueMax: 1024,
  timeoutMs: { min: 1000, max: 30000, fallback: 10000 },
  envMax: 32,
  clusterMax: 63,
  tenantMax: 128,
  indexMax: 255,
  identMax: 64,
  urlTemplateMax: 2048,
  maxRangeHours: { max: 8760, fallback: 168 },
  pageSize: { max: 500, fallback: 100 },
  maxRows: { max: 100000, fallback: 10000 },
  concurrency: { max: 100, fallback: 10 },
  scopeCondMax: 5,
  scopeValueMax: 500,
  scopeValueLen: 253,
  linkMatchMax: 10,
  linkMatchValueMax: 50,
  linkFieldMapMax: 20,
  linkPriorityMax: 1000,
  linkContextMax: 20,
  maskRuleMax: 50,
  maskPatternMax: 512,
  maskKeepMax: 32,
  maskDatasourceMax: 100,
  maskFieldMax: 50,
  maskSampleMax: 8192,
} as const;
