/**
 * 字段侧栏：数据源在时间范围内出现过的字段（标准字段在前并标出）。点开一个字段看它在当前检索条件下
 * 出现最多的取值，可一键加入过滤或排除；每个字段可以切换是否显示为列。
 */
import {
  MinusCircleOutlined,
  PlusCircleOutlined,
  RightOutlined,
  TableOutlined,
} from '@ant-design/icons';
import { Button, Empty, Input, Spin } from 'antd';
import { createStyles } from 'antd-style';
import type React from 'react';
import { memo, useMemo, useState } from 'react';
import { STD_FIELD_META } from '@/features/telemetry/meta';
import type {
  LogQueryBase,
  TelemetryStdField,
} from '@/services/telemetry/typings';
import { formatNumber } from '@/utils/format';
import { useT } from '@/utils/i18n';
import { useLogFieldValues } from '../hooks/useLogFields';
import type { FieldItem } from '../lib/fields';

const useStyles = createStyles(({ token, css }) => ({
  side: css`
    display: flex;
    flex: none;
    flex-direction: column;
    width: 260px;
    height: calc(100vh - 260px);
    min-height: 480px;
    background: ${token.colorBgContainer};
    border: ${token.lineWidth}px solid ${token.colorBorderSecondary};
    border-radius: ${token.borderRadiusLG}px;
  `,
  head: css`
    padding: ${token.paddingSM}px;
    border-bottom: ${token.lineWidth}px solid ${token.colorSplit};
  `,
  title: css`
    margin-bottom: ${token.marginXS}px;
    color: ${token.colorText};
    font-weight: 600;
  `,
  list: css`
    flex: 1;
    min-height: 0;
    overflow: auto;
    padding: ${token.paddingXXS}px 0;
  `,
  item: css`
    display: flex;
    gap: ${token.marginXXS}px;
    align-items: center;
    padding: 2px ${token.paddingXS}px 2px ${token.paddingSM}px;
    cursor: pointer;
    &:hover {
      background: ${token.colorFillTertiary};
    }
  `,
  itemStatic: css`
    cursor: default;
  `,
  caret: css`
    flex: none;
    color: ${token.colorTextQuaternary};
    font-size: ${token.fontSizeSM - 2}px;
    transition: transform ${token.motionDurationFast};
  `,
  caretOpen: css`
    transform: rotate(90deg);
  `,
  name: css`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: ${token.colorText};
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  std: css`
    flex: none;
    color: ${token.colorPrimary};
    font-size: ${token.fontSizeSM}px;
  `,
  // 类型名可能很长（ClickHouse 的 Map(LowCardinality(String), String)）：让它收缩并截断，不把字段名挤没
  type: css`
    flex: 0 1 auto;
    min-width: 0;
    max-width: 45%;
    overflow: hidden;
    color: ${token.colorTextQuaternary};
    font-size: ${token.fontSizeSM}px;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  columnOn: css`
    color: ${token.colorPrimary};
  `,
  values: css`
    padding: 2px ${token.paddingXS}px ${token.paddingXS}px ${token.paddingLG}px;
    background: ${token.colorFillQuaternary};
  `,
  value: css`
    display: flex;
    gap: ${token.marginXXS}px;
    align-items: center;
    font-size: ${token.fontSizeSM}px;
    line-height: 24px;
  `,
  valueText: css`
    flex: 1;
    min-width: 0;
    overflow: hidden;
    color: ${token.colorTextSecondary};
    font-family: ${token.fontFamilyCode};
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  valueCount: css`
    flex: none;
    color: ${token.colorTextTertiary};
    font-variant-numeric: tabular-nums;
  `,
  hint: css`
    padding: ${token.paddingXXS}px 0;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
}));

type Styles = ReturnType<typeof useStyles>['styles'];

interface FieldRowProps {
  item: FieldItem;
  styles: Styles;
  base: LogQueryBase | undefined;
  unmask: boolean;
  /** 数据源是否支持统计字段取值 */
  valuesSupported: boolean;
  /** 能否加入过滤 / 排除（过滤构造器模式） */
  filterable: boolean;
  /** 是否已显示为列 */
  isColumn: boolean;
  onToggleColumn: (key: string) => void;
  onFilter: (
    field: string,
    value: string,
    action: 'include' | 'exclude',
  ) => void;
}

/** 一个字段的高频取值：点开字段时才挂载、才请求 */
const FieldValues: React.FC<
  Pick<
    FieldRowProps,
    'styles' | 'base' | 'unmask' | 'filterable' | 'onFilter'
  > & {
    field: string;
  }
> = ({ field, styles, base, unmask, filterable, onFilter }) => {
  const t = useT();
  const { values, loading } = useLogFieldValues(base, field, {
    unmask,
    enabled: true,
  });
  return (
    <div className={styles.values}>
      {loading && values.length === 0 ? (
        <Spin size="small" />
      ) : values.length === 0 ? (
        <div className={styles.hint}>
          {t('pages.telemetry.log.field.noValues')}
        </div>
      ) : (
        values.map((entry) => {
          const value = entry.value ?? '';
          return (
            <div key={value} className={styles.value}>
              <span className={styles.valueText} title={value}>
                {value || t('pages.telemetry.log.field.emptyValue')}
              </span>
              <span className={styles.valueCount}>
                {formatNumber(entry.count ?? 0)}
              </span>
              {filterable && value !== '' && (
                <>
                  <Button
                    type="text"
                    size="small"
                    icon={<PlusCircleOutlined />}
                    title={t('pages.telemetry.log.field.include')}
                    aria-label={t('pages.telemetry.log.field.include')}
                    onClick={() => onFilter(field, value, 'include')}
                  />
                  <Button
                    type="text"
                    size="small"
                    icon={<MinusCircleOutlined />}
                    title={t('pages.telemetry.log.field.exclude')}
                    aria-label={t('pages.telemetry.log.field.exclude')}
                    onClick={() => onFilter(field, value, 'exclude')}
                  />
                </>
              )}
            </div>
          );
        })
      )}
    </div>
  );
};

const FieldRow: React.FC<FieldRowProps> = memo(
  ({
    item,
    styles,
    base,
    unmask,
    valuesSupported,
    filterable,
    isColumn,
    onToggleColumn,
    onFilter,
  }) => {
    const t = useT();
    const [open, setOpen] = useState(false);
    const label = item.std
      ? t(STD_FIELD_META[item.key as TelemetryStdField].textId)
      : item.key;
    return (
      <>
        <div
          className={`${styles.item} ${valuesSupported ? '' : styles.itemStatic}`}
          title={item.std && item.raw ? `${item.key} → ${item.raw}` : item.key}
          onClick={() => valuesSupported && setOpen((value) => !value)}
        >
          {valuesSupported && (
            <RightOutlined
              className={`${styles.caret} ${open ? styles.caretOpen : ''}`}
            />
          )}
          <span className={styles.name} title={label}>
            {label}
          </span>
          {item.std ? (
            <span className={styles.std}>
              {t('pages.telemetry.log.field.std')}
            </span>
          ) : (
            item.type && (
              <span className={styles.type} title={item.type}>
                {item.type}
              </span>
            )
          )}
          <Button
            type="text"
            size="small"
            className={isColumn ? styles.columnOn : undefined}
            icon={<TableOutlined />}
            title={t(
              isColumn
                ? 'pages.telemetry.log.field.columnOff'
                : 'pages.telemetry.log.field.columnOn',
            )}
            aria-label={t(
              isColumn
                ? 'pages.telemetry.log.field.columnOff'
                : 'pages.telemetry.log.field.columnOn',
            )}
            onClick={(event) => {
              event.stopPropagation();
              onToggleColumn(item.key);
            }}
          />
        </div>
        {open && (
          <FieldValues
            field={item.key}
            styles={styles}
            base={base}
            unmask={unmask}
            filterable={filterable}
            onFilter={onFilter}
          />
        )}
      </>
    );
  },
);

export const FieldSidebar: React.FC<{
  items: readonly FieldItem[];
  loading: boolean;
  base: LogQueryBase | undefined;
  unmask: boolean;
  valuesSupported: boolean;
  filterable: boolean;
  columns: readonly string[];
  onToggleColumn: (key: string) => void;
  onFilter: FieldRowProps['onFilter'];
}> = ({
  items,
  loading,
  base,
  unmask,
  valuesSupported,
  filterable,
  columns,
  onToggleColumn,
  onFilter,
}) => {
  const { styles } = useStyles();
  const t = useT();
  const [search, setSearch] = useState('');
  const shown = useMemo(() => {
    const needle = search.trim().toLowerCase();
    if (!needle) return items;
    return items.filter(
      (item) =>
        item.key.toLowerCase().includes(needle) ||
        (item.raw ?? '').toLowerCase().includes(needle) ||
        (item.std &&
          t(STD_FIELD_META[item.key as TelemetryStdField].textId)
            .toLowerCase()
            .includes(needle)),
    );
  }, [items, search, t]);

  return (
    <div className={styles.side}>
      <div className={styles.head}>
        <div className={styles.title}>
          {t('pages.telemetry.log.field.title', { count: items.length })}
        </div>
        <Input
          allowClear
          size="small"
          value={search}
          placeholder={t('pages.telemetry.log.field.search')}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>
      <div className={styles.list}>
        {shown.length === 0 ? (
          loading ? (
            <Spin size="small" style={{ margin: 12 }} />
          ) : (
            <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
          )
        ) : (
          shown.map((item) => (
            <FieldRow
              key={`${item.std ? 's' : 'f'}:${item.key}`}
              item={item}
              styles={styles}
              base={base}
              unmask={unmask}
              valuesSupported={valuesSupported}
              filterable={filterable}
              isColumn={columns.includes(item.key)}
              onToggleColumn={onToggleColumn}
              onFilter={onFilter}
            />
          ))
        )}
      </div>
    </div>
  );
};
