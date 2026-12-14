/**
 * CostAccountService 账单账号：云账号的计费凭据（只读计费权限）与账单的拉取、导入、对账。
 * 密钥只写不读；账单由后台按天拉取，每次整天替换。
 */
import type { PagedResult, PageQuery } from '@/services/system/typings';
import type { DomainRequestOptions } from '@/services/system/domainRequest';
import { costRequest } from './request';
import type {
  CostAccount,
  CostAccountSpec,
  CostImportResult,
  CostMonthCheck,
  CostProvider,
  CostSyncTask,
  CostTaskStatus,
} from './typings';

const BASE = '/api/v1/cost/account';

export interface ListCostAccountsParams extends PageQuery {
  provider?: CostProvider;
}

/** ListCostAccounts 分页查询账单账号 */
export async function listCostAccounts(
  params: ListCostAccountsParams,
  options?: DomainRequestOptions,
): Promise<PagedResult<CostAccount>> {
  return costRequest<PagedResult<CostAccount>>(BASE, {
    method: 'GET',
    params,
    ...options,
  });
}

/** CreateCostAccount 新建账单账号；按接口拉取的账号必须带密钥，并从 syncFrom 起回填账单 */
export async function createCostAccount(
  spec: CostAccountSpec,
  secret?: string,
): Promise<{ account: CostAccount }> {
  return costRequest<{ account: CostAccount }>(BASE, {
    method: 'POST',
    data: { spec, ...(secret ? { secret } : {}) },
  });
}

/** UpdateCostAccount 修改账单账号；secret 不传 = 保留原密钥，改了 AccessKey ID 必须重填 */
export async function updateCostAccount(
  id: string,
  spec: CostAccountSpec,
  /** 读到的版本号；与当前不一致 409 COST_VERSION_CONFLICT */
  version: string,
  secret?: string,
): Promise<{ account: CostAccount }> {
  return costRequest<{ account: CostAccount }>(`${BASE}/${id}`, {
    method: 'PUT',
    data: { spec, version, ...(secret ? { secret } : {}) },
  });
}

/** DeleteCostAccount 删除账单账号，连同它的全部账单数据；仍被预算引用时 409 COST_ACCOUNT_IN_USE */
export async function deleteCostAccount(id: string): Promise<void> {
  await costRequest<void>(`${BASE}/${id}`, { method: 'DELETE' });
}

/** TestCostAccount 用已保存的凭据向云厂商发一次只读的账单查询 */
export async function testCostAccount(
  id: string,
): Promise<{ ok?: boolean; message?: string }> {
  return costRequest(`${BASE}/${id}:test`, { method: 'POST', data: {} });
}

/** SyncCostAccount 手动重拉一段日期的账单（至多 366 天，不早于 syncFrom、不晚于昨天） */
export async function syncCostAccount(
  id: string,
  start: string,
  end: string,
): Promise<{ enqueued?: string }> {
  return costRequest(`${BASE}/${id}:sync`, {
    method: 'POST',
    data: { start, end },
  });
}

export interface ListCostSyncTasksParams extends Omit<PageQuery, 'keyword'> {
  accountId?: string;
  status?: CostTaskStatus;
}

/** ListCostSyncTasks 分页查询拉取任务（最近的在前） */
export async function listCostSyncTasks(
  params: ListCostSyncTasksParams,
): Promise<PagedResult<CostSyncTask>> {
  return costRequest<PagedResult<CostSyncTask>>('/api/v1/cost/sync-task', {
    method: 'GET',
    params,
  });
}

/** ListCostMonthChecks 某账号各月的对账结果（最近的在前，至多 36 个月） */
export async function listCostMonthChecks(
  id: string,
): Promise<{ items?: CostMonthCheck[] }> {
  return costRequest(`${BASE}/${id}/month-check`, { method: 'GET' });
}

/**
 * ImportCostBill 导入一份 FOCUS 格式的账单文件（CSV，UTF-8，至多 32 MiB）。
 * content 是 proto bytes，JSON 里按 base64 承载；dryRun = 只校验并返回统计，不写入。
 * 失败不弹全局提示（silent）：被拒绝的原因带行号，由导入弹窗就地展示。
 */
export async function importCostBill(
  id: string,
  content: string,
  dryRun: boolean,
): Promise<CostImportResult> {
  return costRequest<CostImportResult>(`${BASE}/${id}:import`, {
    method: 'POST',
    data: { content, dryRun },
    silent: true,
  });
}
