/**
 * 插件管理页的纯逻辑：枚举元数据、上限表单与接口载荷的互转、发现列表与宿主实例的归纳。
 * 取值范围同后端 kit/pluginhost（contract.go）。
 */
import type {
  PluginAudit,
  PluginAuditAction,
  PluginBundle,
  PluginDiscovery,
  PluginDiscoveryStatus,
  PluginGroup,
  PluginHost,
  PluginInstanceState,
  PluginLimits,
  UpdateBundlePayload,
} from '@/services/system/plugin';
import type { EnumMeta } from '@/utils/i18n';

/** 分组元数据与展示顺序 */
export const PLUGIN_GROUP_META: EnumMeta<PluginGroup> = {
  notify: { textId: 'enum.plugin.group.notify', status: 'Processing' },
  cmdb: { textId: 'enum.plugin.group.cmdb', status: 'Processing' },
};
export const PLUGIN_GROUP_ORDER: readonly PluginGroup[] = ['notify', 'cmdb'];

/** 实例状态元数据 */
export const PLUGIN_STATE_META: EnumMeta<PluginInstanceState> = {
  running: { textId: 'enum.plugin.state.running', status: 'Success' },
  stopped: { textId: 'enum.plugin.state.stopped', status: 'Default' },
  backoff: { textId: 'enum.plugin.state.backoff', status: 'Warning' },
  quarantined: { textId: 'enum.plugin.state.quarantined', status: 'Error' },
  disabled: { textId: 'enum.plugin.state.disabled', status: 'Default' },
  failed: { textId: 'enum.plugin.state.failed', status: 'Error' },
};

/** 发现的文件的状态：文案与标签色 */
export const PLUGIN_DISCOVERY_META: Record<
  PluginDiscoveryStatus,
  { textId: string; color: string }
> = {
  PLUGIN_DISCOVERY_STATUS_NEW: {
    textId: 'enum.plugin.discovery.new',
    color: 'processing',
  },
  PLUGIN_DISCOVERY_STATUS_UPGRADE: {
    textId: 'enum.plugin.discovery.upgrade',
    color: 'warning',
  },
  PLUGIN_DISCOVERY_STATUS_PREVIOUS: {
    textId: 'enum.plugin.discovery.previous',
    color: 'default',
  },
  PLUGIN_DISCOVERY_STATUS_REGISTERED: {
    textId: 'enum.plugin.discovery.registered',
    color: 'default',
  },
  PLUGIN_DISCOVERY_STATUS_INVALID: {
    textId: 'enum.plugin.discovery.invalid',
    color: 'error',
  },
};

/** 操作记录的动作 → 文案键 */
export const PLUGIN_AUDIT_ACTIONS: readonly PluginAuditAction[] = [
  'create',
  'upgrade',
  'update',
  'enable',
  'disable',
  'restart',
  'delete',
];

/** 各项上限的取值范围（表单 min / max） */
export const PLUGIN_LIMIT_RANGE = {
  memoryMb: [16, 65536],
  cpus: [0.05, 64],
  pids: [16, 4096],
  maxConcurrency: [1, 1024],
  callTimeoutMs: [100, 600000],
  idleTimeoutS: [0, 86400],
  maxResponseMb: [1, 64],
} as const;

export type PluginLimitKey = keyof typeof PLUGIN_LIMIT_RANGE;
export const PLUGIN_LIMIT_KEYS = Object.keys(
  PLUGIN_LIMIT_RANGE,
) as PluginLimitKey[];

/** 编辑表单值：上限各项留空 = 取缺省值 */
export type PluginFormValues = {
  remark?: string;
} & Partial<Record<PluginLimitKey, number>>;

/** int64 字符串 / 数字 → 正数；缺省、0、非数字都算「未设置」 */
const positive = (value?: string | number): number | undefined => {
  const n = Number(value ?? 0);
  return Number.isFinite(n) && n > 0 ? n : undefined;
};

/** 表单值 → 上限载荷：未填的项不带（后端取缺省值） */
export const buildLimits = (values: PluginFormValues): PluginLimits => {
  const limits: PluginLimits = {};
  for (const key of PLUGIN_LIMIT_KEYS) {
    const n = positive(values[key]);
    if (n !== undefined) limits[key] = n;
  }
  return limits;
};

/** 表单值 → 更新载荷（后端只在上限确有变化时才升规格版本） */
export const buildUpdatePayload = (
  values: PluginFormValues,
): UpdateBundlePayload => ({
  limits: buildLimits(values),
  remark: values.remark?.trim() ?? '',
});

/** 详情 → 表单初值 */
export const toFormValues = (bundle: PluginBundle): PluginFormValues => {
  const values: PluginFormValues = { remark: bundle.remark || undefined };
  for (const key of PLUGIN_LIMIT_KEYS) {
    values[key] = positive(bundle.limits?.[key]);
  }
  return values;
};

/** 实例汇总：在线实例数与其中异常的数量 */
export const instanceSummary = (
  bundle: Pick<PluginBundle, 'instanceTotal' | 'instanceFailed'>,
): { total: number; failed: number } => ({
  total: Number(bundle.instanceTotal ?? 0) || 0,
  failed: Number(bundle.instanceFailed ?? 0) || 0,
});

/** 发现的文件在实例上的覆盖情况 */
export const discoveryCoverage = (
  d: Pick<PluginDiscovery, 'instanceIds' | 'hostTotal'>,
): { have: number; total: number; full: boolean } => {
  const have = d.instanceIds?.length ?? 0;
  // 心跳与发现是两次上报：极端情况下总数可能暂时小于已有数
  const total = Math.max(Number(d.hostTotal ?? 0) || 0, have);
  return { have, total, full: have > 0 && have === total };
};

/** 签名情况：verified = 各实例都验过；unverified = 有签名但没验过（实例未配公钥或验不过）；none = 没有签名 */
export const discoverySignature = (
  d: Pick<PluginDiscovery, 'signed' | 'signatureVerified'>,
): 'verified' | 'unverified' | 'none' =>
  d.signatureVerified ? 'verified' : d.signed ? 'unverified' : 'none';

/** 发现的文件可以做的操作：登记 / 升级 / 回退到旧版本；已登记与不可用的没有操作 */
export const discoveryAction = (
  d: Pick<PluginDiscovery, 'status'>,
): 'register' | 'upgrade' | 'rollback' | undefined =>
  d.status === 'PLUGIN_DISCOVERY_STATUS_NEW'
    ? 'register'
    : d.status === 'PLUGIN_DISCOVERY_STATUS_UPGRADE'
      ? 'upgrade'
      : d.status === 'PLUGIN_DISCOVERY_STATUS_PREVIOUS'
        ? 'rollback'
        : undefined;

/** 待处理的文件数：新文件与新版本。留在目录里的旧版本不算 */
export const pendingDiscoveries = (items: PluginDiscovery[] | undefined) =>
  (items ?? []).filter((d) => {
    const action = discoveryAction(d);
    return action === 'register' || action === 'upgrade';
  }).length;

/** 在线宿主实例里不满足安全基线的：标识冲突、不要求签名、没有 cgroup 隔离 */
export const hostProblems = (
  hosts: PluginHost[] | undefined,
): { conflict: string[]; unsigned: string[]; noCgroup: string[] } => {
  const live = (hosts ?? []).filter((h) => !h.stale);
  const ids = (list: PluginHost[]) => list.map((h) => h.instanceId).sort();
  return {
    conflict: ids(live.filter((h) => h.conflict)),
    unsigned: ids(live.filter((h) => !h.signatureRequired)),
    noCgroup: ids(live.filter((h) => h.isolation !== 'cgroup')),
  };
};

/** 操作记录的变更摘要：升级「旧版本 → 新版本」，登记给版本，修改列出改了哪些项，其余为空 */
export const auditSummary = (audit: PluginAudit): string => {
  const detail = audit.detail ?? {};
  const text = (key: string) =>
    typeof detail[key] === 'string' ? (detail[key] as string) : '';
  if (audit.action === 'upgrade') {
    return `${text('from_version') || '?'} → ${text('version') || '?'}`;
  }
  if (audit.action === 'create') return text('version');
  if (audit.action === 'update' && Array.isArray(detail.changed)) {
    return detail.changed.filter((x) => typeof x === 'string').join('、');
  }
  return '';
};
