/**
 * 瀑布图：每行左侧是缩进的「服务 · 操作」，右侧是时间轴上的条形（位置 = 相对链路起点的偏移，长度 = 耗时）。
 * 手写 CSS，不引图表库。几千个 span 时只渲染视口里的那几十行（行高固定，按滚动位置换算），
 * 行组件 memo 化：滚动、选中、折叠只重画受影响的行。
 * 服务的颜色只是辅助标识（行里写着服务名）；错误 span 用错误色描边加图标，不只靠颜色。
 */
import {
  CaretDownOutlined,
  CaretRightOutlined,
  DisconnectOutlined,
  ExclamationCircleFilled,
} from '@ant-design/icons';
import { Empty } from 'antd';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSize } from '@/components/Charts';
import { useT } from '@/utils/i18n';
import { formatDuration } from '../lib/nano';
import { axisTicks, barGeometry, fractionOf } from '../lib/scale';
import type { SpanNode, TraceModel } from '../lib/tree';
import { INDENT, MAX_INDENT_DEPTH, ROW_HEIGHT, useDetailStyles } from './style';

/** 视口上下各多渲染几行，快速滚动时不露白 */
const OVERSCAN = 10;

interface RowLabels {
  unknownService: string;
  error: string;
  orphan: string;
  expand: string;
  collapse: string;
}

interface RowProps {
  node: SpanNode;
  top: number;
  total: number;
  color: string;
  collapsed: boolean;
  selected: boolean;
  match: boolean;
  current: boolean;
  labels: RowLabels;
  onSelect: (index: number) => void;
  onToggle: (index: number) => void;
}

const Row: React.FC<RowProps> = React.memo(
  ({
    node,
    top,
    total,
    color,
    collapsed,
    selected,
    match,
    current,
    labels,
    onSelect,
    onToggle,
  }) => {
    const { styles, cx } = useDetailStyles();
    const { span } = node;
    const service = span.service || labels.unknownService;
    const { left, width } = barGeometry(node.start, node.duration, total);
    const duration = formatDuration(node.duration);
    return (
      <div
        className={cx(
          styles.row,
          match && styles.rowMatch,
          current && styles.rowCurrentMatch,
          selected && styles.rowSelected,
        )}
        style={{ top }}
        title={`${service} · ${span.operation ?? ''}\n+${formatDuration(node.start)} · ${duration}`}
        onClick={() => onSelect(node.index)}
      >
        <div
          className={styles.labelCell}
          style={{
            paddingInlineStart:
              8 + Math.min(node.depth, MAX_INDENT_DEPTH) * INDENT,
          }}
        >
          {node.childCount > 0 ? (
            <button
              type="button"
              className={styles.toggle}
              aria-expanded={!collapsed}
              aria-label={collapsed ? labels.expand : labels.collapse}
              onClick={(event) => {
                event.stopPropagation();
                onToggle(node.index);
              }}
            >
              {collapsed ? <CaretRightOutlined /> : <CaretDownOutlined />}
            </button>
          ) : (
            <span className={styles.togglePlaceholder} />
          )}
          <span className={styles.dot} style={{ background: color }} />
          <button
            type="button"
            className={styles.spanName}
            aria-pressed={selected}
          >
            {service}
            <span className={styles.spanOperation}>
              {span.operation ? ` · ${span.operation}` : ''}
            </span>
          </button>
          {collapsed && (
            <span className={styles.childCount}>
              +{node.end - node.index - 1}
            </span>
          )}
          {node.orphan && (
            <DisconnectOutlined
              className={cx(styles.marker, styles.markerOrphan)}
              title={labels.orphan}
              aria-label={labels.orphan}
            />
          )}
          {span.error && (
            <ExclamationCircleFilled
              className={cx(styles.marker, styles.markerError)}
              title={labels.error}
              aria-label={labels.error}
            />
          )}
        </div>
        <div className={styles.trackCell}>
          <div
            className={cx(styles.bar, span.error && styles.barError)}
            style={{
              left: `${left * 100}%`,
              width: `${width * 100}%`,
              background: color,
            }}
          />
          <span
            className={styles.barLabel}
            style={{ left: `${(left + width) * 100}%` }}
          >
            {duration}
          </span>
        </div>
      </div>
    );
  },
);

/** 升序数组里 target 的位置；不存在返回 -1 */
const indexOfSorted = (rows: readonly number[], target: number): number => {
  let lo = 0;
  let hi = rows.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (rows[mid] === target) return mid;
    if (rows[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
};

export const Waterfall: React.FC<{
  model: TraceModel;
  /** 可见行（节点下标，升序） */
  rows: readonly number[];
  collapsed: ReadonlySet<number>;
  selected?: number;
  matchSet: ReadonlySet<number>;
  currentMatch?: number;
  /** 滚动到某一行（seq 变化即触发） */
  focus?: { index: number; seq: number };
  colorOf: (service?: string) => string;
  onSelect: (index: number) => void;
  onToggle: (index: number) => void;
}> = ({
  model,
  rows,
  collapsed,
  selected,
  matchSet,
  currentMatch,
  focus,
  colorOf,
  onSelect,
  onToggle,
}) => {
  const t = useT();
  const { styles } = useDetailStyles();
  const [viewportRef, size] = useSize<HTMLDivElement>();
  const [scrollTop, setScrollTop] = useState(0);
  const ticks = useMemo(() => axisTicks(model.duration, 5), [model.duration]);
  const labels = useMemo<RowLabels>(
    () => ({
      unknownService: t('pages.telemetry.trace.unknownService'),
      error: t('pages.telemetry.trace.span.error'),
      orphan: t('pages.telemetry.trace.span.orphan'),
      expand: t('pages.telemetry.trace.waterfall.expand'),
      collapse: t('pages.telemetry.trace.waterfall.collapse'),
    }),
    [t],
  );

  // 定位：每个 seq 只滚一次（之后折叠、滚动都不再把视口拉回去）
  const handledSeq = useRef(0);
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!focus || !viewport || handledSeq.current === focus.seq) return;
    const position = indexOfSorted(rows, focus.index);
    if (position < 0) return;
    handledSeq.current = focus.seq;
    const top = position * ROW_HEIGHT;
    const visible =
      top >= viewport.scrollTop &&
      top + ROW_HEIGHT <= viewport.scrollTop + viewport.clientHeight;
    if (!visible)
      viewport.scrollTop = Math.max(
        0,
        top - (viewport.clientHeight - ROW_HEIGHT) / 2,
      );
  }, [focus, rows, viewportRef]);

  const height = size.height || 600;
  const first = Math.max(0, Math.floor(scrollTop / ROW_HEIGHT) - OVERSCAN);
  const last = Math.min(
    rows.length,
    Math.ceil((scrollTop + height) / ROW_HEIGHT) + OVERSCAN,
  );

  return (
    <div className={styles.waterfall}>
      <div className={styles.axis}>
        <div className={styles.axisLabel}>
          {t('pages.telemetry.trace.waterfall.axis')}
        </div>
        <div className={styles.axisTrack}>
          {ticks.map((tick) => (
            <span
              key={tick}
              className={styles.tick}
              style={{ left: `${fractionOf(tick, model.duration) * 100}%` }}
            >
              {formatDuration(tick)}
            </span>
          ))}
        </div>
      </div>
      <div
        ref={viewportRef}
        className={styles.viewport}
        onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}
      >
        {rows.length === 0 ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={t('pages.telemetry.trace.waterfall.empty')}
          />
        ) : (
          <div
            style={{ position: 'relative', height: rows.length * ROW_HEIGHT }}
          >
            {rows.slice(first, last).map((index, offset) => {
              const node = model.nodes[index];
              return (
                <Row
                  key={index}
                  node={node}
                  top={(first + offset) * ROW_HEIGHT}
                  total={model.duration}
                  color={colorOf(node.span.service)}
                  collapsed={collapsed.has(index)}
                  selected={selected === index}
                  match={matchSet.has(index)}
                  current={currentMatch === index}
                  labels={labels}
                  onSelect={onSelect}
                  onToggle={onToggle}
                />
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
