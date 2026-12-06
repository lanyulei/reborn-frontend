/**
 * 发布记录（/cicd/release）：全部发布按时间倒序，按项目 / 应用 / 环境 / 状态 / 时间范围筛选。有进行中的发布时每 5 秒刷新。
 * `?tab=train` 切到发布单页签（见 ../train/TrainList）。
 */
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { Link, useSearchParams } from '@umijs/max';
import { Space, Tag } from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import { formatTime } from '@/features/cicd/format';
import {
  usePageVisible,
  usePolledRequest,
  useProjectOptions,
} from '@/features/cicd/hooks';
import {
  isActiveRelease,
  RELEASE_KIND_META,
  RELEASE_STATUS_META,
} from '@/features/cicd/meta';
import { RolloutPhaseTag } from '@/features/cicd/rollout';
import { useCicdStyles } from '@/features/cicd/styles';
import {
  EnvClassTag,
  ReleaseStatusTag,
  TriggerTag,
} from '@/features/cicd/tags';
import { listCicdReleases } from '@/services/cicd/release';
import type { CicdRelease, ReleaseStatus } from '@/services/cicd/typings';
import { useEnumText, useT, useValueEnum } from '@/utils/i18n';
import { timeRangeColumn } from '@/utils/table';
import { TrainList } from '../train/TrainList';

const REFRESH_MS = 5000;

const ReleaseList: React.FC = () => {
  const t = useT();
  const { styles } = useCicdStyles();
  const actionRef = useRef<ActionType>(null);
  const visible = usePageVisible();
  const polled = usePolledRequest();
  const projects = useProjectOptions();
  const statusEnum = useValueEnum(RELEASE_STATUS_META);
  const kindText = useEnumText(RELEASE_KIND_META);
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') === 'train' ? 'train' : 'release';
  // 当前页有进行中的发布才轮询（在 request 里更新，值变化才触发重渲染）
  const [active, setActive] = useState(false);

  const columns: ProColumns<CicdRelease>[] = [
    {
      title: t('pages.cicd.common.project'),
      dataIndex: 'projectId',
      hideInTable: true,
      valueType: 'select',
      fieldProps: {
        showSearch: true,
        optionFilterProp: 'label',
        options: projects.map((p) => ({ value: p.id, label: p.name })),
      },
    },
    {
      title: t('common.column.status'),
      dataIndex: 'statuses',
      hideInTable: true,
      valueType: 'select',
      valueEnum: statusEnum,
      fieldProps: { mode: 'multiple' },
    },
    timeRangeColumn<CicdRelease>(t, { start: 'startTime', end: 'endTime' }),
    {
      title: t('pages.cicd.release.column.app'),
      dataIndex: 'appName',
      search: false,
      render: (_, r) => (
        <div>
          <Link to={`/cicd/release/${r.id}`} className={styles.cellTitle}>
            {r.appName}
          </Link>
          <div className={styles.cellSub}>
            {kindText(r.kind ?? 1)}
            {r.trainId && (
              <Link to={`/cicd/release-train/${r.trainId}`}>
                <Tag color="geekblue" style={{ marginInlineStart: 8 }}>
                  {t('pages.cicd.train.releaseMark', { n: r.batch || 1 })}
                </Tag>
              </Link>
            )}
          </div>
        </div>
      ),
    },
    {
      title: t('pages.cicd.release.column.env'),
      dataIndex: 'envName',
      search: false,
      width: 160,
      render: (_, r) => (
        <Space size={4}>
          {r.envName}
          <EnvClassTag envClass={r.envClass} />
        </Space>
      ),
    },
    {
      title: t('pages.cicd.release.column.version'),
      dataIndex: 'versionName',
      search: false,
      render: (_, r) => (
        <div>
          <span className={styles.code}>
            {r.versionName || t('common.empty')}
          </span>
          {r.previousVersionName && (
            <div className={styles.cellSub}>
              {t('pages.cicd.release.from', { version: r.previousVersionName })}
            </div>
          )}
        </div>
      ),
    },
    {
      title: t('common.column.status'),
      dataIndex: 'status',
      search: false,
      width: 160,
      render: (_, r) => (
        <Space size={4}>
          <ReleaseStatusTag status={r.status} />
          <RolloutPhaseTag phase={r.rollout?.phase} />
        </Space>
      ),
    },
    {
      title: t('pages.cicd.run.column.trigger'),
      dataIndex: 'trigger',
      search: false,
      width: 100,
      render: (_, r) => <TriggerTag trigger={r.trigger} />,
    },
    {
      title: t('pages.cicd.release.column.actor'),
      dataIndex: 'actorName',
      search: false,
      width: 110,
    },
    {
      title: t('common.column.createTime'),
      dataIndex: 'createTime',
      search: false,
      width: 170,
      render: (_, r) => formatTime(r.createTime),
    },
    {
      title: t('pages.cicd.run.column.finishTime'),
      dataIndex: 'finishTime',
      search: false,
      width: 170,
      render: (_, r) =>
        r.finishTime ? formatTime(r.finishTime) : t('common.empty'),
    },
  ];

  return (
    <PageContainer
      title={false}
      tabList={[
        { key: 'release', tab: t('pages.cicd.release.tab.releases') },
        { key: 'train', tab: t('pages.cicd.release.tab.trains') },
      ]}
      tabActiveKey={tab}
      onTabChange={(key) => {
        const next = new URLSearchParams(params);
        if (key === 'train') next.set('tab', 'train');
        else next.delete('tab');
        setParams(next, { replace: true });
      }}
    >
      {tab === 'train' ? (
        <TrainList />
      ) : (
        <ProTable<CicdRelease>
          cardBordered
          rowKey="id"
          actionRef={actionRef}
          search={{ labelWidth: 'auto' }}
          columns={columns}
          columnEmptyText={t('common.empty')}
          scroll={{ x: 'max-content' }}
          polling={visible && active ? REFRESH_MS : undefined}
          request={(p) =>
            polled(async () => {
              const statuses =
                p.statuses === undefined || p.statuses === ''
                  ? undefined
                  : (Array.isArray(p.statuses) ? p.statuses : [p.statuses]).map(
                      (v: unknown) => Number(v) as ReleaseStatus,
                    );
              const result = await listCicdReleases(
                {
                  page: p.current,
                  pageSize: p.pageSize,
                  projectId: p.projectId || undefined,
                  appId: params.get('appId') || undefined,
                  envId: params.get('envId') || undefined,
                  statuses,
                  startTime: p.startTime || undefined,
                  endTime: p.endTime || undefined,
                },
                { silent: true },
              );
              const next = (result.items ?? []).some((r) =>
                isActiveRelease(r.status),
              );
              setActive((prev) => (prev === next ? prev : next));
              return result;
            })
          }
        />
      )}
    </PageContainer>
  );
};

export default ReleaseList;
