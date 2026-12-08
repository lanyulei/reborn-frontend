/**
 * 交付工作台（/cicd/workbench）：维护模式提示、待我处理（待审批的发布、我触发的失败运行、等待确认的分批发布、
 * 待放行的派生运行）、我负责的应用、我收藏的流水线、我最近发起的发布（发布单入口随功能开关显隐）。
 * 数据 30 秒自动刷新（页面可见时）。
 */
import {
  AuditOutlined,
  CloseCircleOutlined,
  ForkOutlined,
  PauseCircleOutlined,
  RightOutlined,
  StarFilled,
} from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { history, Link, useAccess, useQuery } from '@umijs/max';
import {
  Alert,
  Button,
  Card,
  Col,
  Empty,
  Flex,
  Row,
  Skeleton,
  Space,
  Table,
  Tag,
  Typography,
} from 'antd';
import type React from 'react';
import { useMemo } from 'react';
import { formatAgo, formatTime } from '@/features/cicd/format';
import { useNow, usePageVisible } from '@/features/cicd/hooks';
import { WEBHOOK_STATE_META } from '@/features/cicd/meta';
import { useCicdStyles } from '@/features/cicd/styles';
import {
  EnvClassTag,
  ReleaseStatusTag,
  RunHistory,
  RunStatusTag,
} from '@/features/cicd/tags';
import { listCicdPipelines } from '@/services/cicd/pipeline';
import { getCicdErrorMessage } from '@/services/cicd/request';
import { getCicdWorkbench } from '@/services/cicd/stats';
import type { CicdRelease, CicdWorkbench } from '@/services/cicd/typings';
import { usePermissions } from '@/services/system/permissions';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';

const REFRESH_MS = 30_000;

const Workbench: React.FC = () => {
  const t = useT();
  const { styles } = useCicdStyles();
  const access = useAccess();
  const has = usePermissions();
  const visible = usePageVisible();
  const now = useNow(visible, 10_000);

  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'workbench'],
    queryFn: () => getCicdWorkbench({ silent: true }),
    refetchInterval: visible ? REFRESH_MS : false,
  });
  const data = useLastDefined(query.data);

  const favorites = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'workbench', 'favorites'],
    queryFn: async () =>
      (
        await listCicdPipelines(
          { page: 1, pageSize: 20, favorite: true },
          { silent: true },
        )
      ).items ?? [],
    enabled: access.canCicdPipeline === true,
    refetchInterval: visible ? REFRESH_MS : false,
  });
  const favoritePipelines = useLastDefined(favorites.data) ?? [];

  const pendingIcon = (kind: string) => {
    switch (kind) {
      case 'approval':
        return <AuditOutlined />;
      case 'batch_waiting':
        return <PauseCircleOutlined />;
      case 'fork_pending':
        return <ForkOutlined />;
      default:
        return <CloseCircleOutlined />;
    }
  };

  const releaseColumns = useMemo(
    () => [
      {
        title: t('pages.cicd.release.column.app'),
        dataIndex: 'appName',
        render: (_: unknown, r: CicdRelease) => (
          <Link to={`/cicd/release/${r.id}`}>{r.appName}</Link>
        ),
      },
      {
        title: t('pages.cicd.release.column.env'),
        dataIndex: 'envName',
        render: (_: unknown, r: CicdRelease) => (
          <Space size={4}>
            {r.envName}
            <EnvClassTag envClass={r.envClass} />
          </Space>
        ),
      },
      {
        title: t('pages.cicd.release.column.version'),
        dataIndex: 'versionName',
        render: (v: string) => (
          <span className={styles.code}>{v || t('common.empty')}</span>
        ),
      },
      {
        title: t('common.column.status'),
        dataIndex: 'status',
        width: 110,
        render: (_: unknown, r: CicdRelease) => (
          <ReleaseStatusTag status={r.status} />
        ),
      },
      {
        title: t('common.column.createTime'),
        dataIndex: 'createTime',
        width: 170,
        render: (v: string) => formatTime(v),
      },
    ],
    [t, styles.code],
  );

  if (!data) {
    return (
      <PageContainer title={false}>
        {query.isError ? (
          <Alert
            type="error"
            showIcon
            title={getCicdErrorMessage(query.error)}
          />
        ) : (
          <Skeleton active paragraph={{ rows: 8 }} />
        )}
      </PageContainer>
    );
  }
  const wb: CicdWorkbench = data;
  const apps = wb.apps ?? [];
  const pending = wb.pending ?? [];
  // 功能开关（后端返回 map，缺省视为开启）：release_train 关闭时不显示发布单入口
  const features = (wb as { features?: Record<string, boolean> }).features;
  const trainEnabled = features?.release_train !== false;

  return (
    <PageContainer title={false}>
      {wb.maintenance && (
        <Alert
          type="warning"
          showIcon
          style={{ marginBottom: 16 }}
          title={t('pages.cicd.maintenance.banner')}
          description={wb.maintenanceReason || undefined}
        />
      )}
      <Row gutter={[16, 16]}>
        <Col xs={24} xl={16}>
          <Card
            variant="outlined"
            title={t('pages.cicd.workbench.apps')}
            extra={
              access.canCicdApp && (
                <Link to="/cicd/app">
                  {t('pages.cicd.workbench.allApps')} <RightOutlined />
                </Link>
              )
            }
          >
            {apps.length === 0 ? (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description={t('pages.cicd.workbench.noApps')}
              >
                {has('cicd.app.create') && (
                  <Button
                    type="primary"
                    onClick={() => history.push('/cicd/app?create=1')}
                  >
                    {t('pages.cicd.app.create')}
                  </Button>
                )}
              </Empty>
            ) : (
              <Row gutter={[16, 16]}>
                {apps.map(({ app, prodVersion, pendingConfig }) => {
                  const webhook = app.webhookState
                    ? WEBHOOK_STATE_META[app.webhookState]
                    : undefined;
                  return (
                    <Col key={app.id} xs={24} md={12}>
                      <Card
                        size="small"
                        hoverable
                        onClick={() => history.push(`/cicd/app/${app.id}`)}
                      >
                        <Flex
                          justify="space-between"
                          align="flex-start"
                          gap={8}
                        >
                          <div style={{ minWidth: 0 }}>
                            <div className={styles.cellTitle}>
                              {app.spec.name}
                            </div>
                            <div className={styles.cellSub}>
                              {app.projectName} · {app.spec.repo}
                            </div>
                          </div>
                          <RunStatusTag status={app.lastRun?.status} />
                        </Flex>
                        <Flex gap={16} wrap style={{ marginTop: 12 }}>
                          <span className={styles.secondary}>
                            {t('pages.cicd.workbench.prodVersion')}：
                            <span className={styles.code}>
                              {prodVersion || t('common.empty')}
                            </span>
                          </span>
                          {pendingConfig && (
                            <Tag color="warning" style={{ marginInlineEnd: 0 }}>
                              {t('pages.cicd.app.pendingConfig')}
                            </Tag>
                          )}
                          {webhook && app.webhookState !== 'ok' && (
                            <Tag
                              color={webhook.color}
                              style={{ marginInlineEnd: 0 }}
                            >
                              {t(webhook.textId)}
                            </Tag>
                          )}
                        </Flex>
                      </Card>
                    </Col>
                  );
                })}
              </Row>
            )}
          </Card>
          {access.canCicdPipeline && (
            <Card
              variant="outlined"
              title={
                <Space size={6}>
                  <StarFilled className={styles.favorite} />
                  {t('pages.cicd.workbench.favorites')}
                </Space>
              }
              style={{ marginTop: 16 }}
              extra={
                <Link to="/cicd/pipeline">
                  {t('pages.cicd.workbench.allPipelines')} <RightOutlined />
                </Link>
              }
            >
              {favoritePipelines.length === 0 ? (
                <Empty
                  image={Empty.PRESENTED_IMAGE_SIMPLE}
                  description={t('pages.cicd.workbench.noFavorites')}
                />
              ) : (
                favoritePipelines.map((p) => (
                  <div key={p.id} className={styles.pendingItem}>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <Link to={`/cicd/pipeline/${p.id}`}>{p.spec.name}</Link>
                      <div className={styles.cellSub}>
                        {p.projectName}
                        {p.appName ? ` · ${p.appName}` : ''}
                      </div>
                    </div>
                    <RunHistory runs={p.recent} />
                  </div>
                ))
              )}
            </Card>
          )}
          <Card
            variant="outlined"
            title={t('pages.cicd.workbench.recentReleases')}
            style={{ marginTop: 16 }}
            extra={
              access.canCicdRelease &&
              trainEnabled && (
                <Link to="/cicd/release?tab=train">
                  {t('pages.cicd.workbench.trains')} <RightOutlined />
                </Link>
              )
            }
          >
            <Table<CicdRelease>
              size="small"
              rowKey="id"
              pagination={false}
              dataSource={wb.recentReleases ?? []}
              columns={releaseColumns}
              locale={{
                emptyText: (
                  <Typography.Text type="secondary">
                    {t('pages.cicd.workbench.noReleases')}
                  </Typography.Text>
                ),
              }}
            />
          </Card>
        </Col>
        <Col xs={24} xl={8}>
          <Card variant="outlined" title={t('pages.cicd.workbench.pending')}>
            {pending.length === 0 ? (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description={t('pages.cicd.workbench.noPending')}
              />
            ) : (
              <div className={styles.scrollList}>
                {pending.map((item) => (
                  <div
                    key={`${item.kind}-${item.url}`}
                    className={styles.pendingItem}
                  >
                    <span style={{ fontSize: 18 }}>
                      {pendingIcon(item.kind)}
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div>
                        {item.url ? (
                          <Link to={item.url}>{item.title}</Link>
                        ) : (
                          item.title
                        )}
                      </div>
                      <Typography.Text
                        className={styles.cellSub}
                        style={{ display: 'block' }}
                        ellipsis={{ tooltip: item.subtitle }}
                      >
                        {item.subtitle}
                      </Typography.Text>
                      {item.time && (
                        <div className={styles.cellSub}>
                          {formatAgo(item.time, now, t)}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </Col>
      </Row>
    </PageContainer>
  );
};

export default Workbench;
