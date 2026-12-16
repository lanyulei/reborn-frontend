/** 资源编排页面共用的弹窗：带意见的审批 / 驳回，一次性令牌。 */
import { ModalForm, ProFormTextArea } from '@ant-design/pro-components';
import { Alert, Modal, Typography } from 'antd';
import type React from 'react';
import { useFormRules, useT } from '@/utils/i18n';
import { PROVISION_LIMITS } from './meta';
import { useProvisionStyles } from './styles';

/** 填一段意见（或说明）再提交的弹窗：审批、驳回、采纳 / 丢弃未采纳的状态 */
export const CommentModal: React.FC<{
  title: React.ReactNode;
  /** 标题下的说明 */
  description?: React.ReactNode;
  label: string;
  required?: boolean;
  danger?: boolean;
  max?: number;
  onClose: () => void;
  /** 抛错 = 失败（请求层已提示），弹窗保留 */
  onSubmit: (comment: string) => Promise<unknown>;
}> = ({
  title,
  description,
  label,
  required,
  danger,
  max = PROVISION_LIMITS.commentMax,
  onClose,
  onSubmit,
}) => {
  const rules = useFormRules();
  return (
    <ModalForm<{ comment?: string }>
      title={title}
      width={520}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      modalProps={{ destroyOnHidden: true }}
      submitter={{ submitButtonProps: { danger } }}
      onFinish={async (values) => {
        try {
          await onSubmit(values.comment?.trim() ?? '');
          return true;
        } catch {
          return false;
        }
      }}
    >
      {description && (
        <Typography.Paragraph type="secondary">
          {description}
        </Typography.Paragraph>
      )}
      <ProFormTextArea
        name="comment"
        label={label}
        fieldProps={{ autoSize: { minRows: 3, maxRows: 6 }, maxLength: max }}
        rules={[...(required ? [rules.required(label)] : []), rules.max(max)]}
      />
    </ModalForm>
  );
};

/**
 * 一次性令牌弹窗：明文只展示这一次，关闭后任何接口都取不回。
 * 与作业中心的同名弹窗形态相同；那一份绑着作业中心的样式与文案，页面目录之间不互相引用，所以各留一份。
 */
export const TokenModal: React.FC<{
  title: React.ReactNode;
  token: string;
  description?: React.ReactNode;
  onClose: () => void;
  children?: React.ReactNode;
}> = ({ title, token, description, onClose, children }) => {
  const t = useT();
  const { styles } = useProvisionStyles();
  return (
    <Modal
      open
      width={640}
      title={title}
      okText={t('pages.provision.runner.token.ok')}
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
        title={t('pages.provision.runner.token.warning')}
        description={description}
        style={{ marginBottom: 16 }}
      />
      <div className={styles.hint}>
        {t('pages.provision.runner.token.label')}
      </div>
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
