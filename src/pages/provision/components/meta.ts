/** 资源编排域的枚举元数据（文案以 i18n 键表达）、上限与状态判断。 */
import type {
  ProvisionCascadeKind,
  ProvisionChangeAction,
  ProvisionDriftKind,
  ProvisionDriftResolutionKind,
  ProvisionDriftResolutionStatus,
  ProvisionDriftStatus,
  ProvisionErrorCategory,
  ProvisionGuardLevel,
  ProvisionLayer,
  ProvisionPendingStateStatus,
  ProvisionPermitStatus,
  ProvisionPlan,
  ProvisionPlanStatus,
  ProvisionRun,
  ProvisionRunKind,
  ProvisionRunStatus,
  ProvisionRunTrigger,
  ProvisionStack,
  ProvisionStackStatus,
  ProvisionStateRestoreStatus,
  ProvisionTemplateWarningCode,
  ProvisionTier,
  ProvisionVariableType,
} from '@/services/provision/typings';
import type { EnumMeta } from '@/utils/i18n';

const E = 'pages.provision.enum';

export const STACK_STATUS_META: EnumMeta<ProvisionStackStatus> = {
  empty: { textId: `${E}.stackStatus.empty`, status: 'Default' },
  synced: { textId: `${E}.stackStatus.synced`, status: 'Success' },
  partial: { textId: `${E}.stackStatus.partial`, status: 'Warning' },
  needs_check: { textId: `${E}.stackStatus.needs_check`, status: 'Error' },
  drifted: { textId: `${E}.stackStatus.drifted`, status: 'Warning' },
  destroyed: { textId: `${E}.stackStatus.destroyed`, status: 'Default' },
};

export const TIER_META: Record<ProvisionTier, { textId: string }> = {
  standard: { textId: `${E}.tier.standard` },
  strict: { textId: `${E}.tier.strict` },
};

export const LAYER_META: Record<ProvisionLayer, { textId: string }> = {
  network: { textId: `${E}.layer.network` },
  data: { textId: `${E}.layer.data` },
  compute: { textId: `${E}.layer.compute` },
  other: { textId: `${E}.layer.other` },
};

export const RUN_KIND_META: Record<ProvisionRunKind, { textId: string }> = {
  plan: { textId: `${E}.runKind.plan` },
  apply: { textId: `${E}.runKind.apply` },
  check: { textId: `${E}.runKind.check` },
  sync: { textId: `${E}.runKind.sync` },
};

export const RUN_STATUS_META: EnumMeta<ProvisionRunStatus> = {
  queued: { textId: `${E}.runStatus.queued`, status: 'Default' },
  running: { textId: `${E}.runStatus.running`, status: 'Processing' },
  succeeded: { textId: `${E}.runStatus.succeeded`, status: 'Success' },
  failed: { textId: `${E}.runStatus.failed`, status: 'Error' },
  unknown: { textId: `${E}.runStatus.unknown`, status: 'Error' },
  canceled: { textId: `${E}.runStatus.canceled`, status: 'Default' },
};

export const PLAN_STATUS_META: EnumMeta<ProvisionPlanStatus> = {
  blocked: { textId: `${E}.planStatus.blocked`, status: 'Error' },
  pending: { textId: `${E}.planStatus.pending`, status: 'Warning' },
  approved: { textId: `${E}.planStatus.approved`, status: 'Processing' },
  rejected: { textId: `${E}.planStatus.rejected`, status: 'Default' },
  applying: { textId: `${E}.planStatus.applying`, status: 'Processing' },
  applied: { textId: `${E}.planStatus.applied`, status: 'Success' },
  failed: { textId: `${E}.planStatus.failed`, status: 'Error' },
  void: { textId: `${E}.planStatus.void`, status: 'Default' },
  expired: { textId: `${E}.planStatus.expired`, status: 'Default' },
  no_changes: { textId: `${E}.planStatus.no_changes`, status: 'Default' },
};

export const PERMIT_STATUS_META: EnumMeta<ProvisionPermitStatus> = {
  pending: { textId: `${E}.permitStatus.pending`, status: 'Warning' },
  approved: { textId: `${E}.permitStatus.approved`, status: 'Processing' },
  rejected: { textId: `${E}.permitStatus.rejected`, status: 'Default' },
  used: { textId: `${E}.permitStatus.used`, status: 'Success' },
  revoked: { textId: `${E}.permitStatus.revoked`, status: 'Default' },
  expired: { textId: `${E}.permitStatus.expired`, status: 'Default' },
};

export const PENDING_STATE_STATUS_META: EnumMeta<ProvisionPendingStateStatus> =
  {
    pending: { textId: `${E}.pendingStatus.pending`, status: 'Warning' },
    approved: { textId: `${E}.pendingStatus.approved`, status: 'Processing' },
    adopted: { textId: `${E}.pendingStatus.adopted`, status: 'Success' },
    discarded: { textId: `${E}.pendingStatus.discarded`, status: 'Default' },
    failed: { textId: `${E}.pendingStatus.failed`, status: 'Error' },
  };

/** 资源变化的动作：文案与 Tag 颜色 */
export const ACTION_META: Record<
  ProvisionChangeAction,
  { textId: string; color: string }
> = {
  create: { textId: `${E}.action.create`, color: 'success' },
  update: { textId: `${E}.action.update`, color: 'processing' },
  replace: { textId: `${E}.action.replace`, color: 'warning' },
  delete: { textId: `${E}.action.delete`, color: 'error' },
  move: { textId: `${E}.action.move`, color: 'default' },
};
export const ACTIONS: readonly ProvisionChangeAction[] = [
  'delete',
  'replace',
  'update',
  'create',
  'move',
];

/** 状态版本恢复申请的状态 */
export const RESTORE_STATUS_META: EnumMeta<ProvisionStateRestoreStatus> = {
  pending: { textId: `${E}.restoreStatus.pending`, status: 'Warning' },
  approved: { textId: `${E}.restoreStatus.approved`, status: 'Processing' },
  restored: { textId: `${E}.restoreStatus.restored`, status: 'Success' },
  rejected: { textId: `${E}.restoreStatus.rejected`, status: 'Default' },
  failed: { textId: `${E}.restoreStatus.failed`, status: 'Error' },
};

/** 漂移项的种类 */
export const DRIFT_KIND_META: Record<ProvisionDriftKind, { textId: string }> = {
  attribute: { textId: `${E}.driftKind.attribute` },
  external_write: { textId: `${E}.driftKind.external_write` },
  orphan: { textId: `${E}.driftKind.orphan` },
};

/** 漂移项的状态 */
export const DRIFT_STATUS_META: EnumMeta<ProvisionDriftStatus> = {
  open: { textId: `${E}.driftStatus.open`, status: 'Warning' },
  resolved: { textId: `${E}.driftStatus.resolved`, status: 'Success' },
  waived: { textId: `${E}.driftStatus.waived`, status: 'Default' },
  closed: { textId: `${E}.driftStatus.closed`, status: 'Default' },
  cleared: { textId: `${E}.driftStatus.cleared`, status: 'Default' },
};

/** 带外变更的处理方式 */
export const RESOLUTION_KIND_META: Record<
  ProvisionDriftResolutionKind,
  { textId: string }
> = {
  adopt: { textId: `${E}.resolutionKind.adopt` },
  revert: { textId: `${E}.resolutionKind.revert` },
  waive: { textId: `${E}.resolutionKind.waive` },
  close: { textId: `${E}.resolutionKind.close` },
};

/** 处理申请的状态 */
export const RESOLUTION_STATUS_META: EnumMeta<ProvisionDriftResolutionStatus> =
  {
    pending: { textId: `${E}.resolutionStatus.pending`, status: 'Warning' },
    running: { textId: `${E}.resolutionStatus.running`, status: 'Processing' },
    done: { textId: `${E}.resolutionStatus.done`, status: 'Success' },
    failed: { textId: `${E}.resolutionStatus.failed`, status: 'Error' },
    rejected: { textId: `${E}.resolutionStatus.rejected`, status: 'Default' },
  };

/** 运行的触发来源（manual 不单独标注） */
export const TRIGGER_META: Record<ProvisionRunTrigger, { textId: string }> = {
  manual: { textId: `${E}.trigger.manual` },
  schedule: { textId: `${E}.trigger.schedule` },
  event: { textId: `${E}.trigger.event` },
  resolution: { textId: `${E}.trigger.resolution` },
};

export const GUARD_LEVEL_META: Record<
  ProvisionGuardLevel,
  { textId: string; color: string }
> = {
  block: { textId: `${E}.guardLevel.block`, color: 'error' },
  elevated: { textId: `${E}.guardLevel.elevated`, color: 'warning' },
  warn: { textId: `${E}.guardLevel.warn`, color: 'default' },
};

/** 守卫规则的说明；表里没有的规则原样显示规则名 */
export const GUARD_RULE_META: Record<string, { textId: string }> = {
  protected_destroy: { textId: `${E}.guardRule.protected_destroy` },
  destroy_protect: { textId: `${E}.guardRule.destroy_protect` },
  stack_size: { textId: `${E}.guardRule.stack_size` },
  blast_radius: { textId: `${E}.guardRule.blast_radius` },
  missing_tag: { textId: `${E}.guardRule.missing_tag` },
  deletion_guard: { textId: `${E}.guardRule.deletion_guard` },
  upgrade_changes: { textId: `${E}.guardRule.upgrade_changes` },
  stale_reference: { textId: `${E}.guardRule.stale_reference` },
  cascade_delete: { textId: `${E}.guardRule.cascade_delete` },
};

/** 连带删除的类别（守卫发现 cascade_delete 的 cascade）；表里没有的原样显示类别码 */
export const CASCADE_KIND_META: Record<
  ProvisionCascadeKind,
  { textId: string }
> = {
  attached_disks: { textId: `${E}.cascadeKind.attached_disks` },
  public_ip: { textId: `${E}.cascadeKind.public_ip` },
  backups: { textId: `${E}.cascadeKind.backups` },
  data: { textId: `${E}.cascadeKind.data` },
  objects: { textId: `${E}.cascadeKind.objects` },
  encrypted_data: { textId: `${E}.cascadeKind.encrypted_data` },
  listeners: { textId: `${E}.cascadeKind.listeners` },
};

/** 模板版本登记时的提醒（不阻断登记）；表里没有的种类码原样显示 */
export const TEMPLATE_WARNING_META: Record<
  ProvisionTemplateWarningCode,
  { textId: string }
> = {
  count_indexed_stateful: {
    textId: `${E}.templateWarning.count_indexed_stateful`,
  },
  deletion_guard_off: { textId: `${E}.templateWarning.deletion_guard_off` },
};

/** 失败原因归类的顺序：越该先处理的越靠前（配额、库存、权限在限流、超时前面） */
export const ERROR_CATEGORY_ORDER: ProvisionErrorCategory[] = [
  'permission_denied',
  'quota',
  'out_of_stock',
  'invalid_parameter',
  'not_found',
  'conflict',
  'throttling',
  'timeout',
];

/** 失败原因的归类：名称与常见的处理办法；表里没有的类别不显示说明 */
export const ERROR_CATEGORY_META: Record<
  ProvisionErrorCategory,
  { textId: string; hintId: string }
> = {
  permission_denied: {
    textId: `${E}.errorCategory.permission_denied`,
    hintId: `${E}.errorCategory.permission_denied.hint`,
  },
  quota: {
    textId: `${E}.errorCategory.quota`,
    hintId: `${E}.errorCategory.quota.hint`,
  },
  out_of_stock: {
    textId: `${E}.errorCategory.out_of_stock`,
    hintId: `${E}.errorCategory.out_of_stock.hint`,
  },
  invalid_parameter: {
    textId: `${E}.errorCategory.invalid_parameter`,
    hintId: `${E}.errorCategory.invalid_parameter.hint`,
  },
  not_found: {
    textId: `${E}.errorCategory.not_found`,
    hintId: `${E}.errorCategory.not_found.hint`,
  },
  conflict: {
    textId: `${E}.errorCategory.conflict`,
    hintId: `${E}.errorCategory.conflict.hint`,
  },
  throttling: {
    textId: `${E}.errorCategory.throttling`,
    hintId: `${E}.errorCategory.throttling.hint`,
  },
  timeout: {
    textId: `${E}.errorCategory.timeout`,
    hintId: `${E}.errorCategory.timeout.hint`,
  },
};

/** 模板分层的先后（网络基础层 < 数据层 < 计算层）：跨栈引用只能上层引用下层；「其它」层不限制 */
export const LAYER_RANK: Record<ProvisionLayer | '', number> = {
  network: 1,
  data: 2,
  compute: 3,
  other: 0,
  '': 0,
};

/** from 模板的栈能不能引用 to 模板的栈：有一方是「其它」层就不限，否则只能从高往低引用 */
export const canReference = (
  from: ProvisionLayer | '',
  to: ProvisionLayer | '',
): boolean => {
  const a = LAYER_RANK[from] ?? 0;
  const b = LAYER_RANK[to] ?? 0;
  return a === 0 || b === 0 || b < a;
};

/** 按归属项目筛选时「没有归属项目」这一项的取值 */
export const NO_PROJECT_FILTER = '__none__';

/** 节点上报的结束方式；表里没有的原样显示 */
export const OUTCOME_META: Record<string, { textId: string }> = {
  ok: { textId: `${E}.outcome.ok` },
  no_changes: { textId: `${E}.outcome.no_changes` },
  drifted: { textId: `${E}.outcome.drifted` },
  stale: { textId: `${E}.outcome.stale` },
  rejected: { textId: `${E}.outcome.rejected` },
  errored: { textId: `${E}.outcome.errored` },
  interrupted: { textId: `${E}.outcome.interrupted` },
  error: { textId: `${E}.outcome.error` },
};

export const VARIABLE_TYPE_META: Record<
  ProvisionVariableType,
  { textId: string }
> = {
  string: { textId: `${E}.varType.string` },
  number: { textId: `${E}.varType.number` },
  bool: { textId: `${E}.varType.bool` },
  list: { textId: `${E}.varType.list` },
  map: { textId: `${E}.varType.map` },
};

/** 与后端校验一致的上限与格式 */
export const PROVISION_LIMITS = {
  nameMax: 64,
  descriptionMax: 255,
  noteMax: 255,
  commentMax: 512,
  envMax: 64,
  reasonMax: 512,
  references: 50,
  variables: 100,
  envVars: 20,
  permitAddresses: 200,
  /** 一次豁免 / 关闭申请最多指定的漂移项数 */
  driftSelect: 100,
  /** 云账号登记的自动化身份上限 */
  auditIdentities: 50,
  /** 销毁许可有效期的上限（小时） */
  permitTtlHoursMax: 168,
  maxConcurrency: 20,
  /** 角色最大会话时长（秒）的取值范围与缺省 */
  stsDurationMin: 900,
  stsDurationMax: 43200,
  stsDurationDefault: 3600,
} as const;

export const REGION_REGEX = /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/;
export const VARIABLE_NAME_REGEX = /^[a-z][a-z0-9_]{0,63}$/;
export const ENV_NAME_REGEX = /^[A-Z_][A-Z0-9_]{0,63}$/;
export const PROVIDER_REGEX = /^[a-z][a-z0-9_]{0,31}$/;
export const VERSION_LABEL_REGEX = /^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/;

/** 临时凭据的签发方式 */
export const STS_KINDS = ['aliyun', 'tencent'] as const;
export type ProvisionStsKind = (typeof STS_KINDS)[number];

/** 各签发方式接受的角色 ARN 形态与接入地域（与后端的校验一致） */
export const STS_ROLE_ARN_REGEX: Record<ProvisionStsKind, RegExp> = {
  aliyun: /^acs:ram::[0-9]{1,32}:role\/[A-Za-z0-9.@_/-]{1,128}$/,
  tencent: /^qcs::cam::uin\/[0-9]{1,32}:roleName\/[A-Za-z0-9.@_/+=,-]{1,128}$/,
};
/** 角色 ARN 的示例形态（不随语言变）：输入框的占位与格式提示都用它 */
export const STS_ROLE_ARN_EXAMPLE: Record<ProvisionStsKind, string> = {
  aliyun: 'acs:ram::1234567890123456:role/reborn-provisioner',
  tencent: 'qcs::cam::uin/1234567890123456:roleName/reborn-provisioner',
};
export const STS_REGION_REGEX = /^[a-z][a-z0-9-]{1,31}$/;

/** 各签发方式下，读写凭据里必须有的那一对环境变量（访问密钥 ID、密钥）：引擎用它们换取临时凭据 */
export const STS_KEY_ENV: Record<ProvisionStsKind, [string, string]> = {
  aliyun: ['ALICLOUD_ACCESS_KEY', 'ALICLOUD_SECRET_KEY'],
  tencent: ['TENCENTCLOUD_SECRET_ID', 'TENCENTCLOUD_SECRET_KEY'],
};

/** 平台注入的变量：模板必须声明，但不出现在表单里 */
export const PLATFORM_VARIABLES = ['platform_tags', 'platform_region'] as const;

/** 运行是否还没结束（排队中 / 执行中） */
export const isActiveRun = (run?: Pick<ProvisionRun, 'status'>): boolean =>
  run?.status === 'queued' || run?.status === 'running';

/** 计划是否还会变化（等审批、等执行、执行中）：详情页据此自动刷新 */
export const isActivePlan = (plan?: Pick<ProvisionPlan, 'status'>): boolean =>
  plan?.status === 'pending' ||
  plan?.status === 'approved' ||
  plan?.status === 'applying';

/** 栈上是否有在途的运行或计划：期间不能发起新的运行 */
export const isStackBusy = (stack: ProvisionStack): boolean =>
  Boolean(stack.activeRunId || stack.activePlanId);

/** 围栏是否还没过：上一次失联的执行可能还在写云 */
export const isFenced = (stack: ProvisionStack, now: number): boolean =>
  Boolean(stack.fenceUntil) && new Date(stack.fenceUntil ?? '').getTime() > now;
