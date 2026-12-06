/**
 * 终端式日志面板（通用）：调用方喂入文本块，这里负责按行分块渲染（每块 200 行，写满即不可变）、
 * 只保留最近若干行、跟随到底 / 滚动即暂停、关键字高亮、复制与下载，以及面板头的状态与开关。
 * 行首的 UTC 时间戳（后端约定 `2006-01-02T15:04:05.000Z `）解析到 LogLine.time，可切换显示；
 * `::group::标题` / `::endgroup::` 行构成可折叠段（GitHub Actions 约定）；行号是锚点，点击复制 `#L<n>` 链接。
 * 数据怎么来（SSE / 轮询）由调用方决定：用 useLogBuffer 维护缓冲，把 buffer 传进来即可。
 */
import {
  ClearOutlined,
  CopyOutlined,
  DownloadOutlined,
  RightOutlined,
  VerticalAlignBottomOutlined,
} from '@ant-design/icons';
import { App, Button, Flex, Input, Space, Tooltip } from 'antd';
import { createStyles } from 'antd-style';
import type React from 'react';
import {
  memo,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { saveBlob } from '@/utils/download';
import { useT } from '@/utils/i18n';

/** 日志 / 终端固定深色底（终端输出在深色底上最易读），不取主题 token */
export const TERMINAL = {
  bg: '#0d1117',
  panel: '#161b22',
  hover: '#21262d',
  green: '#3fb950',
  red: '#f85149',
  border: '#30363d',
  text: '#c9d1d9',
  dim: '#8b949e',
  cyan: '#56b6c2',
  yellow: '#e3b341',
} as const;

const CHUNK_LINES = 200;
/** 至多保留的块数（50 × 200 = 1 万行） */
const MAX_CHUNKS = 50;
const BOTTOM_SLACK_PX = 24;
// biome-ignore lint/suspicious/noControlCharactersInRegex: 去掉终端颜色控制序列
const ANSI_REGEX = /\u001b\[[0-9;]*[A-Za-z]/g;
/** 行首 UTC 时间戳 + 一个空格（后端 LogTimestampLayout） */
const TIMESTAMP_REGEX = /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z) /;
const GROUP_START = '::group::';
const GROUP_END = '::endgroup::';

export const useLogStyles = createStyles(({ token, css }) => ({
  toolbar: css`
    margin-bottom: ${token.marginSM}px;
  `,
  frame: css`
    overflow: hidden;
    background: ${TERMINAL.bg};
    border: 1px solid ${TERMINAL.border};
    border-radius: ${token.borderRadiusLG}px;
  `,
  head: css`
    display: flex;
    flex-wrap: wrap;
    gap: ${token.marginXXS}px ${token.marginSM}px;
    align-items: center;
    min-height: 36px;
    padding: ${token.paddingXXS}px ${token.paddingSM}px;
    color: ${TERMINAL.dim};
    font-size: ${token.fontSizeSM}px;
    background: ${TERMINAL.panel};
    border-bottom: 1px solid ${TERMINAL.border};
  `,
  state: css`
    display: inline-flex;
    gap: ${token.marginXS}px;
    align-items: center;
    color: ${TERMINAL.text};
  `,
  dot: css`
    flex: none;
    width: 8px;
    height: 8px;
    border-radius: 50%;
  `,
  count: css`
    font-variant-numeric: tabular-nums;
  `,
  toggles: css`
    display: flex;
    flex-wrap: wrap;
    gap: ${token.marginXXS}px;
    margin-inline-start: auto;
  `,
  toggle: css`
    height: 24px;
    padding: 0 ${token.paddingXS}px;
    color: ${TERMINAL.dim};
    font: inherit;
    background: transparent;
    border: 1px solid transparent;
    border-radius: ${token.borderRadiusSM}px;
    cursor: pointer;
    &:hover,
    &:focus-visible {
      color: ${TERMINAL.text};
      background: ${TERMINAL.hover};
      outline: none;
    }
  `,
  toggleOn: css`
    color: ${TERMINAL.text};
    background: ${TERMINAL.hover};
    border-color: ${TERMINAL.border};
  `,
  body: css`
    overflow: auto;
    padding: 8px 12px;
    color: ${TERMINAL.text};
    font-family: ${token.fontFamilyCode};
    font-size: 12px;
    line-height: 1.6;
  `,
  wrap: css`
    white-space: pre-wrap;
    word-break: break-all;
  `,
  noWrap: css`
    white-space: pre;
  `,
  line: css`
    min-height: 1.6em;
  `,
  /** 永久链接定位到的行：深色底上用半透明终端黄，主题 token 的浅底会压掉浅灰文字 */
  anchored: css`
    margin: 0 -12px;
    padding: 0 12px;
    background: ${TERMINAL.yellow}2e;
  `,
  lineNo: css`
    display: inline-block;
    width: 48px;
    margin-inline-end: 8px;
    color: ${TERMINAL.dim};
    text-align: end;
    user-select: none;
    font-variant-numeric: tabular-nums;
    text-decoration: none;
    cursor: pointer;
    &:hover {
      color: ${TERMINAL.text};
      text-decoration: underline;
    }
  `,
  time: css`
    display: inline-block;
    width: 12ch;
    margin-inline-end: 8px;
    color: ${TERMINAL.dim};
    user-select: none;
    font-variant-numeric: tabular-nums;
  `,
  source: css`
    margin-inline-end: 8px;
    color: ${TERMINAL.cyan};
  `,
  groupHead: css`
    cursor: pointer;
    &:hover {
      background: ${TERMINAL.hover};
    }
  `,
  caret: css`
    display: inline-block;
    width: 1em;
    margin-inline-end: 4px;
    color: ${TERMINAL.dim};
    font-size: 10px;
    text-align: center;
  `,
  groupTitle: css`
    color: ${TERMINAL.text};
    font-weight: 500;
  `,
  groupCount: css`
    margin-inline-start: 8px;
    color: ${TERMINAL.dim};
  `,
  notice: css`
    color: ${TERMINAL.dim};
    font-style: italic;
  `,
  mark: css`
    color: ${TERMINAL.bg};
    background: ${TERMINAL.yellow};
  `,
  red: css`
    color: ${TERMINAL.red};
  `,
  yellow: css`
    color: ${TERMINAL.yellow};
  `,
  green: css`
    color: ${TERMINAL.green};
  `,
}));

export interface LogLine {
  /** 行文本（已去掉行首时间戳） */
  text: string;
  /** 行首的 UTC 时间戳（原样，ISO 8601） */
  time?: string;
  /** 行前的来源 / 分组标记（如步骤名） */
  source?: string;
  tone?: 'red' | 'yellow' | 'green';
  /** 可折叠段的起止标记 */
  group?: { start: true; title: string } | { end: true };
}

interface Chunk {
  id: number;
  /** 本块第一行的行号（从 1 起，已省略的行也计数） */
  start: number;
  lines: LogLine[];
}

export interface LogBuffer {
  chunks: Chunk[];
  /** 已从 DOM 里省略的行数 */
  dropped: number;
  /** 尚未换行的末尾内容 */
  tail: string;
  tailSource?: string;
  total: number;
}

export const EMPTY_LOG: LogBuffer = {
  chunks: [],
  dropped: 0,
  tail: '',
  total: 0,
};

/** 追加若干行：只新建最后一块与新增的块，写满的块保持原引用 */
const appendLines = (buffer: LogBuffer, lines: LogLine[]): LogBuffer => {
  if (lines.length === 0) return buffer;
  const chunks = [...buffer.chunks];
  let dropped = buffer.dropped;
  let total = buffer.total;
  let rest = lines;
  const last = chunks[chunks.length - 1];
  if (last && last.lines.length < CHUNK_LINES) {
    const room = CHUNK_LINES - last.lines.length;
    chunks[chunks.length - 1] = {
      ...last,
      lines: [...last.lines, ...rest.slice(0, room)],
    };
    rest = rest.slice(room);
  }
  let nextId = (chunks[chunks.length - 1]?.id ?? -1) + 1;
  let start =
    (chunks[chunks.length - 1]?.start ?? 1) +
    (chunks[chunks.length - 1]?.lines.length ?? 0);
  for (let i = 0; i < rest.length; i += CHUNK_LINES) {
    const slice = rest.slice(i, i + CHUNK_LINES);
    chunks.push({ id: nextId, start, lines: slice });
    nextId += 1;
    start += slice.length;
  }
  total += lines.length;
  while (chunks.length > MAX_CHUNKS) {
    dropped += chunks.shift()?.lines.length ?? 0;
  }
  return { ...buffer, chunks, dropped, total };
};

/** 原始一行 → LogLine：拆出行首时间戳、识别分段标记、按关键字上色 */
const parseLine = (raw: string, source?: string): LogLine => {
  let text = raw.replace(/\r$/, '');
  let time: string | undefined;
  const stamp = TIMESTAMP_REGEX.exec(text);
  if (stamp) {
    time = stamp[1];
    text = text.slice(stamp[0].length);
  }
  if (text.startsWith(GROUP_START)) {
    return {
      text,
      time,
      source,
      group: { start: true, title: text.slice(GROUP_START.length).trim() },
    };
  }
  if (text.trimEnd() === GROUP_END) {
    return { text, time, source, group: { end: true } };
  }
  return { text, time, source, tone: toneOf(text) };
};

/** 追加一段文本（可能不以换行结束；下一段接着拼）；source 变化时先把残行结掉 */
export const appendText = (
  buffer: LogBuffer,
  content: string,
  source?: string,
): LogBuffer => {
  let state = buffer;
  if (state.tail && state.tailSource !== source) {
    state = appendLines({ ...state, tail: '', tailSource: undefined }, [
      parseLine(state.tail, state.tailSource),
    ]);
  }
  const parts = (state.tail + content.replace(ANSI_REGEX, '')).split('\n');
  const tail = parts.pop() ?? '';
  const lines = parts.map((text) => parseLine(text, source));
  return { ...appendLines(state, lines), tail, tailSource: source };
};

/** 把残行结掉（流结束时） */
export const flushTail = (buffer: LogBuffer): LogBuffer => {
  if (!buffer.tail) return buffer;
  return appendLines({ ...buffer, tail: '', tailSource: undefined }, [
    parseLine(buffer.tail, buffer.tailSource),
  ]);
};

/** 按常见关键字给行上色（错误 / 警告 / 成功） */
const toneOf = (text: string): LogLine['tone'] => {
  const lower = text.toLowerCase();
  if (/\b(error|fatal|panic|failed|failure)\b|错误|失败/.test(lower))
    return 'red';
  if (/\b(warn|warning|deprecated)\b|警告/.test(lower)) return 'yellow';
  if (/^(✔|✓|succeeded|success|passed)\b|成功/.test(lower)) return 'green';
  return undefined;
};

/** 全部行的纯文本（复制 / 下载），保留原始时间戳与分段标记 */
export const bufferText = (buffer: LogBuffer): string =>
  flushTail(buffer)
    .chunks.flatMap((chunk) => chunk.lines)
    .map(
      (line) =>
        (line.time ? `${line.time} ` : '') +
        (line.source ? `[${line.source}] ` : '') +
        line.text,
    )
    .join('\n');

/** ISO 时间 → 本地 HH:mm:ss.SSS */
const formatClock = (iso: string): string => {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const p = (n: number, w = 2) => String(n).padStart(w, '0');
  return `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}.${p(d.getMilliseconds(), 3)}`;
};

const highlight = (
  text: string,
  keyword: string,
  markClass: string,
): React.ReactNode => {
  const at = keyword ? text.toLowerCase().indexOf(keyword.toLowerCase()) : -1;
  if (at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <span className={markClass}>{text.slice(at, at + keyword.length)}</span>
      {text.slice(at + keyword.length)}
    </>
  );
};

/** 一个可折叠段（行号均为绝对行号） */
interface Group {
  start: number;
  title: string;
  /** 段内最后一行（含 ::endgroup:: 行；未结束时为缓冲末行） */
  until: number;
  endMarker?: number;
  ended: boolean;
}

/** 块内的隐藏区间与段头（块内下标），按块缓存、内容不变时保持引用 */
interface ChunkMeta {
  hidden: [number, number][];
  heads: Record<number, { collapsed: boolean; count: number }>;
}

const EMPTY_META: ChunkMeta = { hidden: [], heads: {} };

type Classes = ReturnType<typeof useLogStyles>['styles'];

interface RowProps {
  showNo: boolean;
  showTime: boolean;
  showSource: boolean;
  keyword: string;
  classes: Classes;
  cx: ReturnType<typeof useLogStyles>['cx'];
  lineHref: (no: number) => string;
  onLineClick: (no: number) => void;
  onToggleGroup: (start: number) => void;
  linesLabel: (n: number) => string;
}

const LineView: React.FC<
  RowProps & {
    line: LogLine;
    no: number;
    head?: ChunkMeta['heads'][number];
    anchored: boolean;
  }
> = ({
  line,
  no,
  head,
  anchored,
  showNo,
  showTime,
  showSource,
  keyword,
  classes,
  cx,
  lineHref,
  onLineClick,
  onToggleGroup,
  linesLabel,
}) => {
  const prefix = (
    <>
      {showNo && (
        <a
          className={classes.lineNo}
          href={lineHref(no)}
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            onLineClick(no);
          }}
        >
          {no}
        </a>
      )}
      {showTime && (
        <span className={classes.time}>
          {line.time ? formatClock(line.time) : ''}
        </span>
      )}
      {showSource && line.source && (
        <span className={classes.source}>[{line.source}]</span>
      )}
    </>
  );
  if (head && line.group && 'start' in line.group) {
    return (
      <div
        data-line={no}
        className={cx(
          classes.line,
          classes.groupHead,
          anchored && classes.anchored,
        )}
        onClick={() => onToggleGroup(no)}
      >
        {prefix}
        <span className={classes.caret}>
          <RightOutlined rotate={head.collapsed ? 0 : 90} />
        </span>
        <span className={classes.groupTitle}>
          {highlight(line.group.title, keyword, classes.mark)}
        </span>
        <span className={classes.groupCount}>{linesLabel(head.count)}</span>
      </div>
    );
  }
  const tone =
    line.tone === 'red'
      ? classes.red
      : line.tone === 'yellow'
        ? classes.yellow
        : line.tone === 'green'
          ? classes.green
          : undefined;
  return (
    <div
      data-line={no}
      className={cx(classes.line, anchored && classes.anchored)}
    >
      {prefix}
      <span className={tone}>
        {highlight(line.text, keyword, classes.mark)}
      </span>
    </div>
  );
};

const ChunkView = memo<
  RowProps & {
    chunk: Chunk;
    meta: ChunkMeta;
    /** 落在本块内的定位行号 */
    anchor?: number;
  }
>(({ chunk, meta, anchor, ...rest }) => {
  const hidden = useMemo(() => {
    const set = new Set<number>();
    for (const [from, to] of meta.hidden) {
      for (let i = from; i <= to; i += 1) set.add(i);
    }
    return set;
  }, [meta]);
  return (
    <>
      {chunk.lines.map((line, index) =>
        hidden.has(index) ? null : (
          <LineView
            // biome-ignore lint/suspicious/noArrayIndexKey: 块内的行只追加、不重排
            key={index}
            line={line}
            no={chunk.start + index}
            head={meta.heads[index]}
            anchored={anchor === chunk.start + index}
            {...rest}
          />
        ),
      )}
    </>
  );
});

/** 块内的分段标记（绝对行号）；写满的块引用不变，用 WeakMap 缓存 */
type Marker = { no: number; title?: string; end?: boolean };
const markerCache = new WeakMap<Chunk, Marker[]>();
const markersOf = (chunk: Chunk): Marker[] => {
  let markers = markerCache.get(chunk);
  if (!markers) {
    markers = [];
    chunk.lines.forEach((line, index) => {
      if (!line.group) return;
      markers?.push(
        'start' in line.group
          ? { no: chunk.start + index, title: line.group.title }
          : { no: chunk.start + index, end: true },
      );
    });
    markerCache.set(chunk, markers);
  }
  return markers;
};

const collectGroups = (chunks: Chunk[]): Group[] => {
  const groups: Group[] = [];
  let open: Group | undefined;
  for (const chunk of chunks) {
    for (const m of markersOf(chunk)) {
      if (m.end) {
        if (open) {
          open.until = m.no;
          open.endMarker = m.no;
          open.ended = true;
          open = undefined;
        }
        continue;
      }
      if (open) {
        open.until = m.no - 1;
        open.ended = true;
      }
      open = { start: m.no, title: m.title ?? '', until: m.no, ended: false };
      groups.push(open);
    }
  }
  const last = chunks[chunks.length - 1];
  if (open && last) open.until = last.start + last.lines.length - 1;
  return groups;
};

const sameMeta = (a: ChunkMeta, b: ChunkMeta): boolean => {
  if (a.hidden.length !== b.hidden.length) return false;
  for (let i = 0; i < a.hidden.length; i += 1) {
    if (a.hidden[i][0] !== b.hidden[i][0] || a.hidden[i][1] !== b.hidden[i][1])
      return false;
  }
  const ka = Object.keys(a.heads);
  const kb = Object.keys(b.heads);
  if (ka.length !== kb.length) return false;
  for (const k of ka) {
    const x = a.heads[Number(k)];
    const y = b.heads[Number(k)];
    if (!y || x.collapsed !== y.collapsed || x.count !== y.count) return false;
  }
  return true;
};

const isCollapsed = (group: Group, overrides: Map<number, boolean>) =>
  !(overrides.get(group.start) ?? !group.ended);

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export interface LogViewerProps {
  buffer: LogBuffer;
  /** 面板头的状态点与文字 */
  state?: { color: string; text: React.ReactNode };
  /** 面板头状态之后的补充（如「已截断」） */
  extra?: React.ReactNode;
  /** 空内容时的提示 */
  emptyText?: React.ReactNode;
  /** 是否显示行前的来源标记 */
  showSource?: boolean;
  /** 日志区高度；缺省随视口 */
  height?: number | string;
  /** 下载文件名（不含扩展名） */
  downloadName?: string;
  /** 工具栏左侧的额外控件（如步骤选择） */
  toolbar?: React.ReactNode;
  /** 行锚点前缀：同页多个面板时区分，锚点形如 `#L<prefix>-<n>`；缺省 `#L<n>` */
  anchorPrefix?: string;
  onClear?: () => void;
}

/** 终端式日志面板 */
export const LogViewer: React.FC<LogViewerProps> = ({
  buffer,
  state,
  extra,
  emptyText,
  showSource = false,
  height = 'calc(100vh - 360px)',
  downloadName = 'log',
  toolbar,
  anchorPrefix,
  onClear,
}) => {
  const t = useT();
  const { message } = App.useApp();
  const { styles, cx } = useLogStyles();
  const [keyword, setKeyword] = useState('');
  const [wrap, setWrap] = useState(true);
  const [showNo, setShowNo] = useState(true);
  const [showTime, setShowTime] = useState(false);
  const [follow, setFollow] = useState(true);
  /** 用户手动展开（true）/ 折叠（false）的段，键为段头行号；未记录的段按「已结束即折叠」 */
  const [overrides, setOverrides] = useState<Map<number, boolean>>(
    () => new Map(),
  );
  /** 永久链接定位到的行 */
  const [anchor, setAnchor] = useState<number>();
  const panel = useRef<HTMLDivElement>(null);
  const followRef = useRef(follow);
  followRef.current = follow;
  /** 地址栏 hash 只处理一次 */
  const hashDone = useRef(false);
  const pendingScroll = useRef(false);

  useLayoutEffect(() => {
    const el = panel.current;
    if (el && followRef.current && buffer.chunks.length > 0) {
      el.scrollTop = el.scrollHeight;
    }
  }, [buffer]);

  const groups = useMemo(() => collectGroups(buffer.chunks), [buffer.chunks]);

  // 每块的隐藏区间 / 段头：内容不变则沿用上次的对象，ChunkView 的 memo 才有效
  const metaCache = useRef(new Map<number, ChunkMeta>());
  const metas = useMemo(() => {
    const ranges: [number, number][] = [];
    const heads = new Map<number, { collapsed: boolean; count: number }>();
    for (const g of groups) {
      const collapsed = isCollapsed(g, overrides);
      heads.set(g.start, {
        collapsed,
        count: Math.max(0, g.until - g.start - (g.endMarker ? 1 : 0)),
      });
      if (collapsed && g.until > g.start) ranges.push([g.start + 1, g.until]);
      else if (g.endMarker !== undefined)
        ranges.push([g.endMarker, g.endMarker]);
    }
    const next = new Map<number, ChunkMeta>();
    for (const chunk of buffer.chunks) {
      const first = chunk.start;
      const last = chunk.start + chunk.lines.length - 1;
      const meta: ChunkMeta = { hidden: [], heads: {} };
      for (const [from, to] of ranges) {
        if (to < first || from > last) continue;
        meta.hidden.push([
          Math.max(from, first) - first,
          Math.min(to, last) - first,
        ]);
      }
      for (const [start, head] of heads) {
        if (start >= first && start <= last) meta.heads[start - first] = head;
      }
      const prev = metaCache.current.get(chunk.id);
      next.set(
        chunk.id,
        prev && sameMeta(prev, meta)
          ? prev
          : meta.hidden.length === 0 && Object.keys(meta.heads).length === 0
            ? EMPTY_META
            : meta,
      );
    }
    metaCache.current = next;
    return next;
  }, [buffer.chunks, groups, overrides]);

  // 经 ref 读取，回调引用不随缓冲增长变化，ChunkView 的 memo 才不会每次追加都失效
  const groupsRef = useRef(groups);
  groupsRef.current = groups;
  const overridesRef = useRef(overrides);
  overridesRef.current = overrides;
  const toggleGroup = useCallback((start: number) => {
    const group = groupsRef.current.find((g) => g.start === start);
    if (!group) return;
    const collapsed = isCollapsed(group, overridesRef.current);
    setOverrides((prev) => new Map(prev).set(start, collapsed));
  }, []);

  /** 搜索：命中折叠段内的行时展开该段 */
  const search = (value: string) => {
    const kw = value.trim();
    setKeyword(kw);
    if (!kw) return;
    const lower = kw.toLowerCase();
    const expand: number[] = [];
    for (const g of groups) {
      if (!isCollapsed(g, overrides)) continue;
      let hit = false;
      for (const chunk of buffer.chunks) {
        const from = Math.max(g.start + 1, chunk.start) - chunk.start;
        const to =
          Math.min(g.until, chunk.start + chunk.lines.length - 1) - chunk.start;
        for (let i = from; i <= to && !hit; i += 1) {
          if (chunk.lines[i].text.toLowerCase().includes(lower)) hit = true;
        }
        if (hit) break;
      }
      if (hit) expand.push(g.start);
    }
    if (expand.length > 0) {
      setOverrides((prev) => {
        const next = new Map(prev);
        for (const start of expand) next.set(start, true);
        return next;
      });
    }
  };

  const lineHref = useCallback(
    (no: number) => `#L${anchorPrefix ? `${anchorPrefix}-` : ''}${no}`,
    [anchorPrefix],
  );
  const onLineClick = useCallback(
    async (no: number) => {
      const url = `${window.location.href.split('#')[0]}${lineHref(no)}`;
      window.history.replaceState(window.history.state, '', url);
      setAnchor(no);
      try {
        await navigator.clipboard.writeText(url);
        message.success(t('component.log.linkCopied'));
      } catch {
        message.error(t('component.log.copyFailed'));
      }
    },
    [lineHref, message, t],
  );

  // 进入页面带 #L<n>：该行到达缓冲后定位一次（在折叠段里则先展开），并停止跟随
  useEffect(() => {
    if (hashDone.current) return;
    const re = anchorPrefix
      ? new RegExp(`^#L${escapeRegExp(anchorPrefix)}-(\\d+)$`)
      : /^#L(\d+)$/;
    const match = re.exec(window.location.hash);
    if (!match) {
      hashDone.current = true;
      return;
    }
    const no = Number(match[1]);
    const last = buffer.chunks[buffer.chunks.length - 1];
    const lastNo = last ? last.start + last.lines.length - 1 : 0;
    if (no <= buffer.dropped || no > lastNo) return;
    hashDone.current = true;
    const inGroup = groups.find((g) => g.start < no && no <= g.until);
    if (inGroup && isCollapsed(inGroup, overrides)) {
      setOverrides((prev) => new Map(prev).set(inGroup.start, true));
    }
    pendingScroll.current = true;
    setFollow(false);
    setAnchor(no);
  }, [buffer, groups, overrides, anchorPrefix]);

  useLayoutEffect(() => {
    if (!pendingScroll.current || anchor === undefined) return;
    const el = panel.current?.querySelector(`[data-line="${anchor}"]`);
    if (el) {
      pendingScroll.current = false;
      el.scrollIntoView({ block: 'center' });
    }
  });

  const empty = buffer.chunks.length === 0 && !buffer.tail;
  const lineCount = buffer.total;
  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(bufferText(buffer));
      message.success(t('component.log.copied'));
    } catch {
      message.error(t('component.log.copyFailed'));
    }
  }, [buffer, message, t]);
  const download = () => {
    saveBlob(
      new Blob([bufferText(buffer)], { type: 'text/plain;charset=utf-8' }),
      `${downloadName}.log`,
    );
  };
  const toggles = useMemo<[string, boolean, (next: boolean) => void][]>(
    () => [
      [t('component.log.wrap'), wrap, setWrap],
      [t('component.log.lineNo'), showNo, setShowNo],
      [t('component.log.time'), showTime, setShowTime],
      [t('component.log.follow'), follow, setFollow],
    ],
    [t, wrap, showNo, showTime, follow],
  );
  const linesLabel = useCallback(
    (n: number) => t('component.log.lines', { n }),
    [t],
  );
  const rowProps: RowProps = {
    showNo,
    showTime,
    showSource,
    keyword,
    classes: styles,
    cx,
    lineHref,
    onLineClick,
    onToggleGroup: toggleGroup,
    linesLabel,
  };
  const tailLine = buffer.tail ? parseLine(buffer.tail) : undefined;

  return (
    <div>
      <Flex gap={12} wrap align="center" className={styles.toolbar}>
        {toolbar}
        <Input.Search
          allowClear
          style={{ width: 220 }}
          placeholder={t('component.log.keyword')}
          maxLength={256}
          onSearch={search}
        />
        <span style={{ flex: 1 }} />
        <Space.Compact>
          <Tooltip title={t('component.log.toBottom')}>
            <Button
              icon={<VerticalAlignBottomOutlined />}
              onClick={() => {
                setFollow(true);
                if (panel.current) {
                  panel.current.scrollTop = panel.current.scrollHeight;
                }
              }}
            />
          </Tooltip>
          <Tooltip title={t('component.log.copy')}>
            <Button icon={<CopyOutlined />} disabled={empty} onClick={copy} />
          </Tooltip>
          <Tooltip title={t('component.log.download')}>
            <Button
              icon={<DownloadOutlined />}
              disabled={empty}
              onClick={download}
            />
          </Tooltip>
          {onClear && (
            <Tooltip title={t('component.log.clear')}>
              <Button icon={<ClearOutlined />} onClick={onClear} />
            </Tooltip>
          )}
        </Space.Compact>
      </Flex>
      <div className={styles.frame}>
        <div className={styles.head}>
          {state && (
            <span className={styles.state}>
              <span
                className={styles.dot}
                style={{ background: state.color }}
              />
              {state.text}
            </span>
          )}
          <span className={styles.count}>
            {t('component.log.lines', { n: lineCount })}
          </span>
          {extra}
          <div className={styles.toggles}>
            {toggles.map(([label, on, set]) => (
              <button
                key={label}
                type="button"
                aria-pressed={on}
                className={cx(styles.toggle, on && styles.toggleOn)}
                onClick={() => set(!on)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div
          ref={panel}
          className={cx(styles.body, wrap ? styles.wrap : styles.noWrap)}
          style={{ height }}
          onScroll={(event) => {
            const el = event.currentTarget;
            const atBottom =
              el.scrollHeight - el.scrollTop - el.clientHeight <
              BOTTOM_SLACK_PX;
            if (atBottom !== followRef.current) setFollow(atBottom);
          }}
        >
          {buffer.dropped > 0 && (
            <div className={styles.notice}>
              {t('component.log.dropped', { n: buffer.dropped })}
            </div>
          )}
          {empty && (
            <div className={styles.notice}>
              {emptyText ?? t('component.log.empty')}
            </div>
          )}
          {buffer.chunks.map((chunk) => (
            <ChunkView
              key={chunk.id}
              chunk={chunk}
              meta={metas.get(chunk.id) ?? EMPTY_META}
              anchor={
                anchor !== undefined &&
                anchor >= chunk.start &&
                anchor < chunk.start + chunk.lines.length
                  ? anchor
                  : undefined
              }
              {...rowProps}
            />
          ))}
          {tailLine && (
            <div className={styles.line}>
              {showNo && (
                <span className={styles.lineNo}>{buffer.total + 1}</span>
              )}
              {showTime && (
                <span className={styles.time}>
                  {tailLine.time ? formatClock(tailLine.time) : ''}
                </span>
              )}
              {showSource && buffer.tailSource && (
                <span className={styles.source}>[{buffer.tailSource}]</span>
              )}
              {tailLine.text}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LogViewer;
