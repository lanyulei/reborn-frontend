/** 日志行（列表、原始文本、展开的字段、上下文抽屉共用）的样式。颜色与字号全部来自主题 token。 */
import { createStyles } from 'antd-style';
import { toneColor } from '../style';

/** 列表视图里折叠行的高度（窗口化列表的估计行高） */
export const ROW_HEIGHT = 30;

export const useRowStyles = createStyles(({ token, css }) => ({
  row: css`
    border-bottom: ${token.lineWidth}px solid ${token.colorSplit};
  `,
  rowOpen: css`
    background: ${token.colorFillQuaternary};
  `,
  /** 上下文里的锚点行 */
  rowAnchor: css`
    background: ${token.colorPrimaryBg};
  `,
  line: css`
    display: flex;
    gap: ${token.marginSM}px;
    align-items: center;
    min-height: ${ROW_HEIGHT - 1}px;
    padding-inline-end: ${token.paddingSM}px;
    font-family: ${token.fontFamilyCode};
    font-size: ${token.fontSizeSM}px;
    line-height: ${token.lineHeightSM};
    cursor: pointer;
    &:hover {
      background: ${token.colorFillTertiary};
    }
    &:focus-visible {
      outline: ${token.lineWidthFocus}px solid ${token.colorPrimaryBorder};
      outline-offset: -${token.lineWidthFocus}px;
    }
  `,
  /** 原始文本视图：正文换行，各列顶对齐 */
  lineRaw: css`
    align-items: flex-start;
    padding-block: ${token.paddingXXS}px;
  `,
  /** 不可点击的行（上下文抽屉） */
  lineStatic: css`
    cursor: default;
  `,
  /** 行首的级别色条 */
  bar: css`
    flex: none;
    align-self: stretch;
    width: 3px;
  `,
  caret: css`
    flex: none;
    color: ${token.colorTextQuaternary};
    font-size: ${token.fontSizeSM - 2}px;
    transition: transform ${token.motionDurationFast};
  `,
  caretOpen: css`
    transform: rotate(90deg);
  `,
  time: css`
    flex: none;
    color: ${token.colorTextSecondary};
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  `,
  level: css`
    flex: none;
    width: 56px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  /** 额外的列 */
  cell: css`
    flex: none;
    width: 160px;
    overflow: hidden;
    color: ${token.colorTextSecondary};
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  message: css`
    flex: 1;
    min-width: 240px;
    overflow: hidden;
    color: ${token.colorText};
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  messageRaw: css`
    flex: 1;
    min-width: 0;
    color: ${token.colorText};
    white-space: pre-wrap;
    word-break: break-all;
  `,
  /** 原始文本视图里折叠的长正文：至多显示 4 行 */
  clamp: css`
    display: -webkit-box;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 4;
  `,
  mark: css`
    padding: 0;
    color: inherit;
    background: ${token.colorWarningBg};
    border-radius: 2px;
    outline: ${token.lineWidth}px solid ${token.colorWarningBorder};
  `,
  toneError: css`
    color: ${toneColor(token, 'error')};
  `,
  toneWarn: css`
    color: ${toneColor(token, 'warn')};
  `,
  toneInfo: css`
    color: ${toneColor(token, 'info')};
  `,
  toneDebug: css`
    color: ${toneColor(token, 'debug')};
  `,
  toneOther: css`
    color: ${token.colorTextTertiary};
  `,
  barError: css`
    background: ${toneColor(token, 'error')};
  `,
  barWarn: css`
    background: ${toneColor(token, 'warn')};
  `,
  barInfo: css`
    background: ${toneColor(token, 'info')};
  `,
  barDebug: css`
    background: ${toneColor(token, 'debug')};
  `,
  barOther: css`
    background: ${toneColor(token, 'other')};
  `,

  /** 展开后的详情 */
  detail: css`
    padding: ${token.paddingXS}px ${token.paddingSM}px ${token.paddingSM}px
      ${token.paddingLG}px;
    border-top: ${token.lineWidth}px dashed ${token.colorSplit};
  `,
  detailActions: css`
    display: flex;
    flex-wrap: wrap;
    gap: ${token.marginXS}px;
    margin-bottom: ${token.marginXS}px;
  `,
  detailLink: css`
    align-self: center;
    font-size: ${token.fontSizeSM}px;
  `,
  detailMessage: css`
    margin: 0 0 ${token.marginXS}px;
    padding: ${token.paddingXS}px ${token.paddingSM}px;
    overflow: auto;
    max-height: 360px;
    color: ${token.colorText};
    font-family: ${token.fontFamilyCode};
    font-size: ${token.fontSizeSM}px;
    line-height: ${token.lineHeightSM};
    white-space: pre-wrap;
    word-break: break-all;
    background: ${token.colorBgContainer};
    border: ${token.lineWidth}px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadiusSM}px;
  `,
  field: css`
    display: flex;
    gap: ${token.marginSM}px;
    align-items: flex-start;
    padding: 2px 0;
    font-family: ${token.fontFamilyCode};
    font-size: ${token.fontSizeSM}px;
    line-height: ${token.lineHeightSM};
    &:hover .log-field-actions {
      visibility: visible;
    }
  `,
  fieldKey: css`
    flex: none;
    width: 220px;
    overflow: hidden;
    color: ${token.colorTextTertiary};
    text-overflow: ellipsis;
    word-break: break-all;
  `,
  fieldStd: css`
    margin-inline-start: ${token.marginXXS}px;
    color: ${token.colorPrimary};
    font-family: ${token.fontFamily};
  `,
  fieldValue: css`
    flex: 1;
    min-width: 0;
    max-height: 120px;
    overflow: auto;
    color: ${token.colorText};
    white-space: pre-wrap;
    word-break: break-all;
  `,
  fieldActions: css`
    display: flex;
    flex: none;
    gap: 2px;
    visibility: hidden;
  `,
  fold: css`
    margin-bottom: ${token.marginXS}px;
    font-size: ${token.fontSizeSM}px;
  `,
}));

export type RowStyles = ReturnType<typeof useRowStyles>['styles'];
