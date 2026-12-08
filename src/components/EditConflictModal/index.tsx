/**
 * 保存冲突对话框：整份保存的内容在编辑期间被别人改过（后端按编辑基线校验返回 409）时，让用户选
 * 「加载最新」（放弃本地修改）还是「覆盖保存」（不带基线再存一次，先二次确认）。
 */
import { App, Button, Flex, Modal } from 'antd';
import type React from 'react';
import { useState } from 'react';
import { useT } from '@/utils/i18n';

export const EditConflictModal: React.FC<{
  open: boolean;
  /** 关闭对话框（取消、或任一处理完成之后） */
  onClose: () => void;
  /** 加载最新内容并丢弃本地修改；返回 false 表示没加载成功，对话框保留 */
  onReload: () => Promise<boolean>;
  /** 不带编辑基线再保存一次；失败的提示由调用方给出 */
  onOverwrite: () => Promise<unknown>;
}> = ({ open, onClose, onReload, onOverwrite }) => {
  const t = useT();
  const { modal } = App.useApp();
  const [reloading, setReloading] = useState(false);

  const reload = async () => {
    setReloading(true);
    try {
      if (await onReload()) onClose();
    } catch {
      // 失败提示由请求层给出，留在对话框里
    } finally {
      setReloading(false);
    }
  };

  const overwrite = () =>
    modal.confirm({
      title: t('common.conflict.overwrite.title'),
      content: t('common.conflict.overwrite.content'),
      okText: t('common.conflict.overwrite'),
      okButtonProps: { danger: true },
      onOk: () => {
        onClose();
        // 不等保存结束：结果（成功 / 再次冲突 / 失败）由调用方的保存流程自己提示
        void onOverwrite().catch(() => undefined);
      },
    });

  return (
    <Modal
      title={t('common.conflict.title')}
      open={open}
      closable={!reloading}
      mask={{ closable: false }}
      onCancel={onClose}
      footer={
        <Flex justify="flex-end" gap={8} wrap>
          <Button disabled={reloading} onClick={onClose}>
            {t('common.action.cancel')}
          </Button>
          <Button loading={reloading} onClick={() => void reload()}>
            {t('common.conflict.reload')}
          </Button>
          <Button
            type="primary"
            danger
            disabled={reloading}
            onClick={overwrite}
          >
            {t('common.conflict.overwrite')}
          </Button>
        </Flex>
      }
    >
      {t('common.conflict.content')}
    </Modal>
  );
};
