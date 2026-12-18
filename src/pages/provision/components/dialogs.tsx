/** 资源编排页面共用的弹窗：带意见的审批 / 驳回（放行销毁时加一道栈名确认），一次性令牌。 */
import {
  ModalForm,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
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
  /** 放行销毁的闸门：给了栈名称就要求原样输入一遍才能提交（含销毁或替换的计划、销毁许可的批准） */
  confirmName?: string;
  /** 不要意见框：只做「原样输入栈名称」的确认（迁出平台） */
  hideComment?: boolean;
  onClose: () => void;
  /** 抛错 = 失败（请求层已提示），弹窗保留 */
  onSubmit: (comment: string, confirmName: string) => Promise<unknown>;
}> = ({
  title,
  description,
  label,
  required,
  danger,
  max = PROVISION_LIMITS.commentMax,
  confirmName,
  hideComment,
  onClose,
  onSubmit,
}) => {
  const rules = useFormRules();
  const t = useT();
  const confirmLabel = t('pages.provision.common.confirmName', {
    name: confirmName ?? '',
  });
  return (
    <ModalForm<{ comment?: string; confirmName?: string }>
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
          await onSubmit(
            values.comment?.trim() ?? '',
            values.confirmName?.trim() ?? '',
          );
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
      {!hideComment && (
        <ProFormTextArea
          name="comment"
          label={label}
          fieldProps={{ autoSize: { minRows: 3, maxRows: 6 }, maxLength: max }}
          rules={[...(required ? [rules.required(label)] : []), rules.max(max)]}
        />
      )}
      {confirmName && (
        <ProFormText
          name="confirmName"
          label={confirmLabel}
          tooltip={t('pages.provision.common.confirmName.tip')}
          fieldProps={{ autoComplete: 'off' }}
          rules={[
            rules.required(confirmLabel),
            {
              validator: async (_, value?: string) => {
                if (!value || value === confirmName) return;
                throw new Error(
                  t('pages.provision.common.confirmName.mismatch'),
                );
              },
            },
          ]}
        />
      )}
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
