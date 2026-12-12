/**
 * Web 终端：多个会话以页签并存于底部面板。
 * 建连与帧协议见通用终端组件（@/components/Terminal）：先取一次性票据（POST exec-ticket），再凭票据建立 WebSocket。
 * 面板自绘深色标题栏：会话页签 + 清屏 / 最大化 / 收起；其下一行标明当前会话的集群、命名空间、容器组、
 * 容器与连接状态。所有会话的终端始终挂载，切换页签只切显示，连接不断。
 * 断线续接：连接意外断开后，带上会话 ID 重新取票据接回原会话（服务端保留会话约 60 秒并回放期间的输出）；
 * 收到 closed 状态后不再重连。
 */
import {
  ClearOutlined,
  CloseOutlined,
  CodeOutlined,
  FullscreenExitOutlined,
  FullscreenOutlined,
  MinusOutlined,
} from '@ant-design/icons';
import { Badge, Drawer } from 'antd';
import { createStyles } from 'antd-style';
import type React from 'react';
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  type SessionControl,
  type SessionState,
  type TerminalConnector,
  TerminalSession,
} from '@/components/Terminal';
import { openClusterTerminal } from '@/services/k8s/cluster';
import { getK8sErrorMessage } from '@/services/k8s/request';
import { openExecTicket } from '@/services/k8s/resource';
import { execSocketUrl } from '@/services/k8s/stream';
import { type Translate, useT } from '@/utils/i18n';
import { useClusterName, useIsProd } from './scope';
import { TERMINAL } from './styles';

const PANEL_HEIGHT = 440;

export interface TerminalTarget {
  clusterId: string;
  /** 集群终端：平台在集群里临时起一个带 kubectl 的工具容器组并进入，不指向某个业务容器 */
  cluster?: boolean;
  /** 容器终端 / 调试容器必填；集群终端不填 */
  namespace?: string;
  pod?: string;
  container?: string;
  /** 调试容器：在 Pod 里启动一个临时容器并进入（目标容器没有 shell 时使用） */
  debug?: boolean;
  /** 集群名称与是否生产环境：页签与终端首行据此标明会话所在的集群（由 useTerminal 自动补齐） */
  clusterName?: string;
  prod?: boolean;
}

/** 会话位置的文字描述：集群 / 命名空间 / Pod / 容器 */
const whereOf = (target: TerminalTarget): string =>
  [
    target.clusterName || target.clusterId,
    target.namespace,
    target.pod,
    target.container,
  ]
    .filter(Boolean)
    .join(' / ');

/** 集群终端的启动阶段与出错时的处理建议（状态帧里的 reason / code） */
const SHELL_PHASES = ['creating', 'pulling', 'connecting'];
const SHELL_CODES = [
  'K8S_SHELL_IMAGE_PULL',
  'K8S_SHELL_START_FAILED',
  'K8S_SHELL_PLATFORM_UNREACHABLE',
];

/** 容器平台的终端接入：票据接口 exec-ticket（集群终端为 cluster/{id}:terminal），支持断线续接 */
const k8sConnector = (
  target: TerminalTarget,
  t: Translate,
): TerminalConnector => ({
  openTicket: async (size, sessionId) =>
    (target.cluster
      ? await openClusterTerminal(target.clusterId, {
          sessionId,
          cols: size.cols,
          rows: size.rows,
        })
      : await openExecTicket(target.clusterId, {
          namespace: target.namespace ?? '',
          pod: target.pod ?? '',
          container: target.container || undefined,
          sessionId,
          kind: target.debug ? 2 : undefined,
          cols: size.cols,
          rows: size.rows,
        })
    ).ticket,
  socketUrl: execSocketUrl,
  errorMessage: getK8sErrorMessage,
  resume: true,
  phaseText: (phase) =>
    SHELL_PHASES.includes(phase)
      ? t(`pages.k8s.exec.shell.phase.${phase}`)
      : undefined,
  codeHint: (code) =>
    SHELL_CODES.includes(code)
      ? t(`pages.k8s.exec.shell.hint.${code}`)
      : undefined,
});

interface Session {
  key: string;
  target: TerminalTarget;
  state: SessionState;
}

interface TerminalApi {
  /** 打开一个到指定容器的终端会话 */
  open: (target: TerminalTarget) => void;
}

const TerminalContext = createContext<TerminalApi>({ open: () => undefined });

/** 打开终端的入口；自动带上当前页面的集群名称与是否生产环境 */
export const useTerminal = (): TerminalApi => {
  const base = useContext(TerminalContext);
  const clusterName = useClusterName();
  const prod = useIsProd();
  return useMemo(
    () => ({
      open: (target) =>
        base.open({
          ...target,
          clusterName: target.clusterName ?? clusterName,
          prod: target.prod ?? prod,
        }),
    }),
    [base, clusterName, prod],
  );
};

/** 连接状态的指示色与文案键 */
const STATE_META: Record<SessionState, { color: string; label: string }> = {
  connecting: {
    color: TERMINAL.yellow,
    label: 'pages.k8s.exec.state.connecting',
  },
  open: { color: TERMINAL.green, label: 'pages.k8s.exec.state.open' },
  resuming: { color: TERMINAL.yellow, label: 'pages.k8s.exec.state.resuming' },
  closed: { color: TERMINAL.dim, label: 'pages.k8s.exec.state.closed' },
};

/** 面板固定为深色（与终端区同一套色），不随站点明暗主题变化 */
const usePanelStyles = createStyles(({ token, css }) => ({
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
  tabs: css`
    display: flex;
    flex: 1;
    gap: ${token.marginXXS}px;
    align-items: center;
    min-width: 0;
    height: 100%;
    overflow-x: auto;
    scrollbar-width: none;
  `,
  tab: css`
    display: inline-flex;
    flex: none;
    gap: ${token.marginXS}px;
    align-items: center;
    max-width: 280px;
    height: 28px;
    padding-inline: ${token.paddingSM}px ${token.paddingXXS}px;
    color: ${TERMINAL.dim};
    font-size: ${token.fontSizeSM}px;
    border-radius: ${token.borderRadius}px;
    cursor: pointer;
    transition:
      color ${token.motionDurationMid},
      background ${token.motionDurationMid};
    &:hover {
      color: ${TERMINAL.text};
      background: ${TERMINAL.hover};
    }
  `,
  tabActive: css`
    color: ${TERMINAL.text};
    background: ${TERMINAL.bg};
    &:hover {
      background: ${TERMINAL.bg};
    }
  `,
  tabLabel: css`
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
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
  tabClose: css`
    width: 20px;
    height: 20px;
    font-size: 10px;
  `,
  info: css`
    display: flex;
    flex: none;
    flex-wrap: wrap;
    gap: ${token.marginXXS}px ${token.marginLG}px;
    align-items: center;
    padding: ${token.paddingXS}px ${token.padding}px;
    color: ${TERMINAL.dim};
    font-size: ${token.fontSizeSM}px;
    border-bottom: 1px solid ${TERMINAL.border};
  `,
  infoValue: css`
    margin-inline-start: ${token.marginXS}px;
    color: ${TERMINAL.text};
    font-family: ${token.fontFamilyCode};
  `,
  prod: css`
    padding: 0 ${token.paddingXS}px;
    color: ${TERMINAL.red};
    font-size: ${token.fontSizeSM}px;
    line-height: 18px;
    border: 1px solid ${TERMINAL.red};
    border-radius: ${token.borderRadiusSM}px;
  `,
  state: css`
    display: inline-flex;
    gap: ${token.marginXS}px;
    align-items: center;
    margin-inline-start: auto;
  `,
  body: css`
    flex: 1;
    min-height: 0;
    padding: ${token.paddingXS}px ${token.paddingXS}px ${token.paddingSM}px;
  `,
  pane: css`
    height: 100%;
  `,
  paneHidden: css`
    display: none;
  `,
  /** 面板收起后的入口：右下角一枚深色胶囊，带会话数 */
  reopen: css`
    position: fixed;
    right: ${token.marginLG}px;
    bottom: 88px;
    z-index: 1100;
    display: inline-flex;
    gap: ${token.marginXS}px;
    align-items: center;
    height: 36px;
    padding-inline: ${token.padding}px;
    color: ${TERMINAL.text};
    font-size: ${token.fontSize}px;
    background: ${TERMINAL.panel};
    border: 1px solid ${TERMINAL.border};
    border-radius: 18px;
    box-shadow: ${token.boxShadowSecondary};
    cursor: pointer;
    &:hover {
      background: ${TERMINAL.hover};
    }
  `,
}));

/**
 * 终端面板的宿主：挂在 /k8s 路由的布局上（见 pages/k8s/layout.tsx），所以会话在切换集群 / 命名空间、
 * 在容器平台各菜单间跳转、收起面板时都保持连接；关闭页签或离开容器平台才结束会话。
 */
export const TerminalProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const t = useT();
  const { styles, cx } = usePanelStyles();
  const [sessions, setSessions] = useState<Session[]>([]);
  const [activeKey, setActiveKey] = useState<string>();
  const [visible, setVisible] = useState(false);
  const [maximized, setMaximized] = useState(false);
  // 各会话登记的终端操作（清屏），按会话 key 存
  const controls = useRef(new Map<string, SessionControl>());
  const seq = useRef(0);

  const open = useCallback((target: TerminalTarget) => {
    seq.current += 1;
    const key = `s${seq.current}`;
    setSessions((prev) => [...prev, { key, target, state: 'connecting' }]);
    setActiveKey(key);
    setVisible(true);
  }, []);
  const api = useMemo(() => ({ open }), [open]);

  const remove = (key: string) => {
    setSessions((prev) => {
      const next = prev.filter((session) => session.key !== key);
      if (next.length === 0) setVisible(false);
      else if (key === activeKey) setActiveKey(next[next.length - 1].key);
      return next;
    });
  };

  const current = sessions.find((session) => session.key === activeKey);

  const setState = useCallback((key: string, state: SessionState) => {
    setSessions((prev) =>
      prev.map((session) =>
        session.key === key ? { ...session, state } : session,
      ),
    );
  }, []);

  return (
    <TerminalContext.Provider value={api}>
      {children}
      {sessions.length > 0 && !visible && (
        <button
          type="button"
          className={styles.reopen}
          onClick={() => setVisible(true)}
        >
          <CodeOutlined />
          {t('pages.k8s.exec.title')}
          <Badge count={sessions.length} size="small" />
        </button>
      )}
      <Drawer
        title={null}
        closable={false}
        placement="bottom"
        size={maximized ? '100vh' : PANEL_HEIGHT}
        open={visible}
        mask={false}
        forceRender
        zIndex={1100}
        onClose={() => setVisible(false)}
        // 面板展开动画结束后再把焦点交给终端：展开过程中抽屉自己会接管焦点
        afterOpenChange={(opened) => {
          if (opened && activeKey) controls.current.get(activeKey)?.focus();
        }}
        styles={{ body: { padding: 0, overflow: 'hidden' } }}
      >
        <div className={styles.panel}>
          <div className={styles.bar}>
            <span className={styles.brand}>
              <CodeOutlined />
              {t('pages.k8s.exec.title')}
            </span>
            <div className={styles.tabs} role="tablist">
              {sessions.map((session) => {
                const label = session.target.cluster
                  ? `${t('pages.k8s.exec.shell')} · ${
                      session.target.clusterName || session.target.clusterId
                    }`
                  : `${session.target.debug ? `${t('pages.k8s.exec.debug')} · ` : ''}${
                      session.target.container || session.target.pod
                    }`;
                return (
                  <div
                    key={session.key}
                    role="tab"
                    tabIndex={0}
                    aria-selected={session.key === activeKey}
                    title={whereOf(session.target)}
                    className={cx(
                      styles.tab,
                      session.key === activeKey && styles.tabActive,
                    )}
                    onClick={() => setActiveKey(session.key)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveKey(session.key);
                      }
                    }}
                  >
                    <span
                      className={styles.dot}
                      style={{ background: STATE_META[session.state].color }}
                    />
                    {session.target.prod && (
                      <span className={styles.prod}>
                        {t('pages.k8s.exec.prod')}
                      </span>
                    )}
                    <span className={styles.tabLabel}>{label}</span>
                    <button
                      type="button"
                      className={cx(styles.iconButton, styles.tabClose)}
                      aria-label={t('pages.k8s.exec.action.closeSession')}
                      title={t('pages.k8s.exec.action.closeSession')}
                      onClick={(e) => {
                        e.stopPropagation();
                        remove(session.key);
                      }}
                    >
                      <CloseOutlined />
                    </button>
                  </div>
                );
              })}
            </div>
            <button
              type="button"
              className={styles.iconButton}
              aria-label={t('pages.k8s.exec.action.clear')}
              title={t('pages.k8s.exec.action.clear')}
              onClick={() => {
                const control = activeKey && controls.current.get(activeKey);
                if (!control) return;
                control.clear();
                control.focus();
              }}
            >
              <ClearOutlined />
            </button>
            <button
              type="button"
              className={styles.iconButton}
              aria-label={t(
                maximized
                  ? 'pages.k8s.exec.action.restore'
                  : 'pages.k8s.exec.action.maximize',
              )}
              title={t(
                maximized
                  ? 'pages.k8s.exec.action.restore'
                  : 'pages.k8s.exec.action.maximize',
              )}
              onClick={() => setMaximized((v) => !v)}
            >
              {maximized ? <FullscreenExitOutlined /> : <FullscreenOutlined />}
            </button>
            <button
              type="button"
              className={styles.iconButton}
              aria-label={t('pages.k8s.exec.action.minimize')}
              title={t('pages.k8s.exec.action.minimize')}
              onClick={() => setVisible(false)}
            >
              <MinusOutlined />
            </button>
          </div>
          {current && (
            <div className={styles.info}>
              {(
                [
                  [
                    'cluster',
                    current.target.clusterName || current.target.clusterId,
                  ],
                  ['namespace', current.target.namespace],
                  ['pod', current.target.pod],
                  ['container', current.target.container],
                ] as const
              ).map(
                ([key, value]) =>
                  value && (
                    <span key={key}>
                      {t(`pages.k8s.exec.info.${key}`)}
                      <span className={styles.infoValue}>{value}</span>
                    </span>
                  ),
              )}
              <span className={styles.state}>
                <span
                  className={styles.dot}
                  style={{ background: STATE_META[current.state].color }}
                />
                {t(STATE_META[current.state].label)}
              </span>
            </div>
          )}
          <div className={styles.body}>
            {sessions.map((session) => (
              // 所有会话的终端始终挂载（只切显示）：会话不因切换页签而断开
              <div
                key={session.key}
                role="tabpanel"
                className={cx(
                  styles.pane,
                  session.key !== activeKey && styles.paneHidden,
                )}
              >
                <TerminalSession
                  connector={k8sConnector(session.target, t)}
                  // 首行标明会话所在的集群与命名空间：不同集群里同名的 Pod 不至于混淆
                  banner={{
                    text: `${session.target.prod ? `[${t('pages.k8s.exec.prod')}] ` : ''}${
                      session.target.cluster
                        ? `${t('pages.k8s.exec.shell')} · `
                        : ''
                    }${whereOf(session.target)}`,
                    danger: session.target.prod,
                  }}
                  active={visible && session.key === activeKey}
                  onState={(state) => setState(session.key, state)}
                  onControl={(control) => {
                    if (control) controls.current.set(session.key, control);
                    else controls.current.delete(session.key);
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </Drawer>
    </TerminalContext.Provider>
  );
};
