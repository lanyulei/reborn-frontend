/** 资源编排域的展示格式化：时长。 */
import dayjs from 'dayjs';
import type { Translate } from '@/utils/i18n';

/** 秒数 → 最多两段的可读时长 */
export const formatDuration = (seconds: number, t: Translate): string => {
  const total = Math.max(0, Math.floor(seconds) || 0);
  const parts: [number, string][] = [
    [Math.floor(total / 3600), 'pages.provision.duration.hour'],
    [Math.floor((total % 3600) / 60), 'pages.provision.duration.minute'],
    [total % 60, 'pages.provision.duration.second'],
  ];
  const first = parts.findIndex(([n]) => n > 0);
  if (first < 0) return t('pages.provision.duration.second', { n: 0 });
  return parts
    .slice(first, first + 2)
    .filter(([n]) => n > 0)
    .map(([n, id]) => t(id, { n }))
    .join(' ');
};

/** 起止时间之间的秒数；end 为空取 now（进行中的时长）。start 为空返回 undefined */
export const secondsBetween = (
  start: string | undefined,
  end: string | undefined,
  now: number,
): number | undefined => {
  if (!start) return undefined;
  const to = end ? dayjs(end).valueOf() : now;
  return Math.max(0, Math.round((to - dayjs(start).valueOf()) / 1000));
};
