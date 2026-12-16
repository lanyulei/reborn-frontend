/** 资源编排域的枚举元数据（文案以 i18n 键表达）、上限与状态判断。 */
import type {
  ProvisionChangeAction,
  ProvisionGuardLevel,
  ProvisionLayer,
  ProvisionPendingStateStatus,
  ProvisionPermitStatus,
  ProvisionPlan,
  ProvisionPlanStatus,
  ProvisionRun,
  ProvisionRunKind,
  ProvisionRunStatus,
  ProvisionStack,
  ProvisionStackStatus,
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
};
export const ACTIONS: readonly ProvisionChangeAction[] = [
  'delete',
  'replace',
  'update',
  'create',
];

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
};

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
  /** 销毁许可有效期的上限（小时） */
  permitTtlHoursMax: 168,
  maxConcurrency: 20,
} as const;

export const REGION_REGEX = /^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/;
export const VARIABLE_NAME_REGEX = /^[a-z][a-z0-9_]{0,63}$/;
export const ENV_NAME_REGEX = /^[A-Z_][A-Z0-9_]{0,63}$/;
export const PROVIDER_REGEX = /^[a-z][a-z0-9_]{0,31}$/;
export const VERSION_LABEL_REGEX = /^[A-Za-z0-9][A-Za-z0-9._-]{0,31}$/;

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
