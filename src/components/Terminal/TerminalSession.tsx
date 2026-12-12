/**
 * 通用终端会话：xterm + WebSocket 帧协议，与具体业务（容器平台 exec / 持续交付调试）无关。
 * 建连：先经 connector.openTicket 取一次性票据，再凭票据建立 WebSocket。帧格式为二进制，首字节是类型
 * （0 输入 / 1 输出 / 2 窗口大小 JSON / 3 状态 JSON / 4 心跳）。
 * 断线续接（connector.resume）：连接意外断开后带上会话 ID 重新取票据接回原会话（服务端保留会话约 60 秒）；
 * 不支持续接的调用方断开即结束。收到 closed 状态后不再重连。
 * connector / banner 只在挂载时读取：会话一旦建立就不随 props 变化而重连。
 */
import { FitAddon } from '@xterm/addon-fit';
import { Terminal as XTerm } from '@xterm/xterm';
import { createStyles } from 'antd-style';
import type React from 'react';
import { useEffect, useRef } from 'react';
import '@xterm/xterm/css/xterm.css';
import { type Translate, useT } from '@/utils/i18n';
import { TERMINAL } from './palette';

const FRAME_INPUT = 0;
const FRAME_OUTPUT = 1;
const FRAME_RESIZE = 2;
const FRAME_STATUS = 3;
const FRAME_PING = 4;

const PING_MS = 20_000;
/** 续接的重试间隔；合计约 60 秒，与服务端保留会话的时长一致 */
const RESUME_BACKOFF_MS = [500, 1000, 2000, 4000, 8000, 10_000, 15_000, 20_000];

export interface TerminalConnector {
  /** 取一次性票据；sessionId 非空表示续接（不支持续接的调用方忽略它即可） */
  openTicket: (
    size: { cols: number; rows: number },
    sessionId?: string,
  ) => Promise<string>;
  /** 票据 → WebSocket 地址 */
  socketUrl: (ticket: string) => string;
  /** 票据接口出错时的提示文案 */
  errorMessage: (error: unknown) => string;
  /** 是否允许断线续接（容器平台为 true；持续交付调试为 false） */
  resume?: boolean;
  /** 启动阶段（starting 状态帧的 reason）→ 进度文案；不提供或返回 undefined 则不显示 */
  phaseText?: (phase: string) => string | undefined;
  /** 出错结束时的错误码 → 处理建议，显示在结束提示之后 */
  codeHint?: (code: string) => string | undefined;
}

export type SessionState = 'connecting' | 'open' | 'resuming' | 'closed';

export interface SessionControl {
  clear: () => void;
  focus: () => void;
}

/** 服务端状态帧 */
interface TerminalStatus {
  state: 'ready' | 'resumed' | 'starting' | 'closed';
  sessionId?: string;
  reason?: string;
  message?: string;
  code?: string;
}

/** 去掉控制字符：服务端返回的文本写进终端前必须清理，避免被当成转义序列执行 */
// biome-ignore lint/suspicious/noControlCharactersInRegex: 这里就是要匹配控制字符
const CONTROL_CHARS = /[\u0000-\u0008\u000b-\u001f\u007f-\u009f]/g;
const plain = (text: string): string => text.replace(CONTROL_CHARS, ' ');

const encoder = new TextEncoder();

const frame = (type: number, payload?: Uint8Array): Uint8Array<ArrayBuffer> => {
  const out = new Uint8Array(1 + (payload?.length ?? 0));
  out[0] = type;
  if (payload) out.set(payload, 1);
  return out;
};

const END_REASON_ID: Record<string, string> = {
  client_close: 'component.terminal.end.clientClose',
  idle_timeout: 'component.terminal.end.idleTimeout',
  max_duration: 'component.terminal.end.maxDuration',
  detach_timeout: 'component.terminal.end.detachTimeout',
  container_exit: 'component.terminal.end.containerExit',
  shutdown: 'component.terminal.end.shutdown',
  error: 'component.terminal.end.error',
  workspace_gone: 'component.terminal.end.workspaceGone',
};

/** 会话结束原因 → 文案键；未知原因返回 undefined（调用方原样显示） */
export const endReasonTextId = (reason?: string): string | undefined =>
  END_REASON_ID[reason ?? ''];

const useStyles = createStyles(({ token, css }) => ({
  termBox: css`
    height: 100%;
    padding: 8px;
    background: ${TERMINAL.bg};
    border-radius: ${token.borderRadius}px;
  `,
}));

export const TerminalSession: React.FC<{
  connector: TerminalConnector;
  /** 终端首行的说明（如会话所在位置）；danger 以醒目红色显示 */
  banner?: { text: string; danger?: boolean };
  /** 是否可见：切到本会话时按当前尺寸重排并取得焦点 */
  active: boolean;
  onState: (state: SessionState) => void;
  /** 登记本会话的终端操作（清屏 / 聚焦）；卸载时以 undefined 注销 */
  onControl: (control?: SessionControl) => void;
}> = ({ connector, banner, active, onState, onControl }) => {
  const t = useT();
  const { styles } = useStyles();
  const host = useRef<HTMLDivElement>(null);
  const fitRef = useRef<FitAddon | null>(null);
  const termRef = useRef<XTerm | null>(null);
  const connectorRef = useRef(connector);
  connectorRef.current = connector;
  const bannerRef = useRef(banner);
  bannerRef.current = banner;
  const onControlRef = useRef(onControl);
  onControlRef.current = onControl;
  const tRef = useRef<Translate>(t);
  tRef.current = t;
  const onStateRef = useRef(onState);
  onStateRef.current = onState;

  useEffect(() => {
    if (!host.current) return;
    const { openTicket, socketUrl, errorMessage, resume, phaseText, codeHint } =
      connectorRef.current;
    const term = new XTerm({
      cursorBlink: true,
      fontSize: 13,
      scrollback: 5000,
      theme: { background: TERMINAL.bg, foreground: TERMINAL.text },
    });
    const fit = new FitAddon();
    fitRef.current = fit;
    term.loadAddon(fit);
    term.open(host.current);
    fit.fit();
    termRef.current = term;
    // 清屏只清本地显示（含回滚区），不向对端发送任何输入
    onControlRef.current({
      clear: () => term.clear(),
      focus: () => term.focus(),
    });

    let disposed = false;
    let socket: WebSocket | null = null;
    let sessionId = '';
    let ended = false;
    let attempts = 0;
    // 会话还在启动（收到过 starting 状态帧、尚无输出）：状态保持「连接中」，第一段输出到达才算就绪
    let starting = false;
    let lastPhase = '';
    let retryTimer: ReturnType<typeof setTimeout> | undefined;
    let pingTimer: ReturnType<typeof setInterval> | undefined;

    const notice = (text: string) =>
      term.write(`\r\n\x1b[90m${plain(text)}\x1b[0m\r\n`);
    const first = bannerRef.current;
    if (first) {
      term.write(
        `\x1b[${first.danger ? '1;31' : '90'}m${plain(first.text)}\x1b[0m\r\n`,
      );
    }
    const setState = (state: SessionState) => onStateRef.current(state);
    const send = (data: Uint8Array<ArrayBuffer>) => {
      if (socket?.readyState === WebSocket.OPEN) socket.send(data);
    };
    const sendResize = () =>
      send(
        frame(
          FRAME_RESIZE,
          encoder.encode(JSON.stringify({ cols: term.cols, rows: term.rows })),
        ),
      );
    const finish = (text: string) => {
      ended = true;
      setState('closed');
      notice(text);
    };

    const scheduleResume = () => {
      if (disposed || ended) return;
      if (!resume) {
        finish(tRef.current('component.terminal.disconnected'));
        return;
      }
      if (!sessionId || attempts >= RESUME_BACKOFF_MS.length) {
        finish(tRef.current('component.terminal.lost'));
        return;
      }
      setState('resuming');
      if (attempts === 0) notice(tRef.current('component.terminal.resuming'));
      retryTimer = setTimeout(connect, RESUME_BACKOFF_MS[attempts]);
      attempts += 1;
    };

    const onStatus = (status: TerminalStatus) => {
      if (status.state === 'ready') {
        sessionId = status.sessionId ?? sessionId;
        attempts = 0;
        setState('open');
      } else if (status.state === 'resumed') {
        attempts = 0;
        setState(starting ? 'connecting' : 'open');
        notice(tRef.current('component.terminal.resumed'));
      } else if (status.state === 'starting') {
        starting = true;
        setState('connecting');
        const phase = status.reason ?? '';
        if (phase !== lastPhase) {
          lastPhase = phase;
          const text = phaseText?.(phase);
          if (text) term.write(`\x1b[90m${plain(text)}\x1b[0m\r\n`);
        }
      } else if (status.state === 'closed') {
        const id = END_REASON_ID[status.reason ?? ''];
        finish(
          `${tRef.current('component.terminal.closed')}${id ? `：${tRef.current(id)}` : ''}${
            status.message ? `（${status.message}）` : ''
          }`,
        );
        const hint = status.code ? codeHint?.(status.code) : undefined;
        if (hint) term.write(`\x1b[33m${plain(hint)}\x1b[0m\r\n`);
      }
    };

    async function connect() {
      if (disposed || ended) return;
      let ticket: string;
      try {
        ticket = await openTicket(
          { cols: term.cols, rows: term.rows },
          sessionId || undefined,
        );
      } catch (error) {
        if (disposed) return;
        const status = (error as { response?: { status?: number } })?.response
          ?.status;
        // 4xx：权限不足、终端被禁用、并发超限等，重试无益
        if (status !== undefined && status >= 400 && status < 500) {
          finish(errorMessage(error));
        } else if (sessionId && resume) {
          scheduleResume();
        } else {
          finish(errorMessage(error));
        }
        return;
      }
      if (disposed) return;
      const ws = new WebSocket(socketUrl(ticket));
      ws.binaryType = 'arraybuffer';
      socket = ws;
      ws.onopen = () => {
        sendResize();
        pingTimer = setInterval(() => send(frame(FRAME_PING)), PING_MS);
      };
      ws.onmessage = (event) => {
        if (!(event.data instanceof ArrayBuffer)) return;
        const data = new Uint8Array(event.data);
        if (data.length === 0) return;
        const payload = data.subarray(1);
        if (data[0] === FRAME_OUTPUT) {
          if (starting) {
            starting = false;
            setState('open');
          }
          term.write(payload);
        } else if (data[0] === FRAME_STATUS) {
          try {
            onStatus(
              JSON.parse(new TextDecoder().decode(payload)) as TerminalStatus,
            );
          } catch {
            // 无法解析的状态帧：忽略
          }
        }
      };
      ws.onclose = () => {
        if (pingTimer) clearInterval(pingTimer);
        pingTimer = undefined;
        if (socket === ws) socket = null;
        scheduleResume();
      };
    }

    setState('connecting');
    void connect();

    const dataSub = term.onData((data) =>
      send(frame(FRAME_INPUT, encoder.encode(data))),
    );
    const resizeSub = term.onResize(sendResize);
    const observer = new ResizeObserver(() => {
      // 面板隐藏时容器尺寸为 0，此时不调整（否则终端被缩成 1 列）
      if (host.current && host.current.clientWidth > 0) fit.fit();
    });
    observer.observe(host.current);

    return () => {
      disposed = true;
      onControlRef.current(undefined);
      termRef.current = null;
      observer.disconnect();
      dataSub.dispose();
      resizeSub.dispose();
      if (retryTimer) clearTimeout(retryTimer);
      if (pingTimer) clearInterval(pingTimer);
      if (socket) {
        // 先摘掉回调：close 之后仍可能有消息 / 关闭事件到达，不能再写已销毁的终端
        socket.onopen = null;
        socket.onmessage = null;
        socket.onclose = null;
        socket.close(1000);
      }
      term.dispose();
    };
  }, []);

  // 切到本会话（或面板重新展开）：按当前尺寸重排，并把键盘焦点交给终端，打开即可输入
  useEffect(() => {
    if (!active) return;
    fitRef.current?.fit();
    termRef.current?.focus();
  }, [active]);

  return (
    <div className={styles.termBox}>
      <div ref={host} style={{ height: '100%' }} />
    </div>
  );
};
