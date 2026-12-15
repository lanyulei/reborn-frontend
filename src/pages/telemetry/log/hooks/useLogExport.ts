/**
 * 导出当前条件的结果：用 export=true 按游标翻页取回，在浏览器里拼成文件并下载。
 * 导出是一连串带游标的请求加一次本地写文件，属于 AGENTS.md 里保留手写的「取数的同时也在写」，不走 useQuery。
 * 可以取消；卸载时自动停止。总行数不超过 maxRows（设置里的 export_max_rows）。
 * 某一页遇到并发超限、超时、数据源暂时不可达、网络错误时自动重试几次（间隔递增），其余错误整次导出失败。
 */
import dayjs from 'dayjs';
import { useCallback, useEffect, useRef, useState } from 'react';
import { searchLogs } from '@/services/telemetry/log';
import type {
  LogQueryBase,
  LogRow,
  SearchLogsResult,
} from '@/services/telemetry/typings';
import { saveBlob } from '@/utils/download';
import { isTransientKind, logErrorKind } from '../lib/errors';
import {
  type ExportFormat,
  exportFilename,
  nextExportLimit,
  rowsToCsv,
  rowToNdjson,
} from '../lib/exportFormat';

export type ExportPhase = 'idle' | 'running' | 'done' | 'failed' | 'cancelled';

export interface ExportState {
  phase: ExportPhase;
  /** 已取回的行数 */
  rows: number;
  /** 这次导出的行数上限 */
  max: number;
  /** 取满了上限，后面可能还有数据 */
  capped: boolean;
  error?: unknown;
  /** 正在重试某一页（第几页、第几次、最多几次） */
  retry?: { page: number; attempt: number; max: number };
}

const IDLE: ExportState = { phase: 'idle', rows: 0, max: 0, capped: false };

/** 一页最多重试几次 */
export const EXPORT_RETRIES = 3;
/** 第 n 次重试前等多久（毫秒） */
const retryDelayMs = (attempt: number) => 1500 * attempt;

const sleep = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener(
      'abort',
      () => {
        clearTimeout(timer);
        resolve();
      },
      { once: true },
    );
  });

export const useLogExport = () => {
  const [state, setState] = useState<ExportState>(IDLE);
  const controller = useRef<AbortController | null>(null);

  const cancel = useCallback(() => {
    controller.current?.abort();
    controller.current = null;
    setState((prev) =>
      prev.phase === 'running' ? { ...prev, phase: 'cancelled' } : prev,
    );
  }, []);

  // 卸载时停止
  useEffect(() => () => controller.current?.abort(), []);

  const reset = useCallback(() => setState(IDLE), []);

  const start = useCallback(
    async (input: {
      base: LogQueryBase;
      unmask: boolean;
      format: ExportFormat;
      maxRows: number;
      datasourceName: string;
    }) => {
      controller.current?.abort();
      const abort = new AbortController();
      controller.current = abort;
      const { base, unmask, format, maxRows, datasourceName } = input;
      setState({ phase: 'running', rows: 0, max: maxRows, capped: false });

      // NDJSON 边取边转成文本；CSV 的列要看完全部行才能定，先把行留着
      const parts: string[] = [];
      const kept: LogRow[] = [];
      let done = 0;
      let cursor = '';
      let page = 0;
      try {
        for (;;) {
          const limit = nextExportLimit(done, maxRows);
          if (limit === 0) break;
          page += 1;
          const query = {
            ...base,
            direction: 'desc' as const,
            export: true,
            limit,
            ...(cursor ? { cursor } : {}),
            ...(unmask ? { unmask: true } : {}),
          };
          let result: SearchLogsResult | undefined;
          for (let attempt = 0; result === undefined; attempt += 1) {
            try {
              result = await searchLogs(query, {
                signal: abort.signal,
                silent: true,
              });
            } catch (error) {
              if (abort.signal.aborted) return;
              if (
                attempt >= EXPORT_RETRIES ||
                !isTransientKind(logErrorKind(error))
              )
                throw error;
              const retry = { page, attempt: attempt + 1, max: EXPORT_RETRIES };
              setState((prev) => ({ ...prev, retry }));
              await sleep(retryDelayMs(attempt + 1), abort.signal);
              if (abort.signal.aborted) return;
            }
          }
          if (abort.signal.aborted) return;
          const rows = (result.rows ?? []).slice(0, limit);
          if (format === 'csv') kept.push(...rows);
          else if (rows.length)
            parts.push(`${rows.map(rowToNdjson).join('\n')}\n`);
          done += rows.length;
          setState((prev) => ({ ...prev, rows: done, retry: undefined }));
          cursor = result.nextCursor ?? '';
          if (!cursor) break;
        }
        // 取满了上限：后面可能还有数据（数据源的「最多可取行数」到了也会停在这里）
        const capped = done >= maxRows;
        const blob =
          format === 'csv'
            ? new Blob([rowsToCsv(kept)], { type: 'text/csv;charset=utf-8' })
            : new Blob(parts, { type: 'application/x-ndjson;charset=utf-8' });
        saveBlob(
          blob,
          exportFilename(
            datasourceName,
            format,
            dayjs().format('YYYYMMDD-HHmmss'),
          ),
        );
        setState({ phase: 'done', rows: done, max: maxRows, capped });
      } catch (error) {
        if (abort.signal.aborted) return;
        setState({
          phase: 'failed',
          rows: done,
          max: maxRows,
          capped: false,
          error,
        });
      } finally {
        if (controller.current === abort) controller.current = null;
      }
    },
    [],
  );

  return { state, start, cancel, reset };
};
