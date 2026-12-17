/**
 * 申请销毁许可：点名要销毁的资源（或整栈），写明原因与备份情况。许可批准后一次性有效：
 * 下一份涉及这些资源的计划用掉它；过了有效期自动失效。
 */
import {
  ModalForm,
  ProFormDependency,
  ProFormDigit,
  ProFormSelect,
  ProFormSwitch,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { App } from 'antd';
import type React from 'react';
import { createProvisionPermit } from '@/services/provision/permit';
import { listProvisionStackResources } from '@/services/provision/stack';
import { useFormRules, useT } from '@/utils/i18n';
import { fetchStackOptions } from '../components/hooks';
import { PROVISION_LIMITS } from '../components/meta';

interface PermitFormValues {
  stackId: string;
  wholeStack?: boolean;
  addresses?: string[];
  reason: string;
  backupNote: string;
  ttlHours?: number;
}

/** 栈内资源地址的候选（按地址 / 类型搜索，至多 100 条） */
const fetchAddresses = async ({
  stackId,
  keyWords,
}: {
  stackId?: string;
  keyWords?: string;
}) => {
  if (!stackId) return [];
  try {
    const { items } = await listProvisionStackResources(
      stackId,
      { page: 1, pageSize: 100, keyword: keyWords?.trim() || undefined },
      { silent: true },
    );
    return (items ?? []).map((r) => ({ value: r.address, label: r.address }));
  } catch {
    return [];
  }
};

export const PermitForm: React.FC<{
  /** 从资源栈详情发起：栈已定 */
  stack?: { id: string; name: string };
  /** 预选的资源地址 */
  addresses?: string[];
  wholeStack?: boolean;
  onClose: () => void;
  onSaved: () => void;
}> = ({ stack, addresses, wholeStack, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  return (
    <ModalForm<PermitFormValues>
      title={t('pages.provision.permit.create.title')}
      width={640}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      modalProps={{ destroyOnHidden: true }}
      initialValues={{
        stackId: stack?.id,
        wholeStack: wholeStack ?? false,
        addresses,
        ttlHours: 24,
      }}
      onFinish={async (values) => {
        try {
          await createProvisionPermit({
            stackId: values.stackId,
            wholeStack: values.wholeStack ?? false,
            addresses: values.wholeStack ? [] : (values.addresses ?? []),
            reason: values.reason.trim(),
            backupNote: values.backupNote.trim(),
            ttlSeconds: Math.round((values.ttlHours ?? 24) * 3600),
          });
          message.success(t('pages.provision.permit.created'));
          onSaved();
          return true;
        } catch {
          return false;
        }
      }}
    >
      <ProFormSelect
        name="stackId"
        label={t('pages.provision.common.stack')}
        disabled={Boolean(stack)}
        showSearch
        // 从栈详情发起时栈已定：不再去搜，否则搜索结果会盖掉这一项、只显示 ID
        request={stack ? undefined : fetchStackOptions}
        options={stack ? [{ value: stack.id, label: stack.name }] : undefined}
        rules={[rules.select(t('pages.provision.common.stack'))]}
      />
      <ProFormSwitch
        name="wholeStack"
        label={t('pages.provision.permit.form.wholeStack')}
        tooltip={t('pages.provision.permit.form.wholeStack.tooltip')}
      />
      <ProFormDependency name={['stackId', 'wholeStack']}>
        {({ stackId, wholeStack: whole }) =>
          whole ? null : (
            <ProFormSelect
              name="addresses"
              label={t('pages.provision.permit.form.addresses')}
              tooltip={t('pages.provision.permit.form.addresses.tooltip')}
              mode="multiple"
              showSearch
              params={{ stackId }}
              request={fetchAddresses}
              fieldProps={{ maxCount: PROVISION_LIMITS.permitAddresses }}
              rules={[
                {
                  required: true,
                  type: 'array',
                  message: t('common.validation.select', {
                    label: t('pages.provision.permit.form.addresses'),
                  }),
                },
              ]}
            />
          )
        }
      </ProFormDependency>
      <ProFormTextArea
        name="reason"
        label={t('pages.provision.permit.form.reason')}
        fieldProps={{ rows: 2, maxLength: PROVISION_LIMITS.reasonMax }}
        rules={[rules.required(t('pages.provision.permit.form.reason'))]}
      />
      <ProFormTextArea
        name="backupNote"
        label={t('pages.provision.permit.form.backupNote')}
        tooltip={t('pages.provision.permit.form.backupNote.tooltip')}
        fieldProps={{ rows: 2, maxLength: PROVISION_LIMITS.reasonMax }}
        rules={[rules.required(t('pages.provision.permit.form.backupNote'))]}
      />
      <ProFormDigit
        name="ttlHours"
        label={t('pages.provision.permit.form.ttlHours')}
        tooltip={t('pages.provision.permit.form.ttlHours.tooltip')}
        min={1}
        max={PROVISION_LIMITS.permitTtlHoursMax}
        fieldProps={{ precision: 0 }}
        width="sm"
      />
    </ModalForm>
  );
};
