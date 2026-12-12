/** 链路检索页（检索视图）的样式；详情视图的在 ./detail/style。颜色、字号全部来自主题 token，深浅两种主题共用。 */
import { createStyles } from 'antd-style';

export const useTraceStyles = createStyles(({ token, css }) => ({
  // ---------- 查询栏 ----------
  queryBar: css`
    display: flex;
    flex-wrap: wrap;
    gap: 12px 16px;
    align-items: flex-end;
  `,
  field: css`
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  `,
  fieldLabel: css`
    color: ${token.colorTextSecondary};
    font-size: ${token.fontSizeSM}px;
    line-height: ${token.lineHeightSM};
  `,
  hint: css`
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
    line-height: ${token.lineHeightSM};
  `,
  openById: css`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
    margin-top: 12px;
    padding-top: 12px;
    border-top: ${token.lineWidth}px solid ${token.colorBorderSecondary};
  `,

  // ---------- 结果列表 ----------
  resultMeta: css`
    display: flex;
    flex-wrap: wrap;
    gap: 4px 16px;
    margin-bottom: 8px;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
  clickableRow: css`
    cursor: pointer;
  `,
  rootName: css`
    display: block;
    max-width: 420px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  rootOperation: css`
    color: ${token.colorTextSecondary};
  `,
  durationCell: css`
    display: flex;
    gap: 8px;
    align-items: center;
    min-width: 160px;
    font-variant-numeric: tabular-nums;
  `,
  durationTrack: css`
    flex: 1;
    height: 6px;
    min-width: 60px;
    background: ${token.colorFillTertiary};
    border-radius: 3px;
  `,
  durationBar: css`
    height: 100%;
    min-width: 2px;
    background: ${token.colorPrimary};
    border-radius: 3px;
  `,
  errorText: css`
    color: ${token.colorError};
  `,
  mono: css`
    font-family: ${token.fontFamilyCode};
    font-size: ${token.fontSizeSM}px;
    word-break: break-all;
  `,
}));
