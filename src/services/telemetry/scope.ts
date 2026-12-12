/**
 * TelemetryScopeService 数据范围规则：给角色划定它在日志 / 链路数据源上能看到哪些数据。一条规则 = 一组
 * 「标准字段 IN 取值」条件的合取；用户的有效范围 = 其全部启用角色的规则的并集（系统管理员不受限）。
 */
import type { PagedResult, PageQuery } from '@/services/system/typings';
import { telemetryRequest } from './request';
import type { ScopeRule, ScopeRuleSpec } from './typings';

const BASE = '/api/v1/telemetry/scope-rule';

export interface ListScopeRulesParams extends Omit<PageQuery, 'keyword'> {
  roleId?: string;
  /** 同时返回作用于全部数据源的规则 */
  datasourceId?: string;
  enabled?: boolean;
}

/** ListScopeRules 分页查询范围规则 */
export async function listScopeRules(
  params: ListScopeRulesParams,
): Promise<PagedResult<ScopeRule>> {
  return telemetryRequest<PagedResult<ScopeRule>>(BASE, {
    method: 'GET',
    params,
  });
}

/** CreateScopeRule 新建范围规则；条件为空表示该角色在这个数据源（或全部数据源）上不受限 */
export async function createScopeRule(
  spec: ScopeRuleSpec,
): Promise<{ rule: ScopeRule }> {
  return telemetryRequest<{ rule: ScopeRule }>(BASE, {
    method: 'POST',
    data: { spec },
  });
}

/** UpdateScopeRule 编辑范围规则（整体替换） */
export async function updateScopeRule(
  id: string,
  spec: ScopeRuleSpec,
  /** 读到的版本号；与当前不一致 409 TELEMETRY_VERSION_CONFLICT */
  version: number,
): Promise<{ rule: ScopeRule }> {
  return telemetryRequest<{ rule: ScopeRule }>(`${BASE}/${id}`, {
    method: 'PUT',
    data: { spec, version },
  });
}

/** DeleteScopeRule 删除范围规则 */
export async function deleteScopeRule(id: string): Promise<void> {
  await telemetryRequest<void>(`${BASE}/${id}`, { method: 'DELETE' });
}
