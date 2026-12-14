/**
 * 日志数量直方图（手写 SVG，不引图表库，做法同 @/components/Charts）：按级别堆叠着色，悬停看各级别的数量，
 * 按住拖动框选一段时间即把时间范围缩到那一段；也可以键盘操作：Tab 到图上，左右方向键选柱子、Shift 扩选、
 * 回车应用、Esc 取消。颜色全部来自主题 token。
 */
import { createStyles } from 'antd-style';
import dayjs from 'dayjs';
import type React from 'react';
import { useMemo, useRef, useState } from 'react';
import { useSize } from '@/components/Charts';
import { formatNumber } from '@/utils/format';
import { useT } from '@/utils/i18n';
import {
  brushToRange,
  type HistogramBar,
  type HistogramModel,
  niceMax,
  STACK_ORDER,
  tickFormat,
  timeTicks,
  timeToX,
} from '../lib/histogram';
import { LEVEL_TONES } from '../lib/rows';
import { toneColor } from '../style';

const HEIGHT = 120;
const PAD = { top: 8, right: 8, bottom: 20, left: 44 };

const useStyles = createStyles(({ token, css }) => ({
  wrap: css`
    position: relative;
    user-select: none;
  `,
  stale: css`
    opacity: 0.5;
  `,
  head: css`
    display: flex;
    flex-wrap: wrap;
    gap: ${token.marginXS}px ${token.margin}px;
    align-items: center;
    justify-content: space-between;
    margin-bottom: ${token.marginXS}px;
    color: ${token.colorTextSecondary};
    font-size: ${token.fontSizeSM}px;
  `,
  legend: css`
    display: flex;
    gap: ${token.marginSM}px;
  `,
  swatch: css`
    display: inline-block;
    width: 10px;
    height: 10px;
    margin-inline-end: 6px;
    border-radius: 2px;
  `,
  gridLine: css`
    stroke: ${token.colorSplit};
    stroke-width: 1;
  `,
  axisText: css`
    fill: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
  hoverBand: css`
    fill: ${token.colorFillSecondary};
  `,
  brush: css`
    fill: ${token.colorPrimaryBg};
    stroke: ${token.colorPrimaryBorder};
    stroke-width: 1;
  `,
  hit: css`
    cursor: crosshair;
    fill: transparent;
    &:focus-visible {
      outline: none;
      stroke: ${token.colorPrimary};
      stroke-width: 2;
    }
  `,
  tooltip: css`
    position: absolute;
    top: 0;
    z-index: 10;
    min-width: 148px;
    padding: 8px 12px;
    pointer-events: none;
    background: ${token.colorBgElevated};
    border-radius: ${token.borderRadius}px;
    box-shadow: ${token.boxShadowSecondary};
  `,
  tooltipTitle: css`
    margin-bottom: 4px;
    color: ${token.colorText};
    font-weight: 600;
    font-size: ${token.fontSizeSM}px;
  `,
  tooltipRow: css`
    display: flex;
    gap: 16px;
    justify-content: space-between;
    color: ${token.colorTextSecondary};
    font-size: ${token.fontSizeSM}px;
    line-height: 20px;
  `,
}));

export const Histogram: React.FC<{
  model: HistogramModel;
  /** 正在重新加载：先把旧图画淡 */
  stale?: boolean;
  /** 框选了一段时间 */
  onSelectRange: (fromMs: number, toMs: number) => void;
}> = ({ model, stale, onSelectRange }) => {
  const { styles, theme, cx } = useStyles();
  const t = useT();
  const [ref, { width }] = useSize<HTMLDivElement>();
  const [hover, setHover] = useState<HistogramBar>();
  const [brush, setBrush] = useState<{ x0: number; x1: number }>();
  const dragging = useRef(false);
  // 键盘框选：anchor 是开始选择时的柱子，focus 是当前柱子（左右方向键移动，按住 Shift 扩选），回车应用
  const [kb, setKb] = useState<{ anchor: number; focus: number }>();

  const plotWidth = Math.max(0, width - PAD.left - PAD.right);
  const plotHeight = HEIGHT - PAD.top - PAD.bottom;
  const top = niceMax(model.max);
  const { domain, intervalMs, bars } = model;

  const ticks = useMemo(() => {
    const { ticks: list, step } = timeTicks(
      domain,
      Math.max(2, Math.floor(plotWidth / 90)),
    );
    const format = tickFormat(step);
    return list.map((ts) => ({ ts, label: dayjs(ts).format(format) }));
  }, [domain, plotWidth]);

  // 各色调在图里有没有出现：图例只列出现过的
  const tones = useMemo(
    () => LEVEL_TONES.filter((tone) => bars.some((bar) => bar.tones[tone] > 0)),
    [bars],
  );

  const barWidth = Math.max(
    1,
    (intervalMs / (domain[1] - domain[0])) * plotWidth - 1,
  );

  /** 鼠标的横坐标（相对绘图区，夹在范围内） */
  const plotX = (event: React.PointerEvent<SVGRectElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    return Math.min(plotWidth, Math.max(0, event.clientX - box.left));
  };
  const barAt = (x: number): HistogramBar | undefined => {
    const ts = domain[0] + (x / plotWidth) * (domain[1] - domain[0]);
    return bars.find((bar) => ts >= bar.ts && ts < bar.ts + intervalMs);
  };

  /** 键盘选中的柱子区间 → 时间范围（整柱对齐、夹在范围内）；不足 1 秒时为 undefined */
  const kbRange = (a: number, b: number) => {
    const lo = bars[Math.min(a, b)];
    const hi = bars[Math.max(a, b)];
    if (!lo || !hi) return undefined;
    const fromMs = Math.max(domain[0], lo.ts);
    const toMs = Math.min(domain[1], hi.ts + intervalMs);
    return toMs - fromMs >= 1000 ? { fromMs, toMs } : undefined;
  };
  const clearKb = () => {
    setKb(undefined);
    setHover(undefined);
  };
  const onKeyDown = (event: React.KeyboardEvent<SVGRectElement>) => {
    if (bars.length === 0) return;
    const last = bars.length - 1;
    // 还没开始选时，第一次按方向键从最新的柱子开始
    const current = kb?.focus ?? last;
    const move = (next: number) => {
      const focus = Math.min(last, Math.max(0, next));
      setKb((prev) => ({
        anchor: event.shiftKey && prev ? prev.anchor : focus,
        focus,
      }));
      setHover(bars[focus]);
    };
    switch (event.key) {
      case 'ArrowLeft':
        move(kb ? current - 1 : current);
        break;
      case 'ArrowRight':
        move(kb ? current + 1 : current);
        break;
      case 'Home':
        move(0);
        break;
      case 'End':
        move(last);
        break;
      case 'Enter': {
        if (!kb) return;
        const range = kbRange(kb.anchor, kb.focus);
        clearKb();
        if (range) onSelectRange(range.fromMs, range.toMs);
        break;
      }
      case 'Escape':
        if (!kb) return;
        clearKb();
        break;
      default:
        return;
    }
    event.preventDefault();
  };
  const kbLo = kb ? bars[Math.min(kb.anchor, kb.focus)] : undefined;
  const kbHi = kb ? bars[Math.max(kb.anchor, kb.focus)] : undefined;

  const hoverX = hover
    ? PAD.left + timeToX(hover.ts + intervalMs / 2, domain, plotWidth)
    : 0;

  return (
    <div>
      <div className={styles.head}>
        <span>
          {t('pages.telemetry.log.histogram.title', {
            count: formatNumber(model.total),
          })}
          {' · '}
          {t('pages.telemetry.log.histogram.brushHint')}
        </span>
        <span className={styles.legend}>
          {tones.map((tone) => (
            <span key={tone}>
              <span
                className={styles.swatch}
                style={{ background: toneColor(theme, tone) }}
              />
              {t(`pages.telemetry.log.tone.${tone}`)}
            </span>
          ))}
        </span>
      </div>
      <div ref={ref} className={cx(styles.wrap, stale && styles.stale)}>
        {/* 不标 role="img"：图里有可聚焦的框选区，img 角色会把它从辅助技术里藏掉；标题由 <title> 提供 */}
        {width > 0 && (
          <svg width={width} height={HEIGHT}>
            <title>{t('pages.telemetry.log.histogram.aria')}</title>
            {[0, 0.5, 1].map((ratio) => {
              const y = PAD.top + plotHeight * (1 - ratio);
              return (
                <g key={ratio}>
                  <line
                    className={styles.gridLine}
                    x1={PAD.left}
                    x2={PAD.left + plotWidth}
                    y1={y}
                    y2={y}
                  />
                  <text
                    className={styles.axisText}
                    x={PAD.left - 6}
                    y={y + 4}
                    textAnchor="end"
                  >
                    {formatNumber(Math.round(top * ratio))}
                  </text>
                </g>
              );
            })}
            {ticks.map((tick) => (
              <text
                key={tick.ts}
                className={styles.axisText}
                x={PAD.left + timeToX(tick.ts, domain, plotWidth)}
                y={HEIGHT - 4}
                textAnchor="middle"
              >
                {tick.label}
              </text>
            ))}
            {hover && (
              <rect
                className={styles.hoverBand}
                x={PAD.left + timeToX(hover.ts, domain, plotWidth)}
                y={PAD.top}
                width={barWidth + 1}
                height={plotHeight}
              />
            )}
            {bars.map((bar) => {
              const x = PAD.left + timeToX(bar.ts, domain, plotWidth);
              let stacked = 0;
              return (
                <g key={bar.ts}>
                  {STACK_ORDER.map((tone) => {
                    const value = bar.tones[tone];
                    if (value <= 0) return null;
                    const height = (value / top) * plotHeight;
                    stacked += height;
                    return (
                      <rect
                        key={tone}
                        x={x}
                        y={PAD.top + plotHeight - stacked}
                        width={barWidth}
                        height={height}
                        fill={toneColor(theme, tone)}
                      />
                    );
                  })}
                </g>
              );
            })}
            {kbLo && kbHi && (
              <rect
                className={styles.brush}
                x={PAD.left + timeToX(kbLo.ts, domain, plotWidth)}
                y={PAD.top}
                width={Math.max(
                  1,
                  timeToX(kbHi.ts + intervalMs, domain, plotWidth) -
                    timeToX(kbLo.ts, domain, plotWidth),
                )}
                height={plotHeight}
              />
            )}
            {brush && (
              <rect
                className={styles.brush}
                x={PAD.left + Math.min(brush.x0, brush.x1)}
                y={PAD.top}
                width={Math.abs(brush.x1 - brush.x0)}
                height={plotHeight}
              />
            )}
            <rect
              className={styles.hit}
              x={PAD.left}
              y={PAD.top}
              width={plotWidth}
              height={plotHeight}
              tabIndex={0}
              aria-label={t('pages.telemetry.log.histogram.keyboardHint')}
              onKeyDown={onKeyDown}
              onBlur={() => {
                if (kb) clearKb();
              }}
              onPointerDown={(event) => {
                event.currentTarget.setPointerCapture(event.pointerId);
                dragging.current = true;
                const x = plotX(event);
                setKb(undefined);
                setBrush({ x0: x, x1: x });
                setHover(undefined);
              }}
              onPointerMove={(event) => {
                const x = plotX(event);
                if (dragging.current) {
                  setBrush((prev) => (prev ? { ...prev, x1: x } : prev));
                } else {
                  setHover(barAt(x));
                }
              }}
              onPointerUp={(event) => {
                if (!dragging.current) return;
                dragging.current = false;
                const x = plotX(event);
                const range =
                  brush && brushToRange(brush.x0, x, model, plotWidth);
                setBrush(undefined);
                if (range) onSelectRange(range.fromMs, range.toMs);
              }}
              onPointerCancel={() => {
                dragging.current = false;
                setBrush(undefined);
              }}
              onPointerLeave={() => {
                if (!dragging.current) setHover(undefined);
              }}
            />
          </svg>
        )}
        {hover && !brush && (
          <div
            className={styles.tooltip}
            style={{
              // 靠右时提示放到左边，免得伸出容器
              left: hoverX > width / 2 ? undefined : hoverX + 12,
              right: hoverX > width / 2 ? width - hoverX + 12 : undefined,
            }}
          >
            <div className={styles.tooltipTitle}>
              {dayjs(hover.ts).format('MM-DD HH:mm:ss')}
              {' – '}
              {dayjs(hover.ts + intervalMs).format('HH:mm:ss')}
            </div>
            {LEVEL_TONES.filter((tone) => hover.tones[tone] > 0).map((tone) => (
              <div key={tone} className={styles.tooltipRow}>
                <span>
                  <span
                    className={styles.swatch}
                    style={{ background: toneColor(theme, tone) }}
                  />
                  {t(`pages.telemetry.log.tone.${tone}`)}
                </span>
                <span>{formatNumber(hover.tones[tone])}</span>
              </div>
            ))}
            <div className={styles.tooltipRow}>
              <span>{t('pages.telemetry.log.histogram.total')}</span>
              <span>{formatNumber(hover.total)}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
