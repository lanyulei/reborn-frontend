/** 成本管理各页面的共享样式。颜色与字号全部来自主题 token。 */
import { createStyles } from 'antd-style';

export const useCostStyles = createStyles(({ token, css }) => ({
  /** 页面顶部的工具条：月份、币种、筛选项 */
  toolbar: css`
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    align-items: center;
    margin-bottom: 16px;
  `,
  /** 页面顶部的提示（数据范围、拉取失败、正在应用规则） */
  notice: css`
    margin-bottom: 16px;
    ul {
      margin: 0;
      padding-inline-start: 18px;
    }
  `,
  /** 辅助说明文字 */
  hint: css`
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
  /** 金额：等宽数字、右对齐的列里用 */
  amount: css`
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  `,
  up: css`
    color: ${token.colorError};
  `,
  down: css`
    color: ${token.colorSuccess};
  `,
  /** 名称下面的次要一行（资源标识、备注） */
  sub: css`
    max-width: 360px;
    overflow: hidden;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  /** 行内等宽文本（资源标识、列名） */
  code: css`
    font-family: ${token.fontFamilyCode};
    font-size: ${token.fontSizeSM}px;
  `,
  /** 条件的标签组 */
  condRow: css`
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    align-items: center;
    & + & {
      margin-top: 4px;
    }
  `,
  condLabel: css`
    color: ${token.colorTextSecondary};
  `,
  /** 条件编辑器的一行 */
  editRow: css`
    display: flex;
    gap: 8px;
    align-items: flex-start;
    margin-bottom: 8px;
  `,
  editField: css`
    flex: none;
    width: 170px;
  `,
  editKey: css`
    flex: none;
    width: 130px;
  `,
  editOp: css`
    flex: none;
    width: 130px;
  `,
  editValues: css`
    flex: 1;
    min-width: 0;
  `,
  /** 抽屉 / 弹窗里的统计项：一行几格 */
  facts: css`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 12px 24px;
    margin-block: 12px;
  `,
  factLabel: css`
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
  factValue: css`
    color: ${token.colorText};
    font-variant-numeric: tabular-nums;
  `,
}));
