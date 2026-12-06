/**
 * AgentInsightService 智能体洞察（后端 agent.v1）：工具调用与轮次度量的聚合，只读。
 */
import { authRequest } from '@/services/system/request';
import type {
  EvalCandidate,
  ModelStat,
  ToolStat,
  TurnKindStat,
} from './typings';

export interface TurnStatsResult {
  kinds?: TurnKindStat[];
  models?: ModelStat[];
  candidates?: EvalCandidate[];
}

const BASE = '/api/v1/agent/insight';

export async function getToolStats(days: number, limit = 50): Promise<{ items?: ToolStat[] }> {
  return authRequest<{ items?: ToolStat[] }>(`${BASE}/tool`, { method: 'GET', params: { days, limit } });
}

export async function getTurnStats(days: number): Promise<TurnStatsResult> {
  return authRequest<TurnStatsResult>(`${BASE}/turn`, { method: 'GET', params: { days } });
}
