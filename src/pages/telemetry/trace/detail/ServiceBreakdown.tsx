/**
 * 各服务耗时占比：按服务汇总自身耗时（span 耗时减去被子 span 覆盖的时间，算法见 ../lib/selfTime）的排行。
 * 自身耗时回答的是「时间实际花在哪个服务里」，而不是「哪个服务的 span 最长」。
 */
import { Empty } from 'antd';
import type React from 'react';
import { useMemo } from 'react';
import { useT } from '@/utils/i18n';
import { formatDuration } from '../lib/nano';
import { serviceSelfTimes } from '../lib/selfTime';
import type { TraceModel } from '../lib/tree';
import { useDetailStyles } from './style';

export const ServiceBreakdown: React.FC<{
  model: TraceModel;
  colorOf: (service?: string) => string;
}> = ({ model, colorOf }) => {
  const t = useT();
  const { styles } = useDetailStyles();
  const items = useMemo(() => serviceSelfTimes(model), [model]);
  if (items.length === 0) return <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />;
  const top = items[0].self;
  return (
    <div>
      <div className={styles.hint}>
        {t('pages.telemetry.trace.breakdown.hint')}
      </div>
      {items.map((item) => (
        <div key={item.service} className={styles.serviceRow}>
          <span className={styles.serviceName}>
            <span
              className={styles.dot}
              style={{ background: colorOf(item.service) }}
            />
            <span title={item.service}>
              {item.service || t('pages.telemetry.trace.unknownService')}
            </span>
          </span>
          <span className={styles.serviceValue}>
            {t('pages.telemetry.trace.breakdown.value', {
              duration: formatDuration(item.self),
              percent: (item.ratio * 100).toFixed(1),
              spans: item.spanCount,
            })}
          </span>
          <div className={styles.serviceTrack}>
            <div
              className={styles.serviceBar}
              style={{
                width: `${top > 0 ? (item.self / top) * 100 : 0}%`,
                background: colorOf(item.service),
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
};
