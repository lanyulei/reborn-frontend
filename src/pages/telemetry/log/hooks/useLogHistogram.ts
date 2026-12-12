/**
 * 直方图：与列表同时、单独请求，互不阻塞。请求失败按「没有直方图」处理（返回 null），不影响列表。
 * 换条件重新加载期间先留着上一次的图（stale=true，调用方把它画淡一点），免得版面来回跳。
 */
import { useQuery } from '@umijs/max';
import { useMemo } from 'react';
import { getLogHistogram } from '@/services/telemetry/log';
import type {
  LogHistogramResult,
  LogQueryBase,
} from '@/services/telemetry/typings';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { buildHistogram } from '../lib/histogram';

interface Loaded {
  result: LogHistogramResult;
  fromMs: number;
  toMs: number;
}

export const useLogHistogram = (
  base: LogQueryBase | undefined,
  options: { runAt: number; enabled: boolean },
) => {
  const { runAt, enabled } = options;
  const { data, isPlaceholderData } = useQuery<Loaded | null>({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['telemetry', 'log', 'histogram', base, runAt],
    enabled: enabled && !!base,
    placeholderData: (previous) => previous,
    queryFn: async ({ signal }): Promise<Loaded | null> => {
      if (!base) return null;
      try {
        const result = await getLogHistogram(base, { signal, silent: true });
        return { result, fromMs: base.fromMs, toMs: base.toMs };
      } catch {
        return null;
      }
    },
  });
  const model = useMemo(
    () =>
      data ? buildHistogram(data.result, data.fromMs, data.toMs) : undefined,
    [data],
  );
  return { model, stale: isPlaceholderData };
};
