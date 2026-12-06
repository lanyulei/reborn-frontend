/**
 * 交付统计（/cicd/stats）：近 N 天的运行总数、成功率、耗时分位、排队等待、按天趋势、失败分类、触发来源、最常失败的作业、发布成功率。
 * 两个页签（?tab=）：运行统计、DORA 指标（./Dora.tsx）。
 */
import { PageContainer } from '@ant-design/pro-components';
import { useQuery, useSearchParams } from '@umijs/max';
import { Alert, Card, Col, Row, Segmented, Select, Skeleton } from 'antd';
import type React from 'react';
import { useMemo, useState } from 'react';
import { BarList } from '@/components/Charts';
import { DailyBars } from '@/components/Charts/DailyBars';
import { formatDuration, num, percent } from '@/features/cicd/format';
import { useProjectOptions } from '@/features/cicd/hooks';
import { FAILURE_CLASS_META, TRIGGER_META } from '@/features/cicd/meta';
import { StatTile } from '@/features/monitor/stats/StatTile';
import { useStatsStyles } from '@/features/monitor/stats/styles';
import { listCicdPipelines } from '@/services/cicd/pipeline';
import { getCicdErrorMessage } from '@/services/cicd/request';
import { getCicdStats } from '@/services/cicd/stats';
import type { FailureClass, TriggerKind } from '@/services/cicd/typings';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';
import { Dora } from './Dora';

const DAYS = [7, 14, 30, 90];

const RunStats: React.FC = () => {
  const t = useT();
  const { styles } = useStatsStyles();
  const projects = useProjectOptions();
  const [days, setDays] = useState(30);
  const [projectId, setProjectId] = useState<string>();
  const [pipelineId, setPipelineId] = useState<string>();

  const pipelines = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'stats', 'pipelines', projectId ?? ''],
    queryFn: async () =>
      (
        await listCicdPipelines(
          { page: 1, pageSize: 100, projectId },
          { silent: true },
        )
      ).items ?? [],
    enabled: Boolean(projectId),
  });
  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'stats', days, projectId ?? '', pipelineId ?? ''],
    queryFn: () =>
      getCicdStats({ days, projectId, pipelineId }, { silent: true }),
  });
  const stats = useLastDefined(query.data);

  const trend = useMemo(
    () =>
      (stats?.trend ?? []).map((p) => ({
        day: p.day,
        succeeded: num(p.succeeded),
        failed: num(p.failed),
        other: Math.max(0, num(p.total) - num(p.succeeded) - num(p.failed)),
      })),
    [stats],
  );
  const total = num(stats?.total);
  const succeeded = num(stats?.succeeded);

  return (
    <>
      <div className={styles.toolbar}>
        <Segmented
          value={days}
          onChange={(v) => setDays(Number(v))}
          options={DAYS.map((d) => ({
            value: d,
            label: t('pages.cicd.stats.days', { n: d }),
          }))}
        />
        <Select
          allowClear
          showSearch={{ optionFilterProp: 'label' }}
          style={{ width: 220 }}
          placeholder={t('pages.cicd.stats.allProjects')}
          value={projectId}
          onChange={(v) => {
            setProjectId(v);
            setPipelineId(undefined);
          }}
          options={projects.map((p) => ({ value: p.id, label: p.name }))}
        />
        <Select
          allowClear
          showSearch={{ optionFilterProp: 'label' }}
          style={{ width: 240 }}
          placeholder={t('pages.cicd.stats.allPipelines')}
          disabled={!projectId}
          value={pipelineId}
          onChange={setPipelineId}
          options={(pipelines.data ?? []).map((p) => ({
            value: p.id,
            label: p.spec.name,
          }))}
        />
        <span className={styles.hint}>
          {t('pages.cicd.stats.timezone', {
            tz: stats?.timezone ?? 'Asia/Shanghai',
          })}
        </span>
      </div>
      {query.isError && (
        <Alert
          type="error"
          showIcon
          style={{ marginBottom: 16 }}
          title={getCicdErrorMessage(query.error)}
        />
      )}
      {!stats ? (
        <Skeleton active paragraph={{ rows: 8 }} />
      ) : (
        <>
          <div className={styles.tileGrid} style={{ marginBottom: 16 }}>
            <StatTile
              label={t('pages.cicd.stats.total')}
              value={total.toLocaleString()}
            />
            <StatTile
              label={t('pages.cicd.stats.successRate')}
              value={percent(succeeded, total)}
              tone={
                total > 0 && succeeded / total < 0.8 ? 'warning' : undefined
              }
            >
              {t('pages.cicd.stats.failed', {
                n: num(stats.failed),
                cancelled: num(stats.cancelled),
              })}
            </StatTile>
            <StatTile
              label={t('pages.cicd.stats.p50')}
              value={formatDuration(num(stats.p50Seconds), t)}
              tooltip={t('pages.cicd.stats.p50.tooltip')}
            />
            <StatTile
              label={t('pages.cicd.stats.p95')}
              value={formatDuration(num(stats.p95Seconds), t)}
            />
            <StatTile
              label={t('pages.cicd.stats.queue')}
              value={formatDuration(num(stats.avgQueueSeconds), t)}
              tone={num(stats.avgQueueSeconds) > 120 ? 'warning' : undefined}
              tooltip={t('pages.cicd.stats.queue.tooltip')}
            />
            <StatTile
              label={t('pages.cicd.stats.releases')}
              value={num(stats.releasesTotal).toLocaleString()}
            >
              {t('pages.cicd.stats.releaseRate', {
                rate: percent(
                  num(stats.releasesSucceeded),
                  num(stats.releasesTotal),
                ),
              })}
            </StatTile>
          </div>
          <Card
            variant="outlined"
            title={t('pages.cicd.stats.trend')}
            style={{ marginBottom: 16 }}
          >
            <DailyBars
              points={trend}
              titleKey="pages.cicd.stats.trend"
              barWidth={{ ratio: 0.6, max: 24 }}
              barGap={2}
              series={[
                {
                  key: 'succeeded',
                  labelKey: 'enum.cicd.runStatus.4',
                  color: 'colorSuccess',
                },
                {
                  key: 'failed',
                  labelKey: 'enum.cicd.runStatus.5',
                  color: 'colorError',
                },
                {
                  key: 'other',
                  labelKey: 'pages.cicd.stats.other',
                  color: 'colorPrimaryBorder',
                },
              ]}
            />
          </Card>
          <Row gutter={[16, 16]}>
            <Col xs={24} lg={8}>
              <Card
                variant="outlined"
                title={t('pages.cicd.stats.byFailureClass')}
              >
                <BarList
                  items={(stats.byFailureClass ?? []).map((c) => ({
                    key: c.key,
                    label:
                      c.key && c.key in FAILURE_CLASS_META
                        ? t(
                            FAILURE_CLASS_META[
                              c.key as Exclude<FailureClass, ''>
                            ].textId,
                          )
                        : c.key || t('common.empty'),
                    count: num(c.count),
                  }))}
                />
              </Card>
            </Col>
            <Col xs={24} lg={8}>
              <Card variant="outlined" title={t('pages.cicd.stats.byTrigger')}>
                <BarList
                  items={(stats.byTrigger ?? []).map((c) => ({
                    key: c.key,
                    label: TRIGGER_META[Number(c.key) as TriggerKind]
                      ? t(TRIGGER_META[Number(c.key) as TriggerKind].textId)
                      : c.key,
                    count: num(c.count),
                  }))}
                />
              </Card>
            </Col>
            <Col xs={24} lg={8}>
              <Card
                variant="outlined"
                title={t('pages.cicd.stats.topFailedJobs')}
              >
                <BarList
                  items={(stats.topFailedJobs ?? []).map((c) => ({
                    key: c.key,
                    label: c.name ?? c.key,
                    count: num(c.count),
                  }))}
                />
              </Card>
            </Col>
          </Row>
        </>
      )}
    </>
  );
};

const StatsPage: React.FC = () => {
  const t = useT();
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') === 'dora' ? 'dora' : 'runs';
  return (
    <PageContainer
      title={false}
      tabList={[
        { key: 'runs', tab: t('pages.cicd.dora.tab.runs') },
        { key: 'dora', tab: t('pages.cicd.dora.tab.dora') },
      ]}
      tabActiveKey={tab}
      onTabChange={(key) => {
        params.set('tab', key);
        setParams(params, { replace: true });
      }}
    >
      {tab === 'dora' ? <Dora /> : <RunStats />}
    </PageContainer>
  );
};

export default StatsPage;
