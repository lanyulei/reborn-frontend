/**
 * ProvisionStackService 资源栈：模板 + 一组变量 + 一份状态。这里只管声明（栈、修订、跨栈引用）与只读视图；
 * 任何对云的改动都要经 run.ts 提交计划并审批。
 */
import type { DomainRequestOptions } from '@/services/system/domainRequest';
import { authRequest } from '@/services/system/request';
import type { PagedResult, PageQuery } from '@/services/system/typings';
import { message } from '@/utils/feedback';
import { t } from '@/utils/i18n';
import {
  getErrorStatus,
  getProvisionErrorMessage,
  provisionRequest,
} from './request';
import type {
  CreateProvisionStackBody,
  ProvisionReference,
  ProvisionRevision,
  ProvisionStack,
  ProvisionStackDetail,
  ProvisionProject,
  ProvisionStackOutputs,
  ProvisionStackResource,
  ProvisionStackStatus,
  ProvisionStateImportResult,
  ProvisionStateInspection,
  ProvisionStateOp,
  ProvisionStateRestore,
  ProvisionStateVersion,
  SaveProvisionRevisionBody,
  UpdateProvisionStackBody,
} from './typings';

const BASE = '/api/v1/provision/stack';

export interface ListProvisionStacksParams extends PageQuery {
  accountId?: string;
  templateId?: string;
  status?: ProvisionStackStatus;
  /** 按归属的交付项目筛选 */
  projectId?: string;
  /** 只列没有归属项目的栈（为真时不看 projectId） */
  noProject?: boolean;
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

type RestoreResult = { restore: ProvisionStateRestore };

/** ListProvisionStateRestores 栈的状态版本恢复申请，新的在前 */
export async function listProvisionStateRestores(
  stackId: string,
  params: PageQuery,
  options?: DomainRequestOptions,
): Promise<PagedResult<ProvisionStateRestore>> {
  return provisionRequest<PagedResult<ProvisionStateRestore>>(
    `${BASE}/${stackId}/state-restore`,
    { method: 'GET', params, ...options },
  );
}

/** RequestProvisionStateRestore 申请恢复到某个旧的状态版本；栈上已有未了结的申请 409 */
export async function requestProvisionStateRestore(
  stackId: string,
  serial: string,
  reason: string,
): Promise<RestoreResult> {
  return provisionRequest<RestoreResult>(`${BASE}/${stackId}/state-restore`, {
    method: 'POST',
    data: { serial, reason },
  });
}

/** ApproveProvisionStateRestore 批准恢复：申请人不能批准，须原样输入栈名称，栈不能有在途运行 */
export async function approveProvisionStateRestore(
  id: string,
  note: string,
  confirmName: string,
): Promise<RestoreResult> {
  return provisionRequest<RestoreResult>(
    `/api/v1/provision/state-restore/${id}:approve`,
    { method: 'POST', data: { note, confirmName } },
  );
}

/** RejectProvisionStateRestore 驳回待审批的申请，或取消已批准、尚未恢复的申请 */
export async function rejectProvisionStateRestore(
  id: string,
  note: string,
): Promise<RestoreResult> {
  return provisionRequest<RestoreResult>(
    `/api/v1/provision/state-restore/${id}:reject`,
    { method: 'POST', data: { note } },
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

/** ListProvisionProjects 当前用户可用的交付项目（新建、编辑资源栈时选归属）；不分页 */
export async function listProvisionProjects(
  params?: { keyword?: string },
  options?: DomainRequestOptions,
): Promise<{ items?: ProvisionProject[] }> {
  return provisionRequest<{ items?: ProvisionProject[] }>(
    '/api/v1/provision/project',
    { method: 'GET', params, ...options },
  );
}

type StateOpResult = { op: ProvisionStateOp };

/** ListProvisionStateOps 栈的状态操作清单（导入存量资源、移出而不销毁），新的在前，至多 1000 条 */
export async function listProvisionStateOps(
  stackId: string,
  params?: { open?: boolean },
  options?: DomainRequestOptions,
): Promise<{ items?: ProvisionStateOp[] }> {
  return provisionRequest<{ items?: ProvisionStateOp[] }>(
    `${BASE}/${stackId}/state-op`,
    { method: 'GET', params, ...options },
  );
}

/**
 * ImportProvisionResource 登记导入一个云上已有的资源：随下一次变更计划带上，执行后进状态，不改云上资源。
 * 资源须在模板的根模块里已声明、不在状态里、不属于别的栈；栈有在途的运行、计划或在拆分合并中 409。
 */
export async function importProvisionResource(
  stackId: string,
  body: {
    address: string;
    externalId: string;
    resourceType?: string;
    note?: string;
  },
): Promise<StateOpResult> {
  return provisionRequest<StateOpResult>(`${BASE}/${stackId}/state-op/import`, {
    method: 'POST',
    data: body,
  });
}

/** ForgetProvisionResource 登记把一个资源移出状态而不销毁；模板里须已不再声明它，须原样输入栈名称 */
export async function forgetProvisionResource(
  stackId: string,
  body: { address: string; confirmName: string; note?: string },
): Promise<StateOpResult> {
  return provisionRequest<StateOpResult>(`${BASE}/${stackId}/state-op/forget`, {
    method: 'POST',
    data: body,
  });
}

/** DeleteProvisionStateOp 删除一条还没进计划的状态操作（待处理、失败、已取消） */
export async function deleteProvisionStateOp(
  stackId: string,
  id: string,
): Promise<void> {
  await provisionRequest(`${BASE}/${stackId}/state-op/${id}`, {
    method: 'DELETE',
  });
}

/** ImportProvisionOrphan 从疑似孤儿资源的漂移项登记导入：地址、云上标识、资源类型都取漂移项上的 */
export async function importProvisionOrphan(
  stackId: string,
  driftId: string,
): Promise<StateOpResult> {
  return provisionRequest<StateOpResult>(
    `${BASE}/${stackId}/state-op/import/${driftId}`,
    { method: 'POST', data: {} },
  );
}

/** 响应头 Content-Disposition 里的文件名；取不到用 fallback */
const dispositionFilename = (header: string, fallback: string): string => {
  const star = /filename\*=UTF-8''([^;]+)/i.exec(header);
  if (star) {
    try {
      return decodeURIComponent(star[1]);
    } catch {
      // 回退到普通 filename
    }
  }
  return /filename="?([^";]+)"?/i.exec(header)?.[1] ?? fallback;
};

/**
 * ExportProvisionStackState 导出栈：状态文件、模块文件、非敏感变量取值打成 tar.gz（敏感变量的取值不导出）。
 * 带登录令牌取回整个压缩包再交给浏览器保存。按用户限次，超过 429；失败在这里提示。
 */
export async function exportProvisionStack(
  stackId: string,
): Promise<{ blob: Blob; filename: string }> {
  try {
    const response = await authRequest<{
      data: Blob;
      headers?: Record<string, string | undefined>;
    }>(`${BASE}/${stackId}/export`, {
      method: 'GET',
      responseType: 'blob',
      getResponse: true,
      silent: true,
    });
    return {
      blob: response.data,
      filename: dispositionFilename(
        response.headers?.['content-disposition'] ?? '',
        `stack-${stackId.slice(0, 8)}.tar.gz`,
      ),
    };
  } catch (error) {
    // responseType=blob 时错误体也是 Blob：还原成 JSON，错误码才映射得到文案
    const response = (error as { response?: { data?: unknown } })?.response;
    if (response?.data instanceof Blob) {
      try {
        response.data = JSON.parse(await response.data.text());
      } catch {
        response.data = undefined;
      }
    }
    message.error(
      getErrorStatus(error) === 429
        ? t('pages.provision.stateIo.export.rateLimited')
        : getProvisionErrorMessage(error),
    );
    throw error;
  }
}

/** InspectProvisionStackState 预检一份要迁入的状态文件（不写入）；stateFile 是状态文件原文的 base64 */
export async function inspectProvisionStackState(
  stackId: string,
  stateFile: string,
): Promise<ProvisionStateInspection> {
  return provisionRequest<ProvisionStateInspection>(
    `${BASE}/${stackId}/state:inspect`,
    { method: 'POST', data: { stateFile } },
  );
}

/**
 * ImportProvisionStackState 迁入：把状态文件写成栈的第 1 个状态版本（栈须是没有状态的空栈），
 * 随后平台自动提交确认计划。状态里已属于别的栈的资源整份拒绝。
 */
export async function importProvisionStackState(
  stackId: string,
  stateFile: string,
): Promise<ProvisionStateImportResult> {
  return provisionRequest<ProvisionStateImportResult>(
    `${BASE}/${stackId}/state`,
    { method: 'POST', data: { stateFile } },
  );
}
