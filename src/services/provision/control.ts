/**
 * ProvisionControlService 全局开关：暂停派发（已批准的计划也不再执行）与声明数据恢复。
 */
import type { DomainRequestOptions } from '@/services/system/domainRequest';
import { provisionRequest } from './request';
import type { ProvisionControl } from './typings';

const BASE = '/api/v1/provision/control';

type ControlResult = { control: ProvisionControl };

/** GetProvisionControl 当前的全局开关 */
export async function getProvisionControl(
  options?: DomainRequestOptions,
): Promise<ControlResult> {
  return provisionRequest<ControlResult>(BASE, { method: 'GET', ...options });
}

/** PauseProvision 暂停派发：不再开始新的运行，执行中的不受影响 */
export async function pauseProvision(reason: string): Promise<ControlResult> {
  return provisionRequest<ControlResult>(`${BASE}:pause`, {
    method: 'POST',
    data: { reason },
  });
}

/** ResumeProvision 恢复派发 */
export async function resumeProvision(): Promise<ControlResult> {
  return provisionRequest<ControlResult>(`${BASE}:resume`, {
    method: 'POST',
    data: {},
  });
}

/** 声明恢复时须原样输入的确认文字 */
export const PROVISION_RECOVER_CONFIRM = 'RECOVER';

/**
 * DeclareProvisionRecovery 声明数据库做过恢复：全部未执行的计划作废，每个栈核对通过之前只允许只读核对。
 * expectEpoch 传读到的恢复纪元，防止两个人各声明一次。
 */
export async function declareProvisionRecovery(
  confirm: string,
  expectEpoch: number,
): Promise<ControlResult> {
  return provisionRequest<ControlResult>(`${BASE}:declare-recovery`, {
    method: 'POST',
    data: { confirm, expectEpoch },
  });
}
