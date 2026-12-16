/**
 * 跨栈引用（申请资源、修改配置共用），字段挂在表单的 references 下：本栈的一个变量取自另一个栈的一个输出。
 * 被引用的变量不在上面的变量表单里再填；敏感变量与敏感输出不能引用。
 */
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { ProFormSelect } from '@ant-design/pro-components';
import { Button, Form, Input, Select } from 'antd';
import type React from 'react';
import type { ProvisionVariable } from '@/services/provision/typings';
import { useFormRules, useT } from '@/utils/i18n';
import { fetchStackOptions } from './hooks';
import { PROVISION_LIMITS } from './meta';
import { useProvisionStyles } from './styles';
import { formVariables } from './variables';

export const ReferencesField: React.FC<{
  variables?: ProvisionVariable[];
  /** 已登记引用的栈名（回显用）：栈 ID → 名称 */
  knownStacks?: { value: string; label: string }[];
}> = ({ variables, knownStacks }) => {
  const t = useT();
  const rules = useFormRules();
  const { styles } = useProvisionStyles();
  const options = formVariables(variables)
    .filter((v) => !v.sensitive)
    .map((v) => ({
      value: v.name,
      label: v.label ? `${v.label}（${v.name}）` : v.name,
    }));
  return (
    <Form.List name="references">
      {(fields, { add, remove }) => (
        <>
          {fields.map((field) => (
            <div key={field.key} className={styles.row}>
              <Form.Item
                name={[field.name, 'variable']}
                style={{ flex: 1, marginBottom: 0 }}
                rules={[rules.select(t('pages.provision.reference.variable'))]}
              >
                <Select
                  options={options}
                  placeholder={t('pages.provision.reference.variable')}
                />
              </Form.Item>
              <ProFormSelect
                name={[field.name, 'sourceStackId']}
                noStyle
                showSearch
                request={fetchStackOptions}
                options={knownStacks}
                placeholder={t('pages.provision.reference.stack')}
                formItemProps={{ style: { flex: 1, marginBottom: 0 } }}
                rules={[rules.select(t('pages.provision.reference.stack'))]}
              />
              <Form.Item
                name={[field.name, 'output']}
                style={{ flex: 1, marginBottom: 0 }}
                rules={[
                  rules.required(t('pages.provision.reference.output')),
                  rules.max(128),
                ]}
              >
                <Input
                  className={styles.codeInput}
                  placeholder={t('pages.provision.reference.output')}
                />
              </Form.Item>
              <Button
                type="text"
                icon={<DeleteOutlined />}
                aria-label={t('common.action.remove')}
                onClick={() => remove(field.name)}
              />
            </div>
          ))}
          <Button
            icon={<PlusOutlined />}
            disabled={fields.length >= PROVISION_LIMITS.references}
            onClick={() => add({})}
          >
            {t('pages.provision.reference.add')}
          </Button>
        </>
      )}
    </Form.List>
  );
};
