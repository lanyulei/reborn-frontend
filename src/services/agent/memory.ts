/**
 * AgentMemoryService 助手记忆（后端 agent.v1）：写入发生在数据面，这里只复核、删除、查询。
 */
import { authRequest } from '@/services/system/request';
import type { PagedResult, PageQuery } from '@/services/system/typings';
import type { AgentMemory, MemoryScope, MemoryStatus } from './typings';

const BASE = '/api/v1/agent/memory';

export interface ListMemoriesParams extends PageQuery {
  scope?: MemoryScope;
  scopeKey?: string;
  status?: MemoryStatus;
}

export async function listMemories(params: ListMemoriesParams): Promise<PagedResult<AgentMemory>> {
  return authRequest<PagedResult<AgentMemory>>(BASE, { method: 'GET', params });
}

export async function reviewMemory(id: string, approved: boolean): Promise<{ memory: AgentMemory }> {
  return authRequest<{ memory: AgentMemory }>(`${BASE}/${id}:review`, { method: 'POST', data: { approved } });
}

export async function deleteMemory(id: string): Promise<void> {
  await authRequest<void>(`${BASE}/${id}`, { method: 'DELETE' });
}
