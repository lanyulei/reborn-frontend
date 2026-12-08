/**
 * 交付统计（/cicd/stats）：近 N 天的运行总数、成功率、耗时分位、排队等待、按天趋势、失败分类、触发来源、最常失败的作业、发布成功率。
 * 两个页签（?tab=）：运行统计、DORA 指标（./Dora.tsx）。运行统计的筛选放在地址栏（days / project / pipeline）。
 */
import { PageContainer } from '@ant-design/pro-components';
import { useQuery, useSearchParams } from '@umijs/max';
import { Card, Col, Row, Segmented, Select } from 'antd';
import type React from 'react';
import { BarList } from '@/components/Charts';
import { DailyBars } from '@/components/Charts/DailyBars';
import { StatBlock, useStatBlock } from '@/components/Stats/StatBlock';
import { StatTile } from '@/components/Stats/StatTile';
import { useStatsStyles } from '@/components/Stats/styles';
import { formatDuration, num, percent } from '@/features/cicd/format';
import { useProjectOptions } from '@/features/cicd/hooks';
import { FAILURE_CLASS_META, TRIGGER_META } from '@/features/cicd/meta';
import { listCicdPipelines } from '@/services/cicd/pipeline';
import { getCicdErrorMessage } from '@/services/cicd/request';
import { getCicdStats } from '@/services/cicd/stats';
import type { FailureClass, TriggerKind } from '@/services/cicd/typings';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { useDaysParam, useUrlParams } from '@/utils/urlState';
import { Dora } from './Dora';

const DAYS = [7, 14, 30, 90] as const;

const RunStats: React.FC = () => {
  const t = useT();
  const { styles } = useStatsStyles();
  const projects = useProjectOptions();
  const [days, setDays] = useDaysParam(DAYS, 30);
  const [params, patch] = useUrlParams();
  const projectId = params.get('project') || undefined;
  const pipelineId = (projectId && params.get('pipeline')) || undefined;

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
  // 换筛选条件期间保留上一份统计只转圈；取不到时给出原因与重试
  const block = useStatBlock(
    ['cicd', 'stats', days, projectId ?? '', pipelineId ?? ''],
    () => getCicdStats({ days, projectId, pipelineId }, { silent: true }),
    getCicdErrorMessage,
  );

  return (
    <>
      <div className={styles.toolbar}>
        <Segmented
          value={days}
          onChange={setDays}
          options={DAYS.map((d) => ({
            value: d,
            label: t('component.stats.days', { n: d }),
          }))}
        />
        <Select
          allowClear
          showSearch={{ optionFilterProp: 'label' }}
          style={{ width: 220 }}
          placeholder={t('pages.cicd.stats.allProjects')}
          value={projectId}
          onChange={(v) => patch({ project: v, pipeline: undefined })}
          options={projects.map((p) => ({ value: p.id, label: p.name }))}
        />
        <Select
          allowClear
          showSearch={{ optionFilterProp: 'label' }}
          style={{ width: 240 }}
          placeholder={t('pages.cicd.stats.allPipelines')}
          disabled={!projectId}
          value={pipelineId}
          onChange={(v) => patch({ pipeline: v })}
          options={(pipelines.data ?? []).map((p) => ({
            value: p.id,
            label: p.spec.name,
          }))}
        />
        <span className={styles.hint}>
          {t('pages.cicd.stats.timezone', {
            tz:
              block.data?.timezone ||
              Intl.DateTimeFormat().resolvedOptions().timeZone,
          })}
        </span>
      </div>
      <StatBlock bare state={block}>
        {(stats) => {
          const total = num(stats.total);
          const succeeded = num(stats.succeeded);
          const trend = (stats.trend ?? []).map((p) => ({
            day: p.day,
            succeeded: num(p.succeeded),
            failed: num(p.failed),
            other: Math.max(0, num(p.total) - num(p.succeeded) - num(p.failed)),
          }));
          return (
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
                  tone={
                    num(stats.avgQueueSeconds) > 120 ? 'warning' : undefined
                  }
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
                  <Card
                    variant="outlined"
                    title={t('pages.cicd.stats.byTrigger')}
                  >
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
          );
        }}
      </StatBlock>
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
