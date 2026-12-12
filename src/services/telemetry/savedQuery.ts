/**
 * TelemetrySavedQueryService 保存的查询：个人查询本人可见，公共查询所有人可见（只有系统管理员可维护）。
 * query 的内容由检索页自己定义与解释，后端只校验大小（序列化后至多 16KB）。
 */
import { telemetryRequest } from './request';
import type {
  SavedQuery,
  SavedQuerySpec,
  TelemetryQuerySignal,
} from './typings';

const BASE = '/api/v1/telemetry/saved-query';

/** ListSavedQueries 本人的个人查询与全部公共查询（公共在前，其余按名称排序） */
export async function listSavedQueries(
  signal?: TelemetryQuerySignal,
): Promise<SavedQuery[]> {
  const res = await telemetryRequest<{ items?: SavedQuery[] }>(BASE, {
    method: 'GET',
    params: { signal },
  });
  return res.items ?? [];
}

/** CreateSavedQuery 保存查询；重名 409 TELEMETRY_NAME_EXISTS */
export async function createSavedQuery(
  spec: SavedQuerySpec,
): Promise<{ query: SavedQuery }> {
  return telemetryRequest<{ query: SavedQuery }>(BASE, {
    method: 'POST',
    data: { spec },
  });
}

/** UpdateSavedQuery 修改保存的查询（整体替换；signal 不可修改） */
export async function updateSavedQuery(
  id: string,
  spec: SavedQuerySpec,
): Promise<{ query: SavedQuery }> {
  return telemetryRequest<{ query: SavedQuery }>(`${BASE}/${id}`, {
    method: 'PUT',
    data: { spec },
  });
}

/** DeleteSavedQuery 删除保存的查询 */
export async function deleteSavedQuery(id: string): Promise<void> {
  await telemetryRequest<void>(`${BASE}/${id}`, { method: 'DELETE' });
}
