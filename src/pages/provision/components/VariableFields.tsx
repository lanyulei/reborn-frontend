/**
 * 模板变量的表单项（申请资源、修改配置共用），字段挂在表单的 vars.<变量名> 下。
 * 敏感变量只写不读：修改时留空 = 沿用已保存的取值；只要填了其中一个，已保存过的敏感变量都要重填
 * （平台解不开已保存的取值，没法只换一个）。
 * 已经被跨栈引用接管的变量（同一表单的 references）不在这里出现：它的取值来自被引用栈的输出。
 * 变量按模板里定的分组显示；带显隐联动的变量按此刻的取值实时决定显不显示（不显示的不校验、不提交）；
 * 带取值规则的在前端先按同一口径校验；带实时候选项的换成可手工输入的下拉（见 LiveOptions）。
 */
import { Col, Empty, Form, Input, InputNumber, Select, Switch } from 'antd';
import type React from 'react';
import { Fragment, useEffect, useId, useState } from 'react';
import type { ProvisionVariable } from '@/services/provision/typings';
import { useFormRules, useT } from '@/utils/i18n';
import { type LiveOptionsContext, LiveOptionsInput } from './LiveOptions';
import { useProvisionStyles } from './styles';
import {
  checkVarRule,
  encodeVarSafe,
  formVariables,
  groupVariables,
  isLiveList,
  isValidJsonOf,
  literalText,
  ruleTexts,
  type VarValues,
  visibleVariables,
} from './variables';

/** 地域是手工输入的：停下来一会儿再拿去查候选项，不逐键请求 */
const useSettled = <T,>(value: T, delayMs: number): T => {
  const [settled, setSettled] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setSettled(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);
  return settled;
};

export const VariableFields: React.FC<{
  variables?: ProvisionVariable[];
  /** 修改已有的栈：不可变的变量置灰，敏感变量可留空 */
  editing?: boolean;
  /** 上一个修订里已取值的敏感变量名 */
  savedSecrets?: string[];
  /** 实时候选项的查询上下文（模板版本、云账号与地域 / 栈、归属项目、是否生产），由外层表单给 */
  live?: LiveOptionsContext;
}> = ({ variables, editing, savedSecrets, live }) => {
  const t = useT();
  const rules = useFormRules();
  const { styles } = useProvisionStyles();
  const session = useId();
  const form = Form.useFormInstance<{
    references?: { variable?: string }[];
    vars?: VarValues;
  }>();
  const references = Form.useWatch('references', form);
  // preserve：没挂载的字段（被联动藏起来的）也取得到，显隐按整份取值一次算清
  const vars = Form.useWatch('vars', { form, preserve: true });
  const region = useSettled(live?.region, 600);
  const referenced = new Set(
    (references ?? []).map((r) => r?.variable).filter(Boolean),
  );
  const all = formVariables(variables);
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
  // 被跨栈引用接管的变量在表单里没有取值：引用它的联动按不满足处理（与后端一致）
  const own = all.filter((variable) => !referenced.has(variable.name));
  const shown = visibleVariables(own, vars);
  const list = own.filter((variable) => shown[variable.name]);
  const saved = new Set(savedSecrets ?? []);
  const context: LiveOptionsContext = { ...live, region };

  const renderField = (variable: ProvisionVariable) => {
    const label = variable.label || variable.name;
    const kept = Boolean(
      editing && variable.sensitive && saved.has(variable.name),
    );
    const disabled = Boolean(editing && variable.immutable);
    const options = variable.options ?? [];
    const liveSource =
      options.length === 0 && !variable.sensitive
        ? variable.optionsSource
        : undefined;
    const liveList = isLiveList(variable);
    // 列表 / 映射直接写 JSON 的那种（宽一些）
    const json =
      (variable.type === 'list' || variable.type === 'map') && !liveList;
    const wide = json || liveList;
    const required = Boolean(variable.required) && !kept;
    const tooltip =
      [
        variable.help,
        ...ruleTexts(variable, t),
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
    } else if (liveSource?.query && variable.type !== 'number') {
      const dep = liveSource.param
        ? own.find((v) => v.name === liveSource.param)
        : undefined;
      control = (
        <LiveOptionsInput
          variable={variable}
          multiple={liveList}
          disabled={disabled}
          context={context}
          session={session}
          dep={
            liveSource.param
              ? {
                  label: dep?.label || liveSource.param,
                  literal:
                    dep && shown[dep.name]
                      ? encodeVarSafe(dep, vars?.[dep.name])
                      : undefined,
                }
              : undefined
          }
        />
      );
    } else if (variable.type === 'number') {
      control = <InputNumber style={{ width: '100%' }} disabled={disabled} />;
    } else if (variable.type === 'bool') {
      control = <Switch disabled={disabled} />;
    } else if (json) {
      control = (
        <Input.TextArea
          className={styles.codeInput}
          autoSize={{ minRows: 2, maxRows: 10 }}
          disabled={disabled}
          placeholder={variable.type === 'list' ? '["a", "b"]' : '{"k": "v"}'}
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
            ...(json && options.length === 0 && !variable.sensitive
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
            ...(variable.rule && !variable.sensitive
              ? [
                  {
                    validator: async (_: unknown, value?: unknown) => {
                      const problem = checkVarRule(variable, value, t);
                      if (problem) throw new Error(problem);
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
  };

  return (
    <>
      {editing && saved.size > 0 && (
        <Col span={24}>
          <div className={styles.hint} style={{ marginBottom: 12 }}>
            {t('pages.provision.variable.secretHint')}
          </div>
        </Col>
      )}
      {groupVariables(list).map(({ group, items }) => (
        <Fragment key={group}>
          {group && (
            <Col span={24}>
              <div className={styles.groupTitle}>{group}</div>
            </Col>
          )}
          {items.map(renderField)}
        </Fragment>
      ))}
    </>
  );
};
