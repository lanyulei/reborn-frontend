/**
 * 作业日志面板：SSE 跟随（断线续接），作业结束且日志读完即停；归档的作业改走增量读取接口一次性取回。
 * 左侧步骤列表可按步骤过滤日志；日志行前标步骤名。
 */
import { Alert, Button } from 'antd';
import type React from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  appendText,
  EMPTY_LOG,
  flushTail,
  type LogBuffer,
  LogViewer,
  TERMINAL,
} from '@/components/LogViewer';
import { getCicdErrorMessage } from '@/services/cicd/request';
import { getCicdJobLog } from '@/services/cicd/run';
import { followJobLog, type LogStreamState } from '@/services/cicd/stream';
import type {
  CicdJob,
  CicdStepState,
  JobStatus,
} from '@/services/cicd/typings';
import { useT } from '@/utils/i18n';
import { isActiveJob } from './meta';
import { useCicdStyles } from './styles';
import { useJobStatusColor } from './tags';

const STATE_COLOR: Record<LogStreamState, string> = {
  connecting: TERMINAL.yellow,
  open: TERMINAL.green,
  retrying: TERMINAL.yellow,
  ended: TERMINAL.dim,
  failed: TERMINAL.red,
};

interface StepBuffers {
  all: LogBuffer;
  byStep: Record<number, LogBuffer>;
}

const EMPTY: StepBuffers = { all: EMPTY_LOG, byStep: {} };

export const JobLogPanel: React.FC<{
  runId: string;
  job: CicdJob;
  /** 作业状态变化（SSE state 事件）回调，详情页据此刷新 */
  onState?: (status: JobStatus, steps?: CicdStepState[]) => void;
}> = ({ runId, job, onState }) => {
  const t = useT();
  const { styles, cx } = useCicdStyles();
  const color = useJobStatusColor();
  const [buffers, setBuffers] = useState<StepBuffers>(EMPTY);
  const [state, setState] = useState<LogStreamState>('connecting');
  const [error, setError] = useState<string>();
  /** 归档日志一次性读取失败（流已正常结束，不会自动重试，由用户点重试） */
  const [archiveError, setArchiveError] = useState<string>();
  const [stepFilter, setStepFilter] = useState<number | undefined>(undefined);
  const [epoch, setEpoch] = useState(0);
  const onStateRef = useRef(onState);
  onStateRef.current = onState;
  const stepNames = useMemo(() => {
    const names: Record<number, string> = { 0: t('pages.cicd.log.jobLevel') };
    for (const st of job.steps ?? []) names[st.no] = st.name ?? `#${st.no}`;
    return names;
  }, [job.steps, t]);
  // 流的回调在 effect 里闭包，经 ref 读取才能拿到后来才出现的步骤名
  const stepNamesRef = useRef(stepNames);
  stepNamesRef.current = stepNames;
  const restartedLine = t('pages.cicd.log.restarted');

  useEffect(() => {
    setBuffers(EMPTY);
    setError(undefined);
    setArchiveError(undefined);
    // 切换作业 / 重试后，上一轮迟到的归档读取结果不再写入
    let cancelled = false;
    let pending: { step: number; content: string }[] = [];
    let timer: ReturnType<typeof setTimeout> | undefined;
    const flush = () => {
      timer = undefined;
      const items = pending;
      pending = [];
      setBuffers((prev) => {
        let all = prev.all;
        const byStep = { ...prev.byStep };
        for (const item of items) {
          const source = stepNamesRef.current[item.step] ?? `#${item.step}`;
          all = appendText(all, item.content, source);
          byStep[item.step] = appendText(
            byStep[item.step] ?? EMPTY_LOG,
            item.content,
          );
        }
        return { all, byStep };
      });
    };
    const finish = () => {
      setBuffers((prev) => ({
        all: flushTail(prev.all),
        byStep: Object.fromEntries(
          Object.entries(prev.byStep).map(([k, v]) => [k, flushTail(v)]),
        ),
      }));
    };
    // 已结束且日志已归档：一次性读回（SSE 对归档作业只会发 end）
    if (!isActiveJob(job.status) && job.logSeq === undefined) {
      // 没有日志
      setState('ended');
      return;
    }
    const stop = followJobLog({
      runId,
      jobId: job.id,
      onEvent: (event) => {
        if (event.event === 'reset') {
          // 作业在其它节点重新执行，服务端从头重发：丢弃旧输出，留一行分隔提示
          if (timer) {
            clearTimeout(timer);
            timer = undefined;
          }
          pending = [];
          setStepFilter(undefined);
          setBuffers({
            all: appendText(EMPTY_LOG, `${restartedLine}\n`),
            byStep: {},
          });
          return;
        }
        if (event.event === 'log') {
          pending.push({ step: event.data.step, content: event.data.content });
          timer ??= setTimeout(flush, 80);
          return;
        }
        if (event.event === 'state') {
          onStateRef.current?.(event.data.status, event.data.steps);
          return;
        }
        if (event.event === 'end') {
          if (timer) {
            clearTimeout(timer);
            flush();
          }
          if (event.data.archived) {
            void (async () => {
              try {
                const page = await getCicdJobLog(
                  runId,
                  job.id,
                  { afterSeq: 0, download: true },
                  { silent: true },
                );
                if (cancelled) return;
                // 归档是从 seq 0 起的完整日志，整体替换流里已收到的部分，按步骤分组
                let all = EMPTY_LOG;
                const byStep: Record<number, LogBuffer> = {};
                for (const c of page.chunks ?? []) {
                  const step = c.step ?? 0;
                  all = appendText(
                    all,
                    c.content ?? '',
                    stepNamesRef.current[step] ?? `#${step}`,
                  );
                  byStep[step] = appendText(
                    byStep[step] ?? EMPTY_LOG,
                    c.content ?? '',
                  );
                }
                setBuffers({ all, byStep });
                finish();
              } catch (err) {
                if (!cancelled) setArchiveError(getCicdErrorMessage(err));
              }
            })();
          } else {
            finish();
          }
        }
      },
      onState: (next, err) => {
        setState(next);
        if (next === 'open' || next === 'ended') setError(undefined);
        else if (err) setError(getCicdErrorMessage(err));
      },
    });
    return () => {
      cancelled = true;
      stop();
      if (timer) clearTimeout(timer);
    };
    // stepNames / restartedLine 只影响标注，不触发重连；重连只由作业与手动重试决定
  }, [runId, job.id, epoch]);

  const buffer =
    stepFilter === undefined
      ? buffers.all
      : (buffers.byStep[stepFilter] ?? EMPTY_LOG);
  const steps: CicdStepState[] = job.steps ?? [];

  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
      {steps.length > 0 && (
        <div style={{ flex: 'none', width: 220 }}>
          <div
            className={cx(
              styles.stepRow,
              stepFilter === undefined && styles.stepRowActive,
            )}
            onClick={() => setStepFilter(undefined)}
          >
            <span className={styles.stepName}>
              {t('pages.cicd.log.allSteps')}
            </span>
          </div>
          <div
            className={cx(
              styles.stepRow,
              stepFilter === 0 && styles.stepRowActive,
            )}
            onClick={() => setStepFilter(0)}
          >
            <span
              className={styles.jobStep}
              style={{
                flex: 'none',
                width: 8,
                height: 8,
                borderRadius: 4,
                background: TERMINAL.dim,
              }}
            />
            <span className={styles.stepName}>
              {t('pages.cicd.log.jobLevel')}
            </span>
          </div>
          {steps.map((st) => (
            <div
              key={st.no}
              className={cx(
                styles.stepRow,
                stepFilter === st.no && styles.stepRowActive,
              )}
              onClick={() => setStepFilter(st.no)}
            >
              <span
                style={{
                  flex: 'none',
                  width: 8,
                  height: 8,
                  borderRadius: 4,
                  background:
                    st.status === 2
                      ? color(5)
                      : st.status === 3
                        ? color(6)
                        : st.status === 1
                          ? color(3)
                          : color(1),
                }}
              />
              <span className={styles.stepName}>{st.name ?? `#${st.no}`}</span>
              {st.exitCode ? (
                <span className={styles.hint}>exit {st.exitCode}</span>
              ) : null}
            </div>
          ))}
        </div>
      )}
      <div style={{ flex: 1, minWidth: 0 }}>
        {archiveError && (
          <Alert
            type="error"
            showIcon
            style={{ marginBottom: 12 }}
            title={t('pages.cicd.log.archiveFailed', { error: archiveError })}
            action={
              <Button size="small" onClick={() => setEpoch((n) => n + 1)}>
                {t('pages.cicd.log.retry')}
              </Button>
            }
          />
        )}
        {error && (
          <Alert
            type={state === 'failed' ? 'error' : 'warning'}
            showIcon
            style={{ marginBottom: 12 }}
            title={
              state === 'failed'
                ? error
                : t('pages.cicd.log.retryHint', { error })
            }
            action={
              state === 'failed' ? (
                <Button size="small" onClick={() => setEpoch((n) => n + 1)}>
                  {t('pages.cicd.log.reconnect')}
                </Button>
              ) : undefined
            }
          />
        )}
        <LogViewer
          buffer={buffer}
          showSource={stepFilter === undefined}
          state={{
            color: STATE_COLOR[state],
            text: t(`pages.cicd.log.state.${state}`),
          }}
          extra={
            job.logTruncated ? (
              <span>{t('pages.cicd.log.truncated')}</span>
            ) : undefined
          }
          emptyText={t(
            state === 'ended' || state === 'open'
              ? 'pages.cicd.log.empty'
              : 'pages.cicd.log.waiting',
          )}
          downloadName={`${job.name}-${job.id.slice(0, 8)}`}
          anchorPrefix={job.id.slice(0, 8)}
          height="calc(100vh - 420px)"
        />
      </div>
    </div>
  );
};
