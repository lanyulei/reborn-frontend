/**
 * 发布单列表（发布记录页的「发布单」页签）：按项目 / 状态 / 只看我发起的筛选；有进行中的发布单时每 5 秒刷新。
 */
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { Link } from '@umijs/max';
import { Space } from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import { CreateButton } from '@/components/TableActions';
import { formatTime } from '@/features/cicd/format';
import {
  usePageVisible,
  usePolledRequest,
  useProjectOptions,
} from '@/features/cicd/hooks';
import { isActiveTrain, TRAIN_STATUS_META } from '@/features/cicd/meta';
import { useCicdStyles } from '@/features/cicd/styles';
import { EnvClassTag } from '@/features/cicd/tags';
import { TrainStatusTag } from '@/features/cicd/train';
import { listCicdReleaseTrains } from '@/services/cicd/train';
import type {
  CicdReleaseTrain,
  TrainStatus,
} from '@/services/cicd/typingsTrain';
import { usePermissions } from '@/services/system/permissions';
import { useT, useValueEnum } from '@/utils/i18n';
import { parseBoolParam } from '@/utils/table';
import { TrainDrawer } from './TrainDrawer';

const REFRESH_MS = 5000;

export const TrainList: React.FC = () => {
  const t = useT();
  const { styles } = useCicdStyles();
  const has = usePermissions();
  const actionRef = useRef<ActionType>(null);
  const visible = usePageVisible();
  const polled = usePolledRequest();
  const projects = useProjectOptions();
  const statusEnum = useValueEnum(TRAIN_STATUS_META);
  const [creating, setCreating] = useState(false);
  // 当前页有进行中的发布单才轮询（在 request 里更新，值变化才触发重渲染）
  const [active, setActive] = useState(false);

  const columns: ProColumns<CicdReleaseTrain>[] = [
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
    {
      title: t('pages.cicd.train.filter.mine'),
      dataIndex: 'mine',
      hideInTable: true,
      valueType: 'select',
      valueEnum: {
        true: { text: t('pages.cicd.common.yes') },
      },
    },
    {
      title: t('pages.cicd.train.column.title'),
      dataIndex: ['spec', 'title'],
      search: false,
      render: (_, r) => (
        <div>
          <Link to={`/cicd/release-train/${r.id}`} className={styles.cellTitle}>
            {r.spec.title}
          </Link>
          <div className={styles.cellSub}>{r.projectName}</div>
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
      title: t('common.column.status'),
      dataIndex: 'status',
      search: false,
      width: 120,
      render: (_, r) => <TrainStatusTag status={r.status} />,
    },
    {
      title: t('pages.cicd.train.column.batches'),
      dataIndex: 'batchTotal',
      search: false,
      width: 110,
      render: (_, r) =>
        t('pages.cicd.train.batchProgress', {
          current: r.currentBatch ?? 0,
          total: r.batchTotal ?? 0,
        }),
    },
    {
      title: t('pages.cicd.release.column.actor'),
      dataIndex: 'actorName',
      search: false,
      width: 110,
    },
    {
      title: t('pages.cicd.release.column.ticket'),
      dataIndex: 'ticketNumber',
      search: false,
      width: 140,
      render: (_, r) =>
        r.ticketNumber ? (
          <Link to={`/ticket/detail/${r.ticketId}`}>{r.ticketNumber}</Link>
        ) : (
          t('common.empty')
        ),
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
    <>
      <ProTable<CicdReleaseTrain>
        cardBordered
        rowKey="id"
        actionRef={actionRef}
        headerTitle={
          has('cicd.release.train') && (
            <CreateButton onClick={() => setCreating(true)}>
              {t('pages.cicd.train.create')}
            </CreateButton>
          )
        }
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
                    (v: unknown) => Number(v) as TrainStatus,
                  );
            const result = await listCicdReleaseTrains(
              {
                page: p.current,
                pageSize: p.pageSize,
                projectId: p.projectId || undefined,
                statuses,
                mine: parseBoolParam(p.mine),
              },
              { silent: true },
            );
            const next = (result.items ?? []).some((r) =>
              isActiveTrain(r.status),
            );
            setActive((prev) => (prev === next ? prev : next));
            return result;
          })
        }
      />
      {creating && (
        <TrainDrawer
          row={null}
          onClose={() => setCreating(false)}
          onSaved={() => {
            setCreating(false);
            actionRef.current?.reload();
          }}
        />
      )}
    </>
  );
};
