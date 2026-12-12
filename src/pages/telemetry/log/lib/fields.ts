/**
 * 字段清单（纯函数）：把数据源已映射的标准字段与接口返回的原始字段合成一份，给字段侧栏、过滤条件的字段补全、
 * 展示列的选择共用。标准字段在前；已对应到标准字段的原始字段不再单列，其原始字段名记在标准字段项上。
 */
import { STD_FIELDS } from '@/features/telemetry/meta';
import type {
  LogField,
  LogRow,
  TelemetryStdField,
} from '@/services/telemetry/typings';

export interface FieldItem {
  /** 过滤 / 取值 / 展示列用的字段名：标准字段键或原始字段名 */
  key: string;
  /** 是否标准字段 */
  std: boolean;
  /** 标准字段对应的后端原始字段名（接口给出时） */
  raw?: string;
  /** 后端的类型名，只作展示 */
  type?: string;
}

/** 不用「字段 = 取值」来过滤、也不统计取值的标准字段 */
const NOT_LISTED: readonly TelemetryStdField[] = ['time', 'message'];

export const buildFieldItems = (
  mappedFields: readonly TelemetryStdField[] | undefined,
  fields: readonly LogField[],
): FieldItem[] => {
  const rawByStd = new Map<string, LogField>();
  for (const field of fields) {
    if (field.std && !rawByStd.has(field.std)) rawByStd.set(field.std, field);
  }
  const mapped = new Set<string>(mappedFields ?? []);
  for (const std of rawByStd.keys()) mapped.add(std);
  const out: FieldItem[] = [];
  for (const key of STD_FIELDS) {
    if (!mapped.has(key) || NOT_LISTED.includes(key)) continue;
    const raw = rawByStd.get(key);
    out.push({ key, std: true, raw: raw?.name, type: raw?.type });
  }
  const seen = new Set(out.map((item) => item.key));
  for (const field of fields) {
    if (field.std || !field.name || seen.has(field.name)) continue;
    seen.add(field.name);
    out.push({ key: field.name, std: false, type: field.type });
  }
  return out;
};

/**
 * 数据源不提供字段列表时的退路：从已加载的前若干行里收集出现过的字段名（标准字段在前）。
 */
export const fieldItemsFromRows = (
  rows: readonly LogRow[],
  sample = 200,
): FieldItem[] => {
  const std = new Set<string>();
  const others = new Set<string>();
  for (const row of rows.slice(0, sample)) {
    for (const key of Object.keys(row.std ?? {})) std.add(key);
    for (const key of Object.keys(row.fields ?? {})) others.add(key);
  }
  return [
    ...STD_FIELDS.filter(
      (key) => std.has(key) && !NOT_LISTED.includes(key),
    ).map((key) => ({ key: key as string, std: true })),
    ...[...others]
      .filter((key) => !std.has(key))
      .sort()
      .map((key) => ({ key, std: false })),
  ];
};
