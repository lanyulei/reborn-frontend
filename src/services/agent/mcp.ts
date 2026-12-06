/**
 * AgentMcpService 远程 MCP 服务登记（后端 agent.v1）：缺省停用；凭据只写不读；工具由数据面发现后在这里登记快照，
 * 每个工具要管理员批准并标注读写。
 */
import { authRequest } from '@/services/system/request';
import type { PagedResult, PageQuery } from '@/services/system/typings';
import type { McpAuthType, McpServer } from './typings';

const BASE = '/api/v1/agent/mcp';

export interface ListMcpServersParams extends PageQuery {
  keyword?: string;
  enabled?: boolean;
}

export interface McpServerPayload {
  name: string;
  title: string;
  description?: string;
  url: string;
  authType?: McpAuthType;
  authHeader?: string;
  credential?: string;
  roleIds?: string[];
}

export interface UpdateMcpServerPayload {
  title?: string;
  description?: string;
  url?: string;
  authType?: McpAuthType;
  authHeader?: string;
  credential?: string;
  clearSecret?: boolean;
  roleIds?: string[];
  replaceRoles?: boolean;
}

export interface McpToolReview {
  name: string;
  approved: boolean;
  readOnly: boolean;
}

export async function listMcpServers(params: ListMcpServersParams): Promise<PagedResult<McpServer>> {
  return authRequest<PagedResult<McpServer>>(BASE, { method: 'GET', params });
}

export async function getMcpServer(id: string): Promise<{ server: McpServer }> {
  return authRequest<{ server: McpServer }>(`${BASE}/${id}`, { method: 'GET' });
}

export async function createMcpServer(body: McpServerPayload): Promise<{ server: McpServer }> {
  return authRequest<{ server: McpServer }>(BASE, { method: 'POST', data: body });
}

export async function updateMcpServer(id: string, body: UpdateMcpServerPayload): Promise<{ server: McpServer }> {
  return authRequest<{ server: McpServer }>(`${BASE}/${id}`, { method: 'PUT', data: body });
}

export async function setMcpServerEnabled(id: string, enabled: boolean): Promise<{ server: McpServer }> {
  return authRequest<{ server: McpServer }>(`${BASE}/${id}/enabled`, { method: 'PUT', data: { enabled } });
}

export async function deleteMcpServer(id: string): Promise<void> {
  await authRequest<void>(`${BASE}/${id}`, { method: 'DELETE' });
}

export async function syncMcpServerTools(id: string): Promise<{ server: McpServer }> {
  return authRequest<{ server: McpServer }>(`${BASE}/${id}:sync`, { method: 'POST', data: {} });
}

export async function reviewMcpServerTools(id: string, items: McpToolReview[]): Promise<{ server: McpServer }> {
  return authRequest<{ server: McpServer }>(`${BASE}/${id}/tool`, { method: 'PUT', data: { items } });
}
