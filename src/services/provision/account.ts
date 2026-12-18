/**
 * ProvisionAccountService 云账号：执行器访问云用的凭据，分只读凭据（计划、核对）与写凭据（执行）。
 * 凭据只写不读；编辑时不传表示保留原值。
 */
import type { DomainRequestOptions } from '@/services/system/domainRequest';
import type { PagedResult, PageQuery } from '@/services/system/typings';
import { provisionRequest } from './request';
import type {
  ProvisionAccount,
  ProvisionAccountSpec,
  ProvisionAccountVerifyResult,
} from './typings';

const BASE = '/api/v1/provision/account';

type AccountResult = { account: ProvisionAccount };

/** ListProvisionAccounts 分页查询云账号 */
export async function listProvisionAccounts(
  params: PageQuery,
  options?: DomainRequestOptions,
): Promise<PagedResult<ProvisionAccount>> {
  return provisionRequest<PagedResult<ProvisionAccount>>(BASE, {
    method: 'GET',
    params,
    ...options,
  });
}

/** CreateProvisionAccount 新建云账号；两组凭据都必填 */
export async function createProvisionAccount(
  spec: ProvisionAccountSpec,
): Promise<AccountResult> {
  return provisionRequest<AccountResult>(BASE, {
    method: 'POST',
    data: { spec },
  });
}

/** UpdateProvisionAccount 修改云账号；version 不一致 409 PROVISION_VERSION_CONFLICT */
export async function updateProvisionAccount(
  id: string,
  spec: ProvisionAccountSpec,
  version: number,
): Promise<AccountResult> {
  return provisionRequest<AccountResult>(`${BASE}/${id}`, {
    method: 'PUT',
    data: { spec, version },
  });
}

/** DeleteProvisionAccount 删除云账号；仍有栈在用 409 PROVISION_IN_USE */
export async function deleteProvisionAccount(id: string): Promise<void> {
  await provisionRequest(`${BASE}/${id}`, { method: 'DELETE' });
}

/**
 * VerifyProvisionAccount 测试连通性：用两组凭据各向云查询一次当前身份，结论在每组凭据的 status 里。
 * 同一用户同时只能有一次检查在进行，重复提交 429。
 */
export async function verifyProvisionAccount(
  id: string,
  options?: DomainRequestOptions,
): Promise<ProvisionAccountVerifyResult> {
  return provisionRequest<ProvisionAccountVerifyResult>(`${BASE}/${id}:verify`, {
    method: 'POST',
    data: {},
    ...options,
  });
}
