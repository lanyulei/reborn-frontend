/**
 * 作业日志跟随（SSE，GET /api/v1/cicd/run/{id}/job/{job_id}/log:stream）：fetch 读取事件流，
 * 事件 log（{seq, step, content}）/ state（作业状态与步骤）/ end；断开后按退避重连并带上最后序号续接。
 * end 带 reason=timeout 只是服务端单连接时长到顶，作业未必结束，立即续接；
 * 作业被重新入队后 attempt 递增、服务端序号从头重发，此时合成 reset 事件让上层清空旧输出
 * （旧服务端不带 attempt 时退化为按序号倒退判断）。
 */
import { XStream } from '@ant-design/x-sdk';
import { ensureFreshToken, redirectToLogin } from '@/services/system/request';
import { getAccessToken } from '@/utils/auth';
import type { CicdStepState, JobStatus } from './typings';

export class CicdStreamError extends Error {
  readonly status: number;
  readonly reason: string;

  constructor(status: number, reason: string, message: string) {
    super(message);
    this.name = 'CicdStreamError';
    this.status = status;
    this.reason = reason;
  }
}

export interface LogEventData {
  seq: number;
  step: number;
  content: string;
  /** 作业第几轮执行（从 1 起，重新入队到新节点时递增） */
  attempt?: number;
}

export interface StateEventData {
  status: JobStatus;
  steps?: CicdStepState[];
  error?: string;
  truncated?: boolean;
  attempt?: number;
}

export interface EndEventData {
  seq?: number;
  status?: JobStatus;
  attempt?: number;
  archived?: boolean;
  reason?: string;
}

export type LogStreamEvent =
  | { event: 'log'; data: LogEventData }
  | { event: 'state'; data: StateEventData }
  | { event: 'end'; data: EndEventData }
  /** 客户端合成：作业被重新入队到新一轮执行，服务端序号从头重发，之前的输出应丢弃 */
  | { event: 'reset'; data: { seq: number; attempt?: number } };

export type LogStreamState =
  | 'connecting'
  | 'open'
  | 'retrying'
  | 'ended'
  | 'failed';

const BACKOFF_MS = [1000, 2000, 4000, 8000, 15_000];

/** 第 failures 次失败后的等待：阶梯退避 ±30% 抖动，不超过阶梯上限 */
const backoffMs = (failures: number): number => {
  const step = Math.min(Math.max(failures, 1), BACKOFF_MS.length) - 1;
  const jittered = Math.round(BACKOFF_MS[step] * (0.7 + Math.random() * 0.6));
  return Math.min(jittered, BACKOFF_MS[BACKOFF_MS.length - 1]);
};

/** 打开一条事件流；流自然结束时 resolve，出错 / 中止时 reject。 */
async function openLogStream(
  runId: string,
  jobId: string,
  afterSeq: number,
  onEvent: (event: LogStreamEvent) => void,
  signal: AbortSignal,
): Promise<void> {
  if (!(await ensureFreshToken())) {
    redirectToLogin();
    throw new CicdStreamError(401, 'TOKEN_INVALID', 'unauthenticated');
  }
  const url = `/api/v1/cicd/run/${runId}/job/${jobId}/log:stream?afterSeq=${afterSeq}`;
  const response = await fetch(url, {
    method: 'GET',
    headers: {
      Accept: 'text/event-stream',
      Authorization: `Bearer ${getAccessToken() ?? ''}`,
      ...(afterSeq > 0 ? { 'Last-Event-ID': String(afterSeq) } : {}),
    },
    signal,
  });
  if (!response.ok) {
    let reason = String(response.status);
    let message = response.statusText;
    try {
      const err = (await response.json()) as {
        reason?: string;
        message?: string;
      };
      reason = err.reason ?? reason;
      message = err.message ?? message;
    } catch {
      // 非 JSON 错误体
    }
    if (response.status === 401) redirectToLogin();
    throw new CicdStreamError(response.status, reason, message);
  }
  if (!response.body) {
    throw new CicdStreamError(0, 'NO_BODY', 'empty response body');
  }
  for await (const chunk of XStream({ readableStream: response.body })) {
    if (!chunk.event || chunk.data === undefined) continue;
    let data: unknown;
    try {
      data = JSON.parse(String(chunk.data));
    } catch {
      continue;
    }
    const event = String(chunk.event);
    if (event === 'log' || event === 'state' || event === 'end') {
      onEvent({ event, data } as LogStreamEvent);
    }
  }
}

const isAbortError = (error: unknown): boolean =>
  (error as { name?: string } | undefined)?.name === 'AbortError';

/** 这些错误重连无益：权限不足、对象不存在、参数不合法 */
const isFatal = (error: unknown): boolean => {
  const status = (error as CicdStreamError | undefined)?.status;
  return (
    status !== undefined && status >= 400 && status < 500 && status !== 408
  );
};

export interface FollowOptions {
  runId: string;
  jobId: string;
  afterSeq?: number;
  onEvent: (event: LogStreamEvent) => void;
  onState?: (state: LogStreamState, error?: unknown) => void;
}

/** 跟随一个作业的日志直到结束；返回停止函数。断线按退避重连并从最后收到的序号续接。 */
export function followJobLog(options: FollowOptions): () => void {
  const controller = new AbortController();
  const { signal } = controller;
  let cursor = options.afterSeq ?? 0;
  /** 已见到的最大 attempt；0 表示还没收到带 attempt 的事件 */
  let lastAttempt = 0;

  const wait = (ms: number) =>
    new Promise<void>((resolve) => {
      const onAbort = () => {
        clearTimeout(timer);
        resolve();
      };
      const timer = setTimeout(() => {
        signal.removeEventListener('abort', onAbort);
        resolve();
      }, ms);
      signal.addEventListener('abort', onAbort, { once: true });
    });

  const run = async () => {
    let failures = 0;
    while (!signal.aborted) {
      let ended = false;
      let timedOut = false;
      let received = false;
      options.onState?.(failures > 0 ? 'retrying' : 'connecting');
      try {
        await openLogStream(
          options.runId,
          options.jobId,
          cursor,
          (event) => {
            if (signal.aborted) return;
            if (!received) {
              received = true;
              options.onState?.('open');
            }
            if (event.event === 'end' && event.data.reason === 'timeout') {
              // 服务端单连接时长上限：作业可能仍在运行，不算结束，立即续接
              timedOut = true;
              return;
            }
            if (event.event === 'log' || event.event === 'state') {
              const { attempt } = event.data;
              if (typeof attempt === 'number') {
                if (lastAttempt > 0 && attempt > lastAttempt) {
                  // 作业在新一轮执行中从头重发：log 事件直接以其序号续接，
                  // state 事件还没有新序号，先清零等下一条 log 校正
                  const seq = event.event === 'log' ? event.data.seq : 0;
                  cursor = seq;
                  options.onEvent({ event: 'reset', data: { seq, attempt } });
                } else if (event.event === 'log') {
                  cursor = Math.max(cursor, event.data.seq);
                }
                lastAttempt = Math.max(lastAttempt, attempt);
              } else if (event.event === 'log') {
                // 旧服务端不带 attempt：按序号倒退判断重跑
                const { seq } = event.data;
                if (cursor > 0 && (seq < cursor || (seq === 1 && cursor > 1))) {
                  cursor = seq;
                  options.onEvent({ event: 'reset', data: { seq } });
                } else {
                  cursor = Math.max(cursor, seq);
                }
              }
            }
            if (event.event === 'end') ended = true;
            options.onEvent(event);
          },
          signal,
        );
      } catch (error) {
        if (signal.aborted || isAbortError(error)) return;
        if (isFatal(error)) {
          options.onState?.('failed', error);
          return;
        }
        failures = received ? 1 : failures + 1;
        options.onState?.('retrying', error);
        await wait(backoffMs(failures));
        continue;
      }
      if (signal.aborted) return;
      if (ended) {
        options.onState?.('ended');
        return;
      }
      if (timedOut) {
        failures = 0;
        options.onState?.('retrying');
        await wait(500);
        continue;
      }
      // 无声断开：续接
      failures = received ? 0 : failures + 1;
      options.onState?.('retrying');
      await wait(backoffMs(failures));
    }
  };

  void run();
  return () => controller.abort();
}
