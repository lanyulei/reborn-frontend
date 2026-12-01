import { CopyOutlined, EditOutlined } from '@ant-design/icons';
import { App, Button, Space, Tooltip } from 'antd';
import type React from 'react';
import { useT } from '@/utils/i18n';
import { useStyles } from './style';

/** 消息下方的操作：复制；用户消息另可「重新编辑」（把原文填回输入框） */
const MessageActions: React.FC<{
  text: string;
  onEdit?: (text: string) => void;
}> = ({ text, onEdit }) => {
  const { styles } = useStyles();
  const t = useT();
  const { message } = App.useApp();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      message.success(t('common.action.copied'));
    } catch {
      message.error(t('component.chat.copyFailed'));
    }
  };
  return (
    <Space size={2} className={styles.messageActions}>
      <Tooltip title={t('common.action.copy')}>
        <Button
          type="text"
          size="small"
          icon={<CopyOutlined />}
          aria-label={t('common.action.copy')}
          onClick={() => void copy()}
        />
      </Tooltip>
      {onEdit && (
        <Tooltip title={t('component.chat.reedit')}>
          <Button
            type="text"
            size="small"
            icon={<EditOutlined />}
            aria-label={t('component.chat.reedit')}
            onClick={() => onEdit(text)}
          />
        </Tooltip>
      )}
    </Space>
  );
};

export default MessageActions;
