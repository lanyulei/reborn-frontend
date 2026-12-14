/**
 * 资源成本的 CSV 导出（纯函数）：RFC 4180，带 UTF-8 BOM 以便表格软件识别编码。
 * 金额按后端给的十进制文本原样写入，不经浮点；以 = + - @ 开头的单元格前面加一个单引号，防止资源名称、
 * 标签这类不可信内容在表格软件里被当成公式执行。
 */
import type { CostResource } from '@/services/cost/typings';

/** 表格软件会把这些字符开头的单元格当成公式执行 */
const FORMULA_START = /^[=+\-@\t\r]/;

/** CSV 单元格：含逗号、引号、换行时用引号包起来，引号写两遍 */
export const csvCell = (value: string | undefined): string => {
  let text = value ?? '';
  if (FORMULA_START.test(text)) text = `'${text}`;
  return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

export interface ResourceCsvLabels {
  account: string;
  service: string;
  serviceCode: string;
  region: string;
  project: string;
  resourceId: string;
  resourceName: string;
  dept: string;
  rule: string;
  tags: string;
  amount: string;
  /** 未分摊的资源在「归属部门」列里写的文案 */
  unallocated: string;
}

/** 标签 → "k=v;k2=v2"（键排序，输出稳定） */
const tagsText = (tags?: Record<string, string>): string =>
  Object.keys(tags ?? {})
    .sort()
    .map((key) => `${key}=${tags?.[key] ?? ''}`)
    .join(';');

/** 资源成本列表 → CSV 文本（含表头与 BOM）。金额列的表头带币种 */
export const resourcesToCsv = (
  rows: readonly CostResource[],
  labels: ResourceCsvLabels,
  currency: string,
): string => {
  const header = [
    labels.account,
    labels.service,
    labels.serviceCode,
    labels.region,
    labels.project,
    labels.resourceId,
    labels.resourceName,
    labels.dept,
    labels.rule,
    labels.tags,
    currency ? `${labels.amount} (${currency})` : labels.amount,
  ];
  const lines = rows.map((row) =>
    [
      row.accountName,
      row.serviceName || row.serviceCode,
      row.serviceCode,
      row.region,
      row.project,
      row.resourceId,
      row.resourceName,
      row.deptId ? row.deptName || row.deptId : labels.unallocated,
      row.ruleName,
      tagsText(row.tags),
      row.amount ?? '0',
    ]
      .map(csvCell)
      .join(','),
  );
  return `\uFEFF${[header.map(csvCell).join(','), ...lines].join('\r\n')}\r\n`;
};
