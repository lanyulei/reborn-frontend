/**
 * 应用（Helm）的 Release 侧：当前集群与命名空间内，以当前用户的身份访问集群
 * （Release 存放在 Secret 里，只读档位看不到）。
 * 安装 / 升级先预检（服务端 dry-run）：展示渲染出的清单，升级时对比 values 与清单两层差异，
 * 确认后才提交。卸载、回滚用确认弹窗，生产集群要求输入 Release 名。
 */
import { ProTable } from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import { Alert, App, Button, Typography } from 'antd';
import type React from 'react';
import { useCallback, useRef, useState } from 'react';
import { CreateButton } from '@/components/TableActions';
import { formatTime } from '@/features/k8s/cells';
import {
  type HelmRelease,
  listHelmReleases,
  uninstallHelmRelease,
} from '@/services/k8s/helm';
import { usePermissions } from '@/services/system/permissions';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';
import { usePageVisible } from '@/utils/usePageVisible';
import { useDangerConfirm } from '../components/confirm';
import { ScopeSelects, useK8sScope } from '../components/scope';
import { useLoadError } from '../components/useLoadError';
import { ReleaseDrawer } from './ReleaseDrawer';
import { ReleaseModal } from './ReleaseModal';
import { ReleaseStatus } from './releaseShared';

const NO_RELEASES: HelmRelease[] = [];

/** 有进行中的操作（安装 / 升级 / 回滚 / 卸载尚未结束） */
const inProgress = (release: HelmRelease) =>
  release.status.startsWith('pending') || release.status === 'uninstalling';
/** 进行中的操作：先按这个间隔刷新 */
const POLL_FAST_MS = 4000;
/** 这么久之后仍在进行中（多半是 helm 中断后卡住的 pending 状态）：降到慢速刷新 */
const POLL_FAST_WINDOW_MS = 2 * 60 * 1000;
const POLL_SLOW_MS = 30_000;

// ---------------------------------------------------------------------------
// Release 列表
// ---------------------------------------------------------------------------

export const Releases: React.FC = () => {
  const t = useT();
  const has = usePermissions();
  const scope = useK8sScope();
  const { message } = App.useApp();
  const confirm = useDangerConfirm();
  const [keyword, setKeyword] = useState('');
  const [installing, setInstalling] = useState(false);
  const [detail, setDetail] = useState<{ namespace: string; name: string }>();

  /** 最近一次看到「有进行中的操作」的起点；没有进行中的操作、或用户发起新的操作 / 刷新后清空 */
  const pendingSince = useRef<number>(undefined);
  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: [
      'k8s',
      'app',
      'releases',
      scope.clusterId,
      scope.namespace,
      keyword,
    ],
    queryFn: () =>
      listHelmReleases(
        scope.clusterId,
        {
          namespace: scope.namespace || undefined,
          keyword: keyword || undefined,
        },
        { silent: true },
      ),
    // 有进行中的操作：稍后自动刷新，持续一段时间仍未结束则放慢；标签页在后台时暂停，
    // 恢复可见后补刷一次。请求失败后不再自动刷新，等下一次成功的加载
    refetchInterval: (q) => {
      if (
        q.state.status === 'error' ||
        !q.state.data?.items?.some(inProgress)
      ) {
        pendingSince.current = undefined;
        return false;
      }
      pendingSince.current ??= Date.now();
      return Date.now() - pendingSince.current < POLL_FAST_WINDOW_MS
        ? POLL_FAST_MS
        : POLL_SLOW_MS;
    },
  });
  const { refetch } = query;
  // 换集群 / 命名空间 / 关键字期间、以及加载失败时，表格仍显示上一次的结果
  const result = useLastDefined(query.data);
  const rows = result?.items ?? NO_RELEASES;
  const partial = result?.partialNamespaces ?? undefined;
  const error = useLoadError(query);

  /** 手动刷新 / 重试进行中；轮询与操作后的静默刷新（quiet）不让表格转圈 */
  const [reloading, setReloading] = useState(false);
  /** 刷新序号：只由最后一次刷新收起加载态 */
  const seq = useRef(0);
  const load = useCallback(
    async (quiet = false) => {
      const id = ++seq.current;
      // 手动刷新 / 刚发起操作：重新按快速间隔跟进
      pendingSince.current = undefined;
      if (!quiet) setReloading(true);
      await refetch();
      if (id === seq.current) setReloading(false);
    },
    [refetch],
  );
  usePageVisible(() => {
    if (rows.some(inProgress)) void refetch();
  });
  // 首次加载、换条件后的加载也转圈
  const loading = query.isFetching && (query.isPending || reloading);

  const uninstall = (row: HelmRelease) =>
    confirm({
      title: t('pages.k8s.app.uninstall.title', { name: row.name }),
      content: t('pages.k8s.app.uninstall.content'),
      name: row.name,
      namespace: row.namespace,
      onOk: () =>
        uninstallHelmRelease(scope.clusterId, {
          namespace: row.namespace,
          name: row.name,
        })
          .then((res) => {
            if (res.pending) message.info(t('pages.k8s.app.pending'));
            else message.success(t('common.msg.deleted'));
            void load(true);
          })
          .catch(() => undefined),
    });

  return (
    <>
      {error && (
        <Alert
          type="error"
          showIcon
          style={{ marginBottom: 16 }}
          title={error}
          action={
            <Button size="small" onClick={() => void load()}>
              {t('pages.k8s.table.retry')}
            </Button>
          }
        />
      )}
      {partial && partial.length > 0 && (
        <Alert
          type="info"
          showIcon
          style={{ marginBottom: 16 }}
          title={t('pages.k8s.table.partial', {
            namespaces: partial.join('、'),
          })}
        />
      )}
      <ProTable<HelmRelease>
        columnEmptyText={t('common.empty')}
        cardBordered
        rowKey={(row) => `${row.namespace}/${row.name}`}
        search={{ labelWidth: 'auto' }}
        options={{ reload: () => void load(), density: true, setting: true }}
        loading={loading}
        dataSource={rows}
        scroll={{ x: 'max-content' }}
        pagination={{
          showSizeChanger: true,
          pageSizeOptions: [20, 50, 100, 200],
        }}
        headerTitle={
          // 新建（安装）按钮在最左，其后是集群 / 命名空间筛选；list-toolbar-title
          // 自身无间距，包一层统一 8px（与资源列表页 ResourceTable 的处理一致）
          <span
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
          >
            {has('k8s.app.install') && (
              <CreateButton onClick={() => setInstalling(true)}>
                {t('pages.k8s.app.install')}
              </CreateButton>
            )}
            <ScopeSelects />
          </span>
        }
        onSubmit={(values) => {
          const v = values as { keyword?: string };
          setKeyword(v.keyword?.trim() ?? '');
        }}
        onReset={() => setKeyword('')}
        columns={[
          {
            title: t('common.column.keyword'),
            dataIndex: 'keyword',
            hideInTable: true,
            hideInSetting: true,
            fieldProps: {
              placeholder: t('pages.k8s.table.keyword'),
              maxLength: 64,
            },
          },
          {
            title: t('pages.k8s.column.name'),
            dataIndex: 'name',
            render: (_, row) => (
              <a
                onClick={() =>
                  setDetail({ namespace: row.namespace, name: row.name })
                }
              >
                {row.name}
              </a>
            ),
          },
          { title: t('pages.k8s.column.namespace'), dataIndex: 'namespace' },
          {
            title: t('common.column.status'),
            render: (_, row) => <ReleaseStatus status={row.status} />,
          },
          {
            title: 'Chart',
            render: (_, row) => `${row.chart}-${row.chartVersion}`,
          },
          { title: t('pages.k8s.app.appVersion'), dataIndex: 'appVersion' },
          {
            title: t('pages.k8s.app.revision'),
            dataIndex: 'revision',
            width: 80,
          },
          {
            title: t('pages.k8s.app.updated'),
            width: 170,
            render: (_, row) => formatTime(row.updateTime),
          },
          {
            title: t('common.column.action'),
            valueType: 'option',
            render: (_, row) => [
              <a
                key="open"
                onClick={() =>
                  setDetail({ namespace: row.namespace, name: row.name })
                }
              >
                {t('common.action.view')}
              </a>,
              has('k8s.app.uninstall') && (
                <Typography.Link
                  key="uninstall"
                  type="danger"
                  onClick={() => uninstall(row)}
                >
                  {t('pages.k8s.app.uninstall')}
                </Typography.Link>
              ),
            ],
          },
        ]}
      />
      {installing && (
        <ReleaseModal
          clusterId={scope.clusterId}
          namespace={scope.namespace || undefined}
          namespaces={scope.namespaces}
          onClose={() => setInstalling(false)}
          onDone={() => void load(true)}
        />
      )}
      {detail && (
        <ReleaseDrawer
          key={`${detail.namespace}/${detail.name}`}
          clusterId={scope.clusterId}
          target={detail}
          namespaces={scope.namespaces}
          onClose={() => setDetail(undefined)}
          onChanged={() => void load(true)}
        />
      )}
    </>
  );
};
