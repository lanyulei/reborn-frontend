/**
 * 日志与链路追踪域的接口类型（后端 backend/core/api/telemetry/v1/*.proto 的 JSON 形态）。
 *
 * JSON 口径：字段 lowerCamelCase；int64 是十进制字符串（total、tsMs、count 等，按数值用时先 Number()；
 * 纳秒时间戳 tsNs / startNs / durationNs 超出安全整数，只能当字符串或 BigInt 用）；时间戳是 RFC3339 字符串；
 * 零值（0、false、空串、空列表）会被省略，所以响应里除标识与 spec 外的字段都按可缺失声明。
 * map 的键原样输出：LogRow.std 的键是标准字段键（含带下划线的 trace_id），不会转成驼峰。
 */

/** 信号类型：1=日志 2=链路 3=外链 */
export type TelemetrySignal = 1 | 2 | 3;
/** 可查询的信号类型（关联规则、保存的查询、审计） */
export type TelemetryQuerySignal = 1 | 2;
/** 数据源类型 */
export type TelemetryKind =
  | 'elasticsearch'
  | 'loki'
  | 'clickhouse'
  | 'jaeger'
  | 'tempo'
  | 'link';
/** 健康状态：0=未知 1=正常 2=异常 */
export type TelemetryHealthStatus = 0 | 1 | 2;
/** 认证方式：1=无 2=Basic 3=Bearer */
export type TelemetryAuthType = 1 | 2 | 3;
/** 标准字段键（过滤条件的 field、mappedFields、LogRow.std 的键） */
export type TelemetryStdField =
  | 'time'
  | 'level'
  | 'message'
  | 'service'
  | 'cluster'
  | 'namespace'
  | 'pod'
  | 'host'
  | 'trace_id';
/** 可用于数据范围条件的标准字段 */
export type TelemetryScopeField =
  | 'cluster'
  | 'namespace'
  | 'service'
  | 'host'
  | 'pod';

// ---------- 公共 ----------

/** 过滤条件的操作符 */
export type LogFilterOp =
  | 'eq'
  | 'ne'
  | 'in'
  | 'not_in'
  | 'contains'
  | 'not_contains'
  | 'regex'
  | 'not_regex'
  | 'exists'
  | 'not_exists';

/** 一个过滤条件：field 是标准字段键或后端原始字段名 */
export interface LogFilter {
  field: string;
  op: LogFilterOp;
  /** eq / ne / contains / regex 类恰一个，in / not_in 1-100 个，exists 类不带 */
  values?: string[];
}

/** 数据范围的一个条件：标准字段 field 的值在 values 之内 */
export interface ScopeCond {
  field: TelemetryScopeField;
  values: string[];
}

/** 一类数据源支持的能力（按类型固定），前端按它显隐入口 */
export interface TelemetryCapabilities {
  native?: boolean;
  histogram?: boolean;
  fields?: boolean;
  fieldValues?: boolean;
  context?: boolean;
  tail?: boolean;
  services?: boolean;
  operations?: boolean;
  tags?: boolean;
}

// ---------- 数据源 ----------

export interface TelemetryConnection {
  url: string;
  authType: TelemetryAuthType;
  username?: string;
  /** 只写不读：响应里恒不返回；编辑 / 测试时不传 = 沿用已保存的 */
  secret?: string;
  /** 请求头；响应里值恒为掩码（见 datasource.ts 的 HEADER_VALUE_MASK） */
  headers?: Record<string, string>;
  timeoutMs?: number;
  tlsSkipVerify?: boolean;
}

/** 标准字段 → 后端字段名；留空 = 未映射。注意 JSON 属性名是 traceId，标准字段键是 trace_id */
export interface TelemetryMapping {
  time?: string;
  level?: string;
  message?: string;
  service?: string;
  cluster?: string;
  namespace?: string;
  pod?: string;
  host?: string;
  traceId?: string;
}

/** 数据源的查询限额；不传（0）取缺省值 */
export interface TelemetryLimits {
  maxRangeHours?: number;
  pageSize?: number;
  maxRows?: number;
  concurrency?: number;
}

export type TelemetryEsFlavor = 'elasticsearch' | 'opensearch';
export interface TelemetryEsSpec {
  index: string;
  flavor?: TelemetryEsFlavor | '';
}

export type TelemetryLokiParser = 'none' | 'json' | 'logfmt';
export interface TelemetryLokiSpec {
  parser?: TelemetryLokiParser | '';
  tenant?: string;
}

export type TelemetryClickhouseSchema = 'otel' | 'custom';
export interface TelemetryClickhouseSpec {
  database: string;
  table: string;
  schema?: TelemetryClickhouseSchema | '';
  attrsColumn?: string;
  resourceColumn?: string;
}

export interface TelemetryTempoSpec {
  tenant?: string;
}

export interface TelemetryLinkSpec {
  logUrlTemplate?: string;
  traceUrlTemplate?: string;
}

/** 数据源的可编辑内容（新建与编辑共用） */
export interface TelemetryDatasourceSpec {
  name: string;
  kind: TelemetryKind;
  /** 外链型数据源不需要 */
  connection?: TelemetryConnection;
  mapping?: TelemetryMapping;
  limits?: TelemetryLimits;
  k8sScope?: boolean;
  k8sCluster?: string;
  env?: string;
  description?: string;
  enabled?: boolean;
  es?: TelemetryEsSpec;
  loki?: TelemetryLokiSpec;
  clickhouse?: TelemetryClickhouseSpec;
  tempo?: TelemetryTempoSpec;
  link?: TelemetryLinkSpec;
}

export interface TelemetryDatasource {
  id: string;
  spec: TelemetryDatasourceSpec;
  signal?: TelemetrySignal;
  hasSecret?: boolean;
  healthStatus?: TelemetryHealthStatus;
  healthError?: string;
  healthLatencyMs?: number;
  healthTime?: string;
  capabilities?: TelemetryCapabilities;
  version?: number;
  createTime?: string;
  updateTime?: string;
  updateUserId?: string;
  updateUserName?: string;
}

/** 测试连接的结果：连接失败不报错，原因在 error 里 */
export interface TelemetryDatasourceTestResult {
  ok?: boolean;
  latencyMs?: number;
  error?: string;
}

/** 数据源下拉选项：只含已启用、且调用者在其上有数据范围的数据源 */
export interface TelemetryDatasourceOption {
  id: string;
  name: string;
  signal?: TelemetrySignal;
  kind: TelemetryKind;
  env?: string;
  capabilities?: TelemetryCapabilities;
  healthStatus?: TelemetryHealthStatus;
  /** 生效的查询限额（已填缺省值） */
  limits?: TelemetryLimits;
  /** 已映射的标准字段键 */
  mappedFields?: TelemetryStdField[];
}

/** 数据源名称清单的一项：全部未删除的数据源（含停用的），不含地址、认证与健康信息 */
export interface TelemetryDatasourceName {
  id: string;
  name: string;
  signal?: TelemetrySignal;
  kind: TelemetryKind;
  enabled?: boolean;
}

// ---------- 日志 ----------

export interface LogRow {
  /** 行标识，同一查询内唯一 */
  id: string;
  /** 时间戳，Unix 纳秒的十进制字符串 */
  tsNs: string;
  level?: string;
  message?: string;
  /** 标准字段键 → 值（只含该数据源映射过且该行有值的键） */
  std?: Record<string, string>;
  /** 其余字段（扁平化为点分键） */
  fields?: Record<string, string>;
  /** 上下文查询的定位键（不透明），原样传给 getLogContext */
  contextKey?: string;
}

export type LogDirection = 'desc' | 'asc';

/** 检索条件里各接口共用的部分 */
export interface LogQueryBase {
  datasourceId: string;
  /** 开始时间（含），Unix 毫秒 */
  fromMs: number;
  /** 结束时间（不含），Unix 毫秒 */
  toMs: number;
  /** 过滤条件（全部满足），至多 20 个 */
  filters?: LogFilter[];
  /** 全文包含的关键字，至多 512 字符 */
  keyword?: string;
  /** 原生查询文本；非空时忽略 filters 与 keyword。需要 telemetry.log.native 权限 */
  native?: string;
}

export interface SearchLogsParams extends LogQueryBase {
  /** 返回行数；不传取数据源的 pageSize。至多 500，export=true 时至多 5000 */
  limit?: number;
  /** 上一页响应的 nextCursor；首页不传 */
  cursor?: string;
  direction?: LogDirection;
  /** 实时追踪的轮询（只影响审计归并） */
  tail?: boolean;
  /** 导出（放宽 limit 上限）。需要 telemetry.log.export 权限 */
  export?: boolean;
  /** 返回未脱敏的内容。需要 telemetry.log.unmask 权限 */
  unmask?: boolean;
}

export interface SearchLogsResult {
  rows?: LogRow[];
  /** 下一页游标；缺失 = 没有更多 */
  nextCursor?: string;
  /** 因不在数据范围内被丢弃的行数 */
  dropped?: number;
  /** 是否有消息或字段被截断 */
  truncated?: boolean;
  tookMs?: number;
}

export interface LogHistogramBucket {
  /** 桶的起始时间，Unix 毫秒（字符串） */
  tsMs: string;
  /** 桶内的日志行数（字符串） */
  total?: string;
  /** 各级别的行数（字符串） */
  byLevel?: Record<string, string>;
}

export interface LogHistogramResult {
  /** 桶宽毫秒（字符串） */
  intervalMs?: string;
  buckets?: LogHistogramBucket[];
}

export interface LogField {
  /** 后端原始字段名 */
  name: string;
  /** 后端的类型名，只作展示 */
  type?: string;
  /** 对应的标准字段键，没有则缺失 */
  std?: TelemetryStdField;
}

export interface ListLogFieldsParams {
  datasourceId: string;
  fromMs: number;
  toMs: number;
}

export interface ListLogFieldValuesParams extends LogQueryBase {
  /** 要统计的字段：标准字段键或后端原始字段名 */
  field: string;
  unmask?: boolean;
  /** 返回的取值个数，缺省 20，上限 500 */
  limit?: number;
}

export interface LogFieldValue {
  value?: string;
  /** 出现次数（字符串） */
  count?: string;
}

export interface GetLogContextParams {
  datasourceId: string;
  /** LogRow.contextKey */
  contextKey: string;
  /** LogRow.tsNs */
  tsNs: string;
  /** LogRow.id */
  id: string;
  /** 目标行之前 / 之后各取多少行，0-100 */
  before?: number;
  after?: number;
  unmask?: boolean;
}

export interface LogContextResult {
  /** 上下文各行（按时间升序，含目标行） */
  rows?: LogRow[];
  dropped?: number;
  truncated?: boolean;
}

// ---------- 链路 ----------

export interface SearchTracesParams {
  datasourceId: string;
  fromMs: number;
  toMs: number;
  service?: string;
  operation?: string;
  minDurationMs?: number;
  maxDurationMs?: number;
  /** 0=全部 1=仅含错误的链路 */
  status?: 0 | 1;
  /** 标签过滤（全部满足），至多 10 个 */
  tags?: Record<string, string>;
  /** 返回条数；不传取 20，至多 100 */
  limit?: number;
}

export interface TraceServiceCount {
  name?: string;
  spanCount?: number;
}

export interface TraceSummary {
  traceId: string;
  rootService?: string;
  rootOperation?: string;
  /** 开始时间，Unix 纳秒的十进制字符串 */
  startNs?: string;
  /** 总耗时纳秒的十进制字符串 */
  durationNs?: string;
  spanCount?: number;
  errorCount?: number;
  services?: TraceServiceCount[];
}

export interface SearchTracesResult {
  traces?: TraceSummary[];
  /** 因没有任何范围内 span 被丢弃的链路数 */
  dropped?: number;
  tookMs?: number;
}

export interface TraceSpanEvent {
  tsNs?: string;
  name?: string;
  attributes?: Record<string, string>;
}

export interface TraceSpan {
  spanId: string;
  /** 根 span 缺失；父 span 被隐藏时按孤儿节点展示 */
  parentSpanId?: string;
  service?: string;
  operation?: string;
  startNs?: string;
  durationNs?: string;
  error?: boolean;
  /** server / client / producer / consumer / internal */
  kind?: string;
  attributes?: Record<string, string>;
  resource?: Record<string, string>;
  events?: TraceSpanEvent[];
}

export interface GetTraceParams {
  datasourceId: string;
  /** 查找范围，可选（给出可以加快 Tempo 的查找） */
  fromMs?: number;
  toMs?: number;
  unmask?: boolean;
}

export interface GetTraceResult {
  traceId?: string;
  spans?: TraceSpan[];
  /** 因不在数据范围内被隐藏的 span 数 */
  hiddenSpans?: number;
  /** span 数超过上限被截断 */
  truncated?: boolean;
}

// ---------- 数据范围规则 ----------

export interface ScopeRuleSpec {
  roleId: string;
  /** 不传 = 全部数据源 */
  datasourceId?: string;
  /** 条件（全部满足），至多 5 个，同一字段只能出现一次；为空 = 不受限 */
  conditions?: ScopeCond[];
  description?: string;
  enabled?: boolean;
}

export interface ScopeRule {
  id: string;
  spec: ScopeRuleSpec;
  /** 乐观锁版本号，编辑时原样带回 */
  version: number;
  /** 角色已删除时缺失 */
  roleName?: string;
  /** 作用于全部数据源、或数据源已删除时缺失 */
  datasourceName?: string;
  createTime?: string;
  updateTime?: string;
  updateUserId?: string;
  updateUserName?: string;
}

// ---------- 关联规则 ----------

/** 关联规则的一个匹配条件：上下文键 key 的值在 values 之内 */
export interface LinkMatch {
  key: string;
  values: string[];
}

export interface LinkRuleSpec {
  name: string;
  signal: TelemetryQuerySignal;
  /** 0-1000，大者优先 */
  priority?: number;
  /** 全部满足才命中；为空 = 兜底规则 */
  match?: LinkMatch[];
  datasourceId: string;
  /** 上下文键 → 数据源字段（标准字段键或后端原始字段名） */
  fieldMap?: Record<string, string>;
  enabled?: boolean;
}

export interface LinkRule {
  id: string;
  spec: LinkRuleSpec;
  /** 乐观锁版本号，编辑时原样带回 */
  version: number;
  datasourceName?: string;
  datasourceKind?: TelemetryKind;
  createTime?: string;
  updateTime?: string;
  updateUserId?: string;
  updateUserName?: string;
}

export interface ResolveTelemetryLinkParams {
  signal: TelemetryQuerySignal;
  /** 上下文键值（cluster / namespace / pod / host / service 等），至多 20 个 */
  context?: Record<string, string>;
  fromMs?: number;
  toMs?: number;
  traceId?: string;
}

export interface ResolveTelemetryLinkResult {
  /** 是否解析出可用的目标（没有规则命中、数据源停用、调用者无数据范围都是 false） */
  matched?: boolean;
  datasourceId?: string;
  /** link 表示外链型（用 externalUrl 跳转） */
  kind?: TelemetryKind;
  /** 由上下文换算出的过滤条件（op 恒为 eq） */
  filters?: LogFilter[];
  externalUrl?: string;
}

// ---------- 脱敏规则 ----------

/** 替换方式：1=整体替换为 *** 2=保留首尾 */
export type MaskMode = 1 | 2;

export interface MaskRuleSpec {
  name: string;
  /** Go RE2 正则 */
  pattern: string;
  mode: MaskMode;
  keepHead?: number;
  keepTail?: number;
  /** 为空 = 全部数据源 */
  datasourceIds?: string[];
  /** 为空 = 日志正文与全部字段值 */
  fields?: string[];
  enabled?: boolean;
}

export interface MaskRule {
  id: string;
  spec: MaskRuleSpec;
  /** 乐观锁版本号，编辑时原样带回 */
  version: number;
  /** 内置规则：只能改启用状态，不能删除 */
  builtin?: boolean;
  createTime?: string;
  updateTime?: string;
  updateUserId?: string;
  updateUserName?: string;
}

export interface TestMaskRuleParams {
  pattern: string;
  mode: MaskMode;
  keepHead?: number;
  keepTail?: number;
  sample: string;
}

export interface TestMaskRuleResult {
  masked?: string;
  matches?: number;
}

// ---------- 保存的查询 ----------

export interface SavedQuerySpec {
  name: string;
  /** 保存后不可修改 */
  signal: TelemetryQuerySignal;
  /** 公共查询（所有人可见）；只有系统管理员可以设为 true */
  shared?: boolean;
  datasourceId?: string;
  /** 检索页的状态，内容由前端定义与解释，序列化后至多 16KB */
  query: Record<string, unknown>;
}

export interface SavedQuery {
  id: string;
  spec: SavedQuerySpec;
  ownerId?: string;
  ownerName?: string;
  datasourceName?: string;
  /** 调用者能否修改 / 删除它 */
  editable?: boolean;
  createTime?: string;
  updateTime?: string;
}

// ---------- 查询审计 ----------

/** 审计结果：1=成功 2=失败 3=拒绝 */
export type QueryAuditStatus = 1 | 2 | 3;

export interface QueryAudit {
  id: string;
  time?: string;
  userId?: string;
  username?: string;
  clientIp?: string;
  datasourceId?: string;
  datasourceName?: string;
  signal?: TelemetryQuerySignal;
  /** log.search log.histogram log.fields log.field_values log.context trace.search trace.get trace.services trace.operations */
  op?: string;
  query?: Record<string, unknown>;
  fromTime?: string;
  toTime?: string;
  rows?: number;
  dropped?: number;
  durationMs?: number;
  status?: QueryAuditStatus;
  /** 失败 / 拒绝的原因（错误码） */
  reason?: string;
  export?: boolean;
  native?: boolean;
  /** 查看了未脱敏内容 */
  unmask?: boolean;
}

// ---------- 设置与状态 ----------

export interface TelemetrySettings {
  defaultRangeMinutes?: number;
  queryTimeoutSeconds?: number;
  userConcurrency?: number;
  exportMaxRows?: number;
  auditRetentionDays?: number;
  tailMaxMinutes?: number;
}

export interface TelemetrySettingsResult {
  settings?: TelemetrySettings;
  version?: number;
  updateTime?: string;
  updateUserId?: string;
  updateUserName?: string;
}

export interface TelemetryStatus {
  /** 日志链路数据面是否已部署；false 时隐藏菜单与入口 */
  available?: boolean;
  /** 调用者是否有可查的日志 / 链路数据源（外链型也算） */
  hasLog?: boolean;
  hasTrace?: boolean;
  defaultRangeMinutes?: number;
  exportMaxRows?: number;
  tailMaxMinutes?: number;
}

// ---------- 采集接入 ----------

export type CollectMode = 'otel_operator' | 'ebpf';
export type CollectLanguage = 'java' | 'python' | 'nodejs' | 'dotnet';
export type CollectFileKind =
  | 'helm_values'
  | 'manifest'
  | 'annotation'
  | 'command';

export interface CollectResources {
  cpuRequest?: string;
  cpuLimit?: string;
  memoryRequest?: string;
  memoryLimit?: string;
}

export interface RenderCollectManifestParams {
  mode: CollectMode;
  namespace: string;
  tracesEndpoint?: string;
  logsEndpoint?: string;
  metricsRemoteWrite?: string;
  /** 0-1；不传取 0.1 */
  samplingRatio?: number;
  languages?: CollectLanguage[];
  resources?: CollectResources;
  clusterName?: string;
}

export interface CollectFile {
  name: string;
  content?: string;
  kind?: CollectFileKind;
}

export interface RenderCollectManifestResult {
  /** 按应用顺序排列 */
  files?: CollectFile[];
  /** 提示的文案键（如 restart_required、overhead、verify_non_prod） */
  notes?: string[];
}

export interface ListCollectCoverageParams {
  /** 两者至少给一个 */
  logDatasourceId?: string;
  traceDatasourceId?: string;
  fromMs: number;
  toMs: number;
}

export interface CollectServiceCoverage {
  name: string;
  hasLogs?: boolean;
  hasTraces?: boolean;
}

export interface ListCollectCoverageResult {
  services?: CollectServiceCoverage[];
  truncated?: boolean;
}
