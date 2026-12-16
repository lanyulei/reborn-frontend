/**
 * CSV 导出：表头 + 行数据 → 触发浏览器下载。
 * 文本带 UTF-8 BOM、行尾 CRLF——都是给 Excel 的：不带 BOM 双击打开中文乱码，
 * 部分 Excel 版本不认 LF 行尾。字段含逗号 / 引号 / 换行时按 RFC 4180 加引号转义。
 */
import { App } from 'antd';
import dayjs from 'dayjs';
import { useState } from 'react';
import type { PagedResult } from '@/services/system/typings';
import { useT } from './i18n';
import { fetchAllPages } from './paging';

/** 单元格转义：必要时加引号，字段内的引号翻倍 */
const escapeCell = (value: unknown): string => {
  const text = value === null || value === undefined ? '' : String(value);
  return /[",\n\r]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

/** 表头 + 行数据 → CSV 文本 */
export const toCsv = (headers: string[], rows: unknown[][]): string =>
  `\uFEFF${[headers, ...rows]
    .map((line) => line.map(escapeCell).join(','))
    .join('\r\n')}\r\n`;

/** 触发下载一个 CSV 文件（filename 缺省扩展名时补 .csv） */
export const downloadCsv = (filename: string, content: string): void => {
  const url = URL.createObjectURL(
    new Blob([content], { type: 'text/csv;charset=utf-8' }),
  );
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename.endsWith('.csv') ? filename : `${filename}.csv`;
  anchor.click();
  URL.revokeObjectURL(url);
};

/** 导出条数上限：fetchAllPages 的安全上限（50 页 × 100 条），超过时提示缩小范围而不是悄悄截断 */
export const CSV_EXPORT_MAX = 5000;

/**
 * 审计 / 列表页共用的 CSV 导出：按 fetchPage（调用方闭包当前筛选条件）取全量，
 * 先看 total 超上限即拒绝——合规场景宁可不给也不能给悄悄截断的数据。
 * 文件名自动带导出时间戳。
 */
export const useCsvExport = <T>(options: {
  filename: string;
  headers: string[];
  toRow: (item: T) => unknown[];
  fetchPage: (
    page: number,
    pageSize: number,
  ) => Promise<PagedResult<T>> | PagedResult<T>;
}) => {
  const t = useT();
  const { message } = App.useApp();
  const [exporting, setExporting] = useState(false);

  const exportCsv = async () => {
    setExporting(true);
    try {
      const first = await options.fetchPage(1, 100);
      if (Number(first.total) > CSV_EXPORT_MAX) {
        message.warning(t('common.export.tooMany', { n: CSV_EXPORT_MAX }));
        return;
      }
      const items = await fetchAllPages((page, pageSize) =>
        Promise.resolve(options.fetchPage(page, pageSize)),
      );
      downloadCsv(
        `${options.filename}-${dayjs().format('YYYYMMDD-HHmmss')}`,
        toCsv(options.headers, items.map(options.toRow)),
      );
      message.success(t('common.export.done', { n: items.length }));
    } catch {
      // 失败提示由请求层给出
    } finally {
      setExporting(false);
    }
  };

  return { exporting, exportCsv };
};
