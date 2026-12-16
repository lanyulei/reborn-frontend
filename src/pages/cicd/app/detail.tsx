/**
 * 应用详情（/cicd/app/:id）：基本信息、环境泳道（各环境当前版本 / 进行中的发布 / 锁定 / 绑定配置）、
 * 版本、流水线、运行与发布记录。有进行中的发布或运行时每 5 秒刷新。
 */
import {
  DeleteOutlined,
  DisconnectOutlined,
  EditOutlined,
  LockOutlined,
  MoreOutlined,
  PlayCircleOutlined,
  SettingOutlined,
  UnlockOutlined,
} from '@ant-design/icons';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { history, Link, useParams, useQuery } from '@umijs/max';
import {
  App,
  Button,
  Card,
  Descriptions,
  Dropdown,
  Empty,
  Flex,
  Input,
  Result,
  Skeleton,
  Space,
  Tabs,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import type React from 'react';
import { useState } from 'react';
import { formatAgo } from '@/features/cicd/format';
import {
  useNow,
  usePageVisible,
  usePolledRequest,
  useProjectOptions,
} from '@/features/cicd/hooks';
import {
  APP_KIND_META,
  isActiveRelease,
  isActiveRun,
  WEBHOOK_STATE_META,
} from '@/features/cicd/meta';
import { ProvenanceDrawer } from '@/features/cicd/ProvenanceDrawer';
import { useCicdStyles } from '@/features/cicd/styles';
import { RunStatusTag } from '@/features/cicd/tags';
import {
  deleteCicdAppEnv,
  deleteCicdApplication,
  getCicdApplication,
  listCicdVersions,
} from '@/services/cicd/application';
import { listCicdPipelines, runCicdPipeline } from '@/services/cicd/pipeline';
import { lockCicdEnvironment } from '@/services/cicd/project';
import { listCicdReleases } from '@/services/cicd/release';
import { getCicdErrorMessage, getErrorStatus } from '@/services/cicd/request';
import { listCicdRuns } from '@/services/cicd/run';
import type {
  CicdAppEnv,
  CicdPipeline,
  CicdRelease,
  CicdRun,
  CicdVersion,
  ScopeLevel,
} from '@/services/cicd/typings';
import { usePermissions } from '@/services/system/permissions';
import { useEnumText, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';
import { useUrlParams } from '@/utils/urlState';
import {
  buildPipelineColumns,
  buildReleaseColumns,
  buildRunColumns,
  buildVersionColumns,
  type ReleaseIntent,
} from './columns';
import { DriftCheckButton } from './Drift';
import { EditDrawer } from './EditDrawer';
import { EnvBindingDrawer } from './EnvBindingDrawer';
import { EnvLanes } from './EnvLanes';
import { ReleaseModal } from './ReleaseModal';

const REFRESH_MS = 5000;

const AppDetailView: React.FC<{ id: string }> = ({ id }) => {
  const t = useT();
  const { message, modal } = App.useApp();
  const has = usePermissions();
  const { styles } = useCicdStyles();
  const visible = usePageVisible();
  const kindText = useEnumText(APP_KIND_META);
  const [params, patch] = useUrlParams();
  const tab = params.get('tab') ?? 'envs';
  const [bindingEnv, setBindingEnv] = useState<CicdAppEnv>();
  const [editing, setEditing] = useState(false);
  const [releaseIntent, setReleaseIntent] = useState<ReleaseIntent>();
  const [provenance, setProvenance] = useState<CicdVersion>();
  const [running, setRunning] = useState(false);

  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'app', id],
    queryFn: () => getCicdApplication(id, { silent: true }),
    refetchInterval: (q) => {
      const envs = q.state.data?.envs ?? [];
      const busy =
        envs.some((e) => isActiveRelease(e.active?.status)) ||
        isActiveRun(q.state.data?.app.lastRun?.status);
      return visible && busy ? REFRESH_MS : false;
    },
  });
  const data = useLastDefined(query.data);
  const now = useNow(visible, 10_000);
  const polled = usePolledRequest();
  const projects = useProjectOptions();

  if (!data) {
    if (query.isError) {
      const status = getErrorStatus(query.error);
      return (
        <Result
          status={status === 404 ? '404' : status === 403 ? '403' : 'warning'}
          title={t('pages.cicd.app.loadFailed')}
          subTitle={getCicdErrorMessage(query.error)}
          extra={
            <Button onClick={() => void query.refetch()}>
              {t('common.action.retry')}
            </Button>
          }
        />
      );
    }
    return <Skeleton active paragraph={{ rows: 8 }} />;
  }
  const { app, envs = [] } = data;
  // 档位门槛与后端一致：发布 / 回滚到非生产环境须「开发」档、生产类环境须「发布」档；锁定 / 解锁非生产环境须「开发」档、
  // 生产类环境须「项目管理」档。档位还没取到时不拦，由后端把关。
  const level = projects.find((p) => p.id === app.spec.projectId)?.level;
  const lacks = (need: ScopeLevel) =>
    level !== undefined && level < need
      ? t('pages.cicd.common.needLevel', {
          level: t(`enum.cicd.level.${need}`),
        })
      : undefined;
  const releaseLack = (env: CicdAppEnv) =>
    lacks(env.envClass === 'prod' ? 3 : 2);
  const lockLack = (env: CicdAppEnv) => lacks(env.envClass === 'prod' ? 4 : 2);
  const webhook = app.webhookState
    ? WEBHOOK_STATE_META[app.webhookState]
    : undefined;
  // 页签记在地址里（?tab=，缺省「环境」不写）：刷新、后退、分享链接都还原
  const setTab = (key: string) =>
    patch({ tab: key === 'envs' ? undefined : key });

  const runMain = async () => {
    if (!app.mainPipelineId) return;
    setRunning(true);
    try {
      const { runId } = await runCicdPipeline(app.mainPipelineId, {
        ref: app.spec.defaultBranch,
      });
      message.success(t('pages.cicd.pipeline.run.started'));
      history.push(`/cicd/run/${runId}`);
    } catch {
      // 已由请求层提示
    } finally {
      setRunning(false);
    }
  };

  const confirmDelete = () =>
    modal.confirm({
      title: t('pages.cicd.app.delete.title', { name: app.spec.name }),
      content: t('pages.cicd.app.delete.description'),
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await deleteCicdApplication(id);
          message.success(t('common.msg.deleted'));
          history.push('/cicd/app');
        } catch {
          // 已由请求层提示
        }
      },
    });

  const toggleLock = (env: CicdAppEnv) => {
    if (env.locked) {
      modal.confirm({
        title: t('pages.cicd.env.unlock.title', { env: env.envName }),
        content: t('pages.cicd.env.unlock.description', {
          user: env.lockUserName ?? '',
          reason: env.lockReason ?? '',
        }),
        onOk: async () => {
          await lockCicdEnvironment(env.envId, { locked: false });
          message.success(t('pages.cicd.env.unlocked'));
          void query.refetch();
        },
      });
      return;
    }
    let reason = '';
    modal.confirm({
      title: t('pages.cicd.env.lock.title', { env: env.envName }),
      content: (
        <div>
          <div className={styles.secondary} style={{ marginBottom: 8 }}>
            {t('pages.cicd.env.lock.description')}
          </div>
          <Input
            placeholder={t('pages.cicd.env.lock.reason')}
            maxLength={255}
            onChange={(e) => {
              reason = e.target.value;
            }}
          />
        </div>
      ),
      okButtonProps: { danger: true },
      onOk: async () => {
        await lockCicdEnvironment(env.envId, { locked: true, reason });
        message.success(t('pages.cicd.env.locked'));
        void query.refetch();
      },
    });
  };

  const unbindEnv = (env: CicdAppEnv) =>
    modal.confirm({
      title: t('pages.cicd.appEnv.unbind.title', { env: env.envName }),
      content: t('pages.cicd.appEnv.unbind.description'),
      okButtonProps: { danger: true },
      onOk: async () => {
        await deleteCicdAppEnv(id, env.envId);
        message.success(t('pages.cicd.appEnv.unbound'));
        void query.refetch();
      },
    });

  /** 环境卡片「更多」里的次要操作：配置、锁定 / 解锁、解除绑定 */
  const envMenu = (env: CicdAppEnv) => [
    ...(has('cicd.app.edit')
      ? [
          {
            key: 'configure',
            icon: <SettingOutlined />,
            label: t('pages.cicd.appEnv.configure'),
            onClick: () => setBindingEnv(env),
          },
        ]
      : []),
    ...(has('cicd.app.lock')
      ? [
          {
            key: 'lock',
            icon: env.locked ? <UnlockOutlined /> : <LockOutlined />,
            disabled: Boolean(lockLack(env)),
            label: (
              <Tooltip placement="left" title={lockLack(env)}>
                {t(
                  env.locked ? 'pages.cicd.env.unlock' : 'pages.cicd.env.lock',
                )}
              </Tooltip>
            ),
            onClick: () => toggleLock(env),
          },
        ]
      : []),
    ...(has('cicd.app.edit')
      ? [
          { type: 'divider' as const },
          {
            key: 'unbind',
            danger: true,
            icon: <DisconnectOutlined />,
            label: t('pages.cicd.appEnv.unbind'),
            onClick: () => unbindEnv(env),
          },
        ]
      : []),
  ];

  // 版本页签的「发布」只列当前档位够得着的环境
  const boundEnvs = envs.filter((e) => e.bound && !releaseLack(e));
  const canRelease = has('cicd.app.release');

  const versionColumns = buildVersionColumns({
    t,
    styles,
    canRelease,
    boundEnvs,
    onRelease: setReleaseIntent,
    onProvenance: setProvenance,
  });
  const pipelineColumns = buildPipelineColumns({ t });
  const runColumns = buildRunColumns({ t, styles });
  const releaseColumns = buildReleaseColumns({ t, styles });

  return (
    <>
      <Card variant="outlined">
        <Flex justify="space-between" align="flex-start" gap={16} wrap>
          <div className={styles.headMain}>
            <Typography.Title level={4} className={styles.headTitle}>
              {app.spec.name}
            </Typography.Title>
            <Space size={6} wrap>
              <Tag>{kindText(app.spec.kind)}</Tag>
              <Tag>{app.projectName}</Tag>
              {webhook && (
                <Tooltip
                  title={t(`enum.cicd.webhookState.${app.webhookState}.hint`)}
                >
                  <Tag color={webhook.color}>
                    {t('pages.cicd.app.column.webhook')}：{t(webhook.textId)}
                  </Tag>
                </Tooltip>
              )}
              {app.spec.enabled === false && (
                <Tag>{t('enum.enabled.false')}</Tag>
              )}
            </Space>
            {app.spec.description && (
              <div className={styles.secondary}>{app.spec.description}</div>
            )}
          </div>
          <Space>
            {app.mainPipelineId && has('cicd.pipeline.run') && (
              <Button
                type="primary"
                icon={<PlayCircleOutlined />}
                loading={running}
                onClick={runMain}
              >
                {t('pages.cicd.app.runMain')}
              </Button>
            )}
            {has('cicd.app.edit') && (
              <Button icon={<EditOutlined />} onClick={() => setEditing(true)}>
                {t('common.action.edit')}
              </Button>
            )}
            {has('cicd.app.delete') && (
              <Dropdown
                trigger={['click']}
                menu={{
                  items: [
                    {
                      key: 'delete',
                      danger: true,
                      icon: <DeleteOutlined />,
                      label: t('common.action.delete'),
                      onClick: confirmDelete,
                    },
                  ],
                }}
              >
                <Button
                  icon={<MoreOutlined />}
                  title={t('common.action.more')}
                />
              </Dropdown>
            )}
          </Space>
        </Flex>
        <Descriptions
          size="small"
          column={{ xs: 1, md: 2, xl: 4 }}
          className={styles.headMeta}
        >
          <Descriptions.Item label={t('pages.cicd.app.column.repo')}>
            {app.repoUrl ? (
              <a
                href={app.repoUrl}
                target="_blank"
                rel="noreferrer"
                className={styles.code}
              >
                {app.spec.repo}
              </a>
            ) : (
              <span className={styles.code}>{app.spec.repo}</span>
            )}
            {app.spec.subdir ? (
              <span className={styles.cellSub}> /{app.spec.subdir}</span>
            ) : null}
            <Tooltip title={t('pages.cicd.app.form.defaultBranch')}>
              <Tag style={{ marginInlineStart: 8 }}>
                {app.spec.defaultBranch}
              </Tag>
            </Tooltip>
          </Descriptions.Item>
          <Descriptions.Item label={t('pages.cicd.app.column.owner')}>
            {app.ownerName || t('common.empty')}
          </Descriptions.Item>
          <Descriptions.Item label={t('pages.cicd.app.form.registry')}>
            {app.registryName || t('common.empty')}
          </Descriptions.Item>
          <Descriptions.Item label={t('pages.cicd.app.column.lastRun')}>
            {app.lastRun ? (
              <Space size={6}>
                <RunStatusTag status={app.lastRun.status} />
                <Link
                  to={`/cicd/run/${app.lastRun.id}`}
                  className={styles.code}
                >
                  #{app.lastRun.number}
                </Link>
                <span className={styles.cellSub}>
                  {formatAgo(app.lastRun.createTime, now, t)}
                </span>
              </Space>
            ) : (
              t('pages.cicd.app.neverBuilt')
            )}
          </Descriptions.Item>
        </Descriptions>
      </Card>

      <Card
        variant="outlined"
        style={{ marginTop: 16 }}
        styles={{ body: { paddingTop: 0 } }}
      >
        <Tabs
          activeKey={tab}
          onChange={setTab}
          tabBarExtraContent={
            tab === 'envs' && envs.some((env) => env.current) ? (
              <DriftCheckButton
                appId={id}
                onChecked={() => void query.refetch()}
              />
            ) : undefined
          }
          items={[
            {
              key: 'envs',
              label: t('pages.cicd.app.tab.envs'),
              children:
                envs.length === 0 ? (
                  <Empty description={t('pages.cicd.app.noEnvs')} />
                ) : (
                  <EnvLanes
                    envs={envs}
                    now={now}
                    releaseLack={releaseLack}
                    envMenu={envMenu}
                    canRelease={canRelease}
                    canEdit={has('cicd.app.edit')}
                    onBind={setBindingEnv}
                    onRelease={setReleaseIntent}
                  />
                ),
            },
            {
              key: 'versions',
              label: t('pages.cicd.app.tab.versions'),
              children: (
                <ProTable<CicdVersion>
                  rowKey="id"
                  search={false}
                  options={false}
                  size="small"
                  columns={versionColumns}
                  columnEmptyText={t('common.empty')}
                  request={(p) =>
                    polled(() =>
                      listCicdVersions(
                        id,
                        { page: p.current, pageSize: p.pageSize },
                        { silent: true },
                      ),
                    )
                  }
                />
              ),
            },
            {
              key: 'pipelines',
              label: t('pages.cicd.app.tab.pipelines'),
              children: (
                <ProTable<CicdPipeline>
                  rowKey="id"
                  search={false}
                  options={false}
                  size="small"
                  columns={pipelineColumns}
                  columnEmptyText={t('common.empty')}
                  request={(p) =>
                    polled(() =>
                      listCicdPipelines(
                        {
                          page: p.current,
                          pageSize: p.pageSize,
                          appId: id,
                          includeRelease: true,
                        },
                        { silent: true },
                      ),
                    )
                  }
                />
              ),
            },
            {
              key: 'runs',
              label: t('pages.cicd.app.tab.runs'),
              children: (
                <ProTable<CicdRun>
                  rowKey="id"
                  search={false}
                  options={false}
                  size="small"
                  columns={runColumns}
                  columnEmptyText={t('common.empty')}
                  request={(p) =>
                    polled(() =>
                      listCicdRuns(
                        { page: p.current, pageSize: p.pageSize, appId: id },
                        { silent: true },
                      ),
                    )
                  }
                />
              ),
            },
            {
              key: 'releases',
              label: t('pages.cicd.app.tab.releases'),
              children: (
                <ProTable<CicdRelease>
                  rowKey="id"
                  search={false}
                  options={false}
                  size="small"
                  columns={releaseColumns}
                  columnEmptyText={t('common.empty')}
                  request={(p) =>
                    polled(() =>
                      listCicdReleases(
                        { page: p.current, pageSize: p.pageSize, appId: id },
                        { silent: true },
                      ),
                    )
                  }
                />
              ),
            },
          ]}
        />
      </Card>

      {editing && (
        <EditDrawer
          app={app}
          onClose={() => setEditing(false)}
          onSaved={() => {
            setEditing(false);
            void query.refetch();
          }}
        />
      )}
      {bindingEnv && (
        <EnvBindingDrawer
          appId={id}
          appKind={app.spec.kind}
          projectId={app.spec.projectId}
          env={bindingEnv}
          onClose={() => setBindingEnv(undefined)}
          onSaved={() => {
            setBindingEnv(undefined);
            void query.refetch();
          }}
        />
      )}
      {provenance && (
        <ProvenanceDrawer
          versionId={provenance.id}
          versionName={provenance.name}
          onClose={() => setProvenance(undefined)}
        />
      )}
      {releaseIntent && (
        <ReleaseModal
          appId={id}
          appName={app.spec.name}
          env={releaseIntent.env}
          preset={{
            kind: releaseIntent.kind,
            versionId: releaseIntent.versionId,
            releaseId: releaseIntent.releaseId,
          }}
          onClose={() => setReleaseIntent(undefined)}
          onCreated={() => void query.refetch()}
        />
      )}
    </>
  );
};

const AppDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  return (
    <PageContainer title={false}>
      {id && <AppDetailView key={id} id={id} />}
    </PageContainer>
  );
};

export default AppDetail;
