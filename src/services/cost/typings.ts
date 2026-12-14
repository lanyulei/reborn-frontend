/**
 * 成本管理域的接口类型（后端 backend/core/api/cost/v1/*.proto 的 JSON 形态）。
 *
 * JSON 口径：字段 lowerCamelCase；int64 是十进制字符串（total、pendingTasks、version 等，按数值用时先 Number()）；
 * 时间戳是 RFC3339 字符串；零值（0、false、空串、空列表）会被省略，所以响应里除标识与 spec 外的字段都按可缺失声明。
 * 金额一律是十进制文本（不经浮点）：只做展示，不要拿来做加减。月份 YYYY-MM，计费日 YYYY-MM-DD（按北京时间切日）。
 */

/** 云厂商：aliyun / tencent 按接口拉取；file 只接受账单文件导入 */
export type CostProvider = 'aliyun' | 'tencent' | 'file';
/** 最近一次拉取：0 从未 / 1 成功 / 2 失败 */
export type CostSyncStatus = 0 | 1 | 2;
/** 拉取任务的来由：1 例行 / 2 月结重拉 / 3 首次回填 / 4 手动重拉 / 5 补缺（后台自动补拉缺口） */
export type CostTaskReason = 1 | 2 | 3 | 4 | 5;
/** 拉取任务的状态：1 待处理 / 2 完成 / 3 失败 */
export type CostTaskStatus = 1 | 2 | 3;
/** 月度对账：1 一致 / 2 不一致 / 3 无法核对 */
export type CostCheckStatus = 1 | 2 | 3;
/** 金额口径：1 应付金额（折扣后，缺省）/ 2 目录价 */
export type CostMetric = 1 | 2;
/** 粒度：1 按天 / 2 按月 */
export type CostGranularity = 1 | 2;
/** 维度：1 账号 / 2 产品 / 3 地域 / 4 项目 / 5 部门 / 6 费用类别 / 7 计费方式 */
export type CostGroupBy = 1 | 2 | 3 | 4 | 5 | 6 | 7;
/** 预算范围：1 全部 / 2 账单账号 / 3 部门（含下级部门） */
export type CostBudgetScope = 1 | 2 | 3;

// ---------- 账单账号 ----------

/** CostAccountSpec 账单账号的可编辑内容 */
export interface CostAccountSpec {
  /** 名称，1-64 字符，全局唯一 */
  name: string;
  /** 创建后不可修改 */
  provider: CostProvider;
  /** AccessKey ID（阿里云）/ SecretId（腾讯云）；file 账号留空 */
  accessKeyId?: string;
  /** 账单币种（ISO 4217，大写三位），缺省 CNY。创建后不可修改 */
  currency?: string;
  /** 停用后不再例行拉取，已有数据保留 */
  enabled?: boolean;
  /** 备注，至多 255 字符 */
  description?: string;
  /** 最早拉取的计费日（YYYY-MM-DD），缺省为上个月 1 日；至多回溯 24 个月。创建后不可修改 */
  syncFrom?: string;
}

/** CostAccount 账单账号 */
export interface CostAccount {
  id: string;
  spec: CostAccountSpec;
  /** 是否已保存密钥（密钥只写不读） */
  hasSecret?: boolean;
  lastStatus?: CostSyncStatus;
  /** 最近一次失败的原因 */
  lastError?: string;
  lastSyncTime?: string;
  /** 下一次例行拉取的时间（未调度时为空） */
  nextSyncTime?: string;
  /** 已入库的最新计费日（YYYY-MM-DD，没有数据时为空） */
  lastBillDay?: string;
  /** 排队中的拉取任务数（int64） */
  pendingTasks?: string;
  /**
   * 缺口：从起始日到前天还没有成功入库的计费日数（只统计启用的、按接口拉取的账号）。
   * 近 62 天内的缺口由后台自动补拉；更早的需要手动重拉。
   */
  missingDays?: number;
  /** 最早与最晚的缺口计费日（YYYY-MM-DD，没有缺口时为空） */
  missingFirst?: string;
  missingLast?: string;
  /** 乐观锁版本号（int64） */
  version: string;
  createTime?: string;
  updateTime?: string;
}

/** CostSyncTask 一个计费日的拉取任务 */
export interface CostSyncTask {
  id: string;
  accountId?: string;
  accountName?: string;
  /** 计费日（YYYY-MM-DD） */
  billingDay?: string;
  reason?: CostTaskReason;
  status?: CostTaskStatus;
  /** 已尝试次数 */
  attempts?: number;
  lastError?: string;
  /** 入库的明细行数 */
  lineCount?: number;
  /** 当天应付金额合计（十进制文本） */
  billedCost?: string;
  createTime?: string;
  doneTime?: string;
}

/** CostMonthCheck 一个月的对账结果 */
export interface CostMonthCheck {
  /** 月份（YYYY-MM） */
  billingMonth: string;
  /** 云厂商给出的整月应付金额（十进制文本；取不到时为空） */
  providerTotal?: string;
  /** 本平台明细合计 */
  lineTotal?: string;
  status?: CostCheckStatus;
  message?: string;
  checkTime?: string;
}

/** ImportCostBillResponse 导入（或只校验）一份账单文件的统计 */
export interface CostImportResult {
  /** 文件里的数据行数（int64） */
  rows?: string;
  /** 涉及的计费日数 */
  days?: number;
  /** 涉及的计费日范围（YYYY-MM-DD） */
  start?: string;
  end?: string;
  /** 归并后入库的明细行数（int64） */
  lines?: string;
  /** 应付金额合计（十进制文本） */
  billedCost?: string;
}

// ---------- 报表 ----------

/** CostFilter 报表的筛选条件；各项之间是「且」，同一项内是「或」 */
export interface CostFilter {
  /** 币种；缺省取金额最大的那个币种 */
  currency?: string;
  metric?: CostMetric;
  /** 账单账号（需要「查看全部成本」） */
  accountIds?: string[];
  serviceCodes?: string[];
  regions?: string[];
  projects?: string[];
  /** 归属部门（各自含下级部门） */
  deptIds?: string[];
  /** 只看未分摊的成本（与 deptIds 互斥；需要「查看全部成本」） */
  unallocated?: boolean;
}

/** GetCostOverviewResponse 某个月的概览 */
export interface CostOverview {
  month?: string;
  /** 本次统计的币种 */
  currency?: string;
  /** 可选的币种 */
  currencies?: string[];
  /** 数据截至的计费日（YYYY-MM-DD；没有数据时为空） */
  dataDay?: string;
  monthToDate?: string;
  /** 上个月同样天数内的应付金额 */
  prevSamePeriod?: string;
  prevMonthTotal?: string;
  /** 月末预测（已结束的月份等于 monthToDate） */
  forecast?: string;
  /** 本月至今未分摊的金额（没有「查看全部成本」时为空） */
  unallocated?: string;
  /** 本人只能看到部门范围内的成本 */
  restricted?: boolean;
  /** 最近一次拉取失败的账单账号数（没有「查看全部成本」时为 0） */
  failedAccounts?: number;
  /** 这个月里还没有成功入库的计费日数（各账号相加）；大于 0 时数字不完整、偏低 */
  missingDays?: number;
  /** 这个月的账期已锁定（数字与部门归属不再变化） */
  locked?: boolean;
}

/** CostPoint 一个时间点的金额 */
export interface CostPoint {
  /** 计费日（YYYY-MM-DD）或月份（YYYY-MM） */
  period: string;
  amount?: string;
}

/** CostSeries 走势图里的一条线 */
export interface CostSeries {
  /** 维度取值；总线为空串（省略），合并项为 "__other__"，未分摊为 "__unallocated__" */
  key?: string;
  name?: string;
  total?: string;
  /** 范围内每个时间点都有，没有费用的为 0 */
  points?: CostPoint[];
}

export interface CostTrendQuery {
  /** 计费日范围（YYYY-MM-DD，含两端）；按天至多 92 天，按月至多 36 个月 */
  start: string;
  end: string;
  granularity: CostGranularity;
  /** 0 = 不拆（一条总线） */
  groupBy: 0 | CostGroupBy;
  /** 拆分时保留金额最高的前几项（1-20，缺省 8），其余合并为「其它」 */
  limit?: number;
  filter?: CostFilter;
}

export interface CostTrend {
  currency?: string;
  /** 金额高的在前，「其它」在最后 */
  series?: CostSeries[];
  total?: string;
}

export interface CostBreakdownQuery {
  /** 计费日范围（YYYY-MM-DD，含两端），至多 366 天 */
  start: string;
  end: string;
  groupBy: CostGroupBy;
  /** 返回金额最高的前几项（1-200，缺省 50） */
  limit?: number;
  filter?: CostFilter;
}

/** CostBreakdownItem 成本构成里的一项 */
export interface CostBreakdownItem {
  key?: string;
  name?: string;
  amount?: string;
  /** 上一个等长周期的金额 */
  prevAmount?: string;
}

export interface CostBreakdown {
  currency?: string;
  items?: CostBreakdownItem[];
  /** 本期全部合计（含没有列出的项） */
  total?: string;
  prevTotal?: string;
}

export interface CostResourceQuery {
  /** 计费日范围（YYYY-MM-DD，含两端），至多 92 天 */
  start: string;
  end: string;
  filter?: CostFilter;
  /** 资源标识 / 资源名称模糊匹配 */
  keyword?: string;
  page: number;
  pageSize: number;
}

/** ExportCostResourcesRequest 导出资源成本：条件与列表相同，不分页 */
export type CostResourceExportQuery = Omit<
  CostResourceQuery,
  'page' | 'pageSize'
>;

/** ExportCostResourcesResponse 导出结果：金额最高的至多 10000 个资源 */
export interface CostResourceExport {
  currency?: string;
  items?: CostResource[];
  /** 符合条件的资源超过上限，只返回了金额最高的那部分 */
  truncated?: boolean;
}

/** CostResource 一个资源在查询范围内的成本 */
export interface CostResource {
  id: string;
  accountId?: string;
  accountName?: string;
  serviceCode?: string;
  serviceName?: string;
  region?: string;
  /** 云上的项目 / 资源组 */
  project?: string;
  /** 云厂商侧的资源标识与名称（不落到具体资源的费用为空） */
  resourceId?: string;
  resourceName?: string;
  tags?: Record<string, string>;
  /** 关联的 CMDB 资源（没匹配上为空） */
  ciId?: string;
  /** 归属部门（未分摊为空） */
  deptId?: string;
  deptName?: string;
  /** 命中的分摊规则 */
  ruleName?: string;
  amount?: string;
}

export interface CostResourceList {
  currency?: string;
  items?: CostResource[];
  /** 符合条件的资源数（int64） */
  total?: string;
}

/** GetCostOfCIResponse 一个 CMDB 资源最近几个月的成本 */
export interface CostOfCI {
  /** 账单里是否有资源关联到了这个 CMDB 资源 */
  linked?: boolean;
  currency?: string;
  /** 各月的应付金额（旧的在前，没有费用的月份为 0） */
  months?: CostPoint[];
  total?: string;
}

/** CostOption 一个筛选项 */
export interface CostOption {
  key: string;
  name?: string;
}

/** ListCostFilterOptionsResponse 本人可见范围内出现过的筛选项 */
export interface CostFilterOptions {
  /** 账单账号（没有「查看全部成本」时为空） */
  accounts?: CostOption[];
  services?: CostOption[];
  regions?: string[];
  projects?: string[];
  depts?: CostOption[];
  currencies?: string[];
  restricted?: boolean;
}

// ---------- 分摊规则 ----------

export type CostAllocField =
  | 'account'
  | 'sub_account'
  | 'service'
  | 'region'
  | 'project'
  | 'resource_id'
  | 'resource_name'
  | 'tag'
  | 'ci_env'
  | 'ci_owner'
  | 'ci_tag'
  | 'ci_model';

/** in 等于其中之一 / prefix 以其中之一开头 / exists 有值（不带取值；account 与 service 不支持） */
export type CostAllocOp = 'in' | 'prefix' | 'exists';

/** CostAllocCondition 一个匹配条件 */
export interface CostAllocCondition {
  field: CostAllocField;
  /** 云标签的键（field = tag 时必填，其余留空） */
  key?: string;
  op: CostAllocOp;
  /** in / prefix 至少一个，至多 100 个；区分大小写 */
  values?: string[];
}

/** CostAllocRuleSpec 分摊规则的可编辑内容 */
export interface CostAllocRuleSpec {
  name: string;
  /** 1-10000，数值小的先匹配；相同时按创建时间 */
  priority: number;
  enabled?: boolean;
  /** 1-10 个，全部满足才命中 */
  conditions: CostAllocCondition[];
  /** 命中后归到的部门 */
  deptId: string;
  description?: string;
}

/** CostAllocRule 分摊规则 */
export interface CostAllocRule {
  id: string;
  spec: CostAllocRuleSpec;
  /** 部门名称（部门已删除时为空） */
  deptName?: string;
  /** 当前归在这条规则下的资源数（int64） */
  resourceCount?: string;
  version: string;
  updateTime?: string;
}

export interface CostAllocRuleList {
  items?: CostAllocRule[];
  /** 规则有改动、后台还在重算归属（报表里的部门归属暂时是旧的） */
  applying?: boolean;
  /** 最近一次重算完成的时间 */
  appliedTime?: string;
  /** 当前未分摊的资源数（int64） */
  unallocatedResources?: string;
}

// ---------- 账期 ----------

/** CostPeriodTotal 一个月里一个币种的金额 */
export interface CostPeriodTotal {
  currency: string;
  /** 应付金额合计（十进制文本） */
  billedCost?: string;
  /** 其中未分摊的金额 */
  unallocated?: string;
}

/** CostPeriod 一个账期（月份）及锁定前该看的几项 */
export interface CostPeriod {
  /** 月份（YYYY-MM） */
  month: string;
  locked?: boolean;
  lockTime?: string;
  note?: string;
  /** 这个月里还没有成功入库的计费日数（各账号相加） */
  missingDays?: number;
  /** 月度对账不一致的账号数 */
  mismatchAccounts?: number;
  /** 还在排队的拉取任务数（大于 0 时不能锁定） */
  pendingTasks?: number;
  /** 各币种的金额（没有账单的月份为空） */
  totals?: CostPeriodTotal[];
}

export interface CostPeriodList {
  /** 最近 24 个已结束的月份（最近的在前） */
  items?: CostPeriod[];
  /** 分摊规则有改动、后台还在重算归属（此时不能锁定） */
  applying?: boolean;
  /** 已锁定的月份总数 */
  lockedCount?: number;
}

/** PreviewCostAllocRuleResponse 试算一条规则 */
export interface CostAllocPreview {
  /** 匹配到的资源数（int64） */
  resources?: string;
  /** 检查过的资源数（int64；至多 50000，超过的不检查） */
  scanned?: string;
  truncated?: boolean;
  /** 匹配到的资源示例（至多 10 个，「产品 / 资源标识」） */
  samples?: string[];
}

// ---------- 预算 ----------

/** CostBudgetSpec 预算的可编辑内容 */
export interface CostBudgetSpec {
  name: string;
  scopeKind: CostBudgetScope;
  /** 账号 ID 或部门 ID（scopeKind = 1 时留空） */
  scopeId?: string;
  /** 币种（ISO 4217），缺省 CNY；只统计该币种的账单 */
  currency?: string;
  /** 月度额度（十进制文本，大于 0，至多 6 位小数） */
  amount: string;
  /** 告警阈值（占预算的百分比，1-1000，至多 5 档），缺省 80 与 100 */
  thresholds?: number[];
  /** 按当前速度预测月末超出预算时是否也通知 */
  forecast?: boolean;
  /** 通知对象（用户 ID，至多 20 个）；为空时交给通知路由决定 */
  notifyUserIds?: string[];
  enabled?: boolean;
  description?: string;
}

/** CostBudget 预算 */
export interface CostBudget {
  id: string;
  spec: CostBudgetSpec;
  /** 范围的展示名（账号名 / 部门名；对象已删除时为空） */
  scopeName?: string;
  /** 统计的月份（YYYY-MM，当前月） */
  month?: string;
  /** 数据截至的计费日 */
  dataDay?: string;
  /** 当月已发生的应付金额 */
  spent?: string;
  /** 月末预测 */
  forecast?: string;
  version: string;
  updateTime?: string;
}

// ---------- 到期与闲置 ----------

/** 条目类型：1 即将到期 / 2 未挂载的云硬盘 / 3 未绑定的弹性公网 IP / 4 已停机的云主机 */
export type CostFindingKind = 1 | 2 | 3 | 4;
/** 闲置类的条目类型 */
export type CostIdleKind = 2 | 3 | 4;
/** 类别（页面上的两个页签）：1 即将到期 / 2 闲置 */
export type CostFindingCategory = 1 | 2;
/** 条目状态：1 待处理 / 2 已忽略 */
export type CostFindingStatus = 1 | 2;

/** CostFinding 一条到期或闲置的资源 */
export interface CostFinding {
  id: string;
  kind?: CostFindingKind;
  status?: CostFindingStatus;
  /** CMDB 资源 ID 与名称 */
  ciId?: string;
  ciName?: string;
  /** 资源模型编码（cloud_host / cloud_database / cloud_disk / cloud_eip） */
  modelCode?: string;
  /** 云厂商标识（与 CMDB 资源的 provider 属性一致，可能为空） */
  provider?: string;
  region?: string;
  /** 云厂商侧的资源 ID */
  externalId?: string;
  env?: string;
  owner?: string;
  /** 云厂商返回的状态原文 */
  state?: string;
  /** 付费方式：prepaid / postpaid / spot / other，未知为空 */
  chargeType?: string;
  /** 到期时间（只有「即将到期」有） */
  expireTime?: string;
  /** 距到期还有几天（向下取整；负数 = 已经过期几天）。只有「即将到期」有意义 */
  daysLeft?: number;
  firstSeenTime?: string;
  /** 已经持续闲置几天（从第一次发现算起）。只有闲置类有意义 */
  idleDays?: number;
  /** 账单里是否找得到这个资源；找不到时 monthlyCost 没有意义 */
  hasCost?: boolean;
  /** 账单里这个资源近 30 天的应付金额（十进制文本） */
  monthlyCost?: string;
  currency?: string;
  /** 归属部门（未分摊或账单里没有这个资源时为空） */
  deptId?: string;
  deptName?: string;
  ignoreReason?: string;
  ignoreTime?: string;
}

export interface CostFindingQuery {
  category: CostFindingCategory;
  /** 闲置的具体类型；不传 = 不限 */
  kind?: CostIdleKind;
  /** 不传 = 待处理 */
  status?: CostFindingStatus;
  /** 按资源名称或云厂商侧的资源 ID 模糊匹配，至多 64 字符 */
  keyword?: string;
  /** 云厂商标识 */
  provider?: string;
  page: number;
  /** 至多 100 */
  pageSize: number;
}

export interface CostFindingList {
  items?: CostFinding[];
  /** 符合条件的总数（int64） */
  total?: string;
}

/** GetCostFindingSummaryResponse 汇总数字：只统计待处理的、在本人数据范围内的条目。各计数都是 int64 */
export interface CostFindingSummary {
  /** 即将到期（含已过期）的资源数 */
  expiring?: string;
  /** 其中 7 天内到期的 */
  expiringSoon?: string;
  /** 其中已经过期的 */
  expired?: string;
  /** 闲置的资源数 */
  idle?: string;
  idleKinds?: { kind: CostIdleKind; count?: string }[];
  /** 闲置资源近 30 天的费用合计（只统计 currency 这个币种的；十进制文本） */
  idleCost?: string;
  /** idleCost 的币种；没有费用数据时为空 */
  currency?: string;
  /** 已经发现、但还没满观察天数的闲置资源数（暂不列出） */
  observing?: string;
  /** 已忽略的条目数 */
  ignored?: string;
  /** 最近一次扫描完成的时间；还没有扫描过时为空 */
  lastScanTime?: string;
  /** 本人只能看到本人部门名下的资源 */
  restricted?: boolean;
}

/** CostAdvisorSetting 识别与提醒的设置 */
export interface CostAdvisorSetting {
  /** 到期提醒的提前天数（1-90，1-5 档，不重复）：资源在最大的那一档之内到期就列出来，每越过一档提醒一次 */
  expireDays?: number[];
  /** 闲置的观察天数（0-90）：连续闲置满这么多天才列出来并提醒；0 = 发现即列出 */
  idleDays?: number;
  /** 启用的类型；没列出的类型不展示也不提醒 */
  kinds?: CostFindingKind[];
  /** 是否发送每日提醒 */
  notify?: boolean;
  /** 提醒的对象（用户 ID，至多 20 个）；为空时交给通知路由决定 */
  notifyUserIds?: string[];
  /** 乐观锁版本号（int64，修改时带回） */
  version?: string;
  updateTime?: string;
}
