/**
 * 一行日志：时间、级别（按级别着色）、可选的额外列、正文；点击展开全部字段。
 * 列表视图里正文只显示一行；原始文本视图里正文换行显示，折叠时至多 4 行。
 * 日志内容一律按纯文本渲染；关键字高亮用拆分文本节点的方式。
 */
import { RightOutlined } from '@ant-design/icons';
import type React from 'react';
import { memo } from 'react';
import type { LogRow } from '@/services/telemetry/typings';
import type { LogViewMode } from '../lib/queryState';
import { formatTsNs, type LevelTone, levelTone, rowValue } from '../lib/rows';
import { Highlight } from './Highlight';
import { RowDetail, type RowDetailActions } from './RowDetail';
import { type RowStyles, useRowStyles } from './rowStyle';

/** 列表视图里一行正文至多渲染多少字符（再长也只显示得下一行） */
const LIST_MESSAGE_CHARS = 600;
/** 原始文本视图里折叠时至多渲染多少字符 */
const RAW_MESSAGE_CHARS = 2000;

export const toneTextClass = (styles: RowStyles, tone: LevelTone): string =>
  ({
    error: styles.toneError,
    warn: styles.toneWarn,
    info: styles.toneInfo,
    debug: styles.toneDebug,
    other: styles.toneOther,
  })[tone];

export const toneBarClass = (styles: RowStyles, tone: LevelTone): string =>
  ({
    error: styles.barError,
    warn: styles.barWarn,
    info: styles.barInfo,
    debug: styles.barDebug,
    other: styles.barOther,
  })[tone];

export interface LogRowItemProps extends Omit<RowDetailActions, 'showMessage'> {
  row: LogRow;
  expanded: boolean;
  view: LogViewMode;
  /** 额外显示为列的字段（只在列表视图里显示） */
  columns: readonly string[];
  /** 要高亮的关键字 */
  keyword?: string;
  onToggle: (id: string) => void;
}

export const LogRowItem: React.FC<LogRowItemProps> = memo(
  ({ row, expanded, view, columns, keyword, onToggle, ...actions }) => {
    const { styles, cx } = useRowStyles();
    const tone = levelTone(row.level);
    const raw = view === 'raw';
    const message = row.message ?? '';
    const shown = raw
      ? expanded
        ? message
        : message.slice(0, RAW_MESSAGE_CHARS)
      : message.slice(0, LIST_MESSAGE_CHARS);

    return (
      <div className={cx(styles.row, expanded && styles.rowOpen)}>
        {/* 可用键盘展开 / 收起：Tab 到这一行，回车或空格切换。不用 <button>：这一行是可选中复制文本的多列容器，换成按钮会丢掉文本选择与列布局 */}
        {/* biome-ignore lint/a11y/useSemanticElements: 见上 */}
        <div
          className={cx(styles.line, raw && styles.lineRaw)}
          role="button"
          tabIndex={0}
          aria-expanded={expanded}
          onClick={() => {
            // 正在选中文本（想复制）时不展开 / 收起
            if (window.getSelection()?.toString()) return;
            onToggle(row.id);
          }}
          onKeyDown={(event) => {
            if (event.target !== event.currentTarget) return;
            if (event.key !== 'Enter' && event.key !== ' ') return;
            event.preventDefault();
            onToggle(row.id);
          }}
        >
          <span className={cx(styles.bar, toneBarClass(styles, tone))} />
          <RightOutlined
            className={cx(styles.caret, expanded && styles.caretOpen)}
          />
          <span className={styles.time}>{formatTsNs(row.tsNs)}</span>
          <span className={cx(styles.level, toneTextClass(styles, tone))}>
            {row.level || '-'}
          </span>
          {!raw &&
            columns.map((column) => {
              const value = rowValue(row, column);
              return (
                <span key={column} className={styles.cell} title={value}>
                  {value || '-'}
                </span>
              );
            })}
          <span
            className={cx(
              raw ? styles.messageRaw : styles.message,
              raw && !expanded && styles.clamp,
            )}
          >
            <Highlight
              text={shown}
              keyword={keyword}
              markClassName={styles.mark}
            />
          </span>
        </div>
        {expanded && (
          <RowDetail
            row={row}
            keyword={keyword}
            showMessage={!raw}
            {...actions}
          />
        )}
      </div>
    );
  },
);
