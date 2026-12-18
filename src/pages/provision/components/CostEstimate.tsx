/**
 * 费用预估：按模板版本的估价规则算出这份计划执行后每月增加或减少多少。只是估算——价格由模板维护者填写，
 * 估不出来的资源如实列出，不凑数。金额在接口里是「分」（int64，以字符串传），这里只做字符串运算，不过浮点。
 */
import { Table } from 'antd';
import type React from 'react';
import type {
  ProvisionCostEstimate,
  ProvisionCostLine,
} from '@/services/provision/typings';
import { useT } from '@/utils/i18n';
import { useProvisionStyles } from './styles';
import { Code } from './tags';

/** 「分」→ 带两位小数、千分位的金额文本；signed 为真时正数带 + 号 */
export const formatCents = (
  cents?: string | number,
  signed = false,
): string => {
  const text = String(cents ?? '0').trim();
  const negative = text.startsWith('-');
  const digits = text.replace(/\D/g, '').padStart(3, '0');
  const whole = digits
    .slice(0, -2)
    .replace(/^0+(?=\d)/, '')
    .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const zero = /^0*$/.test(digits);
  const sign = zero ? '' : negative ? '-' : signed ? '+' : '';
  return `${sign}${whole}.${digits.slice(-2)}`;
};

export const CostEstimateView: React.FC<{
  estimate: ProvisionCostEstimate;
}> = ({ estimate }) => {
  const t = useT();
  const { styles } = useProvisionStyles();
  const lines = estimate.lines ?? [];
  const unpriced = estimate.unpriced ?? [];
  const currency = estimate.currency ?? '';
  return (
    <div>
      <div>
        {t('pages.provision.pricing.estimate.summary', {
          currency,
          after: formatCents(estimate.after),
          before: formatCents(estimate.before),
          delta: formatCents(estimate.delta, true),
        })}
      </div>
      <div className={styles.hint} style={{ marginBottom: 8 }}>
        {t('pages.provision.pricing.estimate.disclaimer')}
      </div>
      {lines.length > 0 && (
        <Table<ProvisionCostLine>
          size="small"
          rowKey={(row) => `${row.resource}:${row.label}`}
          pagination={false}
          dataSource={lines}
          columns={[
            {
              title: t('pages.provision.pricing.resource'),
              render: (_, row) =>
                row.label ? (
                  <>
                    {row.label}{' '}
                    <span className={styles.hint}>{row.resource}</span>
                  </>
                ) : (
                  <Code>{row.resource}</Code>
                ),
            },
            {
              title: t('pages.provision.pricing.estimate.count'),
              dataIndex: 'count',
              width: 100,
              render: (_, row) => row.count ?? 0,
            },
            {
              title: t('pages.provision.pricing.monthlyIn', {
                currency,
              }),
              width: 180,
              render: (_, row) => formatCents(row.monthly),
            },
          ]}
        />
      )}
      {unpriced.length > 0 && (
        <div className={styles.hint} style={{ marginTop: 8 }}>
          {t('pages.provision.pricing.estimate.unpriced', {
            n: unpriced.length,
          })}{' '}
          {unpriced.join(', ')}
        </div>
      )}
    </div>
  );
};
