/**
 * ProvisionStackService 资源栈：模板 + 一组变量 + 一份状态。这里只管声明（栈、修订、跨栈引用）与只读视图；
 * 任何对云的改动都要经 run.ts 提交计划并审批。
 */
import type { DomainRequestOptions } from '@/services/system/domainRequest';
import type { PagedResult, PageQuery } from '@/services/system/typings';
import { provisionRequest } from './request';
import type {
  CreateProvisionStackBody,
  ProvisionReference,
  ProvisionRevision,
  ProvisionStack,
  ProvisionStackDetail,
  ProvisionStackOutputs,
  ProvisionStackResource,
  ProvisionStackStatus,
  ProvisionStateVersion,
  SaveProvisionRevisionBody,
  UpdateProvisionStackBody,
} from './typings';

const BASE = '/api/v1/provision/stack';

export interface ListProvisionStacksParams extends PageQuery {
  accountId?: string;
  templateId?: string;
  status?: ProvisionStackStatus;
}

/** ListProvisionStacks 分页查询栈 */
export async function listProvisionStacks(
  params: ListProvisionStacksParams,
  options?: DomainRequestOptions,
): Promise<PagedResult<ProvisionStack>> {
  return provisionRequest<PagedResult<ProvisionStack>>(BASE, {
    method: 'GET',
    params,
    ...options,
  });
}

/** GetProvisionStack 栈、最新的修订与跨栈引用 */
export async function getProvisionStack(
  id: string,
  options?: DomainRequestOptions,
): Promise<ProvisionStackDetail> {
  return provisionRequest<ProvisionStackDetail>(`${BASE}/${id}`, {
    method: 'GET',
    ...options,
  });
}

/** CreateProvisionStack 新建栈并保存第 1 个修订；只登记，不动云上资源 */
export async function createProvisionStack(
  body: CreateProvisionStackBody,
): Promise<{ stack: ProvisionStack; revision: ProvisionRevision }> {
  return provisionRequest(BASE, { method: 'POST', data: body });
}

/** UpdateProvisionStack 编辑栈；version 与当前不一致 409 PROVISION_VERSION_CONFLICT */
export async function updateProvisionStack(
  id: string,
  body: UpdateProvisionStackBody,
): Promise<{ stack: ProvisionStack }> {
  return provisionRequest(`${BASE}/${id}`, { method: 'PUT', data: body });
}

/** DeleteProvisionStack 删除栈：只能删空的或已销毁的；仍被其它栈引用 409 PROVISION_IN_USE */
export async function deleteProvisionStack(id: string): Promise<void> {
  await provisionRequest(`${BASE}/${id}`, { method: 'DELETE' });
}

/** SaveProvisionRevision 保存一个新修订（变量整体替换）；不发起计划 */
export async function saveProvisionRevision(
  stackId: string,
  body: SaveProvisionRevisionBody,
): Promise<{ revision: ProvisionRevision }> {
  return provisionRequest(`${BASE}/${stackId}/revision`, {
    method: 'POST',
    data: body,
  });
}

/** ListProvisionRevisions 栈的修订，新的在前 */
export async function listProvisionRevisions(
  stackId: string,
  params: PageQuery,
  options?: DomainRequestOptions,
): Promise<PagedResult<ProvisionRevision>> {
  return provisionRequest<PagedResult<ProvisionRevision>>(
    `${BASE}/${stackId}/revision`,
    { method: 'GET', params, ...options },
  );
}

/** SetProvisionReferences 整组替换跨栈引用；不合法 400 PROVISION_REFERENCE_INVALID */
export async function setProvisionReferences(
  stackId: string,
  references: ProvisionReference[],
): Promise<{ references?: ProvisionReference[] }> {
  return provisionRequest(`${BASE}/${stackId}/references`, {
    method: 'PUT',
    data: { references },
  });
}

/** ListProvisionStackResources 栈当前状态里的资源，按地址升序 */
export async function listProvisionStackResources(
  stackId: string,
  params: PageQuery,
  options?: DomainRequestOptions,
): Promise<PagedResult<ProvisionStackResource>> {
  return provisionRequest<PagedResult<ProvisionStackResource>>(
    `${BASE}/${stackId}/resource`,
    { method: 'GET', params, ...options },
  );
}

/** ListProvisionStateVersions 状态版本的元数据，新的在前（不返回状态内容） */
export async function listProvisionStateVersions(
  stackId: string,
  params: PageQuery,
  options?: DomainRequestOptions,
): Promise<PagedResult<ProvisionStateVersion>> {
  return provisionRequest<PagedResult<ProvisionStateVersion>>(
    `${BASE}/${stackId}/state-version`,
    { method: 'GET', params, ...options },
  );
}

/** GetProvisionStackOutputs 栈的输出值；敏感输出不返回取值 */
export async function getProvisionStackOutputs(
  stackId: string,
  options?: DomainRequestOptions,
): Promise<ProvisionStackOutputs> {
  return provisionRequest<ProvisionStackOutputs>(`${BASE}/${stackId}/outputs`, {
    method: 'GET',
    ...options,
  });
}
