/**
 * 运行日志（终端式）：增量轮询——带上次读到的最大块序号续取；读满一批立即再取，否则运行未结束时
 * 每 2 秒取一次；运行已结束且没有新内容即读完。页面不可见时暂停，卸载时停止。日志里的敏感值后端已打码。
 */
import type React from 'react';
import { useEffect, useState } from 'react';
import {
  appendText,
  EMPTY_LOG,
  flushTail,
  type LogBuffer,
  LogViewer,
  TERMINAL,
} from '@/components/LogViewer';
import { getProvisionErrorMessage } from '@/services/provision/request';
import { listProvisionRunLogs } from '@/services/provision/run';
import { useT } from '@/utils/i18n';

const POLL_MS = 2000;
const BATCH = 200;

type Phase = 'loading' | 'following' | 'done' | 'error';

export const RunLog: React.FC<{
  runId: string;
  /** 日志因超出上限被截断 */
  truncated?: boolean;
  downloadName?: string;
}> = ({ runId, truncated, downloadName }) => {
  const t = useT();
  const [buffer, setBuffer] = useState<LogBuffer>(EMPTY_LOG);
  const [phase, setPhase] = useState<Phase>('loading');
  const [error, setError] = useState<string>();

  useEffect(() => {
    let stopped = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let after = '0';
    setBuffer(EMPTY_LOG);
    setPhase('loading');

    const tick = async () => {
      if (stopped) return;
      if (document.visibilityState !== 'visible') {
        timer = setTimeout(tick, POLL_MS);
        return;
      }
      try {
        const result = await listProvisionRunLogs(runId, after, {
          silent: true,
        });
        if (stopped) return;
        const items = result.items ?? [];
        if (items.length > 0) {
          after = items[items.length - 1].seq;
          setBuffer((current) =>
            items.reduce((acc, item) => appendText(acc, item.content), current),
          );
        }
        setError(undefined);
        if (items.length >= BATCH) {
          timer = setTimeout(tick, 0);
          return;
        }
        if (result.finished) {
          setBuffer(flushTail);
          setPhase('done');
          return;
        }
        setPhase('following');
      } catch (err) {
        if (stopped) return;
        setError(getProvisionErrorMessage(err));
        setPhase('error');
      }
      timer = setTimeout(tick, POLL_MS);
    };
    void tick();
    return () => {
      stopped = true;
      if (timer) clearTimeout(timer);
    };
  }, [runId]);

  const state = {
    loading: { color: TERMINAL.yellow, text: t('pages.provision.log.loading') },
    following: {
      color: TERMINAL.green,
      text: t('pages.provision.log.following'),
    },
    done: { color: TERMINAL.dim, text: t('pages.provision.log.done') },
    error: { color: TERMINAL.red, text: error },
  }[phase];

  return (
    <LogViewer
      buffer={buffer}
      state={state}
      extra={truncated ? t('pages.provision.log.truncated') : undefined}
      emptyText={
        phase === 'done'
          ? t('pages.provision.log.empty')
          : t('pages.provision.log.waiting')
      }
      downloadName={downloadName ?? `provision-${runId.slice(0, 8)}`}
    />
  );
};
