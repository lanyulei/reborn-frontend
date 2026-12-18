/**
 * 发布模板版本时，一个变量在表单上的扩展定义：分组、显隐联动、取值规则、实时候选项来源。
 * 取值规则按变量类型只出现适用的几项（文本：长度与格式；数字：范围；列表 / 映射：条数）；敏感变量与开关没有规则。
 * 这里只做基本防呆（引用的变量存在且类型相符、上下限自洽、联动不成环），完整校验在后端。
 */
import { Col, Form, Input, InputNumber, Select } from 'antd';
import type React from 'react';
import {
  PROVISION_OPTIONS_QUERIES,
  type ProvisionOptionsQuery,
  type ProvisionVariable,
  type ProvisionVariableRule,
  type ProvisionVariableType,
} from '@/services/provision/typings';
import { useFormRules, useOptions, useT } from '@/utils/i18n';
import { useProvisionStyles } from '../components/styles';
import {
  OPTIONS_QUERY_META,
  OPTIONS_QUERY_PARAM,
  TEMPLATE_FORM_LIMITS,
} from '../components/templateMeta';
import { literalText } from '../components/variables';

/** 变量定义在表单里的一行 */
export interface VariableRow {
  name: string;
  type: ProvisionVariableType;
  label?: string;
  help?: string;
  flags?: ('required' | 'sensitive' | 'immutable')[];
  /** 缺省值：文本直接写，数字 / 开关 / 列表 / 映射按 JSON 写 */
  defaultText?: string;
  /** 候选项：一行一个，「显示名=取值」或只写取值 */
  optionsText?: string;
  /** 表单里的分组名 */
  group?: string;
  minLen?: number | null;
  maxLen?: number | null;
  pattern?: string;
  min?: number | null;
  max?: number | null;
  minItems?: number | null;
  maxItems?: number | null;
  /** 显隐联动引用的变量名 */
  showIfVariable?: string;
  /** 显隐联动的取值：一行一个（文本直接写，数字写数字，开关写 true / false） */
  showIfValues?: string;
  /** 实时候选项的查询 */
  optionsQuery?: ProvisionOptionsQuery;
  /** 候选项依赖的变量名 */
  optionsParam?: string;
}

const CONDITION_TYPES: readonly ProvisionVariableType[] = [
  'string',
  'number',
  'bool',
];
const LIVE_TYPES: readonly ProvisionVariableType[] = ['string', 'list'];

const lines = (text?: string): string[] =>
  (text ?? '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

const isSensitive = (row?: VariableRow) =>
  row?.flags?.includes('sensitive') ?? false;

/** 这个变量能不能有取值规则：敏感变量与开关没有 */
const ruleKind = (row?: VariableRow): 'string' | 'number' | 'items' | '' => {
  if (!row || isSensitive(row)) return '';
  if (row.type === 'string' || row.type === 'number') return row.type;
  return row.type === 'list' || row.type === 'map' ? 'items' : '';
};

const toRule = (row: VariableRow): ProvisionVariableRule | undefined => {
  const rule: ProvisionVariableRule = {};
  const kind = ruleKind(row);
  if (kind === 'string') {
    if (row.minLen) rule.minLen = row.minLen;
    if (row.maxLen) rule.maxLen = row.maxLen;
    if (row.pattern) rule.pattern = row.pattern;
  } else if (kind === 'number') {
    if (row.min != null) rule.min = row.min;
    if (row.max != null) rule.max = row.max;
  } else if (kind === 'items') {
    if (row.minItems) rule.minItems = row.minItems;
    if (row.maxItems) rule.maxItems = row.maxItems;
  }
  // 空规则不提交：后端把「有规则但一项都没写」当成写错
  return Object.keys(rule).length > 0 ? rule : undefined;
};

/** 表单行 → 接口里变量定义的扩展字段 */
export const toVariableExtra = (
  row: VariableRow,
  rows: VariableRow[],
): Pick<ProvisionVariable, 'group' | 'showIf' | 'rule' | 'optionsSource'> => {
  const dep = rows.find((r) => r?.name?.trim() === row.showIfVariable);
  const values = lines(row.showIfValues);
  const live =
    row.optionsQuery && LIVE_TYPES.includes(row.type) && !isSensitive(row)
      ? row.optionsQuery
      : undefined;
  return {
    group: row.group?.trim() ?? '',
    showIf:
      row.showIfVariable && dep && values.length > 0
        ? {
            variable: row.showIfVariable,
            values: values.map((value) =>
              dep.type === 'string' ? JSON.stringify(value) : value,
            ),
          }
        : undefined,
    rule: toRule(row),
    optionsSource: live
      ? {
          query: live,
          ...(OPTIONS_QUERY_PARAM[live] && row.optionsParam
            ? { param: row.optionsParam }
            : {}),
        }
      : undefined,
  };
};

/** 接口里变量定义的扩展字段 → 表单行 */
export const fromVariableExtra = (
  variable: ProvisionVariable,
): Partial<VariableRow> => ({
  group: variable.group,
  minLen: variable.rule?.minLen || undefined,
  maxLen: variable.rule?.maxLen || undefined,
  pattern: variable.rule?.pattern,
  min: variable.rule?.min,
  max: variable.rule?.max,
  minItems: variable.rule?.minItems || undefined,
  maxItems: variable.rule?.maxItems || undefined,
  showIfVariable: variable.showIf?.variable || undefined,
  showIfValues: (variable.showIf?.values ?? []).map(literalText).join('\n'),
  optionsQuery: variable.optionsSource?.query || undefined,
  optionsParam: variable.optionsSource?.param || undefined,
});

/** 显隐联动是否成环（A 看 B、B 看 A，或更长的环）：成环返回环上的一个变量名 */
export const showIfCycle = (rows: VariableRow[]): string | undefined => {
  const next = new Map(
    rows
      .filter((row) => row?.name && row.showIfVariable)
      .map((row) => [row.name.trim(), row.showIfVariable ?? '']),
  );
  for (const start of next.keys()) {
    const seen = new Set<string>();
    let at: string | undefined = start;
    while (at !== undefined) {
      if (seen.has(at)) return at;
      seen.add(at);
      at = next.get(at);
    }
  }
  return undefined;
};

export const VariableExtraFields: React.FC<{ index: number }> = ({ index }) => {
  const t = useT();
  const rules = useFormRules();
  const { styles } = useProvisionStyles();
  const queryOptions = useOptions(
    OPTIONS_QUERY_META,
    PROVISION_OPTIONS_QUERIES,
  );
  const form = Form.useFormInstance<{ variables?: VariableRow[] }>();
  const rows = Form.useWatch('variables', form) ?? [];
  const self = rows[index];
  const others = rows.filter((row, i) => i !== index && row?.name?.trim());
  const variableOption = (row: VariableRow) => ({
    value: row.name.trim(),
    label: row.label?.trim()
      ? `${row.label.trim()} (${row.name.trim()})`
      : row.name.trim(),
  });
  const conditionOptions = others
    .filter((row) => CONDITION_TYPES.includes(row.type))
    .map(variableOption);
  const dep = others.find((row) => row.name.trim() === self?.showIfVariable);
  const kind = ruleKind(self);
  const liveAllowed = Boolean(
    self && LIVE_TYPES.includes(self.type) && !isSensitive(self),
  );
  const paramKind = self?.optionsQuery
    ? OPTIONS_QUERY_PARAM[self.optionsQuery]
    : '';
  const label = (id: string) => t(`pages.provision.variable.${id}`);

  /** 上限不能小于下限（上限留空 = 不限） */
  const notBelow = (lower: keyof VariableRow) => ({
    validator: async (_: unknown, value?: number | null) => {
      const min = self?.[lower];
      if (value == null || typeof min !== 'number' || value >= min) return;
      throw new Error(label('rule.maxBelowMin'));
    },
  });

  return (
    <>
      <Col span={8}>
        <Form.Item
          name={[index, 'group']}
          label={label('group')}
          tooltip={label('group.tooltip')}
          rules={[rules.max(TEMPLATE_FORM_LIMITS.groupMax)]}
        >
          <Input />
        </Form.Item>
      </Col>
      <Col span={8}>
        <Form.Item
          name={[index, 'showIfVariable']}
          label={label('showIf')}
          tooltip={label('showIf.tooltip')}
          rules={[
            {
              validator: async (_: unknown, value?: string) => {
                if (!value || conditionOptions.some((o) => o.value === value)) {
                  return;
                }
                throw new Error(label('showIf.missing'));
              },
            },
          ]}
        >
          <Select
            allowClear
            showSearch={{ optionFilterProp: 'label' }}
            options={conditionOptions}
            placeholder={label('showIf.always')}
          />
        </Form.Item>
      </Col>
      <Col span={8}>
        {self?.showIfVariable && (
          <Form.Item
            name={[index, 'showIfValues']}
            label={label('showIf.values')}
            tooltip={label('showIf.values.tooltip')}
            rules={[
              {
                validator: async (_: unknown, value?: string) => {
                  const values = lines(value);
                  if (
                    values.length === 0 ||
                    values.length > TEMPLATE_FORM_LIMITS.conditionValues
                  ) {
                    throw new Error(label('showIf.values.count'));
                  }
                  const ok =
                    dep?.type === 'number'
                      ? values.every(
                          (v) => v !== '' && Number.isFinite(Number(v)),
                        )
                      : dep?.type !== 'bool' ||
                        values.every((v) => v === 'true' || v === 'false');
                  if (!ok) throw new Error(label('showIf.values.type'));
                },
              },
            ]}
          >
            <Input.TextArea
              className={styles.codeInput}
              autoSize={{ minRows: 1, maxRows: 4 }}
            />
          </Form.Item>
        )}
      </Col>
      {kind === 'string' && (
        <>
          <Col span={5}>
            <Form.Item name={[index, 'minLen']} label={label('rule.minLen')}>
              <InputNumber
                style={{ width: '100%' }}
                min={0}
                max={TEMPLATE_FORM_LIMITS.stringMax}
                precision={0}
              />
            </Form.Item>
          </Col>
          <Col span={5}>
            <Form.Item
              name={[index, 'maxLen']}
              label={label('rule.maxLen')}
              dependencies={[['variables', index, 'minLen']]}
              rules={[notBelow('minLen')]}
            >
              <InputNumber
                style={{ width: '100%' }}
                min={0}
                max={TEMPLATE_FORM_LIMITS.stringMax}
                precision={0}
              />
            </Form.Item>
          </Col>
          <Col span={14}>
            <Form.Item
              name={[index, 'pattern']}
              label={label('rule.pattern')}
              tooltip={label('rule.pattern.tooltip')}
              rules={[rules.max(TEMPLATE_FORM_LIMITS.patternMax)]}
            >
              <Input
                className={styles.codeInput}
                placeholder="[a-z][a-z0-9-]*"
              />
            </Form.Item>
          </Col>
        </>
      )}
      {kind === 'number' && (
        <>
          <Col span={6}>
            <Form.Item name={[index, 'min']} label={label('rule.min')}>
              <InputNumber style={{ width: '100%' }} />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item
              name={[index, 'max']}
              label={label('rule.max')}
              dependencies={[['variables', index, 'min']]}
              rules={[notBelow('min')]}
            >
              <InputNumber style={{ width: '100%' }} />
            </Form.Item>
          </Col>
          <Col span={12} />
        </>
      )}
      {kind === 'items' && (
        <>
          <Col span={6}>
            <Form.Item
              name={[index, 'minItems']}
              label={label('rule.minItems')}
            >
              <InputNumber
                style={{ width: '100%' }}
                min={0}
                max={TEMPLATE_FORM_LIMITS.collectionMax}
                precision={0}
              />
            </Form.Item>
          </Col>
          <Col span={6}>
            <Form.Item
              name={[index, 'maxItems']}
              label={label('rule.maxItems')}
              dependencies={[['variables', index, 'minItems']]}
              rules={[notBelow('minItems')]}
            >
              <InputNumber
                style={{ width: '100%' }}
                min={0}
                max={TEMPLATE_FORM_LIMITS.collectionMax}
                precision={0}
              />
            </Form.Item>
          </Col>
          <Col span={12} />
        </>
      )}
      {liveAllowed && (
        <>
          <Col span={12}>
            <Form.Item
              name={[index, 'optionsQuery']}
              label={label('source')}
              tooltip={label('source.tooltip')}
              dependencies={[['variables', index, 'optionsText']]}
              rules={[
                {
                  validator: async (_: unknown, value?: string) => {
                    if (value && self?.optionsText?.trim()) {
                      throw new Error(label('source.exclusive'));
                    }
                  },
                },
              ]}
            >
              <Select
                allowClear
                options={queryOptions}
                placeholder={label('source.none')}
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            {paramKind && (
              <Form.Item
                name={[index, 'optionsParam']}
                label={label(`source.param.${paramKind}`)}
                tooltip={label('source.param.tooltip')}
              >
                <Select
                  allowClear
                  showSearch={{ optionFilterProp: 'label' }}
                  options={others
                    .filter((row) => row.type === 'string')
                    .map(variableOption)}
                  placeholder={label('source.param.none')}
                />
              </Form.Item>
            )}
          </Col>
        </>
      )}
    </>
  );
};
