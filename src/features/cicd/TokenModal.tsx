/**
 * 一次性令牌弹窗（执行节点接入令牌、流水线调用令牌共用）：令牌明文仅此一次展示，关闭后任何接口都不可再取。
 */
import { Alert, Modal, Typography } from 'antd';
import type React from 'react';
import { useT } from '@/utils/i18n';
import { useCicdStyles } from './styles';

export const TokenModal: React.FC<{
  title: React.ReactNode;
  token: string;
  label: React.ReactNode;
  description?: React.ReactNode;
  onClose: () => void;
  children?: React.ReactNode;
}> = ({ title, token, label, description, onClose, children }) => {
  const t = useT();
  const { styles } = useCicdStyles();
  return (
    <Modal
      open
      width={640}
      title={title}
      okText={t('pages.cicd.token.ok')}
      onOk={onClose}
      onCancel={onClose}
      cancelButtonProps={{ style: { display: 'none' } }}
      closable={false}
      keyboard={false}
      mask={{ closable: false }}
    >
      <Alert
        type="warning"
        showIcon
        title={t('pages.cicd.token.warning')}
        description={description}
        style={{ marginBottom: 16 }}
      />
      <div className={styles.secondary}>{label}</div>
      <Typography.Paragraph
        className={styles.codeBlock}
        copyable={{ text: token }}
      >
        {token}
      </Typography.Paragraph>
      {children}
    </Modal>
  );
};
