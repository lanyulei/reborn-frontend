/**
 * 调试终端抽屉：对失败作业保留的工作区开一个交互式 shell（票据 + WebSocket，复用通用终端组件）。
 * 固定深色面板（与容器平台终端同一套色）：标题栏 = 作业名 / 节点 / 连接状态 + 关闭；其下一行安全提示；
 * 不支持断线续接，关闭抽屉即卸载终端、结束会话。
 */
import { CloseOutlined, CodeOutlined } from '@ant-design/icons';
import { Drawer } from 'antd';
import { createStyles } from 'antd-style';
import dayjs from 'dayjs';
import type React from 'react';
import { useMemo, useRef, useState } from 'react';
import {
  type SessionControl,
  type SessionState,
  TERMINAL,
  type TerminalConnector,
  TerminalSession,
} from '@/components/Terminal';
import { debugSocketUrl, openCicdDebugSession } from '@/services/cicd/debug';
import { getCicdErrorMessage } from '@/services/cicd/request';
import type { CicdJob, CicdRun } from '@/services/cicd/typings';
import { useT } from '@/utils/i18n';

/** 连接状态的指示色与文案键 */
const STATE_META: Record<SessionState, { color: string; label: string }> = {
  connecting: {
    color: TERMINAL.yellow,
    label: 'component.terminal.state.connecting',
  },
  open: { color: TERMINAL.green, label: 'component.terminal.state.open' },
  resuming: {
    color: TERMINAL.yellow,
    label: 'component.terminal.state.resuming',
  },
  closed: { color: TERMINAL.dim, label: 'component.terminal.state.closed' },
};

const useStyles = createStyles(({ token, css }) => ({
  panel: css`
    display: flex;
    flex-direction: column;
    height: 100%;
    color: ${TERMINAL.text};
    background: ${TERMINAL.bg};
  `,
  bar: css`
    display: flex;
    flex: none;
    gap: ${token.marginSM}px;
    align-items: center;
    height: 40px;
    padding-inline: ${token.padding}px ${token.paddingXS}px;
    background: ${TERMINAL.panel};
    border-bottom: 1px solid ${TERMINAL.border};
  `,
  brand: css`
    display: inline-flex;
    flex: none;
    gap: ${token.marginXS}px;
    align-items: center;
    color: ${TERMINAL.text};
    font-size: ${token.fontSize}px;
  `,
  job: css`
    min-width: 0;
    overflow: hidden;
    font-family: ${token.fontFamilyCode};
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  meta: css`
    color: ${TERMINAL.dim};
    font-size: ${token.fontSizeSM}px;
  `,
  state: css`
    display: inline-flex;
    flex: none;
    gap: ${token.marginXS}px;
    align-items: center;
    margin-inline-start: auto;
    color: ${TERMINAL.dim};
    font-size: ${token.fontSizeSM}px;
  `,
  dot: css`
    flex: none;
    width: 8px;
    height: 8px;
    border-radius: 50%;
  `,
  iconButton: css`
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    padding: 0;
    color: ${TERMINAL.dim};
    font-size: ${token.fontSize}px;
    background: transparent;
    border: 0;
    border-radius: ${token.borderRadius}px;
    cursor: pointer;
    transition:
      color ${token.motionDurationMid},
      background ${token.motionDurationMid};
    &:hover,
    &:focus-visible {
      color: ${TERMINAL.text};
      background: ${TERMINAL.hover};
      outline: none;
    }
  `,
  hint: css`
    flex: none;
    padding: ${token.paddingXS}px ${token.padding}px;
    color: ${TERMINAL.dim};
    font-size: ${token.fontSizeSM}px;
    border-bottom: 1px solid ${TERMINAL.border};
  `,
  body: css`
    flex: 1;
    min-height: 0;
    padding: ${token.paddingXS}px ${token.paddingXS}px ${token.paddingSM}px;
  `,
}));

export const DebugDrawer: React.FC<{
  runId: string;
  run: CicdRun;
  job: CicdJob;
  onClose: () => void;
}> = ({ runId, run, job, onClose }) => {
  const t = useT();
  const { styles } = useStyles();
  const [state, setState] = useState<SessionState>('connecting');
  const control = useRef<SessionControl>(undefined);

  const connector = useMemo<TerminalConnector>(
    () => ({
      openTicket: async () =>
        (await openCicdDebugSession(runId, job.name)).ticket,
      socketUrl: debugSocketUrl,
      errorMessage: getCicdErrorMessage,
      resume: false,
    }),
    [runId, job.name],
  );
  const retainedUntil = job.debugUntil
    ? dayjs(job.debugUntil).format('HH:mm')
    : '';

  return (
    <Drawer
      open
      title={null}
      closable={false}
      placement="bottom"
      size="60vh"
      zIndex={1100}
      onClose={onClose}
      // 抽屉展开动画结束后再把焦点交给终端：展开过程中抽屉自己会接管焦点
      afterOpenChange={(opened) => {
        if (opened) control.current?.focus();
      }}
      styles={{ body: { padding: 0, overflow: 'hidden' } }}
    >
      <div className={styles.panel}>
        <div className={styles.bar}>
          <span className={styles.brand}>
            <CodeOutlined />
            {t('pages.cicd.debug.title')}
          </span>
          <span className={styles.job} title={job.name}>
            {job.name}
          </span>
          {job.runnerName && (
            <span className={styles.meta}>
              {t('pages.cicd.run.job.runner', { name: job.runnerName })}
            </span>
          )}
          <span className={styles.state}>
            <span
              className={styles.dot}
              style={{ background: STATE_META[state].color }}
            />
            {t(STATE_META[state].label)}
          </span>
          <button
            type="button"
            className={styles.iconButton}
            aria-label={t('pages.cicd.debug.close')}
            title={t('pages.cicd.debug.close')}
            onClick={onClose}
          >
            <CloseOutlined />
          </button>
        </div>
        <div className={styles.hint}>{t('pages.cicd.debug.hint')}</div>
        <div className={styles.body}>
          <TerminalSession
            connector={connector}
            banner={{
              text: t('pages.cicd.debug.banner', {
                pipeline: run.pipelineName ?? '',
                job: job.name,
                time: retainedUntil,
              }),
            }}
            active
            onState={setState}
            onControl={(next) => {
              control.current = next;
            }}
          />
        </div>
      </div>
    </Drawer>
  );
};
