/** 链路详情视图的样式：概要、瀑布图、span 详情、服务耗时。颜色、字号全部来自主题 token，深浅两种主题共用。 */
import { createStyles } from 'antd-style';

/** 瀑布图的行高（行虚拟化按它换算位置） */
export const ROW_HEIGHT = 28;
/** 每层缩进的宽度与最多缩进的层数（更深的层不再缩进，避免把名称挤出去） */
export const INDENT = 14;
export const MAX_INDENT_DEPTH = 16;

export const useDetailStyles = createStyles(({ token, css }) => ({
  hint: css`
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
    line-height: ${token.lineHeightSM};
  `,
  errorText: css`
    color: ${token.colorError};
  `,
  mono: css`
    font-family: ${token.fontFamilyCode};
    font-size: ${token.fontSizeSM}px;
    word-break: break-all;
  `,
  back: css`
    margin-bottom: 12px;
    padding-inline: 0;
  `,
  headTitle: css`
    margin: 0 !important;
    font-size: ${token.fontSizeHeading4}px !important;
  `,
  summary: css`
    display: flex;
    flex-wrap: wrap;
    gap: 12px 32px;
    margin-top: 16px;
  `,
  summaryItem: css`
    display: flex;
    flex-direction: column;
    gap: 2px;
  `,
  summaryLabel: css`
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
  summaryValue: css`
    color: ${token.colorText};
    font-variant-numeric: tabular-nums;
  `,
  notice: css`
    margin-top: 12px;
  `,
  detailBody: css`
    display: flex;
    gap: 16px;
    align-items: stretch;
    margin-top: 16px;
    @media (max-width: ${token.screenLG}px) {
      flex-direction: column;
    }
  `,
  detailMain: css`
    flex: 1;
    min-width: 0;
  `,
  detailSide: css`
    flex: none;
    width: 400px;
    @media (max-width: ${token.screenLG}px) {
      width: 100%;
    }
  `,
  sideScroll: css`
    height: calc(100vh - 330px);
    min-height: 360px;
    overflow: auto;
  `,
  toolbar: css`
    display: flex;
    flex-wrap: wrap;
    gap: 8px 12px;
    align-items: center;
    margin-bottom: 12px;
  `,
  toolbarSpacer: css`
    flex: 1;
  `,
  matchCount: css`
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
    font-variant-numeric: tabular-nums;
  `,

  // ---------- 瀑布图 ----------
  waterfall: css`
    --trace-label-width: clamp(240px, 40%, 520px);
    border: ${token.lineWidth}px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadius}px;
    overflow: hidden;
  `,
  axis: css`
    display: flex;
    height: ${ROW_HEIGHT}px;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
    line-height: ${ROW_HEIGHT}px;
    background: ${token.colorFillQuaternary};
    border-bottom: ${token.lineWidth}px solid ${token.colorBorderSecondary};
    /* 与下面的滚动区留同样宽的滚动条槽，刻度才和条形对得上 */
    overflow: hidden;
    scrollbar-gutter: stable;
  `,
  axisLabel: css`
    flex: none;
    width: var(--trace-label-width);
    padding-inline: 12px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  axisTrack: css`
    position: relative;
    flex: 1;
    /* 与行里的条形区对齐：右侧留出耗时文字的位置 */
    margin-inline: 8px 72px;
  `,
  tick: css`
    position: absolute;
    top: 0;
    padding-inline-start: 4px;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
    border-inline-start: ${token.lineWidth}px solid ${token.colorBorder};
  `,
  viewport: css`
    position: relative;
    height: calc(100vh - 420px);
    min-height: 320px;
    overflow: auto;
    scrollbar-gutter: stable;
  `,
  row: css`
    position: absolute;
    left: 0;
    display: flex;
    width: 100%;
    height: ${ROW_HEIGHT}px;
    line-height: ${ROW_HEIGHT}px;
    cursor: pointer;
    &:hover {
      background: ${token.colorFillQuaternary};
    }
  `,
  rowSelected: css`
    background: ${token.controlItemBgActive} !important;
  `,
  rowMatch: css`
    background: ${token.colorWarningBg};
  `,
  rowCurrentMatch: css`
    box-shadow: inset 3px 0 0 ${token.colorWarning};
  `,
  labelCell: css`
    display: flex;
    flex: none;
    gap: 4px;
    align-items: center;
    width: var(--trace-label-width);
    padding-inline-end: 8px;
    overflow: hidden;
    border-inline-end: ${token.lineWidth}px solid ${token.colorBorderSecondary};
  `,
  toggle: css`
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    width: 18px;
    height: 18px;
    padding: 0;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
    background: none;
    border: 0;
    border-radius: ${token.borderRadiusSM}px;
    cursor: pointer;
    &:hover {
      color: ${token.colorText};
      background: ${token.colorFillSecondary};
    }
  `,
  togglePlaceholder: css`
    flex: none;
    width: 18px;
  `,
  dot: css`
    flex: none;
    width: 8px;
    height: 8px;
    border-radius: 50%;
  `,
  spanName: css`
    flex: 1;
    min-width: 0;
    padding: 0;
    overflow: hidden;
    color: ${token.colorText};
    font: inherit;
    line-height: inherit;
    white-space: nowrap;
    text-align: start;
    text-overflow: ellipsis;
    background: none;
    border: 0;
    cursor: pointer;
  `,
  spanOperation: css`
    color: ${token.colorTextSecondary};
  `,
  marker: css`
    flex: none;
    font-size: ${token.fontSizeSM}px;
  `,
  markerError: css`
    color: ${token.colorError};
  `,
  markerOrphan: css`
    color: ${token.colorWarning};
  `,
  childCount: css`
    flex: none;
    color: ${token.colorTextQuaternary};
    font-size: ${token.fontSizeSM}px;
    font-variant-numeric: tabular-nums;
  `,
  trackCell: css`
    position: relative;
    flex: 1;
    min-width: 0;
    margin-inline: 8px 72px;
  `,
  bar: css`
    position: absolute;
    top: 9px;
    height: 10px;
    min-width: 2px;
    border-radius: 2px;
  `,
  barError: css`
    outline: 2px solid ${token.colorError};
    outline-offset: 1px;
  `,
  barLabel: css`
    position: absolute;
    top: 0;
    padding-inline: 6px;
    color: ${token.colorTextSecondary};
    font-size: ${token.fontSizeSM}px;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  `,

  // ---------- span 详情 / 服务耗时 ----------
  panelTitle: css`
    margin-bottom: 4px;
    color: ${token.colorText};
    font-weight: 600;
    word-break: break-all;
  `,
  panelSection: css`
    margin: 16px 0 8px;
    color: ${token.colorTextSecondary};
  `,
  kvTable: css`
    width: 100%;
    font-size: ${token.fontSizeSM}px;
    border-collapse: collapse;
    table-layout: fixed;
    td {
      padding: 4px 8px;
      vertical-align: top;
      border-bottom: ${token.lineWidth}px solid ${token.colorBorderSecondary};
    }
  `,
  kvKey: css`
    width: 40%;
    color: ${token.colorTextTertiary};
    word-break: break-all;
  `,
  kvValue: css`
    color: ${token.colorText};
    font-family: ${token.fontFamilyCode};
    font-size: ${token.fontSizeSM}px;
    white-space: pre-wrap;
    word-break: break-all;
  `,
  event: css`
    padding: 8px 0;
    border-bottom: ${token.lineWidth}px solid ${token.colorBorderSecondary};
  `,
  eventHead: css`
    display: flex;
    gap: 8px;
    justify-content: space-between;
    margin-bottom: 4px;
  `,
  eventName: css`
    font-weight: 500;
    word-break: break-all;
  `,
  serviceRow: css`
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 2px 8px;
    align-items: center;
    padding: 6px 0;
  `,
  serviceName: css`
    display: flex;
    gap: 6px;
    align-items: center;
    min-width: 0;
    font-weight: 500;
    span:last-child {
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }
  `,
  serviceValue: css`
    color: ${token.colorTextSecondary};
    font-size: ${token.fontSizeSM}px;
    font-variant-numeric: tabular-nums;
  `,
  serviceTrack: css`
    grid-column: 1 / -1;
    height: 6px;
    background: ${token.colorFillTertiary};
    border-radius: 3px;
  `,
  serviceBar: css`
    height: 100%;
    min-width: 2px;
    border-radius: 3px;
  `,
}));
