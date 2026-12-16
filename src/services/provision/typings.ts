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

/** 运行类型：plan 计划 / apply 执行 / check 只读核对 / sync 状态跟随实际 */
export type ProvisionRunKind = 'plan' | 'apply' | 'check' | 'sync';
export const PROVISION_RUN_KINDS: readonly ProvisionRunKind[] = [
  'plan',
  'apply',
  'check',
  'sync',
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

/** 资源变化的动作 */
export type ProvisionChangeAction = 'create' | 'update' | 'replace' | 'delete';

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
  version: number;
  createTime?: string;
  updateTime?: string;
  templateName?: string;
  accountName?: string;
}

export interface ProvisionStackDetail {
  stack: ProvisionStack;
  /** 最新的修订（下一次计划缺省用它） */
  latestRevision?: ProvisionRevision;
  references?: ProvisionReference[];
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
}

/** 编辑栈的入参（名称、模板、云账号、地域、是否生产不可修改） */
export interface UpdateProvisionStackBody {
  description?: string;
  ownerUser: string;
  env?: string;
  tier: ProvisionTier;
  destroyProtect?: boolean;
  version: number;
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

export interface ProvisionResourceFailure {
  address: string;
  message?: string;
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
export interface ProvisionGuardFinding {
  level: ProvisionGuardLevel;
  rule: string;
  /** 涉及的资源地址；针对整个计划的发现为空 */
  address?: string;
  detail?: string;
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
  /** 写凭据是否是可按租约续取的短时临时凭据 */
  writeFenceable?: boolean;
  /** 是否允许生产环境的栈用本账号执行 */
  allowProduction?: boolean;
  /** 同时进行的运行数上限，1-20；0 取缺省 3 */
  maxConcurrency?: number;
  paused?: boolean;
  pauseReason?: string;
}

export interface ProvisionAccount {
  id: string;
  spec: ProvisionAccountSpec;
  version: number;
  createTime?: string;
  updateTime?: string;
}

export interface ProvisionTemplateSpec {
  name: string;
  layer?: ProvisionLayer | '';
  description?: string;
  enabled?: boolean;
}

export interface ProvisionTemplate {
  id: string;
  spec: ProvisionTemplateSpec;
  version: number;
  createTime?: string;
  updateTime?: string;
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
  createTime?: string;
  createUser?: string;
}

export interface CreateProvisionTemplateVersionBody {
  label: string;
  note?: string;
  files: Record<string, string>;
  variables?: ProvisionVariable[];
  providers: string[];
  protectedTypes?: string[];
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
