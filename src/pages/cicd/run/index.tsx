/**
 * 运行记录（/cicd/run）：全部运行按时间倒序，按项目 / 流水线 / 状态 / 触发来源 / 分支 / 时间范围筛选，
 * 只看我触发的。有进行中的运行时每 5 秒刷新。
 */
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { Link, useSearchParams } from '@umijs/max';
import { Progress, Space } from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import {
  formatDuration,
  formatTime,
  secondsBetween,
  shortSha,
} from '@/features/cicd/format';
import {
  useNow,
  usePageVisible,
  usePolledRequest,
  useProjectOptions,
} from '@/features/cicd/hooks';
import {
  isActiveRun,
  RUN_STATUS_META,
  TRIGGER_META,
} from '@/features/cicd/meta';
import { useCicdStyles } from '@/features/cicd/styles';
import { RunStatusTag, TriggerTag } from '@/features/cicd/tags';
import { listCicdRuns } from '@/services/cicd/run';
import type { CicdRun, RunStatus, TriggerKind } from '@/services/cicd/typings';
import { useT, useValueEnum } from '@/utils/i18n';
import { parseBoolParam, timeRangeColumn } from '@/utils/table';

const REFRESH_MS = 5000;

const toList = <T,>(value: unknown): T[] | undefined => {
  if (value === undefined || value === null || value === '') return undefined;
  const arr = Array.isArray(value) ? value : [value];
  return arr.map((v) => Number(v) as T);
};

const RunList: React.FC = () => {
  const t = useT();
  const { styles } = useCicdStyles();
  const actionRef = useRef<ActionType>(null);
  const visible = usePageVisible();
  const polled = usePolledRequest();
  const projects = useProjectOptions();
  const statusEnum = useValueEnum(RUN_STATUS_META);
  const triggerEnum = useValueEnum(TRIGGER_META);
  const [params] = useSearchParams();
  // 当前页有进行中的运行才轮询（在 request 里更新，值变化才触发重渲染）
  const [active, setActive] = useState(false);
  // 耗时列每秒跳动，只在有进行中的运行时才需要
  const now = useNow(visible && active, 1000);

  const columns: ProColumns<CicdRun>[] = [
    {
      title: t('pages.cicd.common.project'),
      dataIndex: 'projectId',
      hideInTable: true,
      valueType: 'select',
      initialValue: params.get('projectId') ?? undefined,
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
      title: t('pages.cicd.run.column.trigger'),
      dataIndex: 'triggers',
      hideInTable: true,
      valueType: 'select',
      valueEnum: triggerEnum,
      fieldProps: { mode: 'multiple' },
    },
    {
      title: t('pages.cicd.run.column.branch'),
      dataIndex: 'branch',
      hideInTable: true,
    },
    {
      title: t('pages.cicd.run.mine'),
      dataIndex: 'mine',
      hideInTable: true,
      valueType: 'switch',
    },
    timeRangeColumn<CicdRun>(t, { start: 'startTime', end: 'endTime' }),
    {
      title: t('pages.cicd.run.column.number'),
      dataIndex: 'number',
      search: false,
      width: 90,
      render: (_, r) => (
        <Link to={`/cicd/run/${r.id}`} className={styles.code}>
          #{r.number}
        </Link>
      ),
    },
    {
      title: t('common.column.status'),
      dataIndex: 'status',
      search: false,
      width: 110,
      render: (_, r) => <RunStatusTag status={r.status} />,
    },
    {
      title: t('pages.cicd.run.column.pipeline'),
      dataIndex: 'pipelineName',
      search: false,
      render: (_, r) => (
        <div>
          <Link to={`/cicd/pipeline/${r.pipelineId}`}>{r.pipelineName}</Link>
          <div className={styles.cellSub}>
            {r.projectName}
            {r.appName ? ` · ${r.appName}` : ''}
          </div>
        </div>
      ),
    },
    {
      title: t('pages.cicd.run.column.ref'),
      dataIndex: ['event', 'branch'],
      search: false,
      render: (_, r) => (
        <div>
          <span className={styles.code}>
            {r.event?.tag ??
              r.event?.branch ??
              r.event?.ref ??
              t('common.empty')}
          </span>
          <div className={styles.cellSub}>
            {shortSha(r.event?.sha)} {r.event?.message?.split('\n')[0]}
          </div>
        </div>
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
      title: t('pages.cicd.run.column.actor'),
      dataIndex: 'actorName',
      search: false,
      width: 110,
      render: (_, r) =>
        r.actorName ||
        r.event?.authorUserName ||
        r.event?.author ||
        t('common.empty'),
    },
    {
      title: t('pages.cicd.run.column.progress'),
      dataIndex: 'jobDone',
      search: false,
      width: 140,
      render: (_, r) => {
        const total = r.jobTotal ?? 0;
        const done = r.jobDone ?? 0;
        return total > 0 ? (
          <Space size={6}>
            <Progress
              percent={Math.round((done / total) * 100)}
              size="small"
              showInfo={false}
              status={
                r.status === 5
                  ? 'exception'
                  : r.status === 4
                    ? 'success'
                    : 'active'
              }
              style={{ width: 70 }}
            />
            <span className={styles.cellSub}>
              {done}/{total}
            </span>
          </Space>
        ) : (
          t('common.empty')
        );
      },
    },
    {
      title: t('pages.cicd.run.column.duration'),
      dataIndex: 'startTime',
      search: false,
      width: 120,
      render: (_, r) => {
        const seconds = secondsBetween(r.startTime, r.finishTime, now);
        return seconds === undefined ? (
          t('common.empty')
        ) : (
          <span className={styles.tabular}>{formatDuration(seconds, t)}</span>
        );
      },
    },
    {
      title: t('common.column.createTime'),
      dataIndex: 'createTime',
      search: false,
      width: 170,
      render: (_, r) => formatTime(r.createTime),
    },
  ];

  return (
    <PageContainer title={false}>
      <ProTable<CicdRun>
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
            const result = await listCicdRuns(
              {
                page: p.current,
                pageSize: p.pageSize,
                projectId: p.projectId || undefined,
                pipelineId: params.get('pipelineId') || undefined,
                statuses: toList<RunStatus>(p.statuses),
                triggers: toList<TriggerKind>(p.triggers),
                branch: p.branch || undefined,
                mine: parseBoolParam(p.mine) || undefined,
                startTime: p.startTime || undefined,
                endTime: p.endTime || undefined,
              },
              { silent: true },
            );
            const next = (result.items ?? []).some((r) =>
              isActiveRun(r.status),
            );
            setActive((prev) => (prev === next ? prev : next));
            return result;
          })
        }
      />
    </PageContainer>
  );
};

export default RunList;
