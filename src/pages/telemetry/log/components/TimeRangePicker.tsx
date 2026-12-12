/**
 * 时间范围：快捷项（最近 N 分钟 / 小时 / 天）或自定义起止时间。选完即提交查询。
 * 超过数据源允许的跨度的快捷项不可选；当前范围超限（旧链接、换了数据源）时就地提示。
 */
import { DatePicker, Select, Space } from 'antd';
import dayjs from 'dayjs';
import type React from 'react';
import { useMemo } from 'react';
import { useT } from '@/utils/i18n';
import {
  type LogTimeRange,
  presetOptions,
  resolveRange,
  splitMinutes,
} from '../lib/timeRange';

const CUSTOM = -1;

export const TimeRangePicker: React.FC<{
  /** 当前生效的范围 */
  value: LogTimeRange;
  /** 设置里的缺省范围（分钟），保证它在快捷项里 */
  defaultMinutes?: number;
  /** 数据源允许的最大时间跨度（小时） */
  maxRangeHours?: number;
  /** 当前范围是否超限 */
  invalid: boolean;
  disabled?: boolean;
  onChange: (range: LogTimeRange) => void;
}> = ({
  value,
  defaultMinutes,
  maxRangeHours,
  invalid,
  disabled,
  onChange,
}) => {
  const t = useT();
  const currentMinutes = value.kind === 'relative' ? value.minutes : undefined;
  const options = useMemo(
    () => [
      ...presetOptions(maxRangeHours, [defaultMinutes, currentMinutes]).map(
        ({ minutes, disabled: tooLarge }) => {
          const { value: amount, unit } = splitMinutes(minutes);
          return {
            value: minutes,
            label: t(`pages.telemetry.log.range.last.${unit}`, {
              count: amount,
            }),
            disabled: tooLarge,
          };
        },
      ),
      { value: CUSTOM, label: t('pages.telemetry.log.range.custom') },
    ],
    [maxRangeHours, defaultMinutes, currentMinutes, t],
  );

  return (
    <Space.Compact>
      <Select<number>
        style={{ width: 150 }}
        disabled={disabled}
        status={invalid ? 'error' : undefined}
        value={currentMinutes ?? CUSTOM}
        options={options}
        onChange={(next) => {
          if (next !== CUSTOM) {
            onChange({ kind: 'relative', minutes: next });
            return;
          }
          // 切到自定义：从当前范围对应的起止时间开始改
          onChange({ kind: 'absolute', ...resolveRange(value, Date.now()) });
        }}
      />
      {value.kind === 'absolute' && (
        <DatePicker.RangePicker
          showTime
          allowClear={false}
          disabled={disabled}
          status={invalid ? 'error' : undefined}
          value={[dayjs(value.fromMs), dayjs(value.toMs)]}
          onChange={(range) => {
            const from = range?.[0]?.valueOf();
            const to = range?.[1]?.valueOf();
            if (from !== undefined && to !== undefined && to > from) {
              onChange({ kind: 'absolute', fromMs: from, toMs: to });
            }
          }}
        />
      )}
    </Space.Compact>
  );
};
