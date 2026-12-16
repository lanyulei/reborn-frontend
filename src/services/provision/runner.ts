/**
 * ProvisionRunnerService 执行节点：运行 OpenTofu 的机器。令牌只在登记与重置时返回一次。
 */
import type { DomainRequestOptions } from '@/services/system/domainRequest';
import type { PagedResult, PageQuery } from '@/services/system/typings';
import { provisionRequest } from './request';
import type { ProvisionRunner, ProvisionRunnerSpec } from './typings';

const BASE = '/api/v1/provision/runner';

/** ListProvisionRunners 分页查询执行节点 */
export async function listProvisionRunners(
  params: PageQuery,
  options?: DomainRequestOptions,
): Promise<PagedResult<ProvisionRunner>> {
  return provisionRequest<PagedResult<ProvisionRunner>>(BASE, {
    method: 'GET',
    params,
    ...options,
  });
}

/** CreateProvisionRunner 登记执行节点；令牌只返回这一次 */
export async function createProvisionRunner(
  spec: ProvisionRunnerSpec,
): Promise<{ runner: ProvisionRunner; token: string }> {
  return provisionRequest(BASE, { method: 'POST', data: { spec } });
}

/** UpdateProvisionRunner 修改执行节点的名称、说明与启停 */
export async function updateProvisionRunner(
  id: string,
  spec: ProvisionRunnerSpec,
  version: number,
): Promise<{ runner: ProvisionRunner }> {
  return provisionRequest(`${BASE}/${id}`, {
    method: 'PUT',
    data: { spec, version },
  });
}

/** ResetProvisionRunnerToken 重置令牌：旧令牌立即失效，新令牌只返回这一次 */
export async function resetProvisionRunnerToken(
  id: string,
): Promise<{ token: string }> {
  return provisionRequest(`${BASE}/${id}:reset-token`, {
    method: 'POST',
    data: {},
  });
}

/** DeleteProvisionRunner 删除执行节点 */
export async function deleteProvisionRunner(id: string): Promise<void> {
  await provisionRequest(`${BASE}/${id}`, { method: 'DELETE' });
}
