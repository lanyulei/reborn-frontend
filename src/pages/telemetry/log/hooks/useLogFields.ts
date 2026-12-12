/**
 * 字段与字段取值：字段列表给侧栏与过滤条件的字段补全用，取值给侧栏的高频取值与过滤条件的取值补全用。
 * 都是辅助数据：失败按空列表处理，不提示，不影响检索。
 */
import { useQuery } from '@umijs/max';
import { listLogFields, listLogFieldValues } from '@/services/telemetry/log';
import type {
  LogField,
  LogFieldValue,
  LogQueryBase,
} from '@/services/telemetry/typings';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

const NO_FIELDS: LogField[] = [];
const NO_VALUES: LogFieldValue[] = [];

/** 数据源在时间范围内出现过的字段 */
export const useLogFields = (
  range: { datasourceId: string; fromMs: number; toMs: number } | undefined,
  enabled: boolean,
) => {
  const { data, isFetching } = useQuery<LogField[]>({
    ...PAGE_QUERY_OPTIONS,
    queryKey: [
      'telemetry',
      'log',
      'fields',
      range?.datasourceId,
      range?.fromMs,
      range?.toMs,
    ],
    enabled: enabled && !!range,
    // 换时间范围重新加载期间先留着上一次的字段，补全不至于清空
    placeholderData: (previous) => previous,
    queryFn: async ({ signal }): Promise<LogField[]> => {
      if (!range) return NO_FIELDS;
      try {
        return await listLogFields(range, { signal, silent: true });
      } catch {
        return NO_FIELDS;
      }
    },
  });
  return { fields: data ?? NO_FIELDS, loading: isFetching };
};

/** 某个字段在给定条件下出现次数最多的取值（缺省 20 个） */
export const useLogFieldValues = (
  base: LogQueryBase | undefined,
  field: string | undefined,
  options: {
    unmask?: boolean;
    /** 返回的取值个数；不传取后端的缺省值 20，上限 500 */
    limit?: number;
    enabled: boolean;
  },
) => {
  const { unmask = false, limit, enabled } = options;
  const { data, isFetching } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['telemetry', 'log', 'field-values', base, field, unmask, limit],
    enabled: enabled && !!base && !!field,
    queryFn: async ({ signal }): Promise<LogFieldValue[]> => {
      if (!base || !field) return NO_VALUES;
      try {
        return await listLogFieldValues(
          {
            ...base,
            field,
            ...(unmask ? { unmask: true } : {}),
            ...(limit ? { limit } : {}),
          },
          { signal, silent: true },
        );
      } catch {
        return NO_VALUES;
      }
    },
  });
  return { values: data ?? NO_VALUES, loading: isFetching };
};
