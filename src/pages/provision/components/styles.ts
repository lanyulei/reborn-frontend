/** 资源编排各页面的共享样式。颜色与字号全部来自主题 token。 */
import { createStyles } from 'antd-style';

export const useProvisionStyles = createStyles(({ token, css }) => ({
  /** 资源地址、标识、摘要等代码类文本 */
  code: css`
    font-family: ${token.fontFamilyCode};
    font-size: ${token.fontSizeSM}px;
    word-break: break-all;
  `,
  codeBlock: css`
    margin: 0;
    padding: 8px 12px;
    font-family: ${token.fontFamilyCode};
    font-size: ${token.fontSizeSM}px;
    white-space: pre-wrap;
    word-break: break-all;
    background: ${token.colorFillQuaternary};
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadius}px;
  `,
  codeInput: css`
    font-family: ${token.fontFamilyCode};
    font-size: ${token.fontSizeSM}px;
  `,
  /** 名称下面的次要一行 */
  sub: css`
    max-width: 420px;
    overflow: hidden;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  hint: css`
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
  /** 页面顶部的提示条之间的间距 */
  notice: css`
    margin-bottom: 12px;
  `,
  create: css`
    color: ${token.colorSuccess};
  `,
  update: css`
    color: ${token.colorInfo};
  `,
  replace: css`
    color: ${token.colorWarning};
  `,
  delete: css`
    color: ${token.colorError};
  `,
  zero: css`
    color: ${token.colorTextQuaternary};
  `,
  counts: css`
    display: inline-flex;
    gap: 10px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  `,
  /** 属性对比表里变化前 / 变化后的取值 */
  attrValue: css`
    max-width: 380px;
    font-family: ${token.fontFamilyCode};
    font-size: ${token.fontSizeSM}px;
    white-space: pre-wrap;
    word-break: break-all;
  `,
  removed: css`
    color: ${token.colorTextTertiary};
    text-decoration: line-through;
  `,
  /** 表单里一行可增删的条目 */
  row: css`
    display: flex;
    gap: 8px;
    align-items: flex-start;
    margin-bottom: 8px;
  `,
  /** 守卫发现 / 审批记录的一条：条目之间一条分隔线 */
  // 引用关系页签中间的「本栈」
  refSelf: css`
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 4px;
    min-height: 96px;
    padding: ${token.paddingSM}px ${token.padding}px;
    border: 1px solid ${token.colorBorder};
    border-radius: ${token.borderRadius}px;
  `,
  entry: css`
    padding: 8px 0;
    &:not(:last-child) {
      border-bottom: 1px solid ${token.colorSplit};
    }
  `,
  itemCard: css`
    margin-bottom: 12px;
    padding: 12px 12px 0;
    border: 1px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadius}px;
  `,
}));
