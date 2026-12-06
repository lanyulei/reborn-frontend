/**
 * 变更前置时间走势（手写 SVG 折线，单系列）：纵轴是时长（刻度按可读时长标注），没有部署的桶断开不连线，
 * 悬停显示该桶的取值。与部署次数分开成两张图——两个量纲不共用一根纵轴。
 */
import { Empty } from 'antd';
import { createStyles } from 'antd-style';
import type React from 'react';
import { useState } from 'react';
import { useSize } from '@/components/Charts';

const useStyles = createStyles(({ token, css }) => ({
  wrap: css`
    position: relative;
  `,
  gridLine: css`
    stroke: ${token.colorSplit};
    stroke-width: 1;
  `,
  axisText: css`
    fill: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
  line: css`
    fill: none;
    stroke: ${token.colorPrimary};
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
  `,
  dot: css`
    fill: ${token.colorPrimary};
    stroke: ${token.colorBgContainer};
    stroke-width: 2;
  `,
  crosshair: css`
    stroke: ${token.colorBorder};
    stroke-width: 1;
  `,
  hitArea: css`
    fill: transparent;
  `,
  tooltip: css`
    position: absolute;
    z-index: 10;
    padding: 8px 12px;
    white-space: nowrap;
    pointer-events: none;
    background: ${token.colorBgElevated};
    border-radius: ${token.borderRadius}px;
    box-shadow: ${token.boxShadowSecondary};
    transform: translate(-50%, 0);
  `,
  tooltipTitle: css`
    margin-bottom: 4px;
    color: ${token.colorText};
    font-weight: 600;
    font-size: ${token.fontSizeSM}px;
  `,
  tooltipValue: css`
    color: ${token.colorTextSecondary};
    font-size: ${token.fontSizeSM}px;
  `,
}));

/** 纵轴上限取「好读」的时长：分钟 / 小时 / 天的整数倍 */
const STEPS_S = [
  60, 300, 600, 1800, 3600, 7200, 14400, 28800, 43200, 86400, 172800, 432000,
  604800, 1209600, 2592000,
];

export const LeadTimeLine: React.FC<{
  points: readonly { day: string; value?: number }[];
  title: string;
  format: (seconds: number) => string;
  height?: number;
}> = ({ points, title, format, height = 220 }) => {
  const { styles } = useStyles();
  const [wrapRef, { width }] = useSize<HTMLDivElement>();
  const [hover, setHover] = useState<number | null>(null);

  const M = { top: 12, right: 12, bottom: 26, left: 72 };
  const plotW = Math.max(0, width - M.left - M.right);
  const plotH = Math.max(0, height - M.top - M.bottom);
  const max = Math.max(0, ...points.map((p) => p.value ?? 0));
  const step =
    STEPS_S.find((s) => s * 3 >= max) ?? Math.ceil(max / 3 / 86400) * 86400;
  const yMax = Math.max(step, Math.ceil(max / step) * step);
  const ticks: number[] = [];
  for (let v = 0; v <= yMax; v += step) ticks.push(v);
  const n = points.length;
  const band = n ? plotW / n : 0;
  const xAt = (i: number) => M.left + i * band + band / 2;
  const yAt = (v: number) => M.top + plotH - (v / yMax) * plotH;
  const stride = Math.max(1, Math.ceil(n / 8));
  const empty = points.every((p) => p.value === undefined);
  // 连续有值的桶连成一段；中间没有部署的桶断开
  const segments: string[] = [];
  let current = '';
  points.forEach((p, i) => {
    if (p.value === undefined) {
      if (current) segments.push(current);
      current = '';
      return;
    }
    current += `${current ? 'L' : 'M'}${xAt(i)},${yAt(p.value)}`;
  });
  if (current) segments.push(current);
  const hovered = hover !== null ? points[hover] : undefined;

  return (
    <div
      ref={wrapRef}
      className={styles.wrap}
      onPointerLeave={() => setHover(null)}
    >
      {empty || width === 0 ? (
        <div style={{ height }}>
          {empty && (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              style={{ paddingTop: height / 2 - 48 }}
            />
          )}
        </div>
      ) : (
        <>
          <svg width={width} height={height}>
            <title>{title}</title>
            {ticks.map((v) => (
              <g key={v}>
                <line
                  className={styles.gridLine}
                  x1={M.left}
                  x2={M.left + plotW}
                  y1={yAt(v)}
                  y2={yAt(v)}
                />
                <text
                  className={styles.axisText}
                  x={M.left - 8}
                  y={yAt(v)}
                  textAnchor="end"
                  dominantBaseline="middle"
                >
                  {v === 0 ? '0' : format(v)}
                </text>
              </g>
            ))}
            {hover !== null && hovered?.value !== undefined && (
              <line
                className={styles.crosshair}
                x1={xAt(hover)}
                x2={xAt(hover)}
                y1={M.top}
                y2={M.top + plotH}
              />
            )}
            {segments.map((d) => (
              <path key={d} className={styles.line} d={d} />
            ))}
            {points.map((p, i) => (
              <g key={p.day}>
                {p.value !== undefined && (n <= 31 || hover === i) && (
                  <circle
                    className={styles.dot}
                    cx={xAt(i)}
                    cy={yAt(p.value)}
                    r={hover === i ? 5 : 4}
                  />
                )}
                {i % stride === 0 && (
                  <text
                    className={styles.axisText}
                    x={xAt(i)}
                    y={height - 8}
                    textAnchor="middle"
                  >
                    {p.day.slice(5)}
                  </text>
                )}
                <rect
                  className={styles.hitArea}
                  x={M.left + i * band}
                  y={M.top}
                  width={band}
                  height={plotH}
                  onPointerEnter={() => setHover(i)}
                />
              </g>
            ))}
          </svg>
          {hovered && hover !== null && hovered.value !== undefined && (
            <div
              className={styles.tooltip}
              style={{
                left: Math.min(Math.max(xAt(hover), 72), width - 72),
                top: M.top,
              }}
            >
              <div className={styles.tooltipTitle}>{hovered.day}</div>
              <div className={styles.tooltipValue}>
                {title} {format(hovered.value)}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
