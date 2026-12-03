import { RobotOutlined } from '@ant-design/icons';
import { useAccess } from '@umijs/max';
import { Button, Modal, Tooltip } from 'antd';
import { createStyles } from 'antd-style';
import React, { useEffect, useState } from 'react';
import ChatPanel from '@/components/ChatPanel';
import type { ChatContext } from '@/services/assistant/typings';
import { useT } from '@/utils/i18n';
import useHeaderActionStyles from '../RightContent/style';
import { onAskAssistant } from './ask';

const useStyles = createStyles(({ token }) => ({
  // 仅弹窗内：聊天面板四周已有弹窗留白，会话侧栏做成独立圆角块（整页里侧栏贴边、只画右边线）
  body: {
    '> div > div:first-child': {
      border: 0,
      borderRadius: token.borderRadiusLG,
    },
  },
}));

/**
 * 全局智能助手：顶栏操作区按钮（语言切换左侧）+ 全屏弹窗。
 * 点遮罩不关闭（mask.closable=false），按 ESC 或右上角 X 关闭；
 * 关闭再打开保留会话（不销毁内容）。
 */
const GlobalChat: React.FC = () => {
  const [open, setOpen] = useState(false);
  const t = useT();
  const { styles } = useStyles();
  const { styles: headerStyles } = useHeaderActionStyles();
  const access = useAccess();
  // 其他页面交来的问题（askAssistant）：打开弹窗并填进输入框；seq 让同一问题可以重复交来
  const [draft, setDraft] = useState<{
    text: string;
    seq: number;
    context?: ChatContext;
  }>();
  useEffect(
    () =>
      onAskAssistant(({ text, context }) => {
        setDraft((prev) => ({ text, context, seq: (prev?.seq ?? 0) + 1 }));
        setOpen(true);
      }),
    [],
  );

  // 入口按菜单权限码 assistant 控制（超管直通）；接口侧另有授权中间件兜底。
  if (!access.canAssistant) return null;

  return (
    <>
      <Tooltip title={t('component.chat.title')}>
        <Button
          type="text"
          className={headerStyles.action}
          aria-label={t('component.chat.title')}
          onClick={() => {
            setOpen(true);
          }}
        >
          <RobotOutlined />
        </Button>
      </Tooltip>

      {/* 全屏弹窗：铺满视口、去圆角；内容区为定高 flex 列，ChatPanel 自身填满 */}
      <Modal
        title={t('component.chat.title')}
        open={open}
        onCancel={() => {
          setOpen(false);
        }}
        width="100vw"
        style={{ top: 0, maxWidth: '100vw', margin: 0, paddingBottom: 0 }}
        footer={null}
        mask={{ closable: false }}
        classNames={{ body: styles.body }}
        styles={{
          container: {
            height: '100vh',
            borderRadius: 0,
            display: 'flex',
            flexDirection: 'column',
          },
          header: { flex: 'none' },
          body: {
            flex: 1,
            minHeight: 0,
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
          },
        }}
      >
        <ChatPanel draft={draft} visible={open} />
      </Modal>
    </>
  );
};

export default GlobalChat;
