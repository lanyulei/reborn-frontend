/**
 * 智能体域类型：技能 / MCP 服务 / Agent 定义与触发器 / 运行 / 记忆。
 * 接口契约见 backend/core/api/agent/v1/*.proto；int64 字段按 protojson 以字符串给出。
 */

/** 技能（Agent Skills 格式：名称 + 一句描述 + 正文 + 建议工具） */
export interface AgentSkill {
  id: string;
  name: string;
  title: string;
  description: string;
  /** 正文（列表接口不带） */
  body?: string;
  tools?: string[];
  enabled: boolean;
  version: number;
  createTime?: string;
  updateTime?: string;
  updateUserName?: string;
  /** 结论的 JSON Schema 文本（空 = 自由文本） */
  outputSchema?: string;
  /** 加载技能时顺带加载的工具模块 */
  modules?: string[];
  /** manual / distilled */
  source?: string;
  originRunId?: string;
}

export type McpAuthType = 'none' | 'bearer' | 'header';
export type McpSyncStatus = 'never' | 'ok' | 'changed' | 'failed';

/** MCP 服务声明的一个工具的登记快照 */
export interface McpTool {
  name: string;
  toolName: string;
  title?: string;
  description?: string;
  inputSchema?: string;
  readOnlyHint?: boolean;
  readOnly: boolean;
  approved: boolean;
  changed?: boolean;
}

/** 远程 MCP 服务（凭据永不返回，只报告是否已配置） */
export interface McpServer {
  id: string;
  name: string;
  title: string;
  description?: string;
  url: string;
  authType: McpAuthType;
  authHeader?: string;
  hasCredential?: boolean;
  roleIds?: string[];
  enabled: boolean;
  syncStatus: McpSyncStatus;
  syncError?: string;
  syncTime?: string;
  toolTotal?: number;
  toolApproved?: number;
  tools?: McpTool[];
  createTime?: string;
  updateTime?: string;
  updateUserName?: string;
}

export type TriggerKind =
  | 'manual'
  | 'schedule'
  | 'incident'
  | 'alert'
  | 'ticket'
  | 'agent';
/** 运行的来源：触发器类型，或由上一次运行登记的跟进 */
export type RunKind = TriggerKind | 'followup';
export type FollowupStatus = 'pending' | 'fired' | 'cancelled' | 'expired';

/** 跟进事项：运行结束时由 Agent 登记，到点再启动一次运行 */
export interface AgentFollowup {
  id: string;
  agentId: string;
  agentName?: string;
  runId: string;
  rootRunId: string;
  seq: number;
  anchorType?: string;
  anchorId?: string;
  note: string;
  dueTime?: string;
  status: FollowupStatus;
  firedRunId?: string;
  closeReason?: string;
  createTime?: string;
}
/** 运行通知的状态 */
export type NotifyEvent = 'waiting' | 'failed' | 'succeeded';
/** 结论核验状态 */
export type VerifyStatus = 'verified' | 'unverified' | 'skipped';

/** 可登记为自动放行的写工具 */
export interface AutoToolOption {
  name: string;
  title?: string;
}
export type WritePolicy = 'propose' | 'deny';
export type RunStatus = 'pending' | 'waiting' | 'succeeded' | 'failed' | 'cancelled';

/** 触发器 */
export interface AgentTrigger {
  id: string;
  agentId: string;
  name: string;
  kind: TriggerKind;
  prompt: string;
  cron?: string;
  timezone?: string;
  nextTime?: string;
  severities?: number[];
  businessIds?: string[];
  cooldownSeconds?: number;
  lastFireTime?: string;
  enabled: boolean;
  /** 上游 Agent（kind = agent）及其显示名 */
  sourceAgentId?: string;
  sourceAgentName?: string;
  /** 对上游结构化结论顶层字段的要求 */
  match?: Record<string, string>;
  /** 只接受结论核验通过的上游运行 */
  requireVerified?: boolean;
}

/** Agent 定义 */
export interface AgentDefinition {
  id: string;
  name: string;
  title: string;
  description?: string;
  instructions?: string;
  userId: string;
  userName?: string;
  tools?: string[];
  skills?: string[];
  restrictSkills?: boolean;
  mcpServers?: string[];
  writePolicy: WritePolicy;
  maxSteps: number;
  runTimeoutSeconds: number;
  /** int64 字符串 */
  dailyTokenBudget?: string;
  enabled: boolean;
  triggers?: AgentTrigger[];
  createTime?: string;
  updateTime?: string;
  updateUserName?: string;
  /** 自动放行的写工具（自主运行里不等人裁决） */
  autoTools?: string[];
  /** 运行通知的收件人与显示名（一一对应） */
  notifyUserIds?: string[];
  notifyUserNames?: string[];
  /** 要通知的运行状态 */
  notifyEvents?: NotifyEvent[];
  /** 一条跟进链最多跟进几次（0 = 不允许登记跟进） */
  maxFollowups?: number;
  /** 运行成功后把结论写回关联对象（故障时间线） */
  postResult?: boolean;
  /** 一次运行里强档模型的步数预算：0 = 取平台配置，-1 = 不升级 */
  strongSteps?: number;
}

/** waiting 时挂起的写操作 */
export interface PendingTool {
  id: string;
  tool: string;
  title?: string;
  /** 入参 JSON 文本（已脱敏） */
  input?: string;
  /** 执行说明 */
  intent?: string;
}

/** 运行 */
export interface AgentRun {
  id: string;
  agentId: string;
  agentName?: string;
  triggerId?: string;
  kind: RunKind;
  status: RunStatus;
  /** pending 且正被某实例处理 */
  running?: boolean;
  prompt: string;
  anchorType?: string;
  anchorId?: string;
  conversationId?: string;
  pendingTool?: PendingTool;
  result?: string;
  /** 结构化结论（JSON 文本） */
  resultJson?: string;
  lastError?: string;
  attempts?: number;
  steps?: number;
  promptTokens?: string;
  completionTokens?: string;
  requestedByName?: string;
  decidedByName?: string;
  decideTime?: string;
  createTime?: string;
  updateTime?: string;
  finishTime?: string;
  /** 结论核验（空 = 没有核验）与找不到出处的陈述 */
  verifyStatus?: VerifyStatus | '';
  verifyIssues?: string[];
  /** 第几次跟进（0 = 原始运行）与跟进链的起点运行 */
  followupSeq?: number;
  rootRunId?: string;
  /** 接力深度（0 = 不是由别的 Agent 触发）与上游运行 */
  chainDepth?: number;
  sourceRunId?: string;
  /** 结论已写回关联对象 */
  anchorPosted?: boolean;
}

/** 运行会话里的一次工具调用 */
export interface RunToolCall {
  id: string;
  toolName: string;
  title?: string;
  status: string;
  intent?: string;
  input?: string;
  output?: string;
  error?: string;
  write?: boolean;
  /** 按自动放行清单直接执行的写操作 */
  autoApproved?: boolean;
  createTime?: string;
}

/** 运行会话里的一条展示消息 */
export interface RunMessage {
  role: 'user' | 'assistant';
  content: string;
  reasoning?: string;
  toolCalls?: RunToolCall[];
  createTime?: string;
}

export type MemoryScope = 'user' | 'object' | 'agent';
export type MemoryStatus = 'pending' | 'active' | 'rejected';

/** 记忆 */
export interface AgentMemory {
  id: string;
  scope: MemoryScope;
  scopeKey: string;
  content: string;
  status: MemoryStatus;
  sourceUserName?: string;
  sourceAgentId?: string;
  conversationId?: string;
  reviewedByName?: string;
  reviewTime?: string;
  expireTime?: string;
  createTime?: string;
}

/** 工具调用统计 */
export interface ToolStat {
  toolName: string;
  write?: boolean;
  calls?: string;
  succeeded?: string;
  failed?: string;
  denied?: string;
  rejected?: string;
  cancelled?: string;
  avgDurationMs?: string;
  retryAfterFailure?: string;
}

/** 一类轮次的统计 */
export interface TurnKindStat {
  kind: string;
  turns?: string;
  completed?: string;
  failed?: string;
  cancelled?: string;
  awaiting?: string;
  steps?: string;
  promptTokens?: string;
  completionTokens?: string;
  avgDurationMs?: string;
  feedbackUp?: string;
  feedbackDown?: string;
  compacted?: string;
}

/** 一个模型的用量 */
export interface ModelStat {
  model: string;
  turns?: string;
  promptTokens?: string;
  completionTokens?: string;
  completed?: string;
  failed?: string;
  steps?: string;
  avgDurationMs?: string;
  feedbackUp?: string;
  feedbackDown?: string;
  /** 升级到强档 / 改走过备用接入点的轮次数 */
  escalated?: string;
  fallback?: string;
  guardBlocks?: string;
  toolCalls?: string;
  toolFailures?: string;
  verified?: string;
  unverified?: string;
}

export type EvalCandidateReason =
  | 'feedback_down'
  | 'write_rejected'
  | 'unverified'
  | 'failed';

/** 值得补成评测用例的一轮（只有元数据） */
export interface EvalCandidate {
  turnId: string;
  kind: string;
  model?: string;
  reasons?: EvalCandidateReason[];
  userName?: string;
  agentName?: string;
  runId?: string;
  feedbackNote?: string;
  createTime?: string;
}
