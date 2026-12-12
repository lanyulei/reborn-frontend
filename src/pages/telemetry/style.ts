/** 日志与链路追踪配置类页面的共享样式。颜色与字号全部来自主题 token。 */
import { createStyles } from 'antd-style';

export const useTelemetryStyles = createStyles(({ token, css }) => ({
  /** 辅助说明文字 */
  hint: css`
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
    line-height: ${token.lineHeightSM};
  `,
  /** 行内等宽文本（字段名、占位符、正则） */
  code: css`
    padding: 0 4px;
    font-family: ${token.fontFamilyCode};
    font-size: ${token.fontSizeSM}px;
    background: ${token.colorFillTertiary};
    border-radius: ${token.borderRadiusSM}px;
    word-break: break-all;
  `,
  /** 页面顶部的规则说明 */
  intro: css`
    margin-bottom: 16px;
    ul {
      margin: 0;
      padding-inline-start: 18px;
    }
  `,
  /** 表格单元格里最多一行、超出省略（配合 title 看全文） */
  clamp: css`
    max-width: 320px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  /** 条件的标签组：一组条件一行 */
  condRow: css`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    align-items: center;
    & + & {
      margin-top: 4px;
    }
  `,
  condField: css`
    color: ${token.colorTextSecondary};
  `,
  /** 表单里并排的小块（预设选择、试算工具栏） */
  toolbar: css`
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
    margin-bottom: 12px;
  `,
  /** 只读的预览文本（脱敏样例结果） */
  preview: css`
    margin: 0;
    padding: ${token.paddingXS}px ${token.paddingSM}px;
    overflow: auto;
    max-height: 200px;
    font-family: ${token.fontFamilyCode};
    font-size: ${token.fontSizeSM}px;
    white-space: pre-wrap;
    word-break: break-all;
    background: ${token.colorFillQuaternary};
    border: ${token.lineWidth}px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadiusSM}px;
  `,
}));
