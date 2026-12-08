/**
 * 工单统计（只读）：近 N 天提交的工单的总量、SLA 达成率、评分与分布，每日提交 / 结束趋势；
 * 「处理中」是当前积压（不限提交时间），「每日结束」按结束时间计。统计区间在地址栏（days）。
 * 取数失败给出原因与重试；换区间期间保留上一份数据只转圈（见 @/components/Stats/StatBlock）。
 */
import { PageContainer } from '@ant-design/pro-components';
import { Card, Col, Row, Segmented } from 'antd';
import dayjs from 'dayjs';
import type React from 'react';
import { BarList } from '@/components/Charts';
import { StatBlock, useStatBlock } from '@/components/Stats/StatBlock';
import { StatTile } from '@/components/Stats/StatTile';
import { useStatsStyles } from '@/components/Stats/styles';
import {
  formatSpan,
  TICKET_PRIORITY_META,
  TICKET_STATUS_META,
} from '@/features/ticket/meta';
import { getErrorMessage } from '@/services/system/request';
import { getTicketStats } from '@/services/ticket';
import type {
  TicketPriority,
  TicketStats,
  TicketStatus,
  TicketTrendPoint,
} from '@/services/ticket/typings';
import { t, useEnumText, useT } from '@/utils/i18n';
import { useDaysParam } from '@/utils/urlState';
import { TrendChart } from './TrendChart';

const DAY_OPTIONS = [7, 30, 90] as const;

/** 达成率：分母为 0（没有配置时限 / 尚无结果）显示「—」 */
const rate = (met: number, total: number): string =>
  total > 0 ? `${Math.round((met / total) * 1000) / 10}%` : t('common.empty');

/** 趋势补齐：窗口内每一天一个点（后端只返回有工单的日期） */
const fillTrend = (
  trend: readonly TicketTrendPoint[],
  days: number,
): TicketTrendPoint[] => {
  const byDay = new Map(trend.map((p) => [p.day, p]));
  const start = dayjs()
    .startOf('day')
    .subtract(days - 1, 'day');
  return Array.from({ length: days }, (_, i) => {
    const day = start.add(i, 'day').format('YYYY-MM-DD');
    return byDay.get(day) ?? { day, created: 0, closed: 0 };
  });
};

const TicketStatsPage: React.FC = () => {
  const { styles } = useStatsStyles();
  const t = useT();
  const statusText = useEnumText(TICKET_STATUS_META);
  const priorityText = useEnumText(TICKET_PRIORITY_META);
  const [days, setDays] = useDaysParam(DAY_OPTIONS, 30);
  const stats = useStatBlock(
    ['ticket', 'stats', days],
    () => getTicketStats(days),
    getErrorMessage,
  );

  const panel = (title: string, children: React.ReactNode) => (
    <Card variant="outlined" title={title} className="h-full">
      {children}
    </Card>
  );

  return (
    <PageContainer title={false}>
      <div className={styles.toolbar}>
        <Segmented
          value={days}
          onChange={setDays}
          options={DAY_OPTIONS.map((value) => ({
            value,
            label: t('component.stats.days', { n: value }),
          }))}
        />
      </div>
      <StatBlock bare state={stats}>
        {(data: TicketStats) => (
          <>
            <div className={styles.tileGrid} style={{ marginBottom: 16 }}>
              <StatTile
                label={t('pages.ticket.stats.total')}
                value={data.total.toLocaleString()}
              />
              <StatTile
                label={t('pages.ticket.stats.processing')}
                tooltip={t('pages.ticket.stats.processing.tip')}
                value={data.processing.toLocaleString()}
              />
              <StatTile
                label={t('pages.ticket.stats.avgResolve')}
                value={
                  data.avgResolveSeconds > 0
                    ? formatSpan(data.avgResolveSeconds * 1000, t)
                    : t('common.empty')
                }
              />
              <StatTile
                label={t('pages.ticket.stats.responseSla')}
                value={rate(data.responseSlaMet, data.responseSlaTotal)}
              />
              <StatTile
                label={t('pages.ticket.stats.resolveSla')}
                value={rate(data.resolveSlaMet, data.resolveSlaTotal)}
              />
              <StatTile
                label={t('pages.ticket.stats.rating', { n: data.rated })}
                value={
                  data.rated > 0 ? data.avgRating.toFixed(1) : t('common.empty')
                }
              />
            </div>
            <Row gutter={[16, 16]}>
              <Col span={24}>
                {panel(
                  t('pages.ticket.stats.trend'),
                  <TrendChart points={fillTrend(data.trend, days)} />,
                )}
              </Col>
              <Col xs={24} lg={8}>
                {panel(
                  t('pages.ticket.stats.byStatus'),
                  <BarList
                    items={data.byStatus
                      .filter((c) => c.count > 0)
                      .map((c) => ({
                        key: c.key,
                        label: statusText(Number(c.key) as TicketStatus),
                        count: c.count,
                      }))}
                  />,
                )}
              </Col>
              <Col xs={24} lg={8}>
                {panel(
                  t('pages.ticket.stats.byPriority'),
                  <BarList
                    items={data.byPriority
                      .filter((c) => c.count > 0)
                      .map((c) => ({
                        key: c.key,
                        label: priorityText(Number(c.key) as TicketPriority),
                        count: c.count,
                      }))}
                  />,
                )}
              </Col>
              <Col xs={24} lg={8}>
                {panel(
                  t('pages.ticket.stats.byTemplate'),
                  <BarList
                    items={data.byTemplate.map((c) => ({
                      key: c.key,
                      label: c.key,
                      count: c.count,
                    }))}
                  />,
                )}
              </Col>
            </Row>
          </>
        )}
      </StatBlock>
    </PageContainer>
  );
};

export default TicketStatsPage;
