/**
 * ProTable 公共适配：分页结果 → 表格数据源、筛选参数归一化、通用筛选列工厂。
 * 页面只保留与自身接口相关的参数拼装。
 */
import type { ProColumns } from '@ant-design/pro-components';
import dayjs, { type Dayjs } from 'dayjs';
import type { PagedResult } from '@/services/system/typings';
import type { Translate } from './i18n';

/** 后端分页结果 → ProTable request 返回值（total 为 int64 字符串） */
export const toTableResult = <T>(result: PagedResult<T>) => ({
  // protojson 省略零值：空列表 / 总数 0 时字段缺失
  data: result.items ?? [],
  total: Number(result.total ?? 0),
  success: true,
});

/**
 * valueEnum 布尔筛选经表单序列化为 'true' / 'false' 字符串，此处归一化回布尔；
 * 未选择（空/其他）= 不过滤。
 */
export const parseBoolParam = (value: unknown): boolean | undefined => {
  if (value === true || value === 'true') return true;
  if (value === false || value === 'false') return false;
  return undefined;
};

/** 时间范围快捷项：从此刻往前推的时长（半年 / 一年按自然月、年推算） */
const TIME_RANGE_PRESETS: {
  key: string;
  amount: number;
  unit: 'day' | 'month' | 'year';
}[] = [
  { key: 'day1', amount: 1, unit: 'day' },
  { key: 'day3', amount: 3, unit: 'day' },
  { key: 'day7', amount: 7, unit: 'day' },
  { key: 'day15', amount: 15, unit: 'day' },
  { key: 'day30', amount: 30, unit: 'day' },
  { key: 'day90', amount: 90, unit: 'day' },
  { key: 'month6', amount: 6, unit: 'month' },
  { key: 'year1', amount: 1, unit: 'year' },
];

/**
 * 「最近 N」快捷时间范围，给按时间筛选历史数据的 RangePicker 的 presets 用（选择面板自带的快捷项）。
 * value 是函数：点击时才取当下，页面开久了终点也不会停在打开的时刻。
 */
export const timeRangePresets = (t: Translate) =>
  TIME_RANGE_PRESETS.map(({ key, amount, unit }) => ({
    label: t(`common.timeRange.preset.${key}`),
    value: (): [Dayjs, Dayjs] => {
      const now = dayjs();
      return [now.subtract(amount, unit), now];
    },
  }));

/**
 * 时间范围筛选项在搜索栅格里占的格数（手写同类筛选项的页面也用它，保持一致）。一格放不下两个带秒的时间
 * （每个约 140px）。必须是整数：搜索栏按「格数之和 > 可显示格数」隐藏筛选项、按「span 之和 >= 24」决定有没有
 * 「展开」按钮，小数会让两者对不上——筛选项被藏起来却没有「展开」可点。
 */
export const TIME_RANGE_COL_SIZE = 2;

/** 时间范围选择框的宽度上限：够放两个带秒的时间即可，不随两格的宽度拉满（否则框里大半是空的） */
export const TIME_RANGE_PICKER_STYLE = { maxWidth: 400 } as const;

/**
 * 「时间范围」筛选列（仅搜索表单，不入表格）：本地时间 → UTC ISO（RFC3339），
 * 映射为后端的起止查询参数名（如 createTimeStart/createTimeEnd、startTime/endTime）。
 */
export const timeRangeColumn = <T>(
  t: Translate,
  keys: { start: string; end: string },
): ProColumns<T> => ({
  title: t('common.column.timeRange'),
  dataIndex: 'timeRange',
  valueType: 'dateTimeRange',
  hideInTable: true,
  colSize: TIME_RANGE_COL_SIZE,
  fieldProps: { presets: timeRangePresets(t), style: TIME_RANGE_PICKER_STYLE },
  search: {
    transform: (value: [string, string]) => ({
      [keys.start]: value?.[0] ? dayjs(value[0]).toISOString() : undefined,
      [keys.end]: value?.[1] ? dayjs(value[1]).toISOString() : undefined,
    }),
  },
});

/**
 * 「更新时间」列：各列表页共用的展示列（不参与搜索表单）。
 * 列宽沿用各页面既有值（160 / 170），由调用方传入。
 */
export const updateTimeColumn = <T>(
  t: Translate,
  width = 160,
): ProColumns<T> => ({
  title: t('common.column.updateTime'),
  dataIndex: 'updateTime',
  valueType: 'dateTime',
  search: false,
  width,
});
