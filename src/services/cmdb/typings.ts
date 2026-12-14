/**
 * CMDB 域类型：资源类型 / 字段 / 关系类型 / 资源 / 关系 / 历史。
 * 接口契约见 backend/core/api/cmdb/v1/*.proto。
 */

/**
 * 模型所属分组编码。内置分组：compute / network / storage / cloud / component / other；
 * 其余为自定义分组（见 CmdbModelGroup）。
 */
export type CmdbModelCategory = string;

export type CmdbFieldType =
  | 'string'
  | 'int'
  | 'float'
  | 'bool'
  | 'enum'
  /** 多选枚举：取值为枚举值的列表 */
  | 'multi_enum'
  | 'datetime'
  | 'json'
  | 'ip'
  | 'ref';

export type CmdbFieldOwner = 'manual' | 'sync' | 'both';
export type CmdbCardinality = 'one_to_one' | 'one_to_many' | 'many_to_many';
export type CmdbOnDelete = 'restrict' | 'cascade_retire';
export type CmdbCIStatus = 'planning' | 'active' | 'maintenance' | 'retired';
export type CmdbDirection = 'outgoing' | 'incoming';
/** 类型状态：1 启用 / 2 停用 */
export type CmdbModelStatus = 1 | 2;

export interface CmdbModel {
  code: string;
  name: string;
  category: CmdbModelCategory;
  icon?: string;
  description?: string;
  status: CmdbModelStatus;
  builtin?: boolean;
  /** int64 字符串 */
  ciCount?: string;
  createTime?: string;
  updateTime?: string;
}

/**
 * 唯一规则：fieldCodes 这组字段的取值在模型内不可重复（1 个 = 单字段唯一，多个 = 联合唯一）。
 * 任一字段为空的资源不受该规则约束。
 */
export interface CmdbUniqueRule {
  id: string;
  modelCode: string;
  name: string;
  fieldCodes: string[];
  createTime?: string;
  updateTime?: string;
}

/** 数据质量问题类别（看板计数与列表筛选同口径，只含在册资源） */
export type CmdbQualityIssue =
  | 'missing_required'
  | 'no_owner'
  | 'orphan'
  | 'stale'
  | 'outdated';

/** 登记完整性核对：在监控里出现（最近 N 天内告过警）、CMDB 里没有登记的对象 */
export interface CmdbUnregisteredTarget {
  /** 取值来自告警的哪个标签（instance / ident / 规则自定义的标签） */
  label: string;
  /** 归一后的取值（地址或名称） */
  value: string;
  /** 按资源名称核对；否则按属性 attr 核对（登记时把取值填进这个属性） */
  byName?: boolean;
  attr?: string;
  /** 回看期内涉及的告警数（int64 → 字符串） */
  alerts?: string;
  ruleNames?: string[];
  firstTime?: string;
  lastTime?: string;
}

/** 一个模型的数据质量计数（int64 → 字符串；零值可能被省略） */
export interface CmdbQualityRow {
  modelCode: string;
  modelName?: string;
  total?: string;
  missingRequired?: string;
  noOwner?: string;
  orphan?: string;
  stale?: string;
  outdated?: string;
}

export interface CmdbFieldRule {
  pattern?: string;
  min?: number;
  max?: number;
  minLen?: number;
  maxLen?: number;
  /**
   * 新建资源时未填该属性则填入的缺省值（只在新建时生效）：string / ip / datetime 为字符串，
   * int / float 为数字，bool 为布尔，enum 为枚举值，multi_enum 为枚举值列表；json / ref 不支持
   */
  default?: unknown;
}

export interface CmdbField {
  id: string;
  modelCode: string;
  code: string;
  name: string;
  type: CmdbFieldType;
  required?: boolean;
  /** 只读派生值：被任一唯一规则引用（唯一约束经唯一规则维护） */
  unique?: boolean;
  enumValues?: string[];
  /** 枚举展示值（实际值 → 展示值）；未配置的项显示实际值 */
  enumLabels?: Record<string, string>;
  refModel?: string;
  rule?: CmdbFieldRule;
  owner: CmdbFieldOwner;
  listVisible?: boolean;
  sort?: number;
  description?: string;
  deprecated?: boolean;
  /** 为 attrs->>code 建表达式索引 */
  indexed?: boolean;
  /** 敏感属性：读取、历史、导出一律脱敏为 ****** */
  sensitive?: boolean;
}

export interface CmdbRelationType {
  code: string;
  name: string;
  forwardName: string;
  backwardName: string;
  srcModel: string;
  dstModel: string;
  cardinality: CmdbCardinality;
  onDelete: CmdbOnDelete;
  description?: string;
  /** int64 字符串 */
  relationCount?: string;
}

/**
 * 模型定义包（ExportSchema / ImportSchema 的 bundle；version=1）。键名为 snake_case，是文件格式本身，
 * 不经驼峰转换。不含 id、时间、计数、内置标记与已废弃字段。
 */
export interface CmdbSchemaBundle {
  version: number;
  exported_at?: string;
  groups: CmdbSchemaBundleGroup[];
  models: CmdbSchemaBundleModel[];
  relation_types: CmdbSchemaBundleRelationType[];
}

export interface CmdbSchemaBundleGroup {
  code: string;
  name: string;
  sort: number;
}

export interface CmdbSchemaBundleModel {
  code: string;
  name: string;
  category: string;
  icon?: string;
  description?: string;
  /** 1 启用 / 2 停用；省略按启用 */
  status?: CmdbModelStatus;
  fields: CmdbSchemaBundleField[];
  unique_rules: { name: string; field_codes: string[] }[];
  /** 人工配置过的详情布局；未配置时省略（键名同 ViewSection 的 JSON 形状） */
  view?: Record<string, unknown>[];
}

export interface CmdbSchemaBundleField {
  code: string;
  name: string;
  type: CmdbFieldType;
  required: boolean;
  enum_values?: string[];
  enum_labels?: Record<string, string>;
  ref_model?: string;
  rule?: CmdbFieldRule;
  owner: CmdbFieldOwner;
  list_visible: boolean;
  sort: number;
  description?: string;
  indexed: boolean;
  sensitive: boolean;
}

export interface CmdbSchemaBundleRelationType {
  code: string;
  name: string;
  forward_name: string;
  backward_name: string;
  src_model: string;
  dst_model: string;
  cardinality: CmdbCardinality;
  on_delete: CmdbOnDelete;
  description?: string;
}

/** 导入变更涉及的对象：模型变更审计的对象类型 + 详情布局 */
export type CmdbSchemaBundleTarget = CmdbSchemaTargetType | 'view';

/** 导入变更种类：conflict = 不可改的属性不同而跳过；skipped = 对象处于不能更新的状态（如字段已废弃） */
export type CmdbSchemaChangeKind =
  | 'create'
  | 'update'
  | 'unchanged'
  | 'conflict'
  | 'skipped';

export interface CmdbSchemaChange {
  targetType: CmdbSchemaBundleTarget;
  /** 所属模型（分组、关系类型为空） */
  modelCode?: string;
  /** 对象编码；唯一规则为字段组（"ip+port"）；布局为模型编码 */
  code: string;
  kind: CmdbSchemaChangeKind;
  /** 更新时变化的属性名 */
  changed?: string[];
  /** 冲突 / 跳过的原因；执行失败时为错误信息 */
  reason?: string;
  /** 执行阶段已写入（试运行恒为 false） */
  applied?: boolean;
}

export interface CmdbSchemaImportResult {
  /** 全部需要写入的变更都已执行（试运行为 false） */
  applied?: boolean;
  changes?: CmdbSchemaChange[];
  created?: number;
  updated?: number;
  unchanged?: number;
  conflicts?: number;
  skipped?: number;
  /** 执行阶段的第一处错误；出错前已写入的变更保留（各项之间没有事务） */
  error?: string;
}

export interface CmdbCI {
  id: string;
  modelCode: string;
  modelName?: string;
  name: string;
  status: CmdbCIStatus;
  env?: string;
  /** 负责人：系统用户 ID，或历史自由文本 */
  owner?: string;
  /** owner 为系统用户时的显示名；否则为空（展示 owner 原文） */
  ownerName?: string;
  /** 删除时间：仅回收站列表返回 */
  deleteTime?: string;
  tags?: string[];
  source?: string;
  externalId?: string;
  attrs?: Record<string, unknown>;
  lastSyncedAt?: string;
  /** 同步来源的采集源名称（manual 为空） */
  sourceName?: string;
  /** 同步来源的采集源已删除 */
  sourceDeleted?: boolean;
  /** 同步来源的采集源是否启用（manual / 已删除时为 false） */
  sourceEnabled?: boolean;
  /** 同步来源的采集源最近一次同步状态（never / running / success / failed；manual 为空） */
  sourceLastStatus?: string;
  stale?: boolean;
  /** int64 字符串，更新时回传 */
  version: string;
  createTime?: string;
  updateTime?: string;
}

export interface CmdbRelationSummary {
  relationType: string;
  direction: CmdbDirection;
  name: string;
  targetModel: string;
  /** int64 字符串 */
  count: string;
}

export interface CmdbHistory {
  id: string;
  ciId: string;
  /** 全局审计列表附带 */
  ciName?: string;
  modelCode?: string;
  action:
    | 'create'
    | 'update'
    | 'transition'
    | 'delete'
    | 'restore'
    | 'purge'
    | 'link'
    | 'unlink';
  diff?: Record<string, unknown>;
  operator?: string;
  source?: string;
  requestId?: string;
  createTime?: string;
}

export interface CmdbRelatedCI {
  relationId: string;
  ci: CmdbCI;
}

/** 模型分组（cmdb_model.category 的取值） */
export interface CmdbModelGroup {
  code: string;
  name: string;
  sort: number;
  builtin?: boolean;
  /** int64 字符串 */
  modelCount?: string;
}

/** 环境字典的一项（cmdb_env） */
export interface CmdbEnv {
  code: string;
  name: string;
  sort: number;
  enabled: boolean;
  /** int64 字符串 */
  ciCount?: string;
  sourceCount?: string;
  clusterCount?: string;
}

/** 运营概览：一个维度取值上的资源数 */
export interface CmdbOverviewCount {
  /** 模型编码 / 状态 / 环境 / 来源（环境未填为空串） */
  key: string;
  /** 展示名（按模型统计时为模型名） */
  name?: string;
  /** int64 字符串 */
  count: string;
}

/** 运营概览：某天某动作的变更次数 */
export interface CmdbOverviewTrendPoint {
  /** YYYY-MM-DD */
  date: string;
  action: CmdbHistory['action'];
  /** int64 字符串 */
  count: string;
}

export interface CmdbOverview {
  modelCount: string;
  ciCount: string;
  relationCount: string;
  changeCount: string;
  byModel: CmdbOverviewCount[];
  byStatus: CmdbOverviewCount[];
  byEnv: CmdbOverviewCount[];
  bySource: CmdbOverviewCount[];
  trend: CmdbOverviewTrendPoint[];
  days: number;
}

export type CmdbSchemaTargetType =
  | 'group'
  | 'model'
  | 'field'
  | 'relation_type'
  | 'unique_rule';
export type CmdbSchemaAction = 'create' | 'update' | 'delete';

/** 模型变更审计记录 */
export interface CmdbSchemaAudit {
  id: string;
  targetType: CmdbSchemaTargetType;
  targetCode: string;
  targetName?: string;
  modelCode?: string;
  action: CmdbSchemaAction;
  diff?: Record<string, unknown>;
  operator?: string;
  requestId?: string;
  createTime?: string;
}
