/**
 * 分摊规则的条件编辑器：若干行「属性 +（标签键）+ 比较方式 + 取值」。条件之间是「且」，一个条件的多个取值是「或」。
 * 受控组件，表单值为 CostAllocCondition[]；取值自由输入（回车或逗号分隔），账单账号从下拉里选。配套校验见 conditionsProblem。
 */
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, ConfigProvider, Input, Select } from 'antd';
import type React from 'react';
import {
  allocOpsOf,
  COST_ALLOC_FIELD_META,
  COST_ALLOC_FIELDS,
  COST_ALLOC_OP_META,
  COST_LIMITS,
} from '@/features/cost/meta';
import type {
  CostAllocCondition,
  CostAllocField,
  CostAllocOp,
} from '@/services/cost/typings';
import { inputPlaceholder, selectPlaceholder, useT } from '@/utils/i18n';
import { useCostStyles } from '../style';

/** 编辑中的一行：属性还没选时为空 */
export type ConditionDraft = Omit<CostAllocCondition, 'field'> & {
  field?: CostAllocField;
};

export type ConditionsProblem =
  | 'none'
  | 'field'
  | 'key'
  | 'empty'
  | 'tooMany'
  | 'tooLong';

/** 条件的问题：没有条件 / 属性没选 / 标签缺键 / 取值为空 / 过多 / 过长。没有问题返回 undefined */
export const conditionsProblem = (
  rows: ConditionDraft[] | undefined,
): ConditionsProblem | undefined => {
  const list = rows ?? [];
  if (list.length === 0) return 'none';
  for (const row of list) {
    if (!row.field) return 'field';
    if (row.field === 'tag' && !row.key?.trim()) return 'key';
    if (row.op === 'exists') continue;
    const values = row.values ?? [];
    if (values.length === 0) return 'empty';
    if (values.length > COST_LIMITS.conditionValues) return 'tooMany';
    if (values.some((value) => value.length > COST_LIMITS.conditionValueLen))
      return 'tooLong';
  }
  return undefined;
};

/** 编辑中的行 → 接口的条件：标签以外不带键，exists 不带取值 */
export const toConditions = (rows: ConditionDraft[]): CostAllocCondition[] =>
  rows.map((row) => ({
    field: row.field as CostAllocField,
    key: row.field === 'tag' ? (row.key ?? '').trim() : '',
    op: row.op,
    values: row.op === 'exists' ? [] : (row.values ?? []),
  }));

export const ConditionsEditor: React.FC<{
  value?: ConditionDraft[];
  onChange?: (value: ConditionDraft[]) => void;
  /** 账单账号候选（属性 = 账单账号时的取值） */
  accountOptions: { value: string; label: string }[];
}> = ({ value, onChange, accountOptions }) => {
  const t = useT();
  const { styles } = useCostStyles();
  // 表单整体禁用时「添加」也要禁用：按钮上显式的 disabled 会盖过表单的禁用状态
  const { componentDisabled } = ConfigProvider.useConfig();
  const rows = value ?? [];

  const update = (index: number, patch: Partial<ConditionDraft>) =>
    onChange?.(
      rows.map((row, i) => (i === index ? { ...row, ...patch } : row)),
    );

  const fieldOptions = COST_ALLOC_FIELDS.map((field) => ({
    value: field,
    label: t(COST_ALLOC_FIELD_META[field].textId),
  }));

  return (
    <div>
      {rows.map((row, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: 行无稳定标识，按位置编辑
        <div key={index} className={styles.editRow}>
          <Select
            className={styles.editField}
            value={row.field}
            placeholder={t('pages.cost.alloc.form.field')}
            options={fieldOptions}
            onChange={(field: CostAllocField) => {
              const ops = allocOpsOf(field);
              // 换属性：取值的含义变了，清空；原来的比较方式不适用时回到「等于其中之一」
              update(index, {
                field,
                key: '',
                op: ops.includes(row.op) ? row.op : 'in',
                values: [],
              });
            }}
          />
          {row.field === 'tag' && (
            <Input
              className={styles.editKey}
              value={row.key}
              maxLength={COST_LIMITS.tagKeyMax}
              placeholder={t('pages.cost.alloc.form.tagKey')}
              onChange={(e) => update(index, { key: e.target.value })}
            />
          )}
          <Select
            className={styles.editOp}
            value={row.op}
            options={allocOpsOf(row.field).map((op) => ({
              value: op,
              label: t(COST_ALLOC_OP_META[op].textId),
            }))}
            onChange={(op: CostAllocOp) =>
              update(index, {
                op,
                ...(op === 'exists' ? { values: [] } : {}),
              })
            }
          />
          {row.op === 'exists' ? (
            <div className={styles.editValues} />
          ) : row.field === 'account' ? (
            <Select
              className={styles.editValues}
              mode="multiple"
              showSearch={{ optionFilterProp: 'label' }}
              maxCount={COST_LIMITS.conditionValues}
              value={row.values ?? []}
              placeholder={selectPlaceholder()}
              options={accountOptions}
              onChange={(values: string[]) => update(index, { values })}
            />
          ) : (
            <Select
              className={styles.editValues}
              mode="tags"
              open={false}
              suffix={null}
              tokenSeparators={[',', '，']}
              maxCount={COST_LIMITS.conditionValues}
              value={row.values ?? []}
              placeholder={
                row.field
                  ? t('pages.cost.alloc.form.values')
                  : inputPlaceholder()
              }
              onChange={(values: string[]) =>
                update(index, {
                  values: values.map((item) => item.trim()).filter(Boolean),
                })
              }
            />
          )}
          <Button
            type="text"
            icon={<DeleteOutlined />}
            aria-label={t('common.action.remove')}
            onClick={() => onChange?.(rows.filter((_, i) => i !== index))}
          />
        </div>
      ))}
      <Button
        type="dashed"
        icon={<PlusOutlined />}
        disabled={
          componentDisabled || rows.length >= COST_LIMITS.ruleConditions
        }
        onClick={() => onChange?.([...rows, { op: 'in', values: [] }])}
      >
        {t('pages.cost.alloc.form.addCondition')}
      </Button>
    </div>
  );
};

export default ConditionsEditor;
