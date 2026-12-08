/** 持续交付域的展示格式化：时长、相对时间、提交号。 */
import dayjs from 'dayjs';
import { type Translate, t } from '@/utils/i18n';

export { formatTime } from '@/utils/format';

/** 秒数 → 最多两段的可读时长（1 小时 5 分钟 / 3 分钟 20 秒） */
export const formatDuration = (seconds: number, t: Translate): string => {
  const total = Math.max(0, Math.floor(seconds) || 0);
  const parts: [number, string][] = [
    [Math.floor(total / 86400), 'pages.cicd.duration.day'],
    [Math.floor((total % 86400) / 3600), 'pages.cicd.duration.hour'],
    [Math.floor((total % 3600) / 60), 'pages.cicd.duration.minute'],
    [total % 60, 'pages.cicd.duration.second'],
  ];
  const first = parts.findIndex(([n]) => n > 0);
  if (first < 0) return t('pages.cicd.duration.second', { n: 0 });
  return parts
    .slice(first, first + 2)
    .filter(([n]) => n > 0)
    .map(([n, id]) => t(id, { n }))
    .join(' ');
};

/** 起止时间之间的秒数；end 为空取 now。start 为空返回 undefined */
export const secondsBetween = (
  start: string | undefined,
  end: string | undefined,
  now: number,
): number | undefined => {
  if (!start) return undefined;
  const from = dayjs(start).valueOf();
  const to = end ? dayjs(end).valueOf() : now;
  return Math.max(0, Math.round((to - from) / 1000));
};

/** 「多久之前」：不足 5 秒显示「刚刚」 */
export const formatAgo = (
  value: string | undefined,
  now: number,
  t: Translate,
): string => {
  const seconds = secondsBetween(value, undefined, now);
  if (seconds === undefined) return '';
  if (seconds < 5) return t('pages.cicd.ago.now');
  return t('pages.cicd.ago', { text: formatDuration(seconds, t) });
};

/** Git 提交号的短形式 */
export const shortSha = (sha?: string): string => (sha ?? '').slice(0, 8);

/** int64 字符串 → 数字（protojson 以字符串表达 int64） */
export const num = (value?: string | number): number => Number(value ?? 0);

/** 百分比文本（一位小数） */
export const percent = (part: number, total: number): string =>
  total > 0 ? `${((part / total) * 100).toFixed(1)}%` : t('common.empty');
