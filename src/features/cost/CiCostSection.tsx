/**
 * CMDB 资源详情页的「成本」：账单里有资源关联到这个 CMDB 资源时，显示它最近几个月的应付金额。
 * 没有关联、没有成本报表权限或请求失败（含不在本人部门范围内的 403）时不显示，也不提示。
 */
import { useAccess, useQuery } from '@umijs/max';
import { createStyles } from 'antd-style';
import type React from 'react';
import SectionTitle from '@/components/SectionTitle';
import { getCostOfCI } from '@/services/cost/report';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { formatAmount } from './format';

const useStyles = createStyles(({ token, css }) => ({
  months: css`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 12px 24px;
    margin-bottom: 8px;
  `,
  label: css`
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
  value: css`
    color: ${token.colorText};
    font-variant-numeric: tabular-nums;
  `,
  hint: css`
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
}));

export const CiCostSection: React.FC<{ ciId: string }> = ({ ciId }) => {
  const t = useT();
  const access = useAccess();
  const { styles } = useStyles();
  const enabled = !!(access.canCostOverview || access.canCostResource);

  const { data } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cost', 'ci', ciId],
    queryFn: () => getCostOfCI(ciId).catch(() => null),
    enabled,
  });

  if (!enabled || !data?.linked) return null;
  return (
    <>
      <SectionTitle>{t('pages.cost.ci.title')}</SectionTitle>
      <div className={styles.months}>
        {(data.months ?? []).map((point) => (
          <div key={point.period}>
            <div className={styles.label}>{point.period}</div>
            <div className={styles.value}>{formatAmount(point.amount)}</div>
          </div>
        ))}
        <div>
          <div className={styles.label}>{t('pages.cost.ci.total')}</div>
          <div className={styles.value}>{formatAmount(data.total)}</div>
        </div>
      </div>
      <div className={styles.hint}>
        {t('pages.cost.ci.hint', { currency: data.currency ?? '' })}
      </div>
    </>
  );
};

export default CiCostSection;
