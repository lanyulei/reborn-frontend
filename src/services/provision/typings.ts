/**
 * 资源编排域的数据结构（与后端 provision.v1 的消息一一对应）。
 * protojson 口径：字段名小驼峰；int64 是字符串；时间是 RFC 3339 字符串；未取值的字段不出现。
 */

/** 栈的稳定状态 */
export type ProvisionStackStatus =
  | 'empty'
  | 'synced'
  | 'partial'
  | 'needs_check'
  | 'drifted'
  | 'destroyed';
export const PROVISION_STACK_STATUSES: readonly ProvisionStackStatus[] = [
  'empty',
  'synced',
  'partial',
  'needs_check',
  'drifted',
  'destroyed',
];

/** 档位：standard 标准 / strict 严格 */
export type ProvisionTier = 'standard' | 'strict';
export const PROVISION_TIERS: readonly ProvisionTier[] = ['standard', 'strict'];

/** 模板分层 */
export type ProvisionLayer = 'network' | 'data' | 'compute' | 'other';
export const PROVISION_LAYERS: readonly ProvisionLayer[] = [
  'network',
  'data',
  'compute',
  'other',
];

/**
 * 运行类型：plan 计划 / apply 执行 / check 只读核对 / sync 状态跟随实际 /
 * validate 模板校验（不属于任何栈）/ detach 迁出平台
 */
export type ProvisionRunKind =
  | 'plan'
  | 'apply'
  | 'check'
  | 'sync'
  | 'validate'
  | 'detach';
export const PROVISION_RUN_KINDS: readonly ProvisionRunKind[] = [
  'plan',
  'apply',
  'check',
  'sync',
  'validate',
  'detach',
];

export type ProvisionRunStatus =
  | 'queued'
  | 'running'
  | 'succeeded'
  | 'failed'
  | 'unknown'
  | 'canceled';
export const PROVISION_RUN_STATUSES: readonly ProvisionRunStatus[] = [
  'queued',
  'running',
  'succeeded',
  'failed',
  'unknown',
  'canceled',
];

export type ProvisionPlanStatus =
  | 'blocked'
  | 'pending'
  | 'approved'
  | 'rejected'
  | 'applying'
  | 'applied'
  | 'failed'
  | 'void'
  | 'expired'
  | 'no_changes';
export const PROVISION_PLAN_STATUSES: readonly ProvisionPlanStatus[] = [
  'pending',
  'approved',
  'applying',
  'applied',
  'blocked',
  'rejected',
  'failed',
  'void',
  'expired',
  'no_changes',
];

export type ProvisionPermitStatus =
  | 'pending'
  | 'approved'
  | 'rejected'
  | 'used'
  | 'revoked'
  | 'expired';
export const PROVISION_PERMIT_STATUSES: readonly ProvisionPermitStatus[] = [
  'pending',
  'approved',
  'used',
  'rejected',
  'revoked',
  'expired',
];

export type ProvisionPendingStateStatus =
  | 'pending'
  | 'approved'
  | 'adopted'
  | 'discarded'
  | 'failed';
export const PROVISION_PENDING_STATE_STATUSES: readonly ProvisionPendingStateStatus[] =
  ['pending', 'approved', 'adopted', 'discarded', 'failed'];

/** 资源变化的动作；move = 只改资源地址（模板里的 moved 声明），云上资源不动 */
export type ProvisionChangeAction =
  | 'create'
  | 'update'
  | 'replace'
  | 'delete'
  | 'move';

/** 状态版本恢复申请的状态 */
export type ProvisionStateRestoreStatus =
  | 'pending'
  | 'approved'
  | 'restored'
  | 'rejected'
  | 'failed';

/** 漂移项的种类：attribute 核对读到的差异 / external_write 受管资源上的非平台写操作 / orphan 孤儿资源 */
export type ProvisionDriftKind = 'attribute' | 'external_write' | 'orphan';
export const PROVISION_DRIFT_KINDS: readonly ProvisionDriftKind[] = [
  'attribute',
  'external_write',
  'orphan',
];

/** 漂移项的状态：open 待处理 / resolved 已处理 / waived 已豁免 / closed 已关闭 / cleared 已消失 */
export type ProvisionDriftStatus =
  | 'open'
  | 'resolved'
  | 'waived'
  | 'closed'
  | 'cleared';
export const PROVISION_DRIFT_STATUSES: readonly ProvisionDriftStatus[] = [
  'open',
  'resolved',
  'waived',
  'closed',
  'cleared',
];

/** 漂移处理方式：adopt 采纳实际 / revert 回滚 / waive 豁免 / close 关闭 */
export type ProvisionDriftResolutionKind =
  | 'adopt'
  | 'revert'
  | 'waive'
  | 'close';

/** 漂移处理申请的状态 */
export type ProvisionDriftResolutionStatus =
  | 'pending'
  | 'running'
  | 'done'
  | 'failed'
  | 'rejected';

/**
 * 运行的触发来源：manual 人提交 / schedule 定时核对 / event 事件触发的核对 / resolution 漂移处理引出 /
 * launch 已批准的计划派发出的执行 / ticket 工单引出 / transfer 栈的拆分合并引出 /
 * confirm 导入、移出、迁入之后的确认计划 / detach 迁出平台
 */
export type ProvisionRunTrigger =
  | 'manual'
  | 'schedule'
  | 'event'
  | 'resolution'
  | 'launch'
  | 'ticket'
  | 'transfer'
  | 'confirm'
  | 'detach';

/** 守卫发现的级别：block 拦截 / elevated 升级审批 / warn 提示 */
export type ProvisionGuardLevel = 'block' | 'elevated' | 'warn';

/** 变量类型 */
export type ProvisionVariableType = 'string' | 'number' | 'bool' | 'list' | 'map';
export const PROVISION_VARIABLE_TYPES: readonly ProvisionVariableType[] = [
  'string',
  'number',
  'bool',
  'list',
  'map',
];

/** 一条跨栈引用：本栈的一个变量取自下层栈的一个输出 */
export interface ProvisionReference {
  variable: string;
  sourceStackId: string;
  output: string;
}

/** 引用了某个栈输出的上层栈：栈详情的引用关系、计划页「受影响的上层栈」共用 */
export interface ProvisionReferenceTo {
  stackId: string;
  stackName?: string;
  /** 注入到上层栈的变量名 */
  variable: string;
  /** 被引用的输出名 */
  output: string;
}

/** 修订里固化的一条跨栈引用取值 */
export interface ProvisionReferenceSnapshot extends ProvisionReference {
  stateSerial?: string;
  digest?: string;
}

/** 修订：一次输入的不可变快照 */
export interface ProvisionRevision {
  id: string;
  stackId: string;
  /** 栈内序号，从 1 递增 */
  seq: number;
  templateVersionId: string;
  /** 非敏感变量：变量名到 JSON 字面量 */
  variables?: Record<string, string>;
  /** 已取值的敏感变量名（取值不返回） */
  sensitiveNames?: string[];
  refs?: ProvisionReferenceSnapshot[];
  /** 只升级了模板版本而变量未变 */
  upgrade?: boolean;
  note?: string;
  createTime?: string;
  createUser?: string;
}

/** 资源栈 */
export interface ProvisionStack {
  id: string;
  name: string;
  description?: string;
  templateId: string;
  accountId: string;
  region: string;
  env?: string;
  /** 生产环境：栈内全部资源受保护 */
  production?: boolean;
  tier: ProvisionTier;
  ownerUser?: string;
  /** 「禁止销毁」开关 */
  destroyProtect?: boolean;
  /** 最近一次关闭「禁止销毁」的用户；此人不能批准本栈的销毁许可 */
  protectOffUser?: string;
  status: ProvisionStackStatus;
  currentRevisionId?: string;
  /** 在途的运行；非空期间不能再发起任何运行 */
  activeRunId?: string;
  /** 占着「当前计划」位的计划 */
  activePlanId?: string;
  /** 平台的状态序号；0 = 从未写过状态 */
  stateSerial?: string;
  resourceCount?: number;
  /** 在此时间之前不允许会写状态的运行 */
  fenceUntil?: string;
  /** 最近一次结果未知的执行 */
  unknownRunId?: string;
  lastCheckTime?: string;
  /** 声明过恢复之后尚未核对通过：只允许只读核对 */
  recoveryPending?: boolean;
  /** 有事件请求了只读核对而尚未提交时的请求时间 */
  checkRequestTime?: string;
  /** 待处理的漂移项数（含疑似项）；仅详情返回 */
  openDrifts?: number;
  /** 所用云账号是否接入了操作审计日志；仅详情返回 */
  accountAuditEnabled?: boolean;
  /** 所用云账号是否关联了资源管理的云采集源；仅详情返回 */
  inventoryLinked?: boolean;
  version: number;
  createTime?: string;
  updateTime?: string;
  templateName?: string;
  accountName?: string;
  /** 归属的交付项目；没有归属项目为空（有菜单权限的人都能看到） */
  projectId?: string;
  projectName?: string;
  /** 迁出平台的时间：非空 = 栈内资源已全部移出状态、仍留在云上由平台之外接管（状态为 destroyed） */
  detachedTime?: string;
  /** 进行中的拆分 / 合并；没有为空。仅详情返回 */
  transfer?: ProvisionTransfer;
  /** 栈上有未了结的状态操作（待处理 / 已进计划 / 失败） */
  hasStateOps?: boolean;
}

export interface ProvisionStackDetail {
  stack: ProvisionStack;
  /** 最新的修订（下一次计划缺省用它） */
  latestRevision?: ProvisionRevision;
  references?: ProvisionReference[];
  /** 引用了本栈输出的上层栈 */
  referencedBy?: ProvisionReferenceTo[];
  /** 引用的下层栈输出在修订固化之后变了的变量名（「输入已过期」）：要重新保存配置取到新值，再重新生成计划 */
  staleReferences?: string[];
}

/** 一个可归属的交付项目 */
export interface ProvisionProject {
  id: string;
  name: string;
}

/** 新建栈的入参 */
export interface CreateProvisionStackBody {
  name: string;
  description?: string;
  templateId: string;
  templateVersionId: string;
  accountId: string;
  region: string;
  env?: string;
  production?: boolean;
  tier?: ProvisionTier;
  ownerUser: string;
  destroyProtect?: boolean;
  variables?: Record<string, string>;
  /** 敏感变量，只写不读 */
  variablesSecret?: Record<string, string>;
  references?: ProvisionReference[];
  note?: string;
  /** 归属的交付项目，可选：不填 = 没有归属项目 */
  projectId?: string;
}

/** 编辑栈的入参（名称、模板、云账号、地域、是否生产不可修改） */
export interface UpdateProvisionStackBody {
  description?: string;
  ownerUser: string;
  env?: string;
  tier: ProvisionTier;
  destroyProtect?: boolean;
  version: number;
  /** 变更归属的交付项目：不传 = 不改；传空串 = 改为没有归属项目 */
  projectId?: string;
}

/** 保存修订的入参 */
export interface SaveProvisionRevisionBody {
  /** 不填沿用上一个修订的版本 */
  templateVersionId?: string;
  /** 非敏感变量的完整取值（整体替换） */
  variables?: Record<string, string>;
  /** 不传 = 全部沿用；只要传了任何一个，已取值的敏感变量必须全部重新给出 */
  variablesSecret?: Record<string, string>;
  note?: string;
}

/** 栈当前状态里的一个资源 */
export interface ProvisionStackResource {
  address: string;
  type?: string;
  provider?: string;
  externalId?: string;
  updateTime?: string;
  /** 状态里记下的依赖：不带下标的资源地址 */
  dependsOn?: string[];
  /** 资源管理里对应的登记；没有登记或资源没有云上标识为空 */
  cmdbCiId?: string;
}

/** 状态版本的元数据 */
export interface ProvisionStateVersion {
  id: string;
  serial: string;
  executorSerial?: string;
  lineage?: string;
  sha256?: string;
  size?: number;
  resourceCount?: number;
  /** 写入它的运行；采纳未采纳状态的为空 */
  runId?: string;
  final?: boolean;
  createTime?: string;
}

/** 状态版本恢复申请：把栈的状态恢复到某个旧版本，须另一人批准，由执行引擎写成新的状态版本 */
export interface ProvisionStateRestore {
  id: string;
  stackId: string;
  /** 要恢复到的状态版本 */
  serial: string;
  sha256?: string;
  status: ProvisionStateRestoreStatus;
  reason?: string;
  /** 恢复失败的原因 */
  failReason?: string;
  requestUser?: string;
  reviewUser?: string;
  reviewNote?: string;
  reviewTime?: string;
  /** 恢复后新写入的状态版本；未恢复为 0 */
  resultSerial?: string;
  createTime?: string;
  doneTime?: string;
}

/** 一条漂移项：云上实际与记录的状态不一致、受管资源上的带外写操作，或不在状态里的孤儿资源 */
export interface ProvisionDrift {
  id: string;
  stackId: string;
  stackName?: string;
  kind: ProvisionDriftKind;
  /** 发现来源：check 只读核对 / audit 云操作审计日志 / cmdb 资源管理的云采集 */
  source?: string;
  /** confirmed 确认（未处理时栈保持漂移待处理）/ suspected 疑似（只提示） */
  certainty?: 'confirmed' | 'suspected';
  status: ProvisionDriftStatus;
  /** 资源实例地址；孤儿资源与外部写操作为空 */
  address?: string;
  resourceType?: string;
  externalId?: string;
  /** 属性差异的动作：update 属性被改 / delete 资源被带外删除 */
  action?: string;
  /** 被改动的顶层属性名 */
  attributes?: string[];
  /** 补充信息（JSON 对象文本）：审计事件的摘要，敏感值已打码 */
  detail?: string;
  /** 最近一次读到它的运行 */
  runId?: string;
  seenCount?: number;
  firstTime?: string;
  lastTime?: string;
  /** 处理方式：adopt / revert / waive / close；未处理或自行消失为空 */
  resolution?: ProvisionDriftResolutionKind | '';
  resolutionId?: string;
  resolveUser?: string;
  resolveNote?: string;
  resolveTime?: string;
  /** 属性差异项：采纳时要写回的变量取值（JSON 对象文本，变量名 → 值）；空对象 = 只需更新状态 */
  adoptValues?: string;
  /** 属性差异项：实际值写不回变量的原因；空 = 能写回或不涉及 */
  adoptBlocker?: string;
}

/** 一组豁免：同一资源地址上被豁免的属性 */
export interface ProvisionWaiverGroup {
  address: string;
  attributes?: string[];
}

/** 生效中的一条豁免：这个资源的这个属性与配置不一致时不再算漂移 */
export interface ProvisionWaiver {
  address: string;
  attribute: string;
  resolutionId?: string;
  createUser?: string;
  createTime?: string;
}

/** 带外变更的处理申请：采纳 / 豁免 / 关闭须另一人批准；回滚直接生成回滚计划，随计划审批执行 */
export interface ProvisionDriftResolution {
  id: string;
  stackId: string;
  stackName?: string;
  kind: ProvisionDriftResolutionKind;
  status: ProvisionDriftResolutionStatus;
  driftIds?: string[];
  waivers?: ProvisionWaiverGroup[];
  reason?: string;
  failReason?: string;
  requestUser?: string;
  reviewUser?: string;
  reviewNote?: string;
  reviewTime?: string;
  /** 采纳 / 回滚引出的运行 */
  runId?: string;
  /** 回滚计划 */
  planId?: string;
  /** 采纳申请：批准后随状态同步成功一起写回的变量取值（JSON 对象文本） */
  variables?: string;
  /** 采纳写回变量生成的新修订；没有写回或尚未完成为空 */
  revisionId?: string;
  createTime?: string;
  doneTime?: string;
}

/** 云账号某个地域的审计日志接入进度 */
export interface ProvisionAuditCursor {
  region: string;
  /** 已读到的审计事件时间；空 = 还没拉取过 */
  cursorTime?: string;
  lastPullTime?: string;
  lastError?: string;
  failCount?: number;
  /** 累计入库的事件数 */
  events?: string;
}

/** 栈的一个输出值；敏感输出不返回取值 */
export interface ProvisionOutput {
  name: string;
  sensitive?: boolean;
  /** JSON 字面量 */
  value?: string;
}

export interface ProvisionStackOutputs {
  stateSerial?: string;
  outputs?: ProvisionOutput[];
}

/** 一个资源实例的变化 */
export interface ProvisionResourceChange {
  address: string;
  type?: string;
  provider?: string;
  action: ProvisionChangeAction;
  createBeforeDestroy?: boolean;
  /** 引起替换的属性路径 */
  replacePaths?: string[];
  externalId?: string;
  /** 变化前的属性（JSON 对象文本，敏感值已打码） */
  before?: string;
  /** 变化后的属性（JSON 对象文本；执行后才知道的值为 null） */
  after?: string;
  /** 执行后才知道的属性路径 */
  unknown?: string[];
  /** 资源经模板里的 moved 声明改了地址时的原地址 */
  previousAddress?: string;
}

export interface ProvisionOutputChange {
  name: string;
  action: string;
  sensitive?: boolean;
}

/** 变更集：只含有变化的资源，按地址升序 */
export interface ProvisionChangeSet {
  resources?: ProvisionResourceChange[];
  outputs?: ProvisionOutputChange[];
}

export interface ProvisionCounts {
  create?: number;
  update?: number;
  replace?: number;
  delete?: number;
}

/** 失败原因的归类：页面据此给出常见原因的说明，原文留在 message 里 */
export type ProvisionErrorCategory =
  | 'quota'
  | 'out_of_stock'
  | 'throttling'
  | 'invalid_parameter'
  | 'permission_denied'
  | 'not_found'
  | 'conflict'
  | 'timeout';

export interface ProvisionResourceFailure {
  address: string;
  message?: string;
  /** 失败原因的归类；归不进去为空 */
  category?: ProvisionErrorCategory;
}

/** 一次运行 */
export interface ProvisionRun {
  id: string;
  stackId: string;
  stackName?: string;
  revisionId?: string;
  /** 执行类运行要执行的计划 */
  planId?: string;
  kind: ProvisionRunKind;
  /** 整栈销毁 */
  destroy?: boolean;
  status: ProvisionRunStatus;
  /** 节点上报的结束方式；未结束或节点失联为空 */
  outcome?: string;
  /** 执行类：是否已调用过执行命令（为 true 即云上资源可能已被改动） */
  applied?: boolean;
  error?: string;
  counts?: ProvisionCounts;
  failures?: ProvisionResourceFailure[];
  /** 静态检查不通过的原因 */
  violations?: string[];
  /** 计划类：生成的变更集；仅详情返回 */
  changeset?: ProvisionChangeSet;
  /** 实际与状态的差异；仅详情返回 */
  drift?: ProvisionChangeSet;
  baseSerial?: string;
  timeoutS?: number;
  creator?: string;
  stopRequested?: boolean;
  stopUser?: string;
  runnerId?: string;
  logSeq?: string;
  logTruncated?: boolean;
  eventSeq?: string;
  createTime?: string;
  startTime?: string;
  finishTime?: string;
  /** 控制面是否已把结果反映到栈状态与计划 */
  settled?: boolean;
  /** 执行这次运行用的执行镜像（按摘要固定）；不用容器或还没结束时为空 */
  executorImage?: string;
  /** 整体失败原因的归类；归不进去为空 */
  errorCategory?: ProvisionErrorCategory;
  /** 计划类：是否回滚带外变更（实际与状态有差异时照常生成计划） */
  revert?: boolean;
  /** 触发来源；空按人提交处理 */
  trigger?: ProvisionRunTrigger | '';
  /** 豁免没有生效的原因：豁免加入后配置无法加载，节点丢弃全部豁免后重新运行 */
  waiversDropped?: string;
  /** 迁出平台：从状态里移出的资源数 */
  detached?: number;
  /**
   * 会改状态的运行失败时，执行节点不能确认平台里的状态就是执行器最后写出的那一份（云上可能有不在状态里的资源）。
   * 后端的运行结果里有这一项（state_at_risk），接口返回了才有值。
   */
  stateAtRisk?: boolean;
}

export interface ProvisionRunLog {
  seq: string;
  content: string;
}

export interface ProvisionRunLogs {
  items?: ProvisionRunLog[];
  /** 运行是否已结束 */
  finished?: boolean;
  truncated?: boolean;
}

/** 资源级的进度事件 */
export interface ProvisionRunEvent {
  seq: string;
  address: string;
  action?: string;
  /** start / complete / errored */
  phase?: string;
  message?: string;
  elapsedMillis?: string;
  createTime?: string;
}

/** 守卫的一条发现 */
/** 连带删除的类别：这类资源被销毁时，云上会跟着一起没了的东西 */
export type ProvisionCascadeKind =
  | 'attached_disks'
  | 'public_ip'
  | 'backups'
  | 'data'
  | 'objects'
  | 'encrypted_data'
  | 'listeners';

export interface ProvisionGuardFinding {
  level: ProvisionGuardLevel;
  rule: string;
  /** 涉及的资源地址；针对整个计划的发现为空；cascade_delete 时是资源类型（同类资源合并成一条） */
  address?: string;
  detail?: string;
  /** 该发现涉及的资源数（cascade_delete：同类资源合并成一条时的资源个数） */
  count?: number;
  /** 连带删除的类别；只有 cascade_delete 有 */
  cascade?: ProvisionCascadeKind[];
}

/** 一次审批表态 */
export interface ProvisionApproval {
  userId: string;
  /** 是否以高级审批权限表态 */
  elevated?: boolean;
  approved?: boolean;
  comment?: string;
  createTime?: string;
}

/** 变更计划 */
export interface ProvisionPlan {
  id: string;
  stackId: string;
  stackName?: string;
  revisionId?: string;
  /** 生成它的计划类运行 */
  runId?: string;
  status: ProvisionPlanStatus;
  destroy?: boolean;
  baseSerial?: string;
  /** 仅详情返回 */
  changeset?: ProvisionChangeSet;
  changesetDigest?: string;
  counts?: ProvisionCounts;
  guard?: ProvisionGuardFinding[];
  /** 需要升级审批（两人批准，至少一人有高级审批权限） */
  elevated?: boolean;
  /** 本计划消耗的销毁许可 */
  permitId?: string;
  expireTime?: string;
  /** 冷静期截止时间：批准后在此之前不执行，期间可撤回 */
  executeAfter?: string;
  applyRunId?: string;
  /** 作废、过期、撤回的原因 */
  voidReason?: string;
  creator?: string;
  version?: number;
  createTime?: string;
  updateTime?: string;
  approvals?: ProvisionApproval[];
  /** 本计划会改变或删除的输出被哪些上层栈引用（执行之后它们要重新保存配置、重新计划）；仅详情返回 */
  dependents?: ProvisionReferenceTo[];
  /** 回滚计划：由「回滚带外变更」引出，栈处于漂移待处理时也可以执行 */
  revert?: boolean;
  /** 回滚计划要覆盖的带外改动（敏感值已打码）；仅详情返回 */
  drift?: ProvisionChangeSet;
  /** 费用预估（所用模板版本带估价规则时返回） */
  costEstimate?: ProvisionCostEstimate;
}

export interface ProvisionPermitTarget {
  address: string;
  externalId?: string;
}

/** 销毁许可：对点名的资源（或整栈）放行一次销毁，一次性 */
export interface ProvisionPermit {
  id: string;
  stackId: string;
  stackName?: string;
  status: ProvisionPermitStatus;
  wholeStack?: boolean;
  targets?: ProvisionPermitTarget[];
  reason?: string;
  /** 备份情况说明 */
  backupNote?: string;
  expireTime?: string;
  usedPlanId?: string;
  creator?: string;
  version?: number;
  createTime?: string;
  updateTime?: string;
  approvals?: ProvisionApproval[];
}

export interface CreateProvisionPermitBody {
  stackId: string;
  wholeStack?: boolean;
  /** 点名的资源地址（非整栈时必填），须存在于栈的当前状态里 */
  addresses?: string[];
  reason: string;
  backupNote: string;
  /** 有效期（秒）；0 取缺省 24 小时，至多 7 天 */
  ttlSeconds?: number;
}

/** 全局开关 */
export interface ProvisionControl {
  paused?: boolean;
  pauseReason?: string;
  pauseUser?: string;
  pauseTime?: string;
  /** 恢复纪元：每声明一次恢复加一 */
  recoveryEpoch?: number;
  recoveryUser?: string;
  recoveryTime?: string;
}

/** 执行节点概况：没有任何启用的节点 = 还没部署执行引擎与节点，或节点都被停用，运行会一直排队 */
export interface ProvisionRunnerSummary {
  /** 启用且未删除的节点数 */
  registered?: number;
  /** 其中在线的节点数 */
  online?: number;
}

/** 发起恢复后一致性检查的结果 */
export interface ProvisionRecoveryChecks {
  /** 已提交只读核对的栈数 */
  submitted?: number;
  /** 跳过的栈数（有在途的运行或未结束的计划） */
  skipped?: number;
}

/** 未采纳的状态：节点上传了但平台没有直接采纳的状态文件 */
export interface ProvisionPendingState {
  id: string;
  stackId: string;
  runId?: string;
  status: ProvisionPendingStateStatus;
  /** 没有被直接采纳的原因（或采纳失败的原因） */
  reason?: string;
  lineage?: string;
  executorSerial?: string;
  sha256?: string;
  size?: number;
  resourceCount?: number;
  reviewUser?: string;
  reviewNote?: string;
  reviewTime?: string;
  createTime?: string;
}

/**
 * 写凭据的临时凭据签发配置。配置之后，读写凭据里的长期密钥只由执行引擎用来向云厂商换取临时凭据，
 * 每次执行拿到一份只在这一次运行期间有效的临时凭据。
 */
export interface ProvisionWriteSts {
  /** 签发方式：aliyun（阿里云）| tencent（腾讯云） */
  kind: string;
  /** 要扮演的角色；资源的读写权限授在这个角色上 */
  roleArn: string;
  /** 角色的最大会话时长（秒），900 到 43200；0 取缺省 3600 */
  maxDurationSeconds?: number;
  /** 接入地域（如 ap-guangzhou）；只有腾讯云用 */
  region?: string;
}

/** 云账号的可编辑部分；凭据只写不读，响应里恒为空 */
export interface ProvisionAccountSpec {
  name: string;
  /** 云厂商标识（如 alicloud），仅用于展示与筛选 */
  provider: string;
  description?: string;
  /** 只读凭据：环境变量名到取值；编辑时不传表示保留原值 */
  readEnvSecret?: Record<string, string>;
  /** 写凭据：只下发给执行类运行；编辑时不传表示保留原值 */
  writeEnvSecret?: Record<string, string>;
  /** 派生值：配置了临时凭据签发（writeSts）为真。请求里传了也会被忽略 */
  writeFenceable?: boolean;
  /** 临时凭据签发配置；不传 = 不签发，执行类运行直接拿到长期密钥。配置不含密钥，原样回显 */
  writeSts?: ProvisionWriteSts;
  /** 是否允许生产环境的栈用本账号执行 */
  allowProduction?: boolean;
  /** 同时进行的运行数上限，1-20；0 取缺省 3 */
  maxConcurrency?: number;
  paused?: boolean;
  pauseReason?: string;
  /** 是否接入这个云账号的操作审计日志（只读凭据须有查询审计事件的权限）；仍有严格档的栈在用时不能关 */
  auditEnabled?: boolean;
  /** 登记的自动化身份：它们对受管资源的写操作只触发一次只读核对，不直接算带外变更；至多 50 个 */
  auditIdentities?: ProvisionAuditIdentity[];
  /** 对应的资源管理云采集源；执行成功后触发它同步一次。空 = 不触发 */
  cmdbSourceId?: string;
}

/** 自动化身份的匹配方式：principal 身份标识 / access_key 访问密钥 ID / name 用户名或角色名 */
export type ProvisionAuditIdentityMatch = 'principal' | 'access_key' | 'name';

/** 云账号登记的一个自动化身份（备份、弹性伸缩、运维平台） */
export interface ProvisionAuditIdentity {
  match: ProvisionAuditIdentityMatch;
  value: string;
  note?: string;
}

export interface ProvisionAccount {
  id: string;
  spec: ProvisionAccountSpec;
  version: number;
  createTime?: string;
  updateTime?: string;
}

/** 一组凭据的连通性结论：ok 云认可；failed 云拒绝；unknown 这次没问到；unsupported 这家云或这组凭据不支持检查 */
export type ProvisionVerifyStatus = 'ok' | 'failed' | 'unknown' | 'unsupported';

export interface ProvisionCredentialCheck {
  status?: ProvisionVerifyStatus | '';
  /** 凭据所属的云账号（主账号）标识，仅 ok 时有 */
  accountId?: string;
  /** 凭据对应身份的 ARN，仅 ok 时有 */
  principal?: string;
  /** 失败或没有结论时的说明（云返回的原文，已打码） */
  message?: string;
}

export interface ProvisionAccountVerifyResult {
  read?: ProvisionCredentialCheck;
  write?: ProvisionCredentialCheck;
}

export interface ProvisionTemplateSpec {
  name: string;
  layer?: ProvisionLayer | '';
  description?: string;
  enabled?: boolean;
  /** 服务目录里的分类；不填 = 未分类 */
  category?: ProvisionTemplateCategory | '';
  /** 可申请这个模板的角色 ID；不填 = 不限 */
  applyRoles?: string[];
}

export interface ProvisionTemplate {
  id: string;
  spec: ProvisionTemplateSpec;
  version: number;
  createTime?: string;
  updateTime?: string;
  /** 平台内置的模板：不能改名、不能删除 */
  builtin?: boolean;
  /** 最新的模板版本；没有版本为空 */
  latestVersionId?: string;
  latestLabel?: string;
  versionCount?: number;
}

export interface ProvisionVariableOption {
  label?: string;
  /** JSON 字面量 */
  value: string;
}

/** 模板版本里定义的一个表单变量 */
export interface ProvisionVariable {
  name: string;
  type: ProvisionVariableType;
  label?: string;
  help?: string;
  required?: boolean;
  sensitive?: boolean;
  /** 建栈后不可修改 */
  immutable?: boolean;
  /** 缺省值（JSON 字面量） */
  defaultValue?: string;
  options?: ProvisionVariableOption[];
  /** 表单里的分组名；不填 = 不分组 */
  group?: string;
  /** 显隐联动：被引用的变量取给定取值之一时才显示（也才要求必填） */
  showIf?: ProvisionVariableCondition;
  /** 取值校验（长度、格式、范围、条数） */
  rule?: ProvisionVariableRule;
  /** 实时候选项：取值从云上实时查，替代 options；仅 string / list 可用 */
  optionsSource?: ProvisionVariableSource;
}

/** 模板版本：一经发布不可修改 */
export interface ProvisionTemplateVersion {
  id: string;
  templateId: string;
  label: string;
  note?: string;
  /** 文件名到内容；列表接口不返回 */
  files?: Record<string, string>;
  filesSha256?: string;
  variables?: ProvisionVariable[];
  /** 允许使用的 provider 来源地址 */
  providers?: string[];
  /** 本模板额外登记的有状态资源类型 */
  protectedTypes?: string[];
  /** 运行最长时限（秒）；0 / 不填 = 沿用平台配置 */
  runTimeoutS?: number;
  createTime?: string;
  createUser?: string;
  /** 估价规则；不估价为空 */
  pricing?: ProvisionPricing;
  /** 执行器校验的结果 */
  validateStatus?: ProvisionValidateStatus;
  /** 最近一次校验结束的时间 */
  validateTime?: string;
  validationErrors?: number;
  validationWarnings?: number;
  /** 最近一次校验读到的诊断（错误在前），最多 100 条 */
  diagnostics?: ProvisionDiagnostic[];
}

/** 模板版本的提醒种类 */
export type ProvisionTemplateWarningCode =
  /** 有状态资源用了按序号展开（count）的写法：删掉中间一项，后面的全部错位重建 */
  | 'count_indexed_stateful'
  /** 有状态资源的删除保护属性写成了关闭 */
  | 'deletion_guard_off';

/** 模板版本登记时的提醒（不阻断登记） */
export interface ProvisionTemplateWarning {
  code: ProvisionTemplateWarningCode;
  /** 涉及的资源地址 */
  address?: string;
  /** 补充说明：删除保护的提醒写属性名 */
  detail?: string;
  /** 资源所在的模板文件（在子模块里时才有） */
  file?: string;
}

export interface CreateProvisionTemplateVersionBody {
  label: string;
  note?: string;
  files: Record<string, string>;
  variables?: ProvisionVariable[];
  providers: string[];
  protectedTypes?: string[];
  /** 运行最长时限（秒）：0 = 沿用平台配置，否则 60 到 86400 */
  runTimeoutS?: number;
  /** 估价规则，可选；之后可以单独修改 */
  pricing?: ProvisionPricing;
}

export interface ProvisionRunnerSpec {
  name: string;
  enabled?: boolean;
  description?: string;
}

/** 执行节点 */
export interface ProvisionRunner {
  id: string;
  spec: ProvisionRunnerSpec;
  online?: boolean;
  lastSeen?: string;
  agentVersion?: string;
  hostname?: string;
  /** 并发容量 */
  capacity?: number;
  running?: number;
  /** 正在排空（不再领取新任务） */
  draining?: boolean;
  contract?: number;
  version: number;
  createTime?: string;
  updateTime?: string;
}

// ---- 三期：状态操作 / 迁移 / 状态迁入导出 ----

/** 状态操作的种类：import 导入云上已有的资源 / forget 把资源移出状态而不销毁 */
export type ProvisionStateOpKind = 'import' | 'forget';

/** 状态操作的状态：pending 待处理 / planned 已进计划 / done 已完成 / failed 失败 / cancelled 已取消 */
export type ProvisionStateOpStatus =
  | 'pending'
  | 'planned'
  | 'done'
  | 'failed'
  | 'cancelled';

/** 一条状态操作：随下一次变更计划带上，审批执行后才真正改状态，不改云上资源 */
export interface ProvisionStateOp {
  id: string;
  kind: ProvisionStateOpKind;
  /** 资源在栈里的地址 */
  address: string;
  /** 资源类型（导入时登记的） */
  resourceType?: string;
  /** 云上标识（导入时） */
  externalId?: string;
  /** 来源：manual 人在栈上登记 / orphan 从疑似孤儿资源导入 / transfer 栈迁移 */
  source?: string;
  status: ProvisionStateOpStatus;
  /** 带上它的变更计划 */
  planId?: string;
  /** 从哪条漂移项导入 */
  driftId?: string;
  /** 失败原因（status = failed） */
  failReason?: string;
  note?: string;
  createUser?: string;
  createTime?: string;
}

/** 状态文件里的一个资源（迁入预检） */
export interface ProvisionStateResourceRef {
  address: string;
  type?: string;
  externalId?: string;
}

/** 迁入状态文件的预检结果（不写入） */
export interface ProvisionStateInspection {
  /** 状态文件里的序号 */
  serial?: string;
  /** 状态里的资源，按地址升序 */
  resources?: ProvisionStateResourceRef[];
  /** 已属于别的栈的云上标识：有则不能迁入 */
  foreignResources?: string[];
}

/** 迁入状态文件的结果 */
export interface ProvisionStateImportResult {
  /** 写入的状态版本 */
  stateVersion?: ProvisionStateVersion;
  resourceCount?: string;
  /** 迁入后平台自动提交的确认计划那条运行；没有提交成为空 */
  confirmRunId?: string;
}

/** 栈迁移的状态：importing 目标栈导入中 / forgetting 源栈移出中 / done 完成 / failed 失败 */
export type ProvisionTransferStatus =
  | 'importing'
  | 'forgetting'
  | 'done'
  | 'failed';

/** 栈迁移的步骤，按先后 */
export type ProvisionTransferStep =
  | 'plan_import'
  | 'apply_import'
  | 'verify_import'
  | 'plan_forget'
  | 'apply_forget'
  | 'verify_forget';
export const PROVISION_TRANSFER_STEPS: readonly ProvisionTransferStep[] = [
  'plan_import',
  'apply_import',
  'verify_import',
  'plan_forget',
  'apply_forget',
  'verify_forget',
];

/** 迁移的一个资源：source 源栈里的地址，target 目标栈里的地址 */
export interface ProvisionTransferItem {
  source: string;
  target: string;
  externalId?: string;
  resourceType?: string;
}

/** 一次栈的拆分 / 合并：把一组资源从源栈迁到目标栈 */
export interface ProvisionTransfer {
  id: string;
  sourceStackId: string;
  sourceStackName?: string;
  targetStackId: string;
  targetStackName?: string;
  status: ProvisionTransferStatus;
  step?: ProvisionTransferStep;
  items?: ProvisionTransferItem[];
  currentPlanId?: string;
  currentRunId?: string;
  failReason?: string;
  createUser?: string;
  createTime?: string;
  doneTime?: string;
}

/** 发起栈迁移的入参：资源 1 到 200 项 */
export interface CreateProvisionTransferBody {
  sourceStackId: string;
  targetStackId: string;
  items: { source: string; target: string }[];
}

// ---- 三期：模板表单 / 校验 / 估价 / 候选项 ----

/** 服务目录里模板的分类 */
export type ProvisionTemplateCategory =
  | 'compute'
  | 'database'
  | 'network'
  | 'storage'
  | 'cache'
  | 'other';
export const PROVISION_TEMPLATE_CATEGORIES: readonly ProvisionTemplateCategory[] =
  ['compute', 'database', 'network', 'storage', 'cache', 'other'];

/** 变量的显隐联动 */
export interface ProvisionVariableCondition {
  /** 被引用的变量（string / number / bool 类型的另一个变量） */
  variable: string;
  /** 被引用的变量取这些值之一（JSON 字面量）时显示，1-50 项 */
  values: string[];
}

/** 变量取值的校验规则：字符串用 minLen / maxLen / pattern，数字用 min / max，列表与映射用 minItems / maxItems */
export interface ProvisionVariableRule {
  minLen?: number;
  maxLen?: number;
  /** 正则表达式（Go 语法），整串匹配，至多 512 字符 */
  pattern?: string;
  min?: number;
  max?: number;
  minItems?: number;
  maxItems?: number;
}

/** 实时候选项的查询 */
export type ProvisionOptionsQuery =
  | 'zones'
  | 'instance_types'
  | 'images'
  | 'vpcs'
  | 'vswitches'
  | 'security_groups';
export const PROVISION_OPTIONS_QUERIES: readonly ProvisionOptionsQuery[] = [
  'zones',
  'instance_types',
  'images',
  'vpcs',
  'vswitches',
  'security_groups',
];

/** 变量的实时候选项来源 */
export interface ProvisionVariableSource {
  query: ProvisionOptionsQuery;
  /** 查询依赖的变量名（专有网络 / 可用区）；不填 = 不依赖 */
  param?: string;
}

/** 执行器校验的结果：none 未校验 pending 校验中 passed 通过 failed 不通过 */
export type ProvisionValidateStatus = 'none' | 'pending' | 'passed' | 'failed';

/** 执行器校验的一条诊断 */
export interface ProvisionDiagnostic {
  severity?: 'error' | 'warning';
  summary?: string;
  detail?: string;
  file?: string;
  line?: number;
  column?: number;
}

/** 一条估价规则 */
export interface ProvisionPriceItem {
  /** 资源地址前缀（不带下标）：alicloud_instance. 匹配这个类型的全部资源 */
  resource: string;
  /** 按这个顶层属性的取值查价；不填 = 不分取值，一律按 monthly */
  attribute?: string;
  /** 属性取值 → 月费用（十进制字符串，至多两位小数） */
  prices?: Record<string, string>;
  /** 不分取值时的月费用（十进制字符串，至多两位小数） */
  monthly?: string;
  label?: string;
}

/** 模板版本的估价规则 */
export interface ProvisionPricing {
  /** 币种（ISO 4217，三个大写字母） */
  currency: string;
  items?: ProvisionPriceItem[];
}

/** 一类资源的月费用（变更后）；金额是「分」，int64 以字符串传 */
export interface ProvisionCostLine {
  resource?: string;
  label?: string;
  count?: number;
  monthly?: string;
}

/** 费用预估；金额是「分」，int64 以字符串传 */
export interface ProvisionCostEstimate {
  currency?: string;
  before?: string;
  after?: string;
  /** after - before，可为负 */
  delta?: string;
  /** 估不出来的资源地址 */
  unpriced?: string[];
  lines?: ProvisionCostLine[];
}

/** 实时候选项的一项 */
export interface ProvisionOptionItem {
  value: string;
  label?: string;
  /** 补充说明（规格的核数与内存、镜像的系统……） */
  detail?: string;
}
