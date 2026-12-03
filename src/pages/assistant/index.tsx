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
      // 第一个子节点即下方 panel：贴边后不再需要圆角
      '> div:first-child': {
        borderRadius: 0,
      },
    },
  },
  // 定高 flex 列容器：ChatPanel 自身 flex 填满父级；高度由 inline style 按页脚实测动态给出
  panel: {
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    backgroundColor: token.colorBgContainer,
    border: `${token.lineWidth}px solid color-mix(in srgb, ${token.colorBorder} 25%, ${token.colorBorderSecondary})`,
    borderRadius: token.borderRadiusLG,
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
