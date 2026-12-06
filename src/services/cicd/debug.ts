/** 调试终端：对失败作业保留的工作区开一个交互式 shell（票据 + WebSocket，帧协议同容器平台终端）。 */
import { cicdRequest } from './request';
import type { CicdDebugSession } from './typings';

/** 申请一次性票据（30 秒有效）；仅运行触发者、运行与作业均失败且工作区仍保留时可用 */
export async function openCicdDebugSession(
  runId: string,
  job: string,
): Promise<{ sessionId: string; ticket: string }> {
  return cicdRequest(`/api/v1/cicd/run/${runId}/debug`, {
    method: 'POST',
    data: { job },
  });
}

export async function listCicdDebugSessions(
  runId: string,
  options?: { silent?: boolean },
): Promise<{ items?: CicdDebugSession[] }> {
  return cicdRequest(`/api/v1/cicd/run/${runId}/debug`, {
    method: 'GET',
    silent: options?.silent,
  });
}

/** 调试终端 WebSocket 地址（票据即凭据，匿名入口） */
export const debugSocketUrl = (ticket: string): string => {
  const scheme = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  return `${scheme}//${window.location.host}/api/v1/cicd/debug?ticket=${encodeURIComponent(ticket)}`;
};
