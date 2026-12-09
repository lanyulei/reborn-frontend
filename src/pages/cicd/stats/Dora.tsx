/**
 * DORA 指标（GetCicdDora）：某类环境（缺省生产）近 N 天的部署频率、变更前置时间、变更失败率、服务恢复时间，
 * 各带分档与相对上一个等长窗口的变化；按天 / 周的走势与应用排行。筛选条件放在地址栏（project / app / envClass / days）。
 */
import { ArrowDownOutlined, ArrowUpOutlined } from '@ant-design/icons';
import { Link, useQuery, useSearchParams } from '@umijs/max';
import {
  Alert,
  Card,
  Col,
  Empty,
  Row,
  Segmented,
  Select,
  Skeleton,
  Table,
  Tag,
  Typography,
} from 'antd';
import type React from 'react';
import { DailyBars } from '@/components/Charts/DailyBars';
import { StatTile } from '@/components/Stats/StatTile';
import { useStatsStyles } from '@/components/Stats/styles';
import { formatDuration } from '@/features/cicd/format';
import { useProjectOptions } from '@/features/cicd/hooks';
import { ENV_CLASS_META, ENV_CLASS_ORDER } from '@/features/cicd/meta';
import { listCicdApplications } from '@/services/cicd/application';
import { getCicdDora } from '@/services/cicd/dora';
import { getCicdErrorMessage, getErrorReason } from '@/services/cicd/request';
import type { EnvClass } from '@/services/cicd/typings';
import type { CicdDoraApp, DoraTier } from '@/services/cicd/typingsP3Pipeline';
import { selectPlaceholder, t, useOptions, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';
import { LeadTimeLine } from './LeadTimeLine';

const DAYS = [7, 30, 90, 180, 365];
const TIER_COLOR: Record<Exclude<DoraTier, ''>, string> = {
  elite: 'green',
  high: 'blue',
  medium: 'gold',
  low: 'red',
};

const rate = (v?: number): string =>
  v === undefined ? t('common.empty') : `${(v * 100).toFixed(1)}%`;

export const Dora: React.FC = () => {
  const t = useT();
  const { styles } = useStatsStyles();
  const projects = useProjectOptions();
  const envClassOptions = useOptions(ENV_CLASS_META, ENV_CLASS_ORDER);
  const [params, setParams] = useSearchParams();
  const projectId = params.get('project') ?? undefined;
  const appId = params.get('app') ?? undefined;
  const envParam = params.get('envClass') as EnvClass | null;
  const envClass: EnvClass =
    envParam && ENV_CLASS_ORDER.includes(envParam) ? envParam : 'prod';
  const days = DAYS.includes(Number(params.get('days')))
    ? Number(params.get('days'))
    : 30;
  const patch = (next: Record<string, string | undefined>) => {
    for (const [key, value] of Object.entries(next)) {
      if (value) params.set(key, value);
      else params.delete(key);
    }
    setParams(params, { replace: true });
  };

  const apps = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'dora', 'apps', projectId ?? ''],
    // 只有统计菜单权限的用户列不了应用：应用筛选留空即可
    queryFn: async () => {
      try {
        return (
          (
            await listCicdApplications(
              { page: 1, pageSize: 100, projectId },
              { silent: true },
            )
          ).items ?? []
        );
      } catch {
        return [];
      }
    },
    enabled: Boolean(projectId),
  });
  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'dora', days, envClass, projectId ?? '', appId ?? ''],
    queryFn: () =>
      getCicdDora({ days, envClass, projectId, appId }, { silent: true }),
  });
  const data = useLastDefined(query.data);
  const disabled =
    query.isError && getErrorReason(query.error) === 'CICD_FEATURE_DISABLED';
  const summary = data?.summary;
  const previous = data?.previous;
  const duration = (s?: number) =>
    s === undefined ? t('common.empty') : formatDuration(s, t);

  const tier = (value?: DoraTier) =>
    value ? (
      <Tag color={TIER_COLOR[value]} style={{ marginInlineEnd: 0 }}>
        {t(`pages.cicd.dora.tier.${value}`)}
      </Tag>
    ) : (
      <Tag style={{ marginInlineEnd: 0 }}>{t('pages.cicd.dora.tier.none')}</Tag>
    );
  /** 相对上一个等长窗口的变化：箭头是数值升降，文字说明是变好还是变差 */
  const trend = (
    now: number | undefined,
    before: number | undefined,
    higherIsBetter: boolean,
    text: string,
  ) => {
    if (now === undefined || before === undefined)
      return <div>{t('pages.cicd.dora.previous.none')}</div>;
    const better = higherIsBetter ? now > before : now < before;
    return (
      <div>
        {now > before && <ArrowUpOutlined />}
        {now < before && <ArrowDownOutlined />}{' '}
        {t('pages.cicd.dora.previous', { value: text })}
        {now !== before &&
          ` · ${t(better ? 'pages.cicd.dora.better' : 'pages.cicd.dora.worse')}`}
      </div>
    );
  };

  const trendPoints = (data?.trend ?? []).map((p) => ({
    day: p.bucketStart,
    deployments: p.deployments ?? 0,
    failures: p.failures ?? 0,
    value: p.leadTimeP50S,
  }));
  const bucketText = t(
    data?.bucket === 'week'
      ? 'pages.cicd.dora.bucket.week'
      : 'pages.cicd.dora.bucket.day',
  );

  return (
    <>
      <div className={styles.toolbar}>
        <Segmented
          value={days}
          onChange={(v) => patch({ days: String(v) })}
          options={DAYS.map((d) => ({
            value: d,
            label: t('component.stats.days', { n: d }),
          }))}
        />
        <Select
          placeholder={selectPlaceholder()}
          style={{ width: 140 }}
          value={envClass}
          onChange={(v) => patch({ envClass: v })}
          options={envClassOptions}
        />
        <Select
          allowClear
          showSearch={{ optionFilterProp: 'label' }}
          style={{ width: 220 }}
          placeholder={t('pages.cicd.stats.allProjects')}
          value={projectId}
          onChange={(v) => patch({ project: v, app: undefined })}
          options={projects.map((p) => ({ value: p.id, label: p.name }))}
        />
        <Select
          allowClear
          showSearch={{ optionFilterProp: 'label' }}
          style={{ width: 220 }}
          placeholder={t('pages.cicd.dora.allApps')}
          disabled={!projectId}
          value={appId}
          onChange={(v) => patch({ app: v })}
          options={(apps.data ?? []).map((a) => ({
            value: a.id,
            label: a.spec.name,
          }))}
        />
        {data && (
          <span className={styles.hint}>
            {t('pages.cicd.stats.timezone', {
              tz: data.timezone ?? 'Asia/Shanghai',
            })}
          </span>
        )}
      </div>
      {disabled ? (
        <Card variant="outlined">
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={t('pages.cicd.dora.featureDisabled')}
          />
        </Card>
      ) : (
        <>
          {query.isError && (
            <Alert
              type="error"
              showIcon
              style={{ marginBottom: 16 }}
              title={getCicdErrorMessage(query.error)}
            />
          )}
          {!data ? (
            !query.isError && <Skeleton active paragraph={{ rows: 8 }} />
          ) : (
            <>
              <div className={styles.tileGrid} style={{ marginBottom: 16 }}>
                <StatTile
                  label={
                    <>
                      {t('pages.cicd.dora.frequency')}{' '}
                      {tier(summary?.tiers?.deploymentFrequency)}
                    </>
                  }
                  value={t('pages.cicd.dora.perDay', {
                    n: (summary?.deploymentsPerDay ?? 0).toFixed(2),
                  })}
                  tooltip={t('pages.cicd.dora.frequency.tooltip')}
                >
                  <div>
                    {t('pages.cicd.dora.deployments', {
                      n: summary?.deploymentCount ?? 0,
                    })}
                  </div>
                  {trend(
                    summary?.deploymentsPerDay,
                    previous?.deploymentsPerDay,
                    true,
                    t('pages.cicd.dora.perDay', {
                      n: (previous?.deploymentsPerDay ?? 0).toFixed(2),
                    }),
                  )}
                </StatTile>
                <StatTile
                  label={
                    <>
                      {t('pages.cicd.dora.leadTime')}{' '}
                      {tier(summary?.tiers?.leadTime)}
                    </>
                  }
                  value={duration(summary?.leadTimeP50S)}
                  tooltip={t('pages.cicd.dora.leadTime.tooltip')}
                >
                  <div>P90 {duration(summary?.leadTimeP90S)}</div>
                  {trend(
                    summary?.leadTimeP50S,
                    previous?.leadTimeP50S,
                    false,
                    duration(previous?.leadTimeP50S),
                  )}
                </StatTile>
                <StatTile
                  label={
                    <>
                      {t('pages.cicd.dora.failureRate')}{' '}
                      {tier(summary?.tiers?.changeFailureRate)}
                    </>
                  }
                  value={rate(summary?.changeFailureRate)}
                  tooltip={t('pages.cicd.dora.failureRate.tooltip')}
                >
                  <div>
                    {t('pages.cicd.dora.failureCounts', {
                      failed: summary?.failedCount ?? 0,
                      rolledBack: summary?.rolledBackCount ?? 0,
                    })}
                  </div>
                  {trend(
                    summary?.changeFailureRate,
                    previous?.changeFailureRate,
                    false,
                    rate(previous?.changeFailureRate),
                  )}
                </StatTile>
                <StatTile
                  label={
                    <>
                      {t('pages.cicd.dora.restore')}{' '}
                      {tier(summary?.tiers?.timeToRestore)}
                    </>
                  }
                  value={duration(summary?.restoreP50S)}
                  tooltip={t('pages.cicd.dora.restore.tooltip')}
                >
                  {trend(
                    summary?.restoreP50S,
                    previous?.restoreP50S,
                    false,
                    duration(previous?.restoreP50S),
                  )}
                </StatTile>
              </div>
              {((summary?.leadTimeApproxCount ?? 0) > 0 ||
                (summary?.unrestoredCount ?? 0) > 0) && (
                <Typography.Paragraph type="secondary">
                  {(summary?.leadTimeApproxCount ?? 0) > 0 &&
                    t('pages.cicd.dora.note.approx', {
                      n: summary?.leadTimeApproxCount,
                    })}{' '}
                  {(summary?.unrestoredCount ?? 0) > 0 &&
                    t('pages.cicd.dora.note.unrestored', {
                      n: summary?.unrestoredCount,
                    })}
                </Typography.Paragraph>
              )}
              <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
                <Col xs={24} xl={12}>
                  <Card
                    variant="outlined"
                    title={t('pages.cicd.dora.trend.deployments')}
                    extra={<span className={styles.hint}>{bucketText}</span>}
                  >
                    <DailyBars
                      points={trendPoints}
                      titleKey="pages.cicd.dora.trend.deployments"
                      barWidth={{ ratio: 0.6, max: 16 }}
                      barGap={2}
                      height={220}
                      series={[
                        {
                          key: 'deployments',
                          labelKey: 'pages.cicd.dora.series.deployments',
                          color: 'colorPrimary',
                        },
                        {
                          key: 'failures',
                          labelKey: 'pages.cicd.dora.series.failures',
                          color: 'colorError',
                        },
                      ]}
                    />
                  </Card>
                </Col>
                <Col xs={24} xl={12}>
                  <Card
                    variant="outlined"
                    title={t('pages.cicd.dora.trend.leadTime')}
                    extra={<span className={styles.hint}>{bucketText}</span>}
                  >
                    <LeadTimeLine
                      points={trendPoints}
                      title={t('pages.cicd.dora.trend.leadTime')}
                      format={(s) => formatDuration(s, t)}
                      height={248}
                    />
                  </Card>
                </Col>
              </Row>
              {!appId && (
                <Card variant="outlined" title={t('pages.cicd.dora.byApp')}>
                  <Table<CicdDoraApp>
                    rowKey="appId"
                    size="small"
                    pagination={false}
                    dataSource={data.byApp ?? []}
                    columns={[
                      {
                        title: t('pages.cicd.release.column.app'),
                        dataIndex: 'appName',
                        render: (_, a) => (
                          <Link to={`/cicd/app/${a.appId}`}>
                            {a.appName || a.appId}
                          </Link>
                        ),
                      },
                      {
                        title: t('pages.cicd.common.project'),
                        dataIndex: 'projectName',
                      },
                      {
                        title: t('pages.cicd.dora.series.deployments'),
                        dataIndex: 'deployments',
                        align: 'right',
                      },
                      {
                        title: t('pages.cicd.dora.failureRate'),
                        dataIndex: 'changeFailureRate',
                        align: 'right',
                        render: (_, a) => rate(a.changeFailureRate),
                      },
                      {
                        title: t('pages.cicd.dora.leadTime'),
                        dataIndex: 'leadTimeP50S',
                        align: 'right',
                        render: (_, a) => duration(a.leadTimeP50S),
                      },
                    ]}
                  />
                </Card>
              )}
            </>
          )}
        </>
      )}
    </>
  );
};
