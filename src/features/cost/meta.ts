/** 成本管理域的枚举元数据（文案以 i18n 键表达）与报表键的展示名。 */
import type {
  CostAllocField,
  CostAllocOp,
  CostAllocShareMode,
  CostAnomalyDim,
  CostAnomalyDirection,
  CostAnomalyStatus,
  CostBudgetPeriod,
  CostBudgetScope,
  CostCheckStatus,
  CostCompareMode,
  CostFindingKind,
  CostGroupBy,
  CostIdleKind,
  CostProvider,
  CostReportPeriod,
  CostReportScope,
  CostSyncStatus,
  CostTaskReason,
  CostTaskStatus,
} from '@/services/cost/typings';
import type { EnumMeta, Translate } from '@/utils/i18n';

/** 走势里前几项之外的合并项 */
export const COST_KEY_OTHER = '__other__';
/** 未分摊 */
export const COST_KEY_UNALLOCATED = '__unallocated__';

export const COST_PROVIDER_META: Record<CostProvider, { textId: string }> = {
  aliyun: { textId: 'pages.cost.provider.aliyun' },
  tencent: { textId: 'pages.cost.provider.tencent' },
  aws: { textId: 'pages.cost.provider.aws' },
  huawei: { textId: 'pages.cost.provider.huawei' },
  file: { textId: 'pages.cost.provider.file' },
};
export const COST_PROVIDERS: readonly CostProvider[] = [
  'aliyun',
  'tencent',
  'aws',
  'huawei',
  'file',
];

export const COST_SYNC_STATUS_META: EnumMeta<CostSyncStatus> = {
  0: { textId: 'pages.cost.syncStatus.never', status: 'Default' },
  1: { textId: 'pages.cost.syncStatus.ok', status: 'Success' },
  2: { textId: 'pages.cost.syncStatus.failed', status: 'Error' },
};

export const COST_TASK_REASON_META: Record<CostTaskReason, { textId: string }> =
  {
    1: { textId: 'pages.cost.taskReason.routine' },
    2: { textId: 'pages.cost.taskReason.monthly' },
    3: { textId: 'pages.cost.taskReason.backfill' },
    4: { textId: 'pages.cost.taskReason.manual' },
    5: { textId: 'pages.cost.taskReason.gap' },
  };

export const COST_TASK_STATUS_META: EnumMeta<CostTaskStatus> = {
  1: { textId: 'pages.cost.taskStatus.pending', status: 'Processing' },
  2: { textId: 'pages.cost.taskStatus.done', status: 'Success' },
  3: { textId: 'pages.cost.taskStatus.failed', status: 'Error' },
};

export const COST_CHECK_STATUS_META: EnumMeta<CostCheckStatus> = {
  1: { textId: 'pages.cost.checkStatus.match', status: 'Success' },
  2: { textId: 'pages.cost.checkStatus.mismatch', status: 'Error' },
  3: { textId: 'pages.cost.checkStatus.unknown', status: 'Default' },
};

export const COST_GROUP_BY_META: Record<CostGroupBy, { textId: string }> = {
  1: { textId: 'pages.cost.dim.account' },
  2: { textId: 'pages.cost.dim.service' },
  3: { textId: 'pages.cost.dim.region' },
  4: { textId: 'pages.cost.dim.project' },
  5: { textId: 'pages.cost.dim.dept' },
  6: { textId: 'pages.cost.dim.chargeCategory' },
  7: { textId: 'pages.cost.dim.pricing' },
};
/** 下拉里的顺序：产品、地域、项目、部门、账号、费用类别、计费方式 */
export const COST_GROUP_BY_ORDER: readonly CostGroupBy[] = [
  2, 3, 4, 5, 1, 6, 7,
];

/** 费用类别：1 用量 / 2 购买 / 3 退款 / 4 调账 / 5 税 / 6 其它 */
const CHARGE_CATEGORY_TEXT: Record<string, string> = {
  1: 'pages.cost.chargeCategory.usage',
  2: 'pages.cost.chargeCategory.purchase',
  3: 'pages.cost.chargeCategory.credit',
  4: 'pages.cost.chargeCategory.adjustment',
  5: 'pages.cost.chargeCategory.tax',
  6: 'pages.cost.chargeCategory.other',
};

/** 计费方式：1 按量 / 2 包年包月 / 3 其它 */
const PRICING_TEXT: Record<string, string> = {
  1: 'pages.cost.pricing.onDemand',
  2: 'pages.cost.pricing.committed',
  3: 'pages.cost.pricing.other',
};

/**
 * 报表里一项（走势的一条线、构成的一行）的展示名：合并项与未分摊是固定文案；费用类别 / 计费方式的 key 是数字文本；
 * 地域、项目没有 name，显示 key 本身（空串 = 未指定）；其余用后端给的 name。
 */
export const costKeyLabel = (
  t: Translate,
  groupBy: 0 | CostGroupBy,
  key?: string,
  name?: string,
): string => {
  if (groupBy === 0) return t('pages.cost.key.total');
  if (key === COST_KEY_OTHER) return t('pages.cost.key.other');
  if (key === COST_KEY_UNALLOCATED) return t('pages.cost.key.unallocated');
  if (groupBy === 6 || groupBy === 7) {
    const textId = (groupBy === 6 ? CHARGE_CATEGORY_TEXT : PRICING_TEXT)[
      key ?? ''
    ];
    return textId ? t(textId) : key || t('pages.cost.key.unspecified');
  }
  return name || key || t('pages.cost.key.unspecified');
};

export const COST_BUDGET_SCOPE_META: Record<
  CostBudgetScope,
  { textId: string }
> = {
  1: { textId: 'pages.cost.budget.scope.all' },
  2: { textId: 'pages.cost.budget.scope.account' },
  3: { textId: 'pages.cost.budget.scope.dept' },
};
export const COST_BUDGET_SCOPES: readonly CostBudgetScope[] = [1, 2, 3];

export const COST_BUDGET_PERIOD_META: Record<
  CostBudgetPeriod,
  { textId: string }
> = {
  1: { textId: 'pages.cost.budget.period.month' },
  2: { textId: 'pages.cost.budget.period.quarter' },
  3: { textId: 'pages.cost.budget.period.year' },
};
export const COST_BUDGET_PERIODS: readonly CostBudgetPeriod[] = [1, 2, 3];

// ---------- 分摊方式 ----------

export const COST_ALLOC_SHARE_MODE_META: Record<
  CostAllocShareMode,
  { textId: string }
> = {
  0: { textId: 'pages.cost.alloc.share.single' },
  1: { textId: 'pages.cost.alloc.share.fixed' },
  2: { textId: 'pages.cost.alloc.share.proportional' },
};
export const COST_ALLOC_SHARE_MODES: readonly CostAllocShareMode[] = [0, 1, 2];

// ---------- 期间对比 ----------

export const COST_COMPARE_MODE_META: Record<
  CostCompareMode,
  { textId: string }
> = {
  1: { textId: 'pages.cost.overview.compare.previous' },
  2: { textId: 'pages.cost.overview.compare.lastMonth' },
  3: { textId: 'pages.cost.overview.compare.lastYear' },
};
export const COST_COMPARE_MODES: readonly CostCompareMode[] = [1, 2, 3];

// ---------- 费用异常 ----------

/** 检测的维度：复用报表维度的文案 */
export const COST_ANOMALY_DIM_META: Record<CostAnomalyDim, { textId: string }> =
  {
    1: { textId: 'pages.cost.dim.account' },
    2: { textId: 'pages.cost.dim.service' },
    5: { textId: 'pages.cost.dim.dept' },
  };
export const COST_ANOMALY_DIMS: readonly CostAnomalyDim[] = [2, 5, 1];

export const COST_ANOMALY_DIRECTION_META: Record<
  CostAnomalyDirection,
  { textId: string; color: string }
> = {
  1: { textId: 'pages.cost.anomaly.direction.up', color: 'error' },
  2: { textId: 'pages.cost.anomaly.direction.down', color: 'success' },
};

export const COST_ANOMALY_STATUS_META: Record<
  CostAnomalyStatus,
  { textId: string }
> = {
  1: { textId: 'pages.cost.anomaly.status.open' },
  2: { textId: 'pages.cost.anomaly.status.handled' },
};

// ---------- 定期报告 ----------

export const COST_REPORT_PERIOD_META: Record<
  CostReportPeriod,
  { textId: string }
> = {
  1: { textId: 'pages.cost.digest.period.weekly' },
  2: { textId: 'pages.cost.digest.period.monthly' },
};
export const COST_REPORT_PERIODS: readonly CostReportPeriod[] = [1, 2];

export const COST_REPORT_SCOPE_META: Record<
  CostReportScope,
  { textId: string }
> = {
  1: { textId: 'pages.cost.budget.scope.all' },
  2: { textId: 'pages.cost.budget.scope.dept' },
};
export const COST_REPORT_SCOPES: readonly CostReportScope[] = [1, 2];

export const COST_ALLOC_FIELD_META: Record<CostAllocField, { textId: string }> =
  {
    account: { textId: 'pages.cost.alloc.field.account' },
    sub_account: { textId: 'pages.cost.alloc.field.sub_account' },
    service: { textId: 'pages.cost.alloc.field.service' },
    region: { textId: 'pages.cost.alloc.field.region' },
    project: { textId: 'pages.cost.alloc.field.project' },
    resource_id: { textId: 'pages.cost.alloc.field.resource_id' },
    resource_name: { textId: 'pages.cost.alloc.field.resource_name' },
    tag: { textId: 'pages.cost.alloc.field.tag' },
    ci_env: { textId: 'pages.cost.alloc.field.ci_env' },
    ci_owner: { textId: 'pages.cost.alloc.field.ci_owner' },
    ci_tag: { textId: 'pages.cost.alloc.field.ci_tag' },
    ci_model: { textId: 'pages.cost.alloc.field.ci_model' },
  };
export const COST_ALLOC_FIELDS = Object.keys(
  COST_ALLOC_FIELD_META,
) as CostAllocField[];

export const COST_ALLOC_OP_META: Record<CostAllocOp, { textId: string }> = {
  in: { textId: 'pages.cost.alloc.op.in' },
  prefix: { textId: 'pages.cost.alloc.op.prefix' },
  exists: { textId: 'pages.cost.alloc.op.exists' },
};

/** 某个属性可用的比较方式：account 只支持 in；service 不支持 exists */
export const allocOpsOf = (field?: CostAllocField): CostAllocOp[] => {
  if (field === 'account') return ['in'];
  if (field === 'service') return ['in', 'prefix'];
  return ['in', 'prefix', 'exists'];
};

/** 与后端校验一致的上限 */
export const COST_LIMITS = {
  nameMax: 64,
  descMax: 255,
  accessKeyMax: 128,
  secretMax: 256,
  /** 新建账号的起始日至多回溯的月数 */
  backfillMonths: 24,
  /** 手动重拉与构成查询的日期范围上限（天） */
  rangeDays: 366,
  /** 资源成本查询的日期范围上限（天）：按明细汇总，范围大了很慢 */
  resourceRangeDays: 92,
  /** 账单文件大小上限（字节） */
  importBytes: 32 * 1024 * 1024,
  /** 一次导出资源成本至多的行数 */
  exportRows: 10000,
  /** 账期锁定说明的长度 */
  periodNoteMax: 255,
  ruleConditions: 10,
  conditionValues: 100,
  conditionValueLen: 255,
  tagKeyMax: 128,
  priorityMax: 10000,
  /** 共享规则的部门数上限与权重上限 */
  shares: 20,
  shareWeightMax: 10000,
  budgetThresholds: 5,
  thresholdMax: 1000,
  budgetNotifyUsers: 20,
  /** 到期与闲置：搜索关键字、忽略原因的长度 */
  findingKeywordMax: 64,
  ignoreReasonMax: 255,
  /** 到期提前天数的档数与取值上限、闲置观察天数的上限、提醒对象的人数 */
  advisorExpireDays: 5,
  advisorDaysMax: 90,
  advisorNotifyUsers: 20,
  /** 低利用率：阈值 1-100、天数 1-30、表达式与标签名的长度 */
  utilPercentMax: 100,
  utilDaysMax: 30,
  utilExprMax: 1024,
  utilLabelMax: 64,
  /** 费用异常：基线天数、阈值百分比的取值范围，处理说明的长度，提醒对象的人数，列表日期范围（天） */
  anomalyBaselineMin: 7,
  anomalyBaselineMax: 90,
  anomalyThresholdMin: 5,
  anomalyThresholdMax: 1000,
  anomalyNoteMax: 255,
  anomalyNotifyUsers: 20,
  anomalyRangeDays: 366,
  /** 定期报告：计划总数、收件人人数 */
  reportPlans: 50,
  reportRecipients: 20,
  /** 期间对比至多列出这么多项 */
  compareLimit: 200,
} as const;

// ---------- 到期与闲置 ----------

export const COST_FINDING_KIND_META: Record<
  CostFindingKind,
  { textId: string }
> = {
  1: { textId: 'pages.cost.advisor.kind.expiring' },
  2: { textId: 'pages.cost.advisor.kind.disk' },
  3: { textId: 'pages.cost.advisor.kind.eip' },
  4: { textId: 'pages.cost.advisor.kind.host' },
  5: { textId: 'pages.cost.advisor.kind.lowUtil' },
};
export const COST_FINDING_KINDS: readonly CostFindingKind[] = [1, 2, 3, 4, 5];
export const COST_IDLE_KINDS: readonly CostIdleKind[] = [2, 3, 4, 5];
/** 低利用率的云主机（需要在设置里选监控数据源） */
export const COST_FINDING_KIND_LOW_UTIL: CostFindingKind = 5;
/** 内置的 CPU 使用率表达式（与后端一致，只用于占位提示） */
export const COST_UTIL_DEFAULT_EXPR =
  '100 - avg by (instance) (rate(node_cpu_seconds_total{mode="idle"}[{days}d])) * 100';

/** 参与识别的 CMDB 模型（编码 → 名称的文案键）；不在表里的显示编码原文 */
export const COST_ADVISOR_MODEL_TEXT: Record<string, string> = {
  cloud_host: 'pages.cost.advisor.model.cloud_host',
  cloud_database: 'pages.cost.advisor.model.cloud_database',
  cloud_disk: 'pages.cost.advisor.model.cloud_disk',
  cloud_eip: 'pages.cost.advisor.model.cloud_eip',
};

/** 付费方式（取值 → 文案键）；不在表里的显示原文 */
export const COST_CHARGE_TYPE_TEXT: Record<string, string> = {
  prepaid: 'pages.cost.advisor.chargeType.prepaid',
  postpaid: 'pages.cost.advisor.chargeType.postpaid',
  spot: 'pages.cost.advisor.chargeType.spot',
  other: 'pages.cost.advisor.chargeType.other',
};
