/** 流程实例详情页的样式 */
import { createStyles } from 'antd-style';

export const useStyles = createStyles(({ token, css }) => ({
  /** 整页容器：给底部固定的操作栏让出位置 */
  page: css`
    margin-bottom: 64px;
  `,
  headTitle: css`
    margin: 0 !important;
    font-size: ${token.fontSizeHeading4}px !important;
    word-break: break-word;
  `,
  headMeta: css`
    margin-top: 16px;
  `,
  canvas: css`
    max-height: 70vh;
    overflow: auto;
    border-radius: ${token.borderRadiusLG}px;
  `,
  comment: css`
    margin-top: 4px;
    padding: 6px 10px;
    color: ${token.colorTextSecondary};
    white-space: pre-wrap;
    word-break: break-word;
    background: ${token.colorFillQuaternary};
    border-radius: ${token.borderRadius}px;
  `,
  time: css`
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
  nav: css`
    margin-bottom: 12px;
  `,
  waitError: css`
    color: ${token.colorTextSecondary};
    font-size: ${token.fontSizeSM}px;
    word-break: break-word;
  `,
  pageActions: css`
    width: 100%;
    min-height: 64px;
    padding-block: 8px;
  `,
  /** 时间线：去掉末项多余的下边距 */
  timeline: css`
    margin-top: 4px;
    .ant-timeline-item:last-child {
      padding-bottom: 0;
    }
  `,
  sideTimeline: css`
    margin-top: 16px;
    .ant-timeline-item:last-child {
      padding-bottom: 0;
    }
  `,
}));
