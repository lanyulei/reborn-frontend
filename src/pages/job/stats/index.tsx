/**
 * 作业统计（只读）：近 N 天提交的执行的总量、成功率、平均耗时与分布，每日趋势，执行最多的模板；
 * 「运行中」「执行节点」是当前状态。统计区间在地址栏（days），按浏览器时区的自然日。
 * 取数失败给出原因与重试；换区间期间保留上一份数据只转圈（见 @/components/Stats/StatBlock）。
 */
import { PageContainer } from '@ant-design/pro-components';
import { Card, Col, Row, Segmented, Table } from 'antd';
import { createStyles } from 'antd-style';
import dayjs from 'dayjs';
import type React from 'react';
import { BarList } from '@/components/Charts';
import { StatBlock, useStatBlock } from '@/components/Stats/StatBlock';
import { StatTile } from '@/components/Stats/StatTile';
import { useStatsStyles } from '@/components/Stats/styles';
import { getJobStats } from '@/services/job/execution';
import { getJobErrorMessage } from '@/services/job/request';
import type {
  JobExecutionStatus,
  JobKind,
  JobStatCount,
  JobStats,
  JobStatTrendPoint,
  JobTriggerSource,
} from '@/services/job/typings';
import { useT } from '@/utils/i18n';
import { useDaysParam } from '@/utils/urlState';
import { formatDuration } from '../components/format';
import {
  EXECUTION_STATUS_META,
  KIND_META,
  TRIGGER_SOURCE_META,
} from '../components/meta';
import { type JobTrendPoint, TrendChart } from './TrendChart';

const DAY_OPTIONS = [7, 30, 90] as const;

const useStyles = createStyles(({ token, css }) => ({
  failed: css`
    color: ${token.colorError};
  `,
}));

/** int64 字符串（零值省略）→ 数字 */
const num = (value?: string | number): number => Number(value ?? 0) || 0;

/** 趋势补齐：窗口内每一天一个点（后端只返回有数据的日期） */
const fillTrend = (
  trend: readonly JobStatTrendPoint[],
  days: number,
): JobTrendPoint[] => {
  const byDay = new Map(trend.map((p) => [p.day, p]));
  const start = dayjs()
    .startOf('day')
    .subtract(days - 1, 'day');
  return Array.from({ length: days }, (_, i) => {
    const day = start.add(i, 'day').format('YYYY-MM-DD');
    const point = byDay.get(day);
    return {
      day,
      total: num(point?.total),
      success: num(point?.success),
      failed: num(point?.failed),
    };
  });
};

const JobStatsPage: React.FC = () => {
  const { styles } = useStatsStyles();
  const { styles: own } = useStyles();
  const t = useT();
  const [days, setDays] = useDaysParam(DAY_OPTIONS, 30);
  const stats = useStatBlock(
    ['job', 'stats', days],
    () =>
      // 按浏览器时区分天，与趋势补齐用的本地日期一致
      getJobStats({
        days,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      }),
    getJobErrorMessage,
  );

  const panel = (title: string, children: React.ReactNode) => (
    <Card variant="outlined" title={title} className="h-full">
      {children}
    </Card>
  );

  /** 分组计数 → 排序横条的数据；键对不上枚举（后端新增了取值）时显示原键 */
  const bars = (
    counts: readonly JobStatCount[] | undefined,
    textId: (key: number) => string | undefined,
  ) =>
    (counts ?? [])
      .filter((c) => num(c.count) > 0)
      .map((c) => {
        const id = textId(Number(c.key));
        return { key: c.key, label: id ? t(id) : c.key, count: num(c.count) };
      });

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
        {(data: JobStats) => {
          const finished = num(data.finished);
          return (
            <>
              <div className={styles.tileGrid} style={{ marginBottom: 16 }}>
                <StatTile
                  label={t('pages.job.stats.total')}
                  value={num(data.total).toLocaleString()}
                />
                <StatTile
                  label={t('pages.job.stats.successRate')}
                  value={
                    finished > 0
                      ? `${Math.round((num(data.success) / finished) * 1000) / 10}%`
                      : t('common.empty')
                  }
                />
                <StatTile
                  label={t('pages.job.stats.avgDuration')}
                  value={
                    num(data.avgDurationSeconds) > 0
                      ? formatDuration(num(data.avgDurationSeconds), t)
                      : t('common.empty')
                  }
                />
                <StatTile
                  label={t('pages.job.stats.hostRuns')}
                  value={num(data.hostRuns).toLocaleString()}
                />
                <StatTile
                  label={t('pages.job.stats.active')}
                  value={num(data.active).toLocaleString()}
                />
                <StatTile
                  label={t('pages.job.stats.runners')}
                  value={`${data.runnersOnline ?? 0} / ${data.runnersTotal ?? 0}`}
                />
              </div>
              <Row gutter={[16, 16]}>
                <Col span={24}>
                  {panel(
                    t('pages.job.stats.trend'),
                    <TrendChart points={fillTrend(data.trend ?? [], days)} />,
                  )}
                </Col>
                <Col xs={24} lg={8}>
                  {panel(
                    t('pages.job.stats.byStatus'),
                    <BarList
                      items={bars(
                        data.byStatus,
                        (key) =>
                          EXECUTION_STATUS_META[key as JobExecutionStatus]
                            ?.textId,
                      )}
                    />,
                  )}
                </Col>
                <Col xs={24} lg={8}>
                  {panel(
                    t('pages.job.stats.byKind'),
                    <BarList
                      items={bars(
                        data.byKind,
                        (key) => KIND_META[key as JobKind]?.textId,
                      )}
                    />,
                  )}
                </Col>
                <Col xs={24} lg={8}>
                  {panel(
                    t('pages.job.stats.byTrigger'),
                    <BarList
                      items={bars(
                        data.byTrigger,
                        (key) =>
                          TRIGGER_SOURCE_META[key as JobTriggerSource]?.textId,
                      )}
                    />,
                  )}
                </Col>
                <Col span={24}>
                  {panel(
                    t('pages.job.stats.topTemplates'),
                    <Table<JobStatCount>
                      size="small"
                      rowKey="key"
                      dataSource={data.topTemplates ?? []}
                      pagination={false}
                      columns={[
                        {
                          title: t('pages.job.execution.column.template'),
                          dataIndex: 'name',
                          render: (value: string | undefined, record) =>
                            value || record.key,
                        },
                        {
                          title: t('pages.job.stats.count'),
                          dataIndex: 'count',
                          width: 140,
                          align: 'right',
                          render: (value?: string) =>
                            num(value).toLocaleString(),
                        },
                        {
                          title: t('pages.job.stats.failed'),
                          dataIndex: 'failed',
                          width: 140,
                          align: 'right',
                          render: (value?: string) => (
                            <span
                              className={
                                num(value) > 0 ? own.failed : undefined
                              }
                            >
                              {num(value).toLocaleString()}
                            </span>
                          ),
                        },
                      ]}
                    />,
                  )}
                </Col>
              </Row>
            </>
          );
        }}
      </StatBlock>
    </PageContainer>
  );
};

export default JobStatsPage;
