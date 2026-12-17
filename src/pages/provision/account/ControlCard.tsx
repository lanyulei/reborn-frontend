/**
 * 全局开关：暂停派发（已批准的计划也不再开始执行，执行中的不受影响）、声明数据恢复与恢复后的一致性检查，
 * 以及执行节点概况。
 * 声明恢复是在数据库做过恢复之后用的：全部未执行的计划作废，每个栈核对通过之前只允许只读核对；
 * 一致性检查给这些待核对的栈各提交一次只读核对，不必逐个栈去点。
 */
import { ModalForm, ProFormText } from '@ant-design/pro-components';
import { App, Card, Descriptions, Flex, Tag, Typography, theme } from 'antd';
import type React from 'react';
import { useState } from 'react';
import { HintIcon } from '@/components/HintIcon';
import {
  declareProvisionRecovery,
  PROVISION_RECOVER_CONFIRM,
  pauseProvision,
  resumeProvision,
  submitProvisionRecoveryChecks,
} from '@/services/provision/control';
import type {
  ProvisionControl,
  ProvisionRunnerSummary,
} from '@/services/provision/typings';
import { usePermissions } from '@/services/system/permissions';
import { formatTime } from '@/utils/format';
import { useFormRules, useT } from '@/utils/i18n';
import { CommentModal } from '../components/dialogs';
import { useUserText } from '../components/hooks';
import { PROVISION_LIMITS } from '../components/meta';

export const ControlCard: React.FC<{
  control?: ProvisionControl;
  runners?: ProvisionRunnerSummary;
  onChanged: () => void;
}> = ({ control, runners, onChanged }) => {
  const t = useT();
  const { message, modal } = App.useApp();
  const has = usePermissions();
  const rules = useFormRules();
  const userText = useUserText();
  const { token } = theme.useToken();
  const [dialog, setDialog] = useState<'pause' | 'recover'>();
  if (!control) return null;
  const epoch = control.recoveryEpoch ?? 0;

  const resume = () =>
    modal.confirm({
      title: t('pages.provision.control.resume.title'),
      content: t('pages.provision.control.resume.description'),
      onOk: async () => {
        try {
          await resumeProvision();
          message.success(t('common.msg.updated'));
          onChanged();
        } catch {
          // 失败由请求层提示
        }
      },
    });

  /** 给全部待核对的栈各提交一次只读核对（数据库恢复之后用） */
  const recoveryChecks = () =>
    modal.confirm({
      title: t('pages.provision.control.recoveryChecks.title'),
      content: t('pages.provision.control.recoveryChecks.description'),
      onOk: async () => {
        try {
          const { submitted = 0, skipped = 0 } =
            await submitProvisionRecoveryChecks();
          message.success(
            t('pages.provision.control.recoveryChecks.done', {
              submitted,
              skipped,
            }),
          );
          onChanged();
        } catch {
          // 失败由请求层提示
        }
      },
    });

  return (
    <Card
      variant="outlined"
      size="small"
      style={{ marginBottom: 16 }}
      styles={{ header: { padding: '16px 24px' } }}
      title={
        <Flex align="center" gap={8}>
          {t('pages.provision.control.title')}
          <HintIcon>{t('pages.provision.control.hint')}</HintIcon>
        </Flex>
      }
      extra={
        <Flex gap={16}>
          {has('provision.account.pause') &&
            (control.paused ? (
              <a onClick={resume}>
                {t('pages.provision.control.action.resume')}
              </a>
            ) : (
              // 危险操作链接：与表格操作列同款的主题危险色（ConfirmLink 一致）
              <a
                onClick={() => setDialog('pause')}
                style={{ color: token.colorError }}
              >
                {t('pages.provision.control.action.pause')}
              </a>
            ))}
          {has('provision.account.recover') && (
            <a onClick={recoveryChecks}>
              {t('pages.provision.control.action.recoveryChecks')}
            </a>
          )}
          {has('provision.account.recover') && (
            <a
              onClick={() => setDialog('recover')}
              style={{ color: token.colorError }}
            >
              {t('pages.provision.control.action.recover')}
            </a>
          )}
        </Flex>
      }
    >
      <Descriptions
        size="small"
        column={3}
        items={[
          {
            key: 'state',
            label: t('pages.provision.control.dispatch'),
            children: control.paused ? (
              <Tag color="error">{t('pages.provision.control.paused')}</Tag>
            ) : (
              <Tag color="success">{t('pages.provision.control.running')}</Tag>
            ),
          },
          ...(control.paused
            ? [
                {
                  key: 'reason',
                  label: t('pages.provision.control.pauseReason'),
                  children: control.pauseReason || t('common.empty'),
                },
                {
                  key: 'user',
                  label: t('pages.provision.control.pauseBy'),
                  children: `${userText(control.pauseUser)} ${formatTime(control.pauseTime)}`,
                },
              ]
            : []),
          {
            key: 'epoch',
            label: t('pages.provision.control.epoch'),
            children:
              epoch > 0
                ? t('pages.provision.control.epoch.value', {
                    n: epoch,
                    user: userText(control.recoveryUser),
                    time: formatTime(control.recoveryTime),
                  })
                : t('pages.provision.control.epoch.none'),
          },
          {
            key: 'runners',
            label: t('pages.provision.control.runners'),
            children: !runners
              ? t('common.empty')
              : runners.registered
                ? t('pages.provision.control.runners.value', {
                    registered: runners.registered,
                    online: runners.online ?? 0,
                  })
                : t('pages.provision.control.runners.none'),
          },
        ]}
      />
      {dialog === 'pause' && (
        <CommentModal
          danger
          required
          title={t('pages.provision.control.pause.title')}
          description={t('pages.provision.control.pause.description')}
          label={t('pages.provision.control.pauseReason')}
          max={PROVISION_LIMITS.descriptionMax}
          onClose={() => setDialog(undefined)}
          onSubmit={async (reason) => {
            await pauseProvision(reason);
            message.success(t('common.msg.updated'));
            onChanged();
          }}
        />
      )}
      {dialog === 'recover' && (
        <ModalForm<{ confirm: string }>
          title={t('pages.provision.control.recover.title')}
          width={560}
          open
          onOpenChange={(open) => {
            if (!open) setDialog(undefined);
          }}
          modalProps={{ destroyOnHidden: true }}
          submitter={{ submitButtonProps: { danger: true } }}
          onFinish={async (values) => {
            try {
              await declareProvisionRecovery(values.confirm, epoch);
              message.success(t('pages.provision.control.recover.done'));
              onChanged();
              return true;
            } catch {
              return false;
            }
          }}
        >
          <Typography.Paragraph>
            {t('pages.provision.control.recover.description')}
          </Typography.Paragraph>
          <ProFormText
            name="confirm"
            label={t('pages.provision.control.recover.confirm', {
              text: PROVISION_RECOVER_CONFIRM,
            })}
            fieldProps={{ autoComplete: 'off' }}
            rules={[
              rules.required(t('pages.provision.control.recover.confirmLabel')),
              {
                validator: async (_, value?: string) => {
                  if (!value || value === PROVISION_RECOVER_CONFIRM) return;
                  throw new Error(
                    t('pages.provision.control.recover.mismatch'),
                  );
                },
              },
            ]}
          />
        </ModalForm>
      )}
    </Card>
  );
};
