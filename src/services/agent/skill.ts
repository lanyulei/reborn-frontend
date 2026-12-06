/**
 * AgentSkillService 技能管理（后端 agent.v1）：技能是沉淀的处置手册，助手按需经 load_skill 加载正文。
 */
import { authRequest } from '@/services/system/request';
import type { PagedResult, PageQuery } from '@/services/system/typings';
import type { AgentSkill } from './typings';

const BASE = '/api/v1/agent/skill';

export interface ListSkillsParams extends PageQuery {
  keyword?: string;
  enabled?: boolean;
}

export interface SkillPayload {
  name: string;
  title: string;
  description: string;
  body: string;
  tools?: string[];
  enabled?: boolean;
  outputSchema?: string;
  modules?: string[];
}

export interface UpdateSkillPayload {
  title?: string;
  description?: string;
  body?: string;
  tools?: string[];
  replaceTools?: boolean;
  outputSchema?: string;
  modules?: string[];
  replaceModules?: boolean;
}

export async function listSkills(params: ListSkillsParams): Promise<PagedResult<AgentSkill>> {
  return authRequest<PagedResult<AgentSkill>>(BASE, { method: 'GET', params });
}

export async function getSkill(id: string): Promise<{ skill: AgentSkill }> {
  return authRequest<{ skill: AgentSkill }>(`${BASE}/${id}`, { method: 'GET' });
}

export async function createSkill(body: SkillPayload): Promise<{ skill: AgentSkill }> {
  return authRequest<{ skill: AgentSkill }>(BASE, { method: 'POST', data: body });
}

export async function updateSkill(id: string, body: UpdateSkillPayload): Promise<{ skill: AgentSkill }> {
  return authRequest<{ skill: AgentSkill }>(`${BASE}/${id}`, { method: 'PUT', data: body });
}

export async function setSkillEnabled(id: string, enabled: boolean): Promise<{ skill: AgentSkill }> {
  return authRequest<{ skill: AgentSkill }>(`${BASE}/${id}/enabled`, { method: 'PUT', data: { enabled } });
}

export async function deleteSkill(id: string): Promise<void> {
  await authRequest<void>(`${BASE}/${id}`, { method: 'DELETE' });
}

/** 从一次成功的运行蒸馏技能草稿（停用；复核后启用）。 */
export async function distillSkill(runId: string): Promise<{ skill: AgentSkill }> {
  return authRequest<{ skill: AgentSkill }>(`${BASE}:distill`, { method: 'POST', data: { runId } });
}
