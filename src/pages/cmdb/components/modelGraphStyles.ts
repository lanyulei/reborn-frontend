/** 模型关系图（ModelGraph）的样式：容器 / 工具栏 / 画布 / 节点与边 / 浮层。 */
import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ token, css }) => ({
  /** 容器：工具栏 + 点阵画布 */
  container: css`
    overflow: hidden;
    background: ${token.colorBgContainer};
    border: 1px solid color-mix(in srgb, ${token.colorBorder} 25%, ${token.colorBorderSecondary});
    border-radius: ${token.borderRadiusLG}px;
  `,
  toolbar: css`
    display: flex;
    flex-wrap: wrap;
    gap: 8px 16px;
    align-items: center;
    padding: 12px 16px;
    border-block-end: 1px solid ${token.colorSplit};
  `,
  /** 与模型管理 / 资源实例的搜索框同规格（默认尺寸、280 宽） */
  search: css`
    width: 280px;
  `,
  summary: css`
    color: ${token.colorTextSecondary};
  `,
  spacer: css`
    flex: 1;
  `,
  legend: css`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 16px;
    align-items: center;
    color: ${token.colorTextSecondary};
  `,
  legendItem: css`
    display: inline-flex;
    gap: 6px;
    align-items: center;
  `,
  /** 图例徽标（与节点图标徽标同款式）：内置 / 自定义 */
  legendBadgeBuiltin: css`
    width: 14px;
    height: 14px;
    background: ${token.colorFillTertiary};
    border-radius: 4px;
  `,
  legendBadgeCustom: css`
    width: 14px;
    height: 14px;
    background: ${token.colorPrimaryBg};
    border: 1px solid ${token.colorPrimaryBorder};
    border-radius: 4px;
  `,
  /** 点阵画布 */
  wrap: css`
    position: relative;
    overflow: hidden;
    background-color: ${token.colorBgLayout};
    background-image: radial-gradient(
      circle at 1px 1px,
      ${token.colorFill} 1px,
      transparent 0
    );
    cursor: grab;
    touch-action: none;
    user-select: none;
    &:active {
      cursor: grabbing;
    }
  `,
  /** 未关联区：标题 + 分隔线 */
  sectionLabel: css`
    fill: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
    font-weight: 500;
  `,
  sectionLine: css`
    stroke: ${token.colorBorder};
    stroke-width: 1;
    stroke-dasharray: 4 4;
  `,
  nodeCard: css`
    fill: ${token.colorBgContainer};
    stroke: ${token.colorBorderSecondary};
    stroke-width: 1;
    cursor: pointer;
    transition: stroke ${token.motionDurationMid};
  `,
  nodeG: css`
    transition: opacity ${token.motionDurationMid};
  `,
  /** 节点语义链接（SVG a）：焦点样式由卡片描边高亮表达 */
  nodeLink: css`
    text-decoration: none;
    &:focus {
      outline: none;
    }
  `,
  nodeName: css`
    fill: ${token.colorText};
    font-size: 13px;
    font-weight: 500;
  `,
  nodeCode: css`
    fill: ${token.colorTextTertiary};
    font-size: 11px;
  `,
  nodeCountChip: css`
    fill: ${token.colorFillTertiary};
  `,
  nodeCountText: css`
    fill: ${token.colorTextTertiary};
    font-size: 11px;
    font-variant-numeric: tabular-nums;
  `,
  edge: css`
    transition: opacity ${token.motionDurationMid};
  `,
  edgePath: css`
    stroke: ${token.colorTextQuaternary};
    stroke-width: 1.4;
    fill: none;
    transition: stroke ${token.motionDurationMid};
  `,
  edgeOn: css`
    stroke: ${token.colorPrimary};
    stroke-width: 1.8;
  `,
  edgeHit: css`
    stroke: transparent;
    stroke-width: 14;
    fill: none;
    cursor: pointer;
  `,
  edgeLabelBg: css`
    fill: ${token.colorBgContainer};
    stroke: ${token.colorBorderSecondary};
    transition: fill ${token.motionDurationMid};
  `,
  edgeLabelBgOn: css`
    fill: ${token.colorPrimaryBg};
    stroke: ${token.colorPrimaryBorder};
  `,
  edgeLabelText: css`
    fill: ${token.colorTextSecondary};
    font-size: 11px;
    transition: fill ${token.motionDurationMid};
  `,
  edgeLabelTextOn: css`
    fill: ${token.colorPrimary};
  `,
  controls: css`
    position: absolute;
    right: 12px;
    bottom: 12px;
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 3px;
    background: ${token.colorBgContainer};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadius}px;
    box-shadow: ${token.boxShadowTertiary};
    cursor: default;
  `,
  hint: css`
    position: absolute;
    bottom: 14px;
    left: 16px;
    color: ${token.colorTextQuaternary};
    font-size: ${token.fontSizeSM}px;
    pointer-events: none;
  `,
  empty: css`
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
  `,
  controlBtn: css`
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 26px;
    height: 26px;
    color: ${token.colorTextTertiary};
    background: transparent;
    border: none;
    border-radius: ${token.borderRadiusSM}px;
    cursor: pointer;
    transition: all ${token.motionDurationMid};
    &:hover {
      color: ${token.colorPrimary};
      background: ${token.colorFillQuaternary};
    }
  `,
  tooltip: css`
    position: absolute;
    z-index: 10;
    min-width: 156px;
    max-width: 264px;
    padding: 8px 12px;
    pointer-events: none;
    background: ${token.colorBgElevated};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadius}px;
    box-shadow: ${token.boxShadowSecondary};
  `,
  tooltipTitle: css`
    margin-bottom: 4px;
    color: ${token.colorText};
    font-weight: 600;
    font-size: ${token.fontSizeSM}px;
    word-break: break-all;
  `,
  tooltipRow: css`
    display: flex;
    justify-content: space-between;
    gap: 16px;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
    line-height: 20px;
  `,
  tooltipVal: css`
    display: inline-flex;
    gap: 6px;
    align-items: center;
    color: ${token.colorText};
  `,
  tooltipHint: css`
    margin-top: 4px;
    padding-top: 4px;
    color: ${token.colorTextQuaternary};
    font-size: ${token.fontSizeSM}px;
    border-top: 1px solid ${token.colorSplit};
  `,
}));
