import {
  CopyOutlined,
  DislikeFilled,
  DislikeOutlined,
  EditOutlined,
  ExportOutlined,
  LikeFilled,
  LikeOutlined,
} from '@ant-design/icons';
import { App, Button, Space, Tooltip } from 'antd';
import type React from 'react';
import { useT } from '@/utils/i18n';
import { useStyles } from './style';

/** 消息下方的操作：复制；用户消息另可「重新编辑」（把原文填回输入框）；助手消息可评价（有帮助 / 没帮助）、导出为评测用例 */
const MessageActions: React.FC<{
  text: string;
  onEdit?: (text: string) => void;
  /** 已提交的评价 */
  feedback?: 1 | -1;
  onFeedback?: (score: 1 | -1) => void;
  /** 把这一轮（提问 + 工具调用）导出为评测用例 */
  onExport?: () => void;
}> = ({ text, onEdit, feedback, onFeedback, onExport }) => {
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
      {onFeedback && (
        <>
          <Tooltip title={t('component.chat.feedback.up')}>
            <Button
              type="text"
              size="small"
              icon={feedback === 1 ? <LikeFilled /> : <LikeOutlined />}
              aria-label={t('component.chat.feedback.up')}
              onClick={() => onFeedback(1)}
            />
          </Tooltip>
          <Tooltip title={t('component.chat.feedback.down')}>
            <Button
              type="text"
              size="small"
              icon={feedback === -1 ? <DislikeFilled /> : <DislikeOutlined />}
              aria-label={t('component.chat.feedback.down')}
              onClick={() => onFeedback(-1)}
            />
          </Tooltip>
        </>
      )}
      {onExport && (
        <Tooltip title={t('component.chat.exportEval')}>
          <Button
            type="text"
            size="small"
            icon={<ExportOutlined />}
            aria-label={t('component.chat.exportEval')}
            onClick={onExport}
          />
        </Tooltip>
      )}
    </Space>
  );
};

export default MessageActions;
