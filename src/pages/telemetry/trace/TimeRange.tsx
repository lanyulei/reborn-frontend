/**
 * 时间范围：快捷项（近 N 分钟 / 小时 / 天）或自定义起止。快捷项不超过数据源允许的最大跨度；
 * 未选快捷项时用设置里的缺省范围（地址里不写）。
 */
import { DatePicker, Select, Space } from 'antd';
import dayjs from 'dayjs';
import type React from 'react';
import { type Translate, useT } from '@/utils/i18n';
import { RANGE_PRESETS, resolveRange, type TraceRange } from './lib/urlState';

const CUSTOM = 'custom';

/** 分钟数 → 「近 15 分钟」「近 3 小时」「近 7 天」 */
export const rangeLabel = (t: Translate, minutes: number): string => {
  if (minutes % 1440 === 0)
    return t('pages.telemetry.trace.range.days', { n: minutes / 1440 });
  if (minutes % 60 === 0)
    return t('pages.telemetry.trace.range.hours', { n: minutes / 60 });
  return t('pages.telemetry.trace.range.minutes', { n: minutes });
};

export const TimeRange: React.FC<{
  value: TraceRange;
  /** 设置里的缺省范围（分钟） */
  defaultMinutes: number;
  /** 数据源允许的最大跨度（分钟） */
  maxMinutes?: number;
  onChange: (next: TraceRange) => void;
}> = ({ value, defaultMinutes, maxMinutes, onChange }) => {
  const t = useT();
  const cap = maxMinutes ?? Number.POSITIVE_INFINITY;
  const current =
    value.kind === 'preset'
      ? Math.min(value.minutes ?? defaultMinutes, cap)
      : undefined;
  // 缺省范围、地址里带来的分钟数不在快捷项里时补进去
  const minutes = [
    ...new Set([
      ...RANGE_PRESETS,
      Math.min(defaultMinutes, cap),
      ...(current ? [current] : []),
    ]),
  ]
    .filter((item) => item <= cap)
    .sort((a, b) => a - b);

  return (
    <Space.Compact>
      <Select<number | typeof CUSTOM>
        style={{ width: 140 }}
        value={current ?? CUSTOM}
        options={[
          ...minutes.map((item) => ({
            value: item,
            label: rangeLabel(t, item),
          })),
          { value: CUSTOM, label: t('pages.telemetry.trace.range.custom') },
        ]}
        onChange={(next) => {
          if (next === CUSTOM) {
            // 从当前生效的范围开始改
            onChange({
              kind: 'custom',
              ...resolveRange(value, defaultMinutes, maxMinutes, Date.now()),
            });
          } else {
            onChange({
              kind: 'preset',
              minutes: next === defaultMinutes ? undefined : next,
            });
          }
        }}
      />
      {value.kind === 'custom' && (
        <DatePicker.RangePicker
          showTime
          allowClear={false}
          value={[dayjs(value.fromMs), dayjs(value.toMs)]}
          maxDate={dayjs().endOf('day')}
          onChange={(dates) => {
            const [from, to] = dates ?? [];
            if (from && to?.isAfter(from))
              onChange({
                kind: 'custom',
                fromMs: from.valueOf(),
                toMs: to.valueOf(),
              });
          }}
        />
      )}
    </Space.Compact>
  );
};
