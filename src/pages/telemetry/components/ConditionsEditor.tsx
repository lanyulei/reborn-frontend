/**
 * 条件编辑器：若干行「键 + 多个取值」（范围规则的「字段 IN 取值」、关联规则的「上下文键 IN 取值」共用）。
 * 受控组件，表单值为 { key, values }[]；取值可自由输入（回车或逗号分隔）。配套校验见 conditionsProblem。
 */
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, ConfigProvider, Input, Select } from 'antd';
import { createStyles } from 'antd-style';
import type React from 'react';
import { useT } from '@/utils/i18n';

const useStyles = createStyles(({ css }) => ({
  row: css`
    display: flex;
    gap: 8px;
    align-items: flex-start;
    margin-bottom: 8px;
  `,
  key: css`
    flex: none;
    width: 180px;
  `,
  values: css`
    flex: 1;
    min-width: 0;
  `,
}));

export interface Condition {
  key: string;
  values: string[];
}

/**
 * 条件的问题：键为空 / 不合法 / 重复、取值为空 / 过多 / 过长。返回问题的种类，没有问题返回 undefined
 * （调用方映射成自己的文案）。
 */
export const conditionsProblem = (
  rows: Condition[] | undefined,
  rule: { keyPattern?: RegExp; valueMax: number; valueLen: number },
): 'key' | 'duplicate' | 'empty' | 'tooMany' | 'tooLong' | undefined => {
  const list = rows ?? [];
  const keys = list.map((row) => (row.key ?? '').trim());
  if (
    keys.some((key) => !key || (rule.keyPattern && !rule.keyPattern.test(key)))
  )
    return 'key';
  if (new Set(keys).size !== keys.length) return 'duplicate';
  for (const row of list) {
    const values = row.values ?? [];
    if (values.length === 0) return 'empty';
    if (values.length > rule.valueMax) return 'tooMany';
    if (values.some((value) => value.length > rule.valueLen)) return 'tooLong';
  }
  return undefined;
};

export const ConditionsEditor: React.FC<{
  value?: Condition[];
  onChange?: (value: Condition[]) => void;
  /** 最多几行 */
  max: number;
  /** 键的候选：给出时用下拉选择（已用过的键不能再选），否则自由输入 */
  keyOptions?: { value: string; label: string }[];
  keyPlaceholder?: string;
  valuesPlaceholder?: string;
  addText: string;
}> = ({
  value,
  onChange,
  max,
  keyOptions,
  keyPlaceholder,
  valuesPlaceholder,
  addText,
}) => {
  const t = useT();
  const { styles } = useStyles();
  // 表单整体只读（禁用）时「添加」也要禁用：按钮上显式的 disabled 会盖过表单的禁用状态
  const { componentDisabled } = ConfigProvider.useConfig();
  const rows = value ?? [];
  const used = new Set(rows.map((row) => row.key));

  const update = (index: number, patch: Partial<Condition>) =>
    onChange?.(
      rows.map((row, i) => (i === index ? { ...row, ...patch } : row)),
    );

  return (
    <div>
      {rows.map((row, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: 行无稳定标识，按位置编辑
        <div key={index} className={styles.row}>
          {keyOptions ? (
            <Select
              className={styles.key}
              value={row.key || undefined}
              placeholder={keyPlaceholder}
              options={keyOptions.map((option) => ({
                ...option,
                disabled: option.value !== row.key && used.has(option.value),
              }))}
              onChange={(key: string) => update(index, { key })}
            />
          ) : (
            <Input
              className={styles.key}
              value={row.key}
              placeholder={keyPlaceholder}
              onChange={(e) => update(index, { key: e.target.value })}
            />
          )}
          <Select
            className={styles.values}
            mode="tags"
            open={false}
            suffix={null}
            tokenSeparators={[',', '，', ' ']}
            value={row.values}
            placeholder={valuesPlaceholder}
            onChange={(values: string[]) =>
              update(index, {
                values: values.map((item) => item.trim()).filter(Boolean),
              })
            }
          />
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
        disabled={componentDisabled || rows.length >= max}
        onClick={() =>
          onChange?.([
            ...rows,
            {
              key:
                keyOptions?.find((option) => !used.has(option.value))?.value ??
                '',
              values: [],
            },
          ])
        }
      >
        {addText}
      </Button>
    </div>
  );
};
