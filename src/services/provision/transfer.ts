/**
 * 资源栈的拆分 / 合并（ProvisionStackService 的 Transfer 接口）：把一组资源从源栈迁到目标栈。
 * 平台先在目标栈导入并确认没有差异，再从源栈移出并确认没有差异；中途失败两个栈都进入「需要核对」。
 */
import type { DomainRequestOptions } from '@/services/system/domainRequest';
import { provisionRequest } from './request';
import type { CreateProvisionTransferBody, ProvisionTransfer } from './typings';

const BASE = '/api/v1/provision/transfer';

type TransferResult = { transfer: ProvisionTransfer };

/** ListProvisionTransfers 栈参与（源或目标）的迁移，新的在前；limit 1 到 500，缺省 100 */
export async function listProvisionTransfers(
  params: { stackId?: string; limit?: number },
  options?: DomainRequestOptions,
): Promise<{ items?: ProvisionTransfer[] }> {
  return provisionRequest<{ items?: ProvisionTransfer[] }>(BASE, {
    method: 'GET',
    params,
    ...options,
  });
}

/** GetProvisionTransfer 查看一次迁移 */
export async function getProvisionTransfer(
  id: string,
  options?: DomainRequestOptions,
): Promise<TransferResult> {
  return provisionRequest<TransferResult>(`${BASE}/${id}`, {
    method: 'GET',
    ...options,
  });
}

/**
 * CreateProvisionTransfer 发起迁移。两个栈都不能有在途的运行、未结束的计划、待处理的状态操作，
 * 也不能已在别的迁移里；生产环境的栈要高级审批权限。
 */
export async function createProvisionTransfer(
  body: CreateProvisionTransferBody,
): Promise<TransferResult> {
  return provisionRequest<TransferResult>(BASE, { method: 'POST', data: body });
}

/**
 * AbortProvisionTransfer 终止进行中的迁移：作废迁移引出的、还没执行的计划，两个栈进入「需要核对」。
 * 任一栈还有在途的运行 409 PROVISION_STACK_BUSY；迁移已结束 409 PROVISION_STACK_STATE。
 */
export async function abortProvisionTransfer(
  id: string,
  reason: string,
  options?: DomainRequestOptions,
): Promise<TransferResult> {
  return provisionRequest<TransferResult>(`${BASE}/${id}/abort`, {
    method: 'POST',
    data: { reason },
    ...options,
  });
}
