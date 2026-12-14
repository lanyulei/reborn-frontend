/**
 * 过滤构造器：关键字 + 若干行条件（字段、运算符、取值）。字段可选标准字段与该数据源的原始字段，也可手输；
 * 取值的补全来自字段取值接口（聚焦到取值输入框时才请求，只按数据源与时间范围统计，不受其它条件影响）。
 * 这里只改草稿：按回车或点「查询」才提交。
 */
import {
  DeleteOutlined,
  PlusOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import { AutoComplete, Button, Input, Select } from 'antd';
import { createStyles } from 'antd-style';
import type React from 'react';
import { memo, useCallback, useMemo, useRef, useState } from 'react';
import {
  FIELD_NAME_REGEX,
  FILTER_OP_META,
  FILTER_OP_ORDER,
  STD_FIELD_META,
} from '@/features/telemetry/meta';
import type {
  LogFilter,
  LogFilterOp,
  LogQueryBase,
  TelemetryStdField,
} from '@/services/telemetry/typings';
import { useT } from '@/utils/i18n';
import { useLogFieldValues } from '../hooks/useLogFields';
import type { FieldItem } from '../lib/fields';
import { FILTER_LIMITS, filterArity } from '../lib/filters';

const useStyles = createStyles(({ token, css }) => ({
  wrap: css`
    display: flex;
    flex-direction: column;
    gap: ${token.marginXS}px;
  `,
  row: css`
    display: flex;
    gap: ${token.marginXS}px;
    align-items: flex-start;
  `,
  field: css`
    flex: none;
    width: 240px;
  `,
  op: css`
    flex: none;
    width: 132px;
  `,
  values: css`
    flex: 1;
    min-width: 0;
  `,
}));

type Styles = ReturnType<typeof useStyles>['styles'];

/** 取值补全给多少个候选（接口缺省 20，上限 500） */
const SUGGEST_VALUES = 50;

interface FilterRowProps {
  index: number;
  filter: LogFilter;
  styles: Styles;
  fieldOptions: {
    label: string;
    options: { value: string; label: string }[];
  }[];
  opOptions: { value: LogFilterOp; label: string }[];
  /** 取值补全的统计范围；数据源不支持统计取值时为 undefined */
  suggestBase: LogQueryBase | undefined;
  onChange: (index: number, filter: LogFilter) => void;
  onRemove: (index: number) => void;
  onSubmit: () => void;
}

const FilterRow: React.FC<FilterRowProps> = memo(
  ({
    index,
    filter,
    styles,
    fieldOptions,
    opOptions,
    suggestBase,
    onChange,
    onRemove,
    onSubmit,
  }) => {
    const t = useT();
    const arity = filterArity(filter.op);
    // 取值输入框聚焦期间才去取补全（离开后不再跟着字段 / 时间范围的变化重新取）
    const [focused, setFocused] = useState(false);
    const [open, setOpen] = useState(false);
    const { values } = useLogFieldValues(suggestBase, filter.field, {
      limit: SUGGEST_VALUES,
      enabled:
        focused && arity !== 'none' && FIELD_NAME_REGEX.test(filter.field),
    });
    const valueOptions = useMemo(
      () =>
        values
          .filter((entry) => entry.value)
          .map((entry) => ({ value: entry.value ?? '' })),
      [values],
    );

    return (
      <div className={styles.row}>
        <AutoComplete
          className={styles.field}
          value={filter.field}
          options={fieldOptions}
          placeholder={t('pages.telemetry.log.filter.field')}
          showSearch={{
            // 选项是分组的：回调收到的是组内的一项（字段名 + 显示名），两者任一包含输入即匹配
            filterOption: (input, option) => {
              const item = option as
                | { value?: string; label?: string }
                | undefined;
              return `${item?.value ?? ''} ${item?.label ?? ''}`
                .toLowerCase()
                .includes(input.toLowerCase());
            },
          }}
          onChange={(field: string) => onChange(index, { ...filter, field })}
        />
        <Select<LogFilterOp>
          className={styles.op}
          value={filter.op}
          options={opOptions}
          onChange={(op) => {
            const next = filterArity(op);
            const kept = filter.values ?? [];
            onChange(index, {
              ...filter,
              op,
              values:
                next === 'none' ? [] : next === 'one' ? kept.slice(0, 1) : kept,
            });
          }}
        />
        {arity === 'many' ? (
          <Select<string[]>
            mode="tags"
            className={styles.values}
            value={filter.values ?? []}
            options={valueOptions}
            maxCount={FILTER_LIMITS.values}
            tokenSeparators={[',']}
            placeholder={t('pages.telemetry.log.filter.values')}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onChange={(next) => onChange(index, { ...filter, values: next })}
          />
        ) : arity === 'one' ? (
          <AutoComplete
            className={styles.values}
            value={filter.values?.[0] ?? ''}
            options={valueOptions}
            defaultActiveFirstOption={false}
            placeholder={t('pages.telemetry.log.filter.value')}
            showSearch={{
              filterOption: (input, option) =>
                String(option?.value ?? '')
                  .toLowerCase()
                  .includes(input.toLowerCase()),
            }}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onOpenChange={setOpen}
            onChange={(next: string) =>
              onChange(index, { ...filter, values: next ? [next] : [] })
            }
            onInputKeyDown={(event) => {
              // 下拉收起时回车 = 提交查询；展开时回车留给选择候选项
              if (event.key === 'Enter' && !open) onSubmit();
            }}
          />
        ) : (
          <Input
            className={styles.values}
            disabled
            placeholder={t('pages.telemetry.log.filter.noValue')}
          />
        )}
        <Button
          type="text"
          icon={<DeleteOutlined />}
          title={t('common.action.remove')}
          aria-label={t('common.action.remove')}
          onClick={() => onRemove(index)}
        />
      </div>
    );
  },
);

export const FilterBuilder: React.FC<{
  filters: readonly LogFilter[];
  keyword: string;
  /** 可选的字段（标准字段在前） */
  fieldItems: readonly FieldItem[];
  suggestBase: LogQueryBase | undefined;
  disabled?: boolean;
  onFiltersChange: (filters: LogFilter[]) => void;
  onKeywordChange: (keyword: string) => void;
  onSubmit: () => void;
}> = ({
  filters,
  keyword,
  fieldItems,
  suggestBase,
  disabled,
  onFiltersChange,
  onKeywordChange,
  onSubmit,
}) => {
  const { styles } = useStyles();
  const t = useT();

  const fieldOptions = useMemo(() => {
    const std = fieldItems.filter((item) => item.std);
    const raw = fieldItems.filter((item) => !item.std);
    return [
      {
        label: t('pages.telemetry.log.filter.group.std'),
        options: std.map((item) => ({
          value: item.key,
          label: t('pages.telemetry.nameWithDetail', {
            name: t(STD_FIELD_META[item.key as TelemetryStdField].textId),
            detail: item.key,
          }),
        })),
      },
      {
        label: t('pages.telemetry.log.filter.group.raw'),
        options: raw.map((item) => ({ value: item.key, label: item.key })),
      },
    ].filter((group) => group.options.length > 0);
  }, [fieldItems, t]);

  const opOptions = useMemo(
    () =>
      FILTER_OP_ORDER.map((op) => ({
        value: op,
        label: t(FILTER_OP_META[op].textId),
      })),
    [t],
  );

  // 每行一个只在本组件里用的标识（不进地址栏、不进保存的查询）：删掉中间一行时其余行不重挂，焦点不跳。
  // 条件被整体换掉（提交时去掉没填完整的、套用保存的查询）时按位置对齐，多退少补
  const rowKeys = useRef<number[]>([]);
  const nextRowKey = useRef(0);
  while (rowKeys.current.length < filters.length) {
    rowKeys.current.push(nextRowKey.current++);
  }
  rowKeys.current.length = filters.length;

  // 回调里要读最新值，又不想让回调的引用随每次输入变化（否则 FilterRow 的 memo 不起作用）
  const latest = useRef({ filters, onFiltersChange, onSubmit });
  latest.current = { filters, onFiltersChange, onSubmit };
  const change = useCallback((index: number, filter: LogFilter) => {
    const current = latest.current;
    current.onFiltersChange(
      current.filters.map((item, i) => (i === index ? filter : item)),
    );
  }, []);
  const remove = useCallback((index: number) => {
    const current = latest.current;
    rowKeys.current.splice(index, 1);
    current.onFiltersChange(current.filters.filter((_, i) => i !== index));
  }, []);
  const submit = useCallback(() => latest.current.onSubmit(), []);

  return (
    <div className={styles.wrap}>
      <Input
        allowClear
        disabled={disabled}
        value={keyword}
        maxLength={FILTER_LIMITS.keyword}
        prefix={<SearchOutlined />}
        placeholder={t('pages.telemetry.log.keyword.placeholder')}
        onChange={(event) => onKeywordChange(event.target.value)}
        onPressEnter={onSubmit}
      />
      {filters.map((filter, index) => (
        <FilterRow
          key={rowKeys.current[index]}
          index={index}
          filter={filter}
          styles={styles}
          fieldOptions={fieldOptions}
          opOptions={opOptions}
          suggestBase={suggestBase}
          onChange={change}
          onRemove={remove}
          onSubmit={submit}
        />
      ))}
      <div>
        <Button
          type="dashed"
          size="small"
          icon={<PlusOutlined />}
          disabled={disabled || filters.length >= FILTER_LIMITS.filters}
          onClick={() =>
            onFiltersChange([...filters, { field: '', op: 'eq', values: [] }])
          }
        >
          {t('pages.telemetry.log.filter.add')}
        </Button>
      </div>
    </div>
  );
};
