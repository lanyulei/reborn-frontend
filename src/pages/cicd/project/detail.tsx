/**
 * 项目详情（/cicd/project/:id）：基本信息、环境（新建 / 编辑 / 删除 / 锁定，见 EnvDrawer）、
 * 项目凭据、角色数据范围（见 ScopePanel）。
 */
import { LockOutlined, PlusOutlined } from '@ant-design/icons';
import type { ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useParams, useQuery } from '@umijs/max';
import {
  App,
  Button,
  Card,
  Descriptions,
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
import { useMemo, useState } from 'react';
import { DeleteConfirmLink } from '@/components/TableActions';
import { formatTime } from '@/features/cicd/format';
import { SCOPE_LEVEL_META } from '@/features/cicd/meta';
import { useCicdStyles } from '@/features/cicd/styles';
import { EnvClassTag } from '@/features/cicd/tags';
import {
  deleteCicdEnvironment,
  getCicdProject,
  lockCicdEnvironment,
} from '@/services/cicd/project';
import { getCicdErrorMessage, getErrorStatus } from '@/services/cicd/request';
import type { CicdEnvironment } from '@/services/cicd/typings';
import { usePermissions } from '@/services/system/permissions';
import { useEnumText, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';
import { CredentialTable } from '../integration/CredentialTable';
import { EnvDrawer } from './EnvDrawer';
import { ProjectDrawer } from './index';
import { ScopePanel } from './ScopePanel';

const ProjectDetailView: React.FC<{ id: string }> = ({ id }) => {
  const t = useT();
  const { message, modal } = App.useApp();
  const has = usePermissions();
  const { styles } = useCicdStyles();
  const levelText = useEnumText(SCOPE_LEVEL_META);
  const [editing, setEditing] = useState(false);
  const [envRow, setEnvRow] = useState<CicdEnvironment | null | undefined>(
    undefined,
  );

  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'project', id],
    queryFn: () => getCicdProject(id, { silent: true }),
  });
  const data = useLastDefined(query.data);
  const envs = useMemo(
    () =>
      [...(data?.environments ?? [])].sort(
        (a, b) => (a.spec.position ?? 0) - (b.spec.position ?? 0),
      ),
    [data],
  );

  if (!data) {
    if (query.isError) {
      const status = getErrorStatus(query.error);
      return (
        <Result
          status={status === 404 ? '404' : status === 403 ? '403' : 'warning'}
          title={t('pages.cicd.project.loadFailed')}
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
  const { project } = data;
  const isAdmin = (project.level ?? 0) >= 4;

  const toggleLock = (env: CicdEnvironment) => {
    if (env.locked) {
      modal.confirm({
        title: t('pages.cicd.env.unlock.title', { env: env.spec.name }),
        content: t('pages.cicd.env.unlock.description', {
          user: env.lockUserName ?? '',
          reason: env.lockReason ?? '',
        }),
        onOk: async () => {
          await lockCicdEnvironment(env.id, { locked: false });
          void query.refetch();
        },
      });
      return;
    }
    let reason = '';
    modal.confirm({
      title: t('pages.cicd.env.lock.title', { env: env.spec.name }),
      content: (
        <Input
          placeholder={t('pages.cicd.env.lock.reason')}
          maxLength={255}
          onChange={(e) => {
            reason = e.target.value;
          }}
        />
      ),
      okButtonProps: { danger: true },
      onOk: async () => {
        await lockCicdEnvironment(env.id, { locked: true, reason });
        void query.refetch();
      },
    });
  };

  const envColumns: ProColumns<CicdEnvironment>[] = [
    {
      title: t('pages.cicd.common.name'),
      dataIndex: ['spec', 'name'],
      render: (_, env) => (
        <Space size={6}>
          <span className={styles.cellTitle}>{env.spec.name}</span>
          <EnvClassTag envClass={env.spec.class} />
          {env.locked && (
            <Tooltip
              title={t('pages.cicd.env.lockedBy', {
                user: env.lockUserName ?? '',
                reason: env.lockReason ?? '',
              })}
            >
              <Tag color="error" icon={<LockOutlined />}>
                {t('pages.cicd.env.lockedTag')}
              </Tag>
            </Tooltip>
          )}
          {(env.spec.autoRollback ?? 0) > 0 && (
            <Tag color="orange">
              {t(`pages.cicd.autoRollback.tag.${env.spec.autoRollback}`)}
            </Tag>
          )}
        </Space>
      ),
    },
    {
      title: t('pages.cicd.env.column.position'),
      dataIndex: ['spec', 'position'],
      width: 80,
      render: (_, env) => env.spec.position ?? 0,
    },
    {
      title: t('pages.cicd.env.targets'),
      dataIndex: ['spec', 'targets'],
      render: (_, env) => (
        <div>
          {env.spec.targets.map((tg, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: 目标无稳定标识
            <div key={i} className={styles.cellSub}>
              {tg.kind === 'host' ? (
                <>
                  {t('pages.cicd.env.target.kind.host')} /{' '}
                  <span className={styles.code}>{tg.jobTemplateId}</span>
                </>
              ) : (
                <>
                  {tg.clusterName ?? tg.clusterId} /{' '}
                  <span className={styles.code}>{tg.namespace}</span>
                </>
              )}
            </div>
          ))}
          {(env.spec.batchSize ?? 0) > 0 && (
            <Tag style={{ marginTop: 4 }}>
              {t(
                env.spec.batchPause
                  ? 'pages.cicd.env.batchTag.pause'
                  : 'pages.cicd.env.batchTag',
                { n: env.spec.batchSize },
              )}
            </Tag>
          )}
        </div>
      ),
    },
    {
      title: t('pages.cicd.env.approvalRequired'),
      dataIndex: ['spec', 'approvalRequired'],
      width: 180,
      render: (_, env) =>
        env.spec.approvalRequired ? (
          <Tag color="gold">
            {env.approvalTemplateName || t('pages.cicd.common.yes')}
          </Tag>
        ) : (
          <Tag>{t('pages.cicd.common.no')}</Tag>
        ),
    },
    {
      title: t('common.column.updateTime'),
      dataIndex: 'updateTime',
      width: 170,
      render: (_, env) => formatTime(env.updateTime),
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      width: 180,
      hideInTable: !has('cicd.project.env') || !isAdmin,
      render: (_, env) => [
        <a key="edit" onClick={() => setEnvRow(env)}>
          {t('common.action.edit')}
        </a>,
        has('cicd.app.lock') && (
          <a key="lock" onClick={() => toggleLock(env)}>
            {t(env.locked ? 'pages.cicd.env.unlock' : 'pages.cicd.env.lock')}
          </a>
        ),
        <DeleteConfirmLink
          key="delete"
          title={t('pages.cicd.env.delete.title', { name: env.spec.name })}
          description={t('pages.cicd.env.delete.description')}
          onConfirm={async () => {
            await deleteCicdEnvironment(env.id);
            message.success(t('common.msg.deleted'));
            void query.refetch();
          }}
        />,
      ],
    },
  ];

  return (
    <>
      <Card variant="outlined">
        <Flex justify="space-between" align="flex-start" gap={16} wrap>
          <div className={styles.headMain}>
            <Typography.Title level={4} className={styles.headTitle}>
              {project.spec.name}
            </Typography.Title>
            <Space size={6}>
              <Tag className={styles.code}>{project.spec.code}</Tag>
              {project.level && (
                <Tag>
                  {t('pages.cicd.project.myLevel', {
                    level: levelText(project.level),
                  })}
                </Tag>
              )}
            </Space>
          </div>
          {has('cicd.project.edit') && isAdmin && (
            <Button onClick={() => setEditing(true)}>
              {t('common.action.edit')}
            </Button>
          )}
        </Flex>
        <Descriptions
          size="small"
          column={{ xs: 1, md: 2, xl: 4 }}
          className={styles.headMeta}
        >
          <Descriptions.Item label={t('pages.cicd.project.column.apps')}>
            {project.appCount ?? 0}
          </Descriptions.Item>
          <Descriptions.Item label={t('pages.cicd.project.column.pipelines')}>
            {project.pipelineCount ?? 0}
          </Descriptions.Item>
          <Descriptions.Item
            label={t('pages.cicd.project.column.maxConcurrent')}
          >
            {project.spec.maxConcurrent || 10}
          </Descriptions.Item>
          <Descriptions.Item
            label={t('pages.cicd.project.column.retentionDays')}
          >
            {t('pages.cicd.project.days', {
              n: project.spec.retentionDays || 180,
            })}
          </Descriptions.Item>
          <Descriptions.Item
            label={t('pages.cicd.common.description')}
            span={4}
          >
            {project.spec.description || t('common.empty')}
          </Descriptions.Item>
        </Descriptions>
      </Card>

      <Card
        variant="outlined"
        style={{ marginTop: 16 }}
        styles={{ body: { paddingTop: 0 } }}
      >
        <Tabs
          defaultActiveKey="envs"
          items={[
            {
              key: 'envs',
              label: t('pages.cicd.project.tab.envs'),
              children: (
                <ProTable<CicdEnvironment>
                  className={styles.tabTable}
                  rowKey="id"
                  search={false}
                  options={false}
                  pagination={false}
                  size="small"
                  headerTitle={
                    has('cicd.project.env') &&
                    isAdmin && (
                      <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={() => setEnvRow(null)}
                      >
                        {t('pages.cicd.env.create')}
                      </Button>
                    )
                  }
                  dataSource={envs}
                  columns={envColumns}
                  columnEmptyText={t('common.empty')}
                />
              ),
            },
            ...(has('cicd.project.credential') && isAdmin
              ? [
                  {
                    key: 'credentials',
                    label: t('pages.cicd.project.tab.credentials'),
                    children: <CredentialTable projectId={id} />,
                  },
                ]
              : []),
            ...(has('cicd.project.scope') && isAdmin
              ? [
                  {
                    key: 'scope',
                    label: t('pages.cicd.project.tab.scope'),
                    children: (
                      <ScopePanel
                        projectId={id}
                        projectName={project.spec.name}
                      />
                    ),
                  },
                ]
              : []),
          ]}
        />
      </Card>

      {editing && (
        <ProjectDrawer
          row={project}
          onClose={() => setEditing(false)}
          onSaved={() => {
            setEditing(false);
            void query.refetch();
          }}
        />
      )}
      {envRow !== undefined && (
        <EnvDrawer
          key={envRow?.id ?? 'create'}
          projectId={id}
          row={envRow}
          nextPosition={envs.length}
          onClose={() => setEnvRow(undefined)}
          onSaved={() => {
            setEnvRow(undefined);
            void query.refetch();
          }}
        />
      )}
    </>
  );
};

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  return (
    <PageContainer title={false}>
      {id && <ProjectDetailView key={id} id={id} />}
    </PageContainer>
  );
};

export default ProjectDetail;
