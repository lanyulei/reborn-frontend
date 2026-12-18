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
  /** 变量表单里一个分组的标题 */
  groupTitle: css`
    margin: 4px 0 12px;
    padding-bottom: 4px;
    color: ${token.colorTextSecondary};
    border-bottom: 1px dashed ${token.colorSplit};
  `,
  /** 页面顶部的提示条之间的间距 */
  notice: css`
    margin-bottom: 12px;
  `,
  /** 详情页标题行下面的提示条区域：没有提示条时就是标题与概要之间的间距 */
  notices: css`
    margin-top: 16px;
  `,
  /**
   * 详情页页签里的表格（配合 size="small"）：筛选栏不要内边距，和下面一行留 12px；
   * 工具栏紧贴页签栏，只和下面的表格留 12px，与其它页签的按钮行一致。
   */
  tabTable: css`
    .ant-pro-query-filter.ant-pro-query-filter {
      padding: 0;
    }
    .ant-pro-table-search.ant-pro-table-search-ghost.ant-pro-table-search-query-filter.ant-pro-table-search {
      margin-block-end: 12px;
    }
    .ant-pro-table-list-toolbar-container.ant-pro-table-list-toolbar-container {
      padding-block: 0 12px;
    }
  `,
  /** 一条提示条里并列的几项 */
  noticeList: css`
    margin: 0;
    padding-inline-start: 18px;
    list-style: disc;
    li + li {
      margin-top: 4px;
    }
  `,
  /** 表格里过长的一段正文：单行截断，颜色跟随正文 */
  clip: css`
    max-width: 420px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  /** 连通性检查结果里的一组凭据 */
  verifyItem: css`
    margin-top: 12px;
  `,
  verifyLabel: css`
    margin-inline-end: 8px;
  `,
  verifyMessage: css`
    margin-top: 4px;
    color: ${token.colorTextSecondary};
    font-size: ${token.fontSizeSM}px;
    word-break: break-word;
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
