import { PageContainer } from '@ant-design/pro-components';
import { createStyles } from 'antd-style';
import type React from 'react';
import ChatPanel from '@/components/ChatPanel';
import { useLayoutFooterHeight } from '@/components/Footer/useLayoutFooterHeight';

/** ProLayout 顶栏高度 */
const HEADER_HEIGHT = 56;

const useStyles = createStyles(({ token }) => ({
  // 整页去留白：空页头不占高，内容区四边贴边，面板填满视口剩余高度
  page: {
    '.ant-page-header-no-children': {
      height: 0,
    },
    '.ant-pro-page-container-children-container': {
      paddingBlock: 0,
      paddingInline: 0,
    },
  },
  // 定高 flex 列容器：ChatPanel 自身 flex 填满父级；高度由 inline style 按页脚实测动态给出。
  // 与其他页面同一套结构：会话侧栏不铺底、不画边线，直接落在页面底上（同布局侧栏）；
  // 对话区是一张内容卡片，边框、圆角、投影与全局的内容卡片一致（见 global.less）。
  // ChatPanel 的根是 layout，其下依次是会话侧栏与对话区（顶栏弹窗里用的是另一套外观，见 GlobalChat）
  panel: {
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    '> div > div:first-child': {
      background: 'transparent',
      borderInlineEnd: 0,
    },
    '> div > div:last-child': {
      marginBlock: `${token.marginXS}px 0`,
      marginInline: `${token.marginSM}px ${token.marginLG}px`,
      border: `${token.lineWidth}px solid color-mix(in srgb, ${token.colorBorder} 25%, ${token.colorBorderSecondary})`,
      borderRadius: token.borderRadiusLG,
      boxShadow: `0 2px 10px -4px color-mix(in srgb, ${token.colorPrimary} 14%, transparent)`,
    },
  },
}));

/** 智能助手整页：与顶栏弹窗复用同一 ChatPanel，内容一致 */
const AssistantPage: React.FC = () => {
  const { styles } = useStyles();
  const footerHeight = useLayoutFooterHeight();
  return (
    <PageContainer title={false} className={styles.page}>
      <div
        className={styles.panel}
        style={{ height: `calc(100vh - ${HEADER_HEIGHT + footerHeight}px)` }}
      >
        <ChatPanel />
      </div>
    </PageContainer>
  );
};

export default AssistantPage;
