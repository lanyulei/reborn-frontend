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
  ProvisionOptionItem,
  ProvisionPricing,
  ProvisionTemplate,
  ProvisionTemplateCategory,
  ProvisionTemplateSpec,
  ProvisionTemplateVersion,
  ProvisionTemplateWarning,
} from './typings';

const BASE = '/api/v1/provision/template';

type TemplateResult = { template: ProvisionTemplate };

export interface ListProvisionTemplatesParams extends PageQuery {
  layer?: ProvisionLayer;
  category?: ProvisionTemplateCategory;
  /** 只列启用中的模板 */
  enabledOnly?: boolean;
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
  options?: DomainRequestOptions,
): Promise<{
  version: ProvisionTemplateVersion;
  /** 登记时的提醒（不阻断登记） */
  warnings?: ProvisionTemplateWarning[];
}> {
  return provisionRequest(`${BASE}/${templateId}/version`, {
    method: 'POST',
    data: body,
    ...options,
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

/** ListProvisionTemplateCatalog 服务目录：启用中的、当前用户可申请的模板（带最新版本），按分类、名称排序，至多 200 个 */
export async function listProvisionTemplateCatalog(
  params?: {
    category?: ProvisionTemplateCategory;
    layer?: ProvisionLayer;
    keyword?: string;
  },
  options?: DomainRequestOptions,
): Promise<{ items?: ProvisionTemplate[] }> {
  return provisionRequest('/api/v1/provision/template-catalog', {
    method: 'GET',
    params,
    ...options,
  });
}

/** ValidateProvisionTemplateVersion 重新校验模板版本；已有校验在进行 409 PROVISION_STACK_BUSY */
export async function validateProvisionTemplateVersion(
  id: string,
  options?: DomainRequestOptions,
): Promise<{ version: ProvisionTemplateVersion }> {
  return provisionRequest(`/api/v1/provision/template-version/${id}/validate`, {
    method: 'POST',
    ...options,
  });
}

/** SaveProvisionTemplatePricing 改模板版本的估价规则；不传或没有规则 = 取消估价 */
export async function saveProvisionTemplatePricing(
  id: string,
  pricing?: ProvisionPricing,
): Promise<{ version: ProvisionTemplateVersion }> {
  return provisionRequest(`/api/v1/provision/template-version/${id}/pricing`, {
    method: 'PUT',
    data: { pricing },
  });
}

export interface ListProvisionVariableOptionsParams {
  /** 变量名（它的 optionsSource 决定查什么） */
  variable: string;
  /** 云账号；传了 stackId 时可以不传 */
  accountId?: string;
  region?: string;
  /** 查询依赖的变量取值：变量名 → JSON 字面量 */
  values?: Record<string, string>;
  /** 改已有的栈时传：以栈的云账号与地域为准 */
  stackId?: string;
  /** 新建栈时表单当前选的归属项目 */
  projectId?: string;
  /** 新建栈时表单当前选的是否生产环境 */
  production?: boolean;
}

/**
 * ListProvisionVariableOptions 变量的实时候选项（至多 2000 个）；没配置执行引擎的内部接口 503
 * PROVISION_PLANE_UNAVAILABLE。map 查询参数按 Kratos 的写法传：values[变量名]=JSON 字面量。
 */
export async function listProvisionVariableOptions(
  versionId: string,
  { values, production, ...rest }: ListProvisionVariableOptionsParams,
  options?: DomainRequestOptions,
): Promise<{ items?: ProvisionOptionItem[] }> {
  return provisionRequest(
    `/api/v1/provision/template-version/${versionId}/options`,
    {
      method: 'GET',
      params: {
        ...rest,
        ...(production ? { production: true } : {}),
        ...Object.fromEntries(
          Object.entries(values ?? {}).map(([name, literal]) => [
            `values[${name}]`,
            literal,
          ]),
        ),
      },
      ...options,
    },
  );
}
