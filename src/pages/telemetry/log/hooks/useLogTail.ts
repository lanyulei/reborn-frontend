/**
 * 实时追踪：每 3 秒用 direction=asc、tail=true 与上一次的游标轮询 searchLogs，新行追加在末尾。
 * 轮询要带着上一次的游标并累计结果，属于 AGENTS.md 里保留手写的「日志追踪 / 自适应轮询」，不走 useQuery。
 *
 * 规则：
 * - 打开时从「此刻往前 1 分钟」开始；一次取满一页说明还有积压，不等 3 秒立刻接着取；
 * - 后端 tail=true 时即使没有新行也返回可继续用的游标；保险起见，返回空游标时沿用上一个非空游标；
 * - 页面不可见、手动暂停时不轮询；到 maxMinutes 自动停止；只保留最近 TAIL_KEEP_ROWS 行；
 * - 稍后可能恢复的错误（繁忙、超时、数据源不可达、网络）继续轮询，其余的停下来；
 * - 条件变了（sessionKey 变）或关掉再打开，从头开始；卸载时停止并取消在途请求；
 * - 切换「显示原文」不算条件变化：已取到的行原样保留，游标接着用，之后取到的新行按新的开关返回。
 */
import { useEffect, useRef, useState } from 'react';
import { searchLogs } from '@/services/telemetry/log';
import type { LogQueryBase, LogRow } from '@/services/telemetry/typings';
import { isTransientKind, logErrorKind } from '../lib/errors';
import { appendRows } from '../lib/rows';

export const TAIL_INTERVAL_MS = 3000;
/** 取满一页时接着取的间隔 */
const TAIL_CATCHUP_MS = 300;
/** 打开时往前看多久 */
const TAIL_LOOKBACK_MS = 60_000;
/** 结束时间比此刻多留的余量：容忍日志时间戳比本机时钟稍快 */
const TAIL_AHEAD_MS = 60_000;
/** 至多保留多少行（更早的丢弃） */
export const TAIL_KEEP_ROWS = 5000;

export type TailPhase =
  /** 没开 */
  | 'off'
  | 'running'
  /** 手动暂停，或页面不可见 */
  | 'paused'
  /** 到了最长时长，自动停止 */
  | 'expired'
  /** 遇到不会自行恢复的错误，停止 */
  | 'failed';

interface TailData {
  rows: LogRow[];
  /** 因只保留最近若干行而丢弃的行数 */
  trimmed: number;
  error?: unknown;
  ended?: 'expired' | 'failed';
}

const EMPTY: TailData = { rows: [], trimmed: 0 };

export const useLogTail = (options: {
  /** 开关 */
  on: boolean;
  /** 手动暂停 */
  paused: boolean;
  /** 页面是否可见 */
  visible: boolean;
  /** 检索条件（时间范围由这里自己定） */
  base: Omit<LogQueryBase, 'fromMs' | 'toMs'> | undefined;
  unmask: boolean;
  /** 每次取多少行 */
  limit: number;
  /** 最长持续多久（分钟） */
  maxMinutes: number;
  /** 数据源允许的最大时间跨度（小时） */
  maxRangeHours?: number;
}) => {
  const { on, paused, visible, base, unmask, limit, maxMinutes } = options;
  const { maxRangeHours } = options;
  // 条件的指纹：变了就是一次新的追踪。unmask 不在里面：切换它只影响之后的请求，不清空已取到的行
  const sessionKey = JSON.stringify([base, limit]);
  const [data, setData] = useState<TailData>(EMPTY);
  // 一次追踪的进度：游标与开始时刻。暂停 / 页面不可见后接着用，不从头来
  const session = useRef<{
    key: string;
    cursor: string;
    startedAt: number;
  } | null>(null);

  // 关掉，或条件变了：清空，下次从头开始
  const [activeKey, setActiveKey] = useState<string>();
  const wantedKey = on && base ? sessionKey : undefined;
  if (activeKey !== wantedKey) {
    setActiveKey(wantedKey);
    setData(EMPTY);
    session.current = null;
  }
  // 轮询里读最新的条件；条件内容变了 wantedKey 会变，轮询随之重建
  const baseRef = useRef(base);
  baseRef.current = base;

  const polling = !!wantedKey && !paused && visible && !data.ended;

  useEffect(() => {
    const query = baseRef.current;
    if (!polling || !query || !wantedKey) return;
    if (session.current?.key !== wantedKey) {
      session.current = { key: wantedKey, cursor: '', startedAt: Date.now() };
    }
    const state = session.current;
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;

    const poll = async () => {
      const now = Date.now();
      if (now - state.startedAt >= maxMinutes * 60_000) {
        setData((prev) => ({ ...prev, ended: 'expired' }));
        return;
      }
      let delay = TAIL_INTERVAL_MS;
      try {
        const toMs = now + TAIL_AHEAD_MS;
        // 起点固定在打开的时刻往前一点；追踪久了跨度会超过数据源的上限，这时把起点往后挪（位置由游标决定）
        const fromMs = Math.max(
          state.startedAt - TAIL_LOOKBACK_MS,
          maxRangeHours ? toMs - maxRangeHours * 3_600_000 : 0,
        );
        const result = await searchLogs(
          {
            ...query,
            fromMs,
            toMs,
            direction: 'asc',
            tail: true,
            limit,
            ...(state.cursor ? { cursor: state.cursor } : {}),
            ...(unmask ? { unmask: true } : {}),
          },
          { signal: controller.signal, silent: true },
        );
        if (controller.signal.aborted) return;
        if (result.nextCursor) state.cursor = result.nextCursor;
        const incoming = result.rows ?? [];
        setData((prev) => {
          if (incoming.length === 0 && !prev.error) return prev;
          const merged = appendRows(prev.rows, incoming);
          const overflow = Math.max(0, merged.length - TAIL_KEEP_ROWS);
          return {
            rows: overflow ? merged.slice(overflow) : merged,
            trimmed: prev.trimmed + overflow,
          };
        });
        if (incoming.length >= limit) delay = TAIL_CATCHUP_MS;
      } catch (error) {
        if (controller.signal.aborted) return;
        const transient = isTransientKind(logErrorKind(error));
        setData((prev) => ({
          ...prev,
          error,
          ended: transient ? undefined : 'failed',
        }));
        if (!transient) return;
      }
      timer = setTimeout(() => void poll(), delay);
    };
    void poll();

    return () => {
      controller.abort();
      if (timer) clearTimeout(timer);
    };
  }, [polling, wantedKey, unmask, limit, maxMinutes, maxRangeHours]);

  const phase: TailPhase = !wantedKey
    ? 'off'
    : data.ended
      ? data.ended
      : polling
        ? 'running'
        : 'paused';

  return {
    phase,
    rows: data.rows,
    trimmed: data.trimmed,
    error: data.error,
  };
};

export type LogTailState = ReturnType<typeof useLogTail>;
