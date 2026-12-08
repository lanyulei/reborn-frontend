// Release 详情抽屉：概览（状态、资源、NOTES）│ values │ 清单 │ 历史（可回滚）
import { useQuery } from '@umijs/max';
import {
  Alert,
  App,
  Button,
  Descriptions,
  Drawer,
  Spin,
  Table,
  Tabs,
} from 'antd';
import type React from 'react';
import { useState } from 'react';
import SectionTitle from '@/components/SectionTitle';
import { formatTime } from '@/features/k8s/cells';
import {
  getHelmRelease,
  type HelmRelease,
  rollbackHelmRelease,
} from '@/services/k8s/helm';
import { usePermissions } from '@/services/system/permissions';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';
import { useDangerConfirm } from '../components/confirm';
import {
  type DetailTarget,
  ResourceDetail,
} from '../components/ResourceDetail';
import { useK8sStyles } from '../components/styles';
import { useLoadError } from '../components/useLoadError';
import { YamlEditor } from '../components/YamlEditor';
import { ReleaseModal } from './ReleaseModal';
import { ReleaseStatus } from './releaseShared';

// ---------------------------------------------------------------------------
// Release 详情
// ---------------------------------------------------------------------------

export const ReleaseDrawer: React.FC<{
  clusterId: string;
  target: { namespace: string; name: string };
  namespaces: string[];
  onClose: () => void;
  onChanged: () => void;
}> = ({ clusterId, target, namespaces, onClose, onChanged }) => {
  const t = useT();
  const has = usePermissions();
  const { message } = App.useApp();
  const confirm = useDangerConfirm();
  const [upgrading, setUpgrading] = useState(false);
  const [detail, setDetail] = useState<DetailTarget>();

  // 读取失败时保留已显示的内容，只在上方给出错误
  const {
    data: fresh,
    error: loadError,
    isFetching,
    refetch: load,
  } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: [
      'k8s',
      'app',
      'release',
      clusterId,
      target.namespace,
      target.name,
    ],
    queryFn: () =>
      getHelmRelease(clusterId, target.namespace, target.name, {
        silent: true,
      }),
  });
  const data = useLastDefined(fresh);
  const error = useLoadError({ error: loadError, isFetching });

  const changed = () => {
    void load();
    onChanged();
  };

  const rollback = (revision: number) =>
    confirm({
      title: t('pages.k8s.app.rollback.title', { name: target.name, revision }),
      content: t('pages.k8s.app.rollback.content'),
      name: target.name,
      namespace: target.namespace,
      onOk: () =>
        rollbackHelmRelease(clusterId, { ...target, revision })
          .then((res) => {
            if (res.pending) message.info(t('pages.k8s.app.pending'));
            else message.success(t('common.msg.updated'));
            changed();
          })
          .catch(() => undefined),
    });

  const release = data?.release;
  return (
    <Drawer
      open
      size={960}
      title={`${target.namespace}/${target.name}`}
      onClose={onClose}
      extra={
        release &&
        has('k8s.app.upgrade') && (
          <Button type="primary" onClick={() => setUpgrading(true)}>
            {t('pages.k8s.app.upgrade')}
          </Button>
        )
      }
    >
      {error && <Alert type="error" showIcon title={error} />}
      {!data && !error && (
        <Spin style={{ display: 'block', margin: '48px auto' }} />
      )}
      {data && release && (
        <Tabs
          items={[
            {
              key: 'overview',
              label: t('pages.k8s.detail.tab.overview'),
              children: (
                <>
                  <Descriptions
                    size="small"
                    column={2}
                    bordered
                    items={[
                      {
                        key: 'status',
                        label: t('common.column.status'),
                        children: <ReleaseStatus status={release.status} />,
                      },
                      {
                        key: 'rev',
                        label: t('pages.k8s.app.revision'),
                        children: release.revision,
                      },
                      {
                        key: 'chart',
                        label: 'Chart',
                        children: `${release.chart}-${release.chartVersion}`,
                      },
                      {
                        key: 'app',
                        label: t('pages.k8s.app.appVersion'),
                        children: release.appVersion || t('common.empty'),
                      },
                      {
                        key: 'time',
                        label: t('pages.k8s.app.updated'),
                        children: formatTime(release.updateTime),
                      },
                      {
                        key: 'desc',
                        label: t('pages.k8s.app.description'),
                        children: release.description || t('common.empty'),
                      },
                    ]}
                  />
                  <SectionTitle style={{ margin: '24px 0 12px' }}>
                    {t('pages.k8s.app.resources')}
                  </SectionTitle>
                  <Table
                    size="small"
                    rowKey={(row) =>
                      `${row.kind}/${row.ref.namespace ?? ''}/${row.ref.name}`
                    }
                    pagination={false}
                    dataSource={data.resources ?? []}
                    columns={[
                      { title: 'Kind', dataIndex: 'kind', width: 220 },
                      {
                        title: t('pages.k8s.column.name'),
                        render: (_, row) =>
                          row.ref.resource ? (
                            <a
                              onClick={() =>
                                setDetail({
                                  gvr: {
                                    group: row.ref.group,
                                    version: row.ref.version,
                                    resource: row.ref.resource,
                                  },
                                  namespace: row.ref.namespace,
                                  name: row.ref.name ?? '',
                                })
                              }
                            >
                              {row.ref.name}
                            </a>
                          ) : (
                            row.ref.name
                          ),
                      },
                      {
                        title: t('pages.k8s.column.namespace'),
                        render: (_, row) =>
                          row.ref.namespace || t('common.empty'),
                      },
                    ]}
                  />
                  {data.notes && (
                    <>
                      <SectionTitle style={{ margin: '24px 0 12px' }}>
                        NOTES
                      </SectionTitle>
                      <NotesBlock text={data.notes} />
                    </>
                  )}
                </>
              ),
            },
            {
              key: 'values',
              label: 'values',
              children: data.values ? (
                <YamlEditor value={data.values} readOnly />
              ) : (
                <Alert
                  type="info"
                  showIcon
                  title={t('pages.k8s.app.values.none')}
                />
              ),
            },
            {
              key: 'manifest',
              label: t('pages.k8s.app.manifest'),
              children: (
                <YamlEditor value={data.manifest} readOnly height={560} />
              ),
            },
            {
              key: 'history',
              label: t('pages.k8s.app.history'),
              children: (
                <Table<HelmRelease>
                  size="small"
                  rowKey="revision"
                  pagination={false}
                  dataSource={data.history ?? []}
                  columns={[
                    {
                      title: t('pages.k8s.app.revision'),
                      dataIndex: 'revision',
                      width: 80,
                    },
                    {
                      title: t('common.column.status'),
                      render: (_, row) => <ReleaseStatus status={row.status} />,
                    },
                    {
                      title: 'Chart',
                      render: (_, row) => `${row.chart}-${row.chartVersion}`,
                    },
                    {
                      title: t('pages.k8s.app.updated'),
                      render: (_, row) => formatTime(row.updateTime),
                    },
                    {
                      title: t('pages.k8s.app.description'),
                      dataIndex: 'description',
                    },
                    {
                      title: t('common.column.action'),
                      render: (_, row) =>
                        has('k8s.app.upgrade') &&
                        row.revision !== release.revision ? (
                          <a onClick={() => rollback(row.revision)}>
                            {t('pages.k8s.app.rollback')}
                          </a>
                        ) : null,
                    },
                  ]}
                />
              ),
            },
          ]}
        />
      )}
      {upgrading && data && (
        <ReleaseModal
          clusterId={clusterId}
          namespaces={namespaces}
          current={data}
          onClose={() => setUpgrading(false)}
          onDone={changed}
        />
      )}
      {detail && (
        <ResourceDetail
          key={`${detail.gvr.resource}/${detail.namespace}/${detail.name}`}
          clusterId={clusterId}
          target={detail}
          depth={1}
          onClose={() => setDetail(undefined)}
        />
      )}
    </Drawer>
  );
};

const NotesBlock: React.FC<{ text: string }> = ({ text }) => {
  const { styles } = useK8sStyles();
  return <pre className={styles.codeBlock}>{text}</pre>;
};
