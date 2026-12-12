/** 条件的只读展示：每个条件一行「键：取值标签…」；取值多时只显示前几个，其余收成 +N（悬停看全部）。 */
import { Tag, Tooltip } from 'antd';
import type React from 'react';
import { useT } from '@/utils/i18n';
import { useTelemetryStyles } from '../style';

const VISIBLE = 4;

export const ConditionTags: React.FC<{
  conditions: { label: string; values: string[] }[];
}> = ({ conditions }) => {
  const { styles } = useTelemetryStyles();
  const t = useT();
  return (
    <>
      {conditions.map((cond) => (
        <div key={cond.label} className={styles.condRow}>
          <span className={styles.condField}>{cond.label}</span>
          {cond.values.slice(0, VISIBLE).map((value) => (
            <Tag key={value}>{value}</Tag>
          ))}
          {cond.values.length > VISIBLE && (
            <Tooltip
              title={cond.values
                .slice(VISIBLE)
                .join(t('pages.telemetry.separator'))}
            >
              <Tag>+{cond.values.length - VISIBLE}</Tag>
            </Tooltip>
          )}
        </div>
      ))}
    </>
  );
};
