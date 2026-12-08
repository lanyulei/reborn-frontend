import { createStyles } from 'antd-style';

/** 采集源页的抽屉（运行记录、同步冲突）共用样式 */
export const useSyncStyles = createStyles(({ css }) => ({
  /** 抽屉里的表格工具栏：贴着抽屉顶部，不再留上内边距，只在下方与表格隔开 16px */
  drawerTable: css`
    .ant-pro-table-list-toolbar-container {
      padding-block: 0 16px;
    }
  `,
}));
