/**
 * AgentService 自主运行（后端 agent.v1）：Agent 定义、触发器、运行队列（裁决 / 取消 / 消息）。
 */
import { authRequest } from '@/services/system/request';
import type { PagedResult, PageQuery } from '@/services/system/typings';
import type {
  AgentDefinition,
  AgentFollowup,
  AgentRun,
  AgentTrigger,
  AutoToolOption,
  NotifyEvent,
  RunMessage,
  RunStatus,
  TriggerKind,
  WritePolicy,
} from './typings';

const AGENT = '/api/v1/agent/agent';
const TRIGGER = '/api/v1/agent/trigger';
const RUN = '/api/v1/agent/run';

export interface ListAgentsParams extends PageQuery {
  keyword?: string;
  enabled?: boolean;
}

export interface AgentPayload {
  name: string;
  title: string;
  description?: string;
  instructions?: string;
  userId: string;
  tools?: string[];
  skills?: string[];
  restrictSkills?: boolean;
  mcpServers?: string[];
  writePolicy?: WritePolicy;
  maxSteps?: number;
  runTimeoutSeconds?: number;
  dailyTokenBudget?: number | string;
  autoTools?: string[];
  notifyUserIds?: string[];
  notifyEvents?: NotifyEvent[];
  /** 显式给出通知状态（为空数组 = 都不通知）；不传则取后端缺省 */
  setNotifyEvents?: boolean;
  maxFollowups?: number;
  postResult?: boolean;
  strongSteps?: number;
}

export interface UpdateAgentPayload {
  title?: string;
  description?: string;
  instructions?: string;
  userId?: string;
  tools?: string[];
  replaceTools?: boolean;
  skills?: string[];
  restrictSkills?: boolean;
  replaceSkills?: boolean;
  mcpServers?: string[];
  replaceMcpServers?: boolean;
  writePolicy?: WritePolicy;
  maxSteps?: number;
  runTimeoutSeconds?: number;
  dailyTokenBudget?: number | string;
  autoTools?: string[];
  replaceAutoTools?: boolean;
  notifyUserIds?: string[];
  replaceNotifyUserIds?: boolean;
  notifyEvents?: NotifyEvent[];
  replaceNotifyEvents?: boolean;
  maxFollowups?: number;
  postResult?: boolean;
  strongSteps?: number;
}

/** Agent 列表：除分页结果外带回可登记为自动放行的写工具（表单可选项） */
export interface AgentListResult extends PagedResult<AgentDefinition> {
  autoToolOptions?: AutoToolOption[];
}

export interface TriggerPayload {
  name: string;
  kind: TriggerKind;
  prompt: string;
  cron?: string;
  timezone?: string;
  severities?: number[];
  businessIds?: string[];
  cooldownSeconds?: number;
  enabled?: boolean;
  sourceAgentId?: string;
  match?: Record<string, string>;
  requireVerified?: boolean;
}

export interface UpdateTriggerPayload {
  name?: string;
  prompt?: string;
  cron?: string;
  timezone?: string;
  severities?: number[];
  replaceSeverities?: boolean;
  businessIds?: string[];
  replaceBusinessIds?: boolean;
  cooldownSeconds?: number;
  enabled?: boolean;
  match?: Record<string, string>;
  replaceMatch?: boolean;
  requireVerified?: boolean;
}

export interface ListRunsParams extends PageQuery {
  agentId?: string;
  status?: RunStatus;
}

export async function listAgents(params: ListAgentsParams): Promise<AgentListResult> {
  return authRequest<AgentListResult>(AGENT, { method: 'GET', params });
}

export async function getAgent(id: string): Promise<{ agent: AgentDefinition }> {
  return authRequest<{ agent: AgentDefinition }>(`${AGENT}/${id}`, { method: 'GET' });
}

export async function createAgent(body: AgentPayload): Promise<{ agent: AgentDefinition }> {
  return authRequest<{ agent: AgentDefinition }>(AGENT, { method: 'POST', data: body });
}

export async function updateAgent(id: string, body: UpdateAgentPayload): Promise<{ agent: AgentDefinition }> {
  return authRequest<{ agent: AgentDefinition }>(`${AGENT}/${id}`, { method: 'PUT', data: body });
}

export async function setAgentEnabled(id: string, enabled: boolean): Promise<{ agent: AgentDefinition }> {
  return authRequest<{ agent: AgentDefinition }>(`${AGENT}/${id}/enabled`, { method: 'PUT', data: { enabled } });
}

export async function deleteAgent(id: string): Promise<void> {
  await authRequest<void>(`${AGENT}/${id}`, { method: 'DELETE' });
}

export async function createTrigger(agentId: string, body: TriggerPayload): Promise<{ trigger: AgentTrigger }> {
  return authRequest<{ trigger: AgentTrigger }>(`${AGENT}/${agentId}/trigger`, { method: 'POST', data: body });
}

export async function updateTrigger(id: string, body: UpdateTriggerPayload): Promise<{ trigger: AgentTrigger }> {
  return authRequest<{ trigger: AgentTrigger }>(`${TRIGGER}/${id}`, { method: 'PUT', data: body });
}

export async function deleteTrigger(id: string): Promise<void> {
  await authRequest<void>(`${TRIGGER}/${id}`, { method: 'DELETE' });
}

export async function listRuns(params: ListRunsParams): Promise<PagedResult<AgentRun>> {
  return authRequest<PagedResult<AgentRun>>(RUN, { method: 'GET', params });
}

export async function getRun(id: string): Promise<{ run: AgentRun }> {
  return authRequest<{ run: AgentRun }>(`${RUN}/${id}`, { method: 'GET' });
}

export async function getRunMessages(id: string): Promise<{ items?: RunMessage[] }> {
  return authRequest<{ items?: RunMessage[] }>(`${RUN}/${id}/message`, { method: 'GET' });
}

export async function startRun(agentId: string, prompt?: string): Promise<{ run: AgentRun }> {
  return authRequest<{ run: AgentRun }>(`${AGENT}/${agentId}/run`, { method: 'POST', data: prompt ? { prompt } : {} });
}

export async function decideRun(id: string, toolCallId: string, approved: boolean, note?: string): Promise<{ run: AgentRun }> {
  return authRequest<{ run: AgentRun }>(`${RUN}/${id}:decide`, { method: 'POST', data: { toolCallId, approved, note: note || undefined } });
}

export async function cancelRun(id: string): Promise<{ run: AgentRun }> {
  return authRequest<{ run: AgentRun }>(`${RUN}/${id}:cancel`, { method: 'POST', data: {} });
}

const FOLLOWUP = '/api/v1/agent/followup';

export interface ListFollowupsParams extends PageQuery {
  agentId?: string;
  status?: string;
}

export async function listFollowups(params: ListFollowupsParams): Promise<PagedResult<AgentFollowup>> {
  return authRequest<PagedResult<AgentFollowup>>(FOLLOWUP, { method: 'GET', params });
}

export async function cancelFollowup(id: string): Promise<{ followup: AgentFollowup }> {
  return authRequest<{ followup: AgentFollowup }>(`${FOLLOWUP}/${id}:cancel`, { method: 'POST', data: {} });
}
