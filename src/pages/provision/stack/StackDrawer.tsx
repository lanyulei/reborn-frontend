/**
 * 编辑栈的属性：说明、负责人、环境标识、档位、归属的交付项目、「禁止销毁」开关。名称、模板、云账号、地域、是否生产不可修改。
 * 关闭「禁止销毁」会记下操作人：此人之后不能批准本栈的销毁许可。生产环境的栈不能关闭。
 */
import {
  DrawerForm,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { App, Col, Form } from 'antd';
import type React from 'react';
import { UserSelect } from '@/components/UserSelect';
import { updateProvisionStack } from '@/services/provision/stack';
import {
  PROVISION_TIERS,
  type ProvisionStack,
  type ProvisionTier,
} from '@/services/provision/typings';
import { useFormRules, useOptions, useSubmitter, useT } from '@/utils/i18n';
import {
  fetchProvisionUsers,
  useProjectSelectOptions,
  useUserText,
} from '../components/hooks';
import { PROVISION_LIMITS, TIER_META } from '../components/meta';

interface StackFormValues {
  description?: string;
  ownerUser: string;
  env?: string;
  tier: ProvisionTier;
  destroyProtect?: boolean;
  /** 归属的交付项目；清空 = 没有归属项目 */
  projectId?: string;
}

export const StackDrawer: React.FC<{
  stack: ProvisionStack;
  onClose: () => void;
  onSaved: () => void;
}> = ({ stack, onClose, onSaved }) => {
  const t = useT();
  const { message, modal } = App.useApp();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const userText = useUserText();
  const tierOptions = useOptions(TIER_META, PROVISION_TIERS);
  const projectOptions = useProjectSelectOptions(stack);

  const save = async (values: StackFormValues) => {
    await updateProvisionStack(stack.id, {
      description: values.description?.trim() ?? '',
      ownerUser: values.ownerUser,
      env: values.env?.trim() ?? '',
      tier: values.tier,
      destroyProtect: values.destroyProtect ?? false,
      projectId: values.projectId ?? '',
      version: stack.version,
    });
    message.success(t('common.msg.saved'));
    onSaved();
  };

  return (
    <DrawerForm<StackFormValues>
      title={t('pages.provision.stack.edit.title', { name: stack.name })}
      width={720}
      grid
      rowProps={{ gutter: 16 }}
      colProps={{ span: 12 }}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      drawerProps={{ destroyOnHidden: true }}
      initialValues={{
        description: stack.description,
        ownerUser: stack.ownerUser,
        env: stack.env,
        tier: stack.tier,
        destroyProtect: stack.destroyProtect ?? false,
        projectId: stack.projectId,
      }}
      submitter={submitter.save}
      onFinish={async (values) => {
        const turningOff = stack.destroyProtect && !values.destroyProtect;
        if (!turningOff) {
          try {
            await save(values);
            return true;
          } catch {
            return false;
          }
        }
        // 关闭「禁止销毁」：二次确认
        return new Promise<boolean>((resolve) => {
          modal.confirm({
            title: t('pages.provision.stack.protectOff.title'),
            content: t('pages.provision.stack.protectOff.description'),
            okButtonProps: { danger: true },
            onOk: async () => {
              try {
                await save(values);
                resolve(true);
              } catch {
                resolve(false);
              }
            },
            onCancel: () => resolve(false),
          });
        });
      }}
    >
      <Col span={12}>
        <Form.Item
          name="ownerUser"
          label={t('pages.provision.stack.column.owner')}
          rules={[rules.select(t('pages.provision.stack.column.owner'))]}
        >
          <UserSelect
            fetchUsers={fetchProvisionUsers}
            knownUsers={
              stack.ownerUser
                ? [{ id: stack.ownerUser, label: userText(stack.ownerUser) }]
                : []
            }
          />
        </Form.Item>
      </Col>
      <ProFormText
        name="env"
        label={t('pages.provision.stack.column.env')}
        rules={[rules.max(PROVISION_LIMITS.envMax)]}
      />
      <ProFormSelect
        name="tier"
        label={t('pages.provision.stack.tier')}
        tooltip={t('pages.provision.stack.tier.tooltip')}
        allowClear={false}
        options={tierOptions}
      />
      <ProFormSelect
        name="projectId"
        label={t('pages.provision.stack.column.project')}
        tooltip={t('pages.provision.stack.project.tooltip')}
        options={projectOptions}
        showSearch
      />
      <ProFormSwitch
        name="destroyProtect"
        label={t('pages.provision.stack.column.destroyProtect')}
        tooltip={t('pages.provision.stack.destroyProtect.tooltip')}
      />
      <ProFormTextArea
        name="description"
        label={t('pages.provision.common.description')}
        colProps={{ span: 24 }}
        fieldProps={{
          rows: 2,
          maxLength: PROVISION_LIMITS.descriptionMax,
          showCount: true,
        }}
      />
    </DrawerForm>
  );
};
