/**
 * 把可分享的页面状态放进地址栏（CLAUDE.md「State」）：刷新不丢、链接可以直接发给别人。
 * 统计页的时间范围与筛选都走这里；取值非法（手改地址、旧链接）时退回缺省值，不报错。
 */
import { useSearchParams } from '@umijs/max';
import dayjs, { type Dayjs } from 'dayjs';
import { useMemo } from 'react';

type Patch = Record<string, string | number | undefined>;

/** 地址栏参数 + 局部更新（值为 undefined / 空串即删除该参数）。一次交互里的多项改动要合成一次调用。 */
export const useUrlParams = (): [URLSearchParams, (next: Patch) => void] => {
  const [params, setParams] = useSearchParams();
  const patch = (next: Patch) => {
    const copy = new URLSearchParams(params);
    for (const [key, value] of Object.entries(next)) {
      if (value === undefined || value === '') copy.delete(key);
      else copy.set(key, String(value));
    }
    setParams(copy, { replace: true });
  };
  return [params, patch];
};

/** 「近 N 天」：取值须在 options 里，否则用 fallback；等于 fallback 时不写进地址栏。 */
export const useDaysParam = <N extends number>(
  options: readonly N[],
  fallback: N,
  key = 'days',
): [N, (days: N) => void] => {
  const [params, patch] = useUrlParams();
  const raw = Number(params.get(key));
  const days = options.includes(raw as N) ? (raw as N) : fallback;
  return [
    days,
    (next) => patch({ [key]: next === fallback ? undefined : next }),
  ];
};

/** 枚举型参数：取值须在 options 里，否则用 fallback；等于 fallback 时不写进地址栏。 */
export const useEnumParam = <V extends string>(
  key: string,
  options: readonly V[],
  fallback: V,
): [V, (value: V) => void] => {
  const [params, patch] = useUrlParams();
  const raw = params.get(key) as V | null;
  const value = raw && options.includes(raw) ? raw : fallback;
  return [
    value,
    (next) => patch({ [key]: next === fallback ? undefined : next }),
  ];
};

const DAY = 'YYYY-MM-DD';

/**
 * 统计页的时间范围：预设天数或自定义起止日（range / from / to）。
 * custom 是首尾两个自然日（都含）；起止非法、晚于今天或超过 maxDays 天时按预设处理。
 */
export const useStatRange = <N extends number>(
  presets: readonly N[],
  fallback: N,
  maxDays: number,
): {
  preset: N | 'custom';
  custom?: [Dayjs, Dayjs];
  /** 切到预设；切到自定义时从 current（当前生效的首尾两天）开始改 */
  setPreset: (next: N | 'custom', current: [Dayjs, Dayjs]) => void;
  setCustom: (range: [Dayjs, Dayjs]) => void;
} => {
  const [params, patch] = useUrlParams();
  const from = params.get('from');
  const to = params.get('to');
  const custom = useMemo<[Dayjs, Dayjs] | undefined>(() => {
    if (!from || !to) return undefined;
    // 不依赖 dayjs 的自定义格式插件：先按本地日期解析，再回写比对，挡掉 2026-02-31 这类取值
    const a = dayjs(from);
    const b = dayjs(to);
    const ok =
      a.isValid() &&
      b.isValid() &&
      a.format(DAY) === from &&
      b.format(DAY) === to &&
      !b.isBefore(a) &&
      !b.isAfter(dayjs().endOf('day')) &&
      b.diff(a, 'day') < maxDays;
    return ok ? [a, b] : undefined;
  }, [from, to, maxDays]);
  const raw = params.get('range');
  const preset: N | 'custom' =
    raw === 'custom' && custom
      ? 'custom'
      : presets.includes(Number(raw) as N)
        ? (Number(raw) as N)
        : fallback;
  const writeCustom = (range: [Dayjs, Dayjs]) =>
    patch({
      range: 'custom',
      from: range[0].format(DAY),
      to: range[1].format(DAY),
    });
  return {
    preset,
    custom: preset === 'custom' ? custom : undefined,
    setPreset: (next, current) => {
      if (next === 'custom') writeCustom(current);
      else
        patch({
          range: next === fallback ? undefined : next,
          from: undefined,
          to: undefined,
        });
    },
    setCustom: writeCustom,
  };
};
