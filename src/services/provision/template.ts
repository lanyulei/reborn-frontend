/**
 * ProvisionTemplateService 资源模板：一组 OpenTofu 文件加表单变量的定义。模板版本一经发布不可修改，
 * 改模板 = 发新版本；栈升级版本同样要走计划与审批。
 */
import type { DomainRequestOptions } from '@/services/system/domainRequest';
import type { PagedResult, PageQuery } from '@/services/system/typings';
import { provisionRequest } from './request';
import type {
  CreateProvisionTemplateVersionBody,
  ProvisionLayer,
  ProvisionTemplate,
  ProvisionTemplateSpec,
  ProvisionTemplateVersion,
  ProvisionTemplateWarning,
} from './typings';

const BASE = '/api/v1/provision/template';

type TemplateResult = { template: ProvisionTemplate };

export interface ListProvisionTemplatesParams extends PageQuery {
  layer?: ProvisionLayer;
}

/** ListProvisionTemplates 分页查询模板 */
export async function listProvisionTemplates(
  params: ListProvisionTemplatesParams,
  options?: DomainRequestOptions,
): Promise<PagedResult<ProvisionTemplate>> {
  return provisionRequest<PagedResult<ProvisionTemplate>>(BASE, {
    method: 'GET',
    params,
    ...options,
  });
}

/** CreateProvisionTemplate 新建模板（还没有版本，发布版本后才能用来建栈） */
export async function createProvisionTemplate(
  spec: ProvisionTemplateSpec,
): Promise<TemplateResult> {
  return provisionRequest<TemplateResult>(BASE, {
    method: 'POST',
    data: { spec },
  });
}

/** UpdateProvisionTemplate 修改模板的名称、分层、说明与启停 */
export async function updateProvisionTemplate(
  id: string,
  spec: ProvisionTemplateSpec,
  version: number,
): Promise<TemplateResult> {
  return provisionRequest<TemplateResult>(`${BASE}/${id}`, {
    method: 'PUT',
    data: { spec, version },
  });
}

/** DeleteProvisionTemplate 删除模板；仍有栈在用 409 PROVISION_IN_USE */
export async function deleteProvisionTemplate(id: string): Promise<void> {
  await provisionRequest(`${BASE}/${id}`, { method: 'DELETE' });
}

/** CreateProvisionTemplateVersion 发布一个版本；静态检查不通过 400 PROVISION_TEMPLATE_REJECTED */
export async function createProvisionTemplateVersion(
  templateId: string,
  body: CreateProvisionTemplateVersionBody,
): Promise<{
  version: ProvisionTemplateVersion;
  /** 登记时的提醒（不阻断登记） */
  warnings?: ProvisionTemplateWarning[];
}> {
  return provisionRequest(`${BASE}/${templateId}/version`, {
    method: 'POST',
    data: body,
  });
}

/** ListProvisionTemplateVersions 模板的版本，新的在前（不含文件内容） */
export async function listProvisionTemplateVersions(
  templateId: string,
  params: PageQuery,
  options?: DomainRequestOptions,
): Promise<PagedResult<ProvisionTemplateVersion>> {
  return provisionRequest<PagedResult<ProvisionTemplateVersion>>(
    `${BASE}/${templateId}/version`,
    { method: 'GET', params, ...options },
  );
}

/** GetProvisionTemplateVersion 模板版本（含文件内容与变量定义） */
export async function getProvisionTemplateVersion(
  id: string,
  options?: DomainRequestOptions,
): Promise<{
  version: ProvisionTemplateVersion;
  /** 登记时的提醒，与登记时给出的相同 */
  warnings?: ProvisionTemplateWarning[];
}> {
  return provisionRequest(`/api/v1/provision/template-version/${id}`, {
    method: 'GET',
    ...options,
  });
}
