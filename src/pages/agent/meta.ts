/**
 * 智能体各页共用的枚举元数据（文案键 + 状态色）。
 */
import type {
  FollowupStatus,
  McpAuthType,
  McpSyncStatus,
  MemoryScope,
  MemoryStatus,
  NotifyEvent,
  RunKind,
  RunStatus,
  TriggerKind,
  VerifyStatus,
  WritePolicy,
} from '@/services/agent/typings';
import type { EnumMeta } from '@/utils/i18n';

export const MCP_AUTH_META: EnumMeta<McpAuthType> = {
  none: { textId: 'enum.agent.mcpAuth.none', status: 'Default' },
  bearer: { textId: 'enum.agent.mcpAuth.bearer', status: 'Processing' },
  header: { textId: 'enum.agent.mcpAuth.header', status: 'Processing' },
};

export const MCP_SYNC_META: EnumMeta<McpSyncStatus> = {
  never: { textId: 'enum.agent.mcpSync.never', status: 'Default' },
  ok: { textId: 'enum.agent.mcpSync.ok', status: 'Success' },
  changed: { textId: 'enum.agent.mcpSync.changed', status: 'Warning' },
  failed: { textId: 'enum.agent.mcpSync.failed', status: 'Error' },
};

export const TRIGGER_KIND_META: EnumMeta<TriggerKind> = {
  manual: { textId: 'enum.agent.trigger.manual', status: 'Default' },
  schedule: { textId: 'enum.agent.trigger.schedule', status: 'Processing' },
  incident: { textId: 'enum.agent.trigger.incident', status: 'Warning' },
  alert: { textId: 'enum.agent.trigger.alert', status: 'Warning' },
  ticket: { textId: 'enum.agent.trigger.ticket', status: 'Processing' },
  agent: { textId: 'enum.agent.trigger.agent', status: 'Processing' },
};

/** 运行的来源：触发器类型之外还有「跟进」（由上一次运行登记，不是触发器）。 */
export const RUN_KIND_META: EnumMeta<RunKind> = {
  ...TRIGGER_KIND_META,
  followup: { textId: 'enum.agent.trigger.followup', status: 'Default' },
};

export const FOLLOWUP_STATUS_META: EnumMeta<FollowupStatus> = {
  pending: { textId: 'enum.agent.followup.pending', status: 'Processing' },
  fired: { textId: 'enum.agent.followup.fired', status: 'Success' },
  cancelled: { textId: 'enum.agent.followup.cancelled', status: 'Default' },
  expired: { textId: 'enum.agent.followup.expired', status: 'Warning' },
};

export const WRITE_POLICY_META: EnumMeta<WritePolicy> = {
  propose: { textId: 'enum.agent.writePolicy.propose', status: 'Warning' },
  deny: { textId: 'enum.agent.writePolicy.deny', status: 'Success' },
};

export const RUN_STATUS_META: EnumMeta<RunStatus> = {
  pending: { textId: 'enum.agent.run.pending', status: 'Processing' },
  waiting: { textId: 'enum.agent.run.waiting', status: 'Warning' },
  succeeded: { textId: 'enum.agent.run.succeeded', status: 'Success' },
  failed: { textId: 'enum.agent.run.failed', status: 'Error' },
  cancelled: { textId: 'enum.agent.run.cancelled', status: 'Default' },
};

export const MEMORY_SCOPE_META: EnumMeta<MemoryScope> = {
  user: { textId: 'enum.agent.memoryScope.user', status: 'Processing' },
  object: { textId: 'enum.agent.memoryScope.object', status: 'Processing' },
  agent: { textId: 'enum.agent.memoryScope.agent', status: 'Processing' },
};

export const MEMORY_STATUS_META: EnumMeta<MemoryStatus> = {
  pending: { textId: 'enum.agent.memoryStatus.pending', status: 'Warning' },
  active: { textId: 'enum.agent.memoryStatus.active', status: 'Success' },
  rejected: { textId: 'enum.agent.memoryStatus.rejected', status: 'Default' },
};

export const VERIFY_STATUS_META: EnumMeta<VerifyStatus> = {
  verified: { textId: 'enum.agent.verify.verified', status: 'Success' },
  unverified: { textId: 'enum.agent.verify.unverified', status: 'Warning' },
  skipped: { textId: 'enum.agent.verify.skipped', status: 'Default' },
};

/**
 * 工具调用状态 → 文案键（取值与后端 assistant_tool_call.status 一致，见 services/assistant/typings 的
 * AssistantToolStatus）。运行会话接口把状态按字符串给出，这里按字符串查；查不到的原样显示。
 */
export const TOOL_STATUS_TEXT: Record<string, string> = {
  pending: 'enum.agent.toolStatus.pending',
  approved: 'enum.agent.toolStatus.approved',
  rejected: 'enum.agent.toolStatus.rejected',
  denied: 'enum.agent.toolStatus.denied',
  succeeded: 'enum.agent.toolStatus.succeeded',
  failed: 'enum.agent.toolStatus.failed',
  cancelled: 'enum.agent.toolStatus.cancelled',
};

/** 运行通知的状态选项。 */
export const NOTIFY_EVENTS: NotifyEvent[] = ['waiting', 'failed', 'succeeded'];

/** 故障等级选项（与故障域一致：1 最严重）。 */
export const INCIDENT_SEVERITIES = [1, 2, 3, 4] as const;

/** 事件流触发器（告警 / 工单）的最小冷却秒数（与后端一致）。 */
export const FEED_MIN_COOLDOWN = 60;

/** 是否是按事件流拉取的触发器类型。 */
export const isFeedKind = (kind?: TriggerKind) =>
  kind === 'alert' || kind === 'ticket';

/** 把「字段=取值」的多行文本解析成条件表（接力触发器对上游结论的要求）；格式不对的行忽略。 */
export const parseMatch = (text?: string): Record<string, string> => {
  const out: Record<string, string> = {};
  for (const line of (text ?? '').split(/\r?\n/)) {
    const i = line.indexOf('=');
    const key = i > 0 ? line.slice(0, i).trim() : '';
    if (key) out[key] = line.slice(i + 1).trim();
  }
  return out;
};

/** parseMatch 的逆运算。 */
export const formatMatch = (match?: Record<string, string>): string =>
  Object.entries(match ?? {})
    .map(([k, v]) => `${k}=${v}`)
    .join('\n');

/** 把逗号 / 换行分隔的文本拆成去重后的名字列表（工具名、技能名、服务名输入框用）。 */
export const splitNames = (text?: string): string[] => {
  const out: string[] = [];
  for (const raw of (text ?? '').split(/[\s,，、]+/)) {
    const name = raw.trim();
    if (name && !out.includes(name)) out.push(name);
  }
  return out;
};
