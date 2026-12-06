/**
 * 交付总览（/cicd/overview，管理端）：队列、节点、近 24 小时运行与基础设施失败、发布成功率、维护模式开关。每 10 秒刷新。
 */
import { useQuery } from '@umijs/max';
import {
  Alert,
  App,
  Button,
  Card,
  Input,
  Skeleton,
  Space,
  Switch,
  Typography,
} from 'antd';
import type React from 'react';
import { useState } from 'react';
import { RouteTabsPage } from '@/components/RouteTabs';
import { formatDuration, num, percent } from '@/features/cicd/format';
import { ADMIN_TABS } from '@/features/cicd/groups';
import { usePageVisible } from '@/features/cicd/hooks';
import { StatTile } from '@/features/monitor/stats/StatTile';
import { useStatsStyles } from '@/features/monitor/stats/styles';
import { getCicdFeatures } from '@/services/cicd/insight';
import { getCicdErrorMessage } from '@/services/cicd/request';
import { getCicdOverview, setCicdMaintenance } from '@/services/cicd/stats';
import { usePermissions } from '@/services/system/permissions';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';
import { FeaturesCard } from './FeaturesCard';
import { ProbeCard } from './ProbeCard';

const REFRESH_MS = 10_000;

/** 0-1 的比例 → 百分比文本 */
const rate = (value?: number): string => `${((value ?? 0) * 100).toFixed(1)}%`;

const OverviewPage: React.FC = () => {
  const t = useT();
  const { message, modal } = App.useApp();
  const { styles } = useStatsStyles();
  const has = usePermissions();
  const visible = usePageVisible();
  const [saving, setSaving] = useState(false);
  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'overview'],
    queryFn: () => getCicdOverview({ silent: true }),
    refetchInterval: visible ? REFRESH_MS : false,
  });
  const o = useLastDefined(query.data);
  const featuresQuery = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'features'],
    queryFn: async () =>
      (await getCicdFeatures({ silent: true })).features ?? {},
  });
  const features = useLastDefined(featuresQuery.data);

  const toggleMaintenance = (enabled: boolean) => {
    if (!enabled) {
      void (async () => {
        setSaving(true);
        try {
          await setCicdMaintenance({ enabled: false });
          message.success(t('pages.cicd.maintenance.off'));
          void query.refetch();
        } finally {
          setSaving(false);
        }
      })();
      return;
    }
    let reason = '';
    modal.confirm({
      title: t('pages.cicd.maintenance.confirm.title'),
      content: (
        <div>
          <Typography.Paragraph type="secondary">
            {t('pages.cicd.maintenance.confirm.description')}
          </Typography.Paragraph>
          <Input
            placeholder={t('pages.cicd.maintenance.reason')}
            maxLength={255}
            onChange={(e) => {
              reason = e.target.value;
            }}
          />
        </div>
      ),
      okButtonProps: { danger: true },
      onOk: async () => {
        await setCicdMaintenance({ enabled: true, reason });
        message.success(t('pages.cicd.maintenance.on'));
        void query.refetch();
      },
    });
  };

  return (
    <RouteTabsPage tabs={ADMIN_TABS}>
      {query.isError && (
        <Alert
          type="error"
          showIcon
          style={{ marginBottom: 16 }}
          title={getCicdErrorMessage(query.error)}
        />
      )}
      {!o ? (
        <Skeleton active paragraph={{ rows: 6 }} />
      ) : (
        <>
          {o.maintenance && (
            <Alert
              type="warning"
              showIcon
              style={{ marginBottom: 16 }}
              title={t('pages.cicd.maintenance.banner')}
              description={o.maintenanceReason || undefined}
            />
          )}
          <div className={styles.tileGrid} style={{ marginBottom: 16 }}>
            <StatTile
              label={t('pages.cicd.overview.queued')}
              value={num(o.queuedJobs)}
              tone={num(o.oldestQueuedSeconds) > 120 ? 'warning' : undefined}
            >
              {num(o.queuedJobs) > 0
                ? t('pages.cicd.overview.oldestQueued', {
                    text: formatDuration(num(o.oldestQueuedSeconds), t),
                  })
                : t('pages.cicd.overview.noQueue')}
            </StatTile>
            <StatTile
              label={t('pages.cicd.overview.running')}
              value={num(o.runningJobs)}
            />
            <StatTile
              label={t('pages.cicd.overview.runners')}
              value={`${o.runnersOnline ?? 0} / ${o.runnersTotal ?? 0}`}
              tone={
                (o.runnersTotal ?? 0) > 0 && (o.runnersOnline ?? 0) === 0
                  ? 'error'
                  : undefined
              }
            >
              {t('pages.cicd.overview.capacity', { n: o.capacityTotal ?? 0 })}
            </StatTile>
            <StatTile
              label={t('pages.cicd.overview.unknown')}
              value={num(o.unknownJobs)}
              tone={num(o.unknownJobs) > 0 ? 'warning' : undefined}
              tooltip={t('pages.cicd.overview.unknown.tooltip')}
            />
            <StatTile
              label={t('pages.cicd.overview.runs24h')}
              value={num(o.runs24h)}
            />
            <StatTile
              label={t('pages.cicd.overview.infra24h')}
              value={num(o.infraFailures24h)}
              tone={num(o.infraFailures24h) > 0 ? 'error' : undefined}
              tooltip={t('pages.cicd.overview.infra24h.tooltip')}
            />
            <StatTile
              label={t('pages.cicd.overview.releases24h')}
              value={num(o.releases24h)}
            >
              {t('pages.cicd.overview.releaseFailed', {
                n: num(o.releasesFailed24h),
                rate: percent(
                  num(o.releases24h) - num(o.releasesFailed24h),
                  num(o.releases24h),
                ),
              })}
            </StatTile>
            <StatTile
              label={t('pages.cicd.overview.queueWait')}
              value={formatDuration(
                Math.round(o.avgQueueWaitSeconds1h ?? 0),
                t,
              )}
              tone={
                (o.queueWaitP95Seconds1h ?? 0) > 120 ? 'warning' : undefined
              }
              tooltip={t('pages.cicd.overview.queueWait.tooltip')}
            >
              {t('pages.cicd.overview.queueWait.p95', {
                text: formatDuration(
                  Math.round(o.queueWaitP95Seconds1h ?? 0),
                  t,
                ),
              })}
            </StatTile>
            <StatTile
              label={t('pages.cicd.overview.infraRate24h')}
              value={rate(o.infraFailureRate24h)}
              tone={(o.infraFailureRate24h ?? 0) > 0 ? 'warning' : undefined}
              tooltip={t('pages.cicd.overview.infraRate24h.tooltip')}
            />
            <StatTile
              label={t('pages.cicd.overview.releaseRate7d')}
              value={rate(o.releaseSuccessRate7d)}
              tooltip={t('pages.cicd.overview.releaseRate7d.tooltip')}
            />
            <StatTile
              label={t('pages.cicd.overview.capacityUsed')}
              value={`${o.capacityUsed ?? 0} / ${o.capacityTotal ?? 0}`}
              tone={
                (o.capacityTotal ?? 0) > 0 &&
                (o.capacityUsed ?? 0) >= (o.capacityTotal ?? 0)
                  ? 'warning'
                  : undefined
              }
              tooltip={t('pages.cicd.overview.capacityUsed.tooltip')}
            />
            <StatTile
              label={t('pages.cicd.overview.policyBlocks24h')}
              value={num(o.policyBlocks24h)}
              tone={num(o.policyBlocks24h) > 0 ? 'warning' : undefined}
              tooltip={t('pages.cicd.overview.policyBlocks24h.tooltip')}
            />
          </div>
          <Card variant="outlined" title={t('pages.cicd.maintenance.title')}>
            <Space orientation="vertical" size={8}>
              <Space>
                <Switch
                  checked={o.maintenance === true}
                  loading={saving}
                  disabled={!has('cicd.overview.maintenance')}
                  onChange={toggleMaintenance}
                />
                <span>
                  {t(
                    o.maintenance
                      ? 'pages.cicd.maintenance.state.on'
                      : 'pages.cicd.maintenance.state.off',
                  )}
                </span>
              </Space>
              <Typography.Text type="secondary">
                {t('pages.cicd.maintenance.help')}
              </Typography.Text>
              {!has('cicd.overview.maintenance') && (
                <Button type="link" disabled style={{ paddingInline: 0 }}>
                  {t('pages.cicd.maintenance.noPermission')}
                </Button>
              )}
            </Space>
          </Card>
          <ProbeCard
            probe={o.probe}
            featureOff={features?.probe === false}
            onSaved={() => void query.refetch()}
          />
          <FeaturesCard
            features={features}
            error={featuresQuery.isError ? featuresQuery.error : undefined}
            onSaved={() => void featuresQuery.refetch()}
          />
        </>
      )}
    </RouteTabsPage>
  );
};

export default OverviewPage;
