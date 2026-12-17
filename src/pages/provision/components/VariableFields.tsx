/**
 * 模板变量的表单项（申请资源、修改配置共用），字段挂在表单的 vars.<变量名> 下。
 * 敏感变量只写不读：修改时留空 = 沿用已保存的取值；只要填了其中一个，已保存过的敏感变量都要重填
 * （平台解不开已保存的取值，没法只换一个）。
 * 已经被跨栈引用接管的变量（同一表单的 references）不在这里出现：它的取值来自被引用栈的输出。
 */
import { Col, Empty, Form, Input, InputNumber, Select, Switch } from 'antd';
import type React from 'react';
import type { ProvisionVariable } from '@/services/provision/typings';
import { useFormRules, useT } from '@/utils/i18n';
import { useProvisionStyles } from './styles';
import { formVariables, isValidJsonOf, literalText } from './variables';

export const VariableFields: React.FC<{
  variables?: ProvisionVariable[];
  /** 修改已有的栈：不可变的变量置灰，敏感变量可留空 */
  editing?: boolean;
  /** 上一个修订里已取值的敏感变量名 */
  savedSecrets?: string[];
}> = ({ variables, editing, savedSecrets }) => {
  const t = useT();
  const rules = useFormRules();
  const { styles } = useProvisionStyles();
  const form = Form.useFormInstance<{
    references?: { variable?: string }[];
  }>();
  const references = Form.useWatch('references', form);
  const referenced = new Set(
    (references ?? []).map((r) => r?.variable).filter(Boolean),
  );
  const all = formVariables(variables);
  const list = all.filter((variable) => !referenced.has(variable.name));
  if (all.length === 0) {
    return (
      <Col span={24}>
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={t('pages.provision.variable.none')}
        />
      </Col>
    );
  }
  const saved = new Set(savedSecrets ?? []);

  return (
    <>
      {editing && saved.size > 0 && (
        <Col span={24}>
          <div className={styles.hint} style={{ marginBottom: 12 }}>
            {t('pages.provision.variable.secretHint')}
          </div>
        </Col>
      )}
      {list.map((variable) => {
        const label = variable.label || variable.name;
        const kept = Boolean(
          editing && variable.sensitive && saved.has(variable.name),
        );
        const disabled = Boolean(editing && variable.immutable);
        const wide = variable.type === 'list' || variable.type === 'map';
        const options = variable.options ?? [];
        const required = Boolean(variable.required) && !kept;
        const tooltip =
          [
            variable.help,
            variable.immutable ? t('pages.provision.variable.immutable') : '',
            `${t('pages.provision.variable.name')}: ${variable.name}`,
          ]
            .filter(Boolean)
            .join(' · ') || undefined;

        let control: React.ReactNode;
        if (options.length > 0) {
          control = (
            <Select
              allowClear={!variable.required}
              disabled={disabled}
              options={options.map((option) => ({
                value: option.value,
                label: option.label || literalText(option.value),
              }))}
            />
          );
        } else if (variable.sensitive) {
          control = (
            <Input.Password
              autoComplete="new-password"
              placeholder={
                kept ? t('pages.provision.variable.keepSecret') : undefined
              }
            />
          );
        } else if (variable.type === 'number') {
          control = (
            <InputNumber style={{ width: '100%' }} disabled={disabled} />
          );
        } else if (variable.type === 'bool') {
          control = <Switch disabled={disabled} />;
        } else if (wide) {
          control = (
            <Input.TextArea
              className={styles.codeInput}
              autoSize={{ minRows: 2, maxRows: 10 }}
              disabled={disabled}
              placeholder={
                variable.type === 'list' ? '["a", "b"]' : '{"k": "v"}'
              }
            />
          );
        } else {
          control = <Input disabled={disabled} />;
        }

        return (
          <Col key={variable.name} span={wide ? 24 : 12}>
            <Form.Item
              name={['vars', variable.name]}
              label={label}
              tooltip={tooltip}
              valuePropName={
                variable.type === 'bool' && options.length === 0
                  ? 'checked'
                  : 'value'
              }
              rules={[
                ...(required && variable.type !== 'bool'
                  ? [rules.required(label)]
                  : []),
                ...(wide && options.length === 0 && !variable.sensitive
                  ? [
                      {
                        validator: async (_: unknown, value?: string) => {
                          if (!value || isValidJsonOf(variable.type, value)) {
                            return;
                          }
                          throw new Error(
                            t(
                              variable.type === 'list'
                                ? 'pages.provision.variable.rule.list'
                                : 'pages.provision.variable.rule.map',
                            ),
                          );
                        },
                      },
                    ]
                  : []),
              ]}
            >
              {control}
            </Form.Item>
          </Col>
        );
      })}
    </>
  );
};
