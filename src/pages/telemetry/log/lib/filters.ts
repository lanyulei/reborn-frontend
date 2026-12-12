/**
 * 过滤条件的纯逻辑：规整（去掉没填完整的、按操作符裁剪取值）、从结果里「加入过滤 / 排除」时的合并。
 * 上限与后端 LogFilter 的校验一致。
 */
import { FIELD_NAME_REGEX, FILTER_OP_ORDER } from '@/features/telemetry/meta';
import { utf8Bytes } from '@/features/telemetry/util';
import type { LogFilter, LogFilterOp } from '@/services/telemetry/typings';

export const FILTER_LIMITS = {
  /** 过滤条件至多几个 */
  filters: 20,
  /** in / not_in 至多几个取值 */
  values: 100,
  /** 单个取值至多多少字节 */
  valueBytes: 1024,
  /** 关键字至多多少字符 */
  keyword: 512,
  /** 原生查询至多多少字节 */
  nativeBytes: 4096,
} as const;

/** 操作符要几个取值 */
export type FilterArity = 'none' | 'one' | 'many';

export const filterArity = (op: LogFilterOp): FilterArity => {
  if (op === 'exists' || op === 'not_exists') return 'none';
  if (op === 'in' || op === 'not_in') return 'many';
  return 'one';
};

export const isFilterOp = (value: unknown): value is LogFilterOp =>
  typeof value === 'string' &&
  (FILTER_OP_ORDER as readonly string[]).includes(value);

/**
 * 规整一个过滤条件：字段名不合法、操作符不认识、该带取值却没有取值的返回 undefined；
 * 取值去空、去重、超长的丢弃，并按操作符裁到应有的个数。
 */
export const sanitizeFilter = (filter: {
  field?: unknown;
  op?: unknown;
  values?: unknown;
}): LogFilter | undefined => {
  const field = typeof filter.field === 'string' ? filter.field.trim() : '';
  if (!FIELD_NAME_REGEX.test(field) || !isFilterOp(filter.op)) return undefined;
  const arity = filterArity(filter.op);
  if (arity === 'none') return { field, op: filter.op };
  const raw = Array.isArray(filter.values) ? filter.values : [];
  const values = [
    ...new Set(
      raw.filter(
        (value): value is string =>
          typeof value === 'string' &&
          value !== '' &&
          utf8Bytes(value) <= FILTER_LIMITS.valueBytes,
      ),
    ),
  ].slice(0, arity === 'one' ? 1 : FILTER_LIMITS.values);
  if (values.length === 0) return undefined;
  return { field, op: filter.op, values };
};

/** 规整一组过滤条件（保留顺序，至多 20 个） */
export const sanitizeFilters = (filters: readonly unknown[]): LogFilter[] => {
  const out: LogFilter[] = [];
  for (const item of filters) {
    if (!item || typeof item !== 'object') continue;
    const filter = sanitizeFilter(item as Record<string, unknown>);
    if (filter) out.push(filter);
    if (out.length >= FILTER_LIMITS.filters) break;
  }
  return out;
};

/** 两组过滤条件是否等价（顺序、字段、操作符、取值全部相同） */
export const sameFilters = (
  a: readonly LogFilter[],
  b: readonly LogFilter[],
): boolean => JSON.stringify(a) === JSON.stringify(b);

export type ApplyValueResult = 'added' | 'exists' | 'limit';

const POSITIVE: readonly LogFilterOp[] = ['eq', 'in'];
const NEGATIVE: readonly LogFilterOp[] = ['ne', 'not_in'];

/**
 * 从结果里把「字段 = 取值」加入过滤（include）或排除（exclude）：
 * - 同一字段已有同方向的条件（等于 / 属于，或不等于 / 不属于）时并进去，变成多值条件，而不是再加一行
 *   （两行「等于」是「同时满足」，查不到任何数据）；
 * - 反方向的条件里若有这个取值，先把它拿掉（空了就整行删除），免得自相矛盾；
 * - 已经有了返回 exists；条件数或取值数到上限返回 limit，不改动。
 */
export const applyValueFilter = (
  filters: readonly LogFilter[],
  field: string,
  value: string,
  action: 'include' | 'exclude',
): { filters: LogFilter[]; result: ApplyValueResult } => {
  const same = action === 'include' ? POSITIVE : NEGATIVE;
  const opposite = action === 'include' ? NEGATIVE : POSITIVE;
  const single: LogFilterOp = action === 'include' ? 'eq' : 'ne';
  const multi: LogFilterOp = action === 'include' ? 'in' : 'not_in';
  const unchanged = (result: ApplyValueResult) => ({
    filters: [...filters],
    result,
  });

  const target = filters.findIndex(
    (item) => item.field === field && same.includes(item.op),
  );
  if (target >= 0 && filters[target].values?.includes(value))
    return unchanged('exists');
  if (
    target >= 0 &&
    (filters[target].values?.length ?? 0) >= FILTER_LIMITS.values
  )
    return unchanged('limit');

  // 反方向的条件里去掉这个取值
  const next: LogFilter[] = [];
  let merged = false;
  filters.forEach((item, index) => {
    if (index === target) {
      const values = [...(item.values ?? []), value];
      next.push({ field, op: values.length > 1 ? multi : single, values });
      merged = true;
      return;
    }
    if (item.field === field && opposite.includes(item.op)) {
      const values = (item.values ?? []).filter((v) => v !== value);
      if (values.length === 0) return;
      next.push({
        ...item,
        op:
          values.length === 1
            ? item.op === 'in'
              ? 'eq'
              : item.op === 'not_in'
                ? 'ne'
                : item.op
            : item.op,
        values,
      });
      return;
    }
    next.push(item);
  });
  if (!merged) {
    if (next.length >= FILTER_LIMITS.filters) return unchanged('limit');
    next.push({ field, op: single, values: [value] });
  }
  return { filters: next, result: 'added' };
};
