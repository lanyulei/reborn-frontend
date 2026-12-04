/** 资源拓扑（TopologyPanel）的样式：工具栏 / 画布 / 节点与边 / 浮层。 */
import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ token, css }) => ({
  toolbar: css`
    display: flex;
    flex-wrap: wrap;
    gap: 8px 12px;
    align-items: center;
    padding: 12px 16px;
    border-bottom: 1px solid ${token.colorBorderSecondary};
  `,
  summary: css`
    padding-left: 12px;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
    border-left: 1px solid ${token.colorSplit};
  `,
  spacer: css`
    flex: 1;
  `,
  legend: css`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 14px;
    align-items: center;
  `,
  legendItem: css`
    display: inline-flex;
    gap: 6px;
    align-items: center;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
  legendDot: css`
    width: 8px;
    height: 8px;
    border-radius: 50%;
  `,
  alert: css`
    border-radius: 0;
    border-width: 0 0 1px;
  `,
  canvas: css`
    position: relative;
    overflow: hidden;
    background: ${token.colorBgLayout};
    border-radius: 0 0 ${token.borderRadiusLG}px ${token.borderRadiusLG}px;
  `,
  /** 加载 / 空态：铺满画布居中；已有图时半透明遮罩在图上 */
  overlay: css`
    position: absolute;
    inset: 0;
    z-index: 5;
    display: flex;
    align-items: center;
    justify-content: center;
  `,
  overlayMask: css`
    background: ${token.colorBgMask};
    background: color-mix(in srgb, ${token.colorBgLayout} 60%, transparent);
  `,
  svg: css`
    display: block;
    width: 100%;
    height: 100%;
    touch-action: none;
    user-select: none;
  `,
  edge: css`
    fill: none;
    transition:
      opacity ${token.motionDurationMid},
      stroke ${token.motionDurationMid};
  `,
  /** 关系边命中区：透明宽描边，便于悬停 */
  hit: css`
    fill: none;
    stroke: transparent;
    stroke-width: 12;
    cursor: pointer;
  `,
  node: css`
    transition: opacity ${token.motionDurationMid};
    &:focus {
      outline: none;
    }
    &:focus-visible > rect:first-of-type {
      stroke: ${token.colorPrimary};
      stroke-width: 2;
    }
  `,
  nodeBox: css`
    transition:
      stroke ${token.motionDurationMid},
      stroke-width ${token.motionDurationMid};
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
  hint: css`
    position: absolute;
    bottom: 14px;
    left: 16px;
    color: ${token.colorTextQuaternary};
    font-size: ${token.fontSizeSM}px;
    pointer-events: none;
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
  tipDot: css`
    width: 8px;
    height: 8px;
    flex: none;
    border-radius: 50%;
  `,
  tooltipHint: css`
    margin-top: 4px;
    padding-top: 4px;
    color: ${token.colorTextQuaternary};
    font-size: ${token.fontSizeSM}px;
    border-top: 1px solid ${token.colorSplit};
  `,
}));
