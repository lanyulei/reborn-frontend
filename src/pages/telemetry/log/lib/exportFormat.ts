/**
 * 导出的文件格式（纯函数）：NDJSON（一行一个 JSON 对象）与 CSV（RFC 4180，带 UTF-8 BOM 以便表格软件识别编码）。
 */
import { STD_FIELDS } from '@/features/telemetry/meta';
import type { LogRow } from '@/services/telemetry/typings';
import { tsNsToIso } from './rows';

export type ExportFormat = 'ndjson' | 'csv';

/** 一行日志 → NDJSON 的一行（不含换行符） */
export const rowToNdjson = (row: LogRow): string =>
  JSON.stringify({
    time: tsNsToIso(row.tsNs),
    level: row.level ?? '',
    message: row.message ?? '',
    std: row.std ?? {},
    fields: row.fields ?? {},
  });

/** 表格软件会把这些字符开头的单元格当成公式执行 */
const FORMULA_START = /^[=+\-@\t\r]/;

/**
 * CSV 单元格：含逗号、引号、换行时用引号包起来，引号写两遍；以 = + - @ 开头的内容前面加一个单引号，
 * 防止在表格软件里被当成公式执行（日志内容不可信）。
 */
export const csvCell = (value: string | undefined): string => {
  let text = value ?? '';
  if (FORMULA_START.test(text)) text = `'${text}`;
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

const FIXED_COLUMNS = ['time', 'level', 'message'] as const;

/**
 * CSV 的列：时间、级别、正文，然后是这批行里出现过的标准字段（按固定顺序），最后是其余字段（按名称排序）。
 * 其余字段与标准字段重名时加 fields. 前缀区分。
 */
export const csvColumns = (
  rows: readonly LogRow[],
): { header: string; get: (row: LogRow) => string | undefined }[] => {
  const stdSeen = new Set<string>();
  const fieldSeen = new Set<string>();
  for (const row of rows) {
    for (const key of Object.keys(row.std ?? {})) stdSeen.add(key);
    for (const key of Object.keys(row.fields ?? {})) fieldSeen.add(key);
  }
  const fixed = new Set<string>(FIXED_COLUMNS);
  const stdKeys = STD_FIELDS.filter(
    (key) => stdSeen.has(key) && !fixed.has(key),
  );
  const reserved = new Set<string>([...FIXED_COLUMNS, ...stdKeys]);
  return [
    { header: 'time', get: (row: LogRow) => tsNsToIso(row.tsNs) },
    { header: 'level', get: (row: LogRow) => row.level },
    { header: 'message', get: (row: LogRow) => row.message },
    ...stdKeys.map((key) => ({
      header: key as string,
      get: (row: LogRow) => row.std?.[key],
    })),
    ...[...fieldSeen].sort().map((key) => ({
      header: reserved.has(key) ? `fields.${key}` : key,
      get: (row: LogRow) => row.fields?.[key],
    })),
  ];
};

/** 一批行 → CSV 文本（含表头与 BOM，行尾 CRLF） */
export const rowsToCsv = (rows: readonly LogRow[]): string => {
  const columns = csvColumns(rows);
  const lines = [columns.map((column) => csvCell(column.header)).join(',')];
  for (const row of rows) {
    lines.push(columns.map((column) => csvCell(column.get(row))).join(','));
  }
  return `\uFEFF${lines.join('\r\n')}\r\n`;
};

/** 导出文件名：logs-<数据源名>-<年月日-时分秒>.<扩展名>，数据源名里不适合做文件名的字符换成下划线 */
export const exportFilename = (
  datasourceName: string,
  format: ExportFormat,
  stamp: string,
): string => {
  const safe =
    datasourceName
      .replace(/[^\p{L}\p{N}._-]+/gu, '_')
      .replace(/^_+|_+$/g, '') || 'datasource';
  return `logs-${safe}-${stamp}.${format === 'csv' ? 'csv' : 'ndjson'}`;
};

/** 导出时每次请求取多少行（后端 export=true 时单次上限 5000） */
export const EXPORT_PAGE_SIZE = 5000;

/** 这一页该取多少行：不超过单次上限，也不超过还差的行数 */
export const nextExportLimit = (done: number, max: number): number =>
  Math.max(0, Math.min(EXPORT_PAGE_SIZE, max - done));
