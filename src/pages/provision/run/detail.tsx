/**
 * 运行详情（/provision/run/:id）：状态、结果、日志（实时）、资源级进度、变更集或差异；
 * 失败的运行把云接口的报错归类成常见原因，原文保留在提示与日志里。
 * 运行未结束时每 3 秒刷新（页面可见时）。排队中的可以撤销；执行中的可以紧急停止。
 */
import { Link, useParams, useQuery } from '@umijs/max';
import {
  Alert,
  App,
  Button,
  Descriptions,
  Flex,
  Table,
  Tabs,
  Tag,
  Typography,
} from 'antd';
import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import { getProvisionErrorMessage } from '@/services/provision/request';
import {
  cancelProvisionRun,
  getProvisionRun,
  listProvisionRunEvents,
  stopProvisionRun,
} from '@/services/provision/run';
import type {
  ProvisionErrorCategory,
  ProvisionRun,
  ProvisionRunEvent,
} from '@/services/provision/typings';
import { usePermissions } from '@/services/system/permissions';
import { formatTime } from '@/utils/format';
import { useEnumText, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { usePageVisible } from '@/utils/usePageVisible';
import { ChangeSetView } from '../components/ChangeSetView';
import { DetailShell } from '../components/DetailShell';
import { formatDuration, secondsBetween } from '../components/format';
import { useNow, useUserText } from '../components/hooks';
import {
  ERROR_CATEGORY_META,
  isActiveRun,
  OUTCOME_META,
  RUN_KIND_META,
  RUN_STATUS_META,
  TRIGGER_META,
} from '../components/meta';
import { RunLog } from '../components/RunLog';
import { useProvisionStyles } from '../components/styles';
import { Code, Counts, EnumBadge } from '../components/tags';

/** 进度事件的阶段：表里没有的（后端以后新增的）原样显示阶段码 */
const PHASE_META: Record<string, { color: string; textId: string }> = {
  start: {
    color: 'processing',
    textId: 'pages.provision.run.events.phase.start',
  },
  complete: {
    color: 'success',
    textId: 'pages.provision.run.events.phase.complete',
  },
  errored: {
    color: 'error',
    textId: 'pages.provision.run.events.phase.errored',
  },
};

/**
 * 资源级进度：增量拉取。记住已取到的序号，每 3 秒只取它之后的追加（一轮至多翻 20 批）；
 * 运行结束后再取最后一轮就停，不再反复下载整份事件。
 */
const useRunEvents = (
  runId: string,
  active: boolean,
): { events: ProvisionRunEvent[]; loading: boolean } => {
  const [events, setEvents] = useState<ProvisionRunEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const activeRef = useRef(active);
  activeRef.current = active;
  useEffect(() => {
    let stopped = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let after = '0';
    setEvents([]);
    setLoading(true);
    const tick = async () => {
      try {
        for (let i = 0; i < 20; i += 1) {
          const { items } = await listProvisionRunEvents(runId, after, {
            silent: true,
          });
          if (stopped) return;
          if (!items?.length) break;
          after = items[items.length - 1].seq;
          setEvents((prev) => [...prev, ...items]);
          if (items.length < 500) break;
        }
      } catch {
        // 这一轮没取到：下一轮从同一个序号接着取
      }
      if (stopped) return;
      setLoading(false);
      // 排到下一轮时运行还在进行才继续；结束后的那一轮已经把尾巴取完
      if (activeRef.current) timer = setTimeout(() => void tick(), 3000);
    };
    void tick();
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [runId]);
  return { events, loading };
};

const EventsTab: React.FC<{ run: ProvisionRun }> = ({ run }) => {
  const t = useT();
  const { events: data, loading: isLoading } = useRunEvents(
    run.id,
    isActiveRun(run),
  );
  return (
    <Table<ProvisionRunEvent>
      size="small"
      rowKey="seq"
      loading={isLoading}
      dataSource={data ?? []}
      pagination={
        (data?.length ?? 0) > 100
          ? { pageSize: 100, showSizeChanger: false }
          : false
      }
      locale={{ emptyText: t('pages.provision.run.events.empty') }}
      columns={[
        {
          title: t('pages.provision.run.events.elapsed'),
          width: 110,
          render: (_, row) =>
            formatDuration(Number(row.elapsedMillis ?? 0) / 1000, t),
        },
        {
          title: t('pages.provision.resource.address'),
          render: (_, row) => <Code>{row.address}</Code>,
        },
        {
          title: t('pages.provision.changeset.action'),
          dataIndex: 'action',
          width: 100,
        },
        {
          title: t('pages.provision.run.events.phase'),
          width: 110,
          render: (_, row) => {
            const meta = PHASE_META[row.phase ?? 'start'];
            return meta ? (
              <Tag color={meta.color}>{t(meta.textId)}</Tag>
            ) : (
              <Tag>{row.phase}</Tag>
            );
          },
        },
        {
          title: t('pages.provision.run.events.message'),
          dataIndex: 'message',
        },
      ]}
    />
  );
};

const RunView: React.FC<{ run: ProvisionRun; onChanged: () => void }> = ({
  run,
  onChanged,
}) => {
  const t = useT();
  const { message, modal } = App.useApp();
  const { styles } = useProvisionStyles();
  const has = usePermissions();
  const userText = useUserText();
  const kindText = useEnumText(RUN_KIND_META);
  const outcomeText = useEnumText(OUTCOME_META);
  const triggerText = useEnumText(TRIGGER_META);
  const active = isActiveRun(run);
  const now = useNow(active);
  const seconds = secondsBetween(run.startTime, run.finishTime, now);
  // 报错的归类：优先用运行上的，没有就取第一个归了类的失败资源；归不进去就不给说明
  const categorised = (run.failures ?? []).find((f) => f.category);
  const category = run.errorCategory
    ? ERROR_CATEGORY_META[run.errorCategory]
    : categorised?.category
      ? ERROR_CATEGORY_META[categorised.category]
      : undefined;
  const categoryName = (value?: string) =>
    value && value in ERROR_CATEGORY_META
      ? t(ERROR_CATEGORY_META[value as ProvisionErrorCategory].textId)
      : undefined;

  const confirm = (
    kind: 'cancel' | 'stop',
    action: (id: string) => Promise<void>,
    doneId: string,
  ) =>
    modal.confirm({
      title: t(`pages.provision.run.${kind}.title`),
      content: t(`pages.provision.run.${kind}.description`),
      okButtonProps: { danger: kind === 'stop' },
      onOk: async () => {
        try {
          await action(run.id);
          message.success(t(doneId));
          onChanged();
        } catch {
          // 失败由请求层提示
        }
      },
    });

  return (
    <div>
      <Flex justify="space-between" align="center" wrap gap={8}>
        <Flex align="center" gap={12} wrap>
          {/* 模板校验的运行不属于任何栈：标题用运行类型 */}
          <Typography.Title level={4} style={{ margin: 0 }}>
            {run.stackId ? (
              <Link to={`/provision/stack/${run.stackId}`}>
                {run.stackName || run.stackId.slice(0, 8)}
              </Link>
            ) : (
              kindText(run.kind)
            )}
          </Typography.Title>
          {run.stackId && <Tag>{kindText(run.kind)}</Tag>}
          {run.destroy && (
            <Tag color="error">{t('pages.provision.plan.kind.destroy')}</Tag>
          )}
          {run.revert && (
            <Tag color="warning">{t('pages.provision.plan.kind.revert')}</Tag>
          )}
          {run.trigger && run.trigger !== 'manual' && (
            <Tag>{triggerText(run.trigger)}</Tag>
          )}
          <EnumBadge meta={RUN_STATUS_META} value={run.status} />
          <Counts counts={run.counts} />
        </Flex>
        <Flex gap={8}>
          {run.status === 'queued' && has('provision.plan.cancel_run') && (
            <Button
              onClick={() =>
                confirm(
                  'cancel',
                  cancelProvisionRun,
                  'pages.provision.run.canceled',
                )
              }
            >
              {t('pages.provision.run.action.cancel')}
            </Button>
          )}
          {run.status === 'running' &&
            !run.stopRequested &&
            has('provision.plan.stop_run') && (
              <Button
                danger
                onClick={() =>
                  confirm(
                    'stop',
                    stopProvisionRun,
                    'pages.provision.run.stopRequested',
                  )
                }
              >
                {t('pages.provision.run.action.stop')}
              </Button>
            )}
        </Flex>
      </Flex>

      <div className={styles.notices}>
        {run.waiversDropped && (
          <Alert
            className={styles.notice}
            type="warning"
            showIcon
            title={t('pages.provision.run.notice.waiversDropped')}
            description={run.waiversDropped}
          />
        )}
        {run.status === 'failed' && run.stateAtRisk && (
          <Alert
            className={styles.notice}
            type="warning"
            showIcon
            title={
              <>
                {t('pages.provision.stack.notice.stateAtRisk')}{' '}
                <Link to="/provision/pending-state">
                  {t('pages.provision.pendingState.goto')}
                </Link>
              </>
            }
          />
        )}
        {run.status === 'unknown' && (
          <Alert
            className={styles.notice}
            type="error"
            showIcon
            title={t('pages.provision.run.notice.unknown')}
          />
        )}
        {run.stopRequested && active && (
          <Alert
            className={styles.notice}
            type="warning"
            showIcon
            title={t('pages.provision.run.notice.stopping', {
              user: userText(run.stopUser),
            })}
          />
        )}
        {(run.error || category) && (
          <Alert
            className={styles.notice}
            type="error"
            showIcon
            title={run.error || t('pages.provision.run.notice.failures')}
            description={
              category && (
                <div>
                  <div>{t(category.textId)}</div>
                  <div className={styles.hint}>{t(category.hintId)}</div>
                </div>
              )
            }
          />
        )}
        {(run.violations?.length ?? 0) > 0 && (
          <Alert
            className={styles.notice}
            type="error"
            showIcon
            title={t('pages.provision.run.notice.violations')}
            description={
              <ul style={{ margin: 0, paddingInlineStart: 18 }}>
                {run.violations?.map((v) => (
                  <li key={v}>{v}</li>
                ))}
              </ul>
            }
          />
        )}
        {(run.failures?.length ?? 0) > 0 && (
          <Alert
            className={styles.notice}
            type="error"
            showIcon
            title={t('pages.provision.run.notice.failures')}
            description={
              <ul style={{ margin: 0, paddingInlineStart: 18 }}>
                {run.failures?.map((f) => (
                  <li key={f.address}>
                    <Code>{f.address}</Code> {f.message}
                    {categoryName(f.category) && (
                      <span className={styles.hint}>
                        {' '}
                        {t('pages.provision.run.failure.category', {
                          name: categoryName(f.category),
                        })}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            }
          />
        )}
      </div>

      <Descriptions
        size="small"
        column={{ xs: 1, md: 2, xl: 4 }}
        items={[
          {
            key: 'creator',
            label: t('pages.provision.common.creator'),
            children:
              userText(run.creator) || t('pages.provision.run.bySystem'),
          },
          {
            key: 'createTime',
            label: t('common.column.createTime'),
            children: formatTime(run.createTime),
          },
          {
            key: 'duration',
            label: t('pages.provision.run.column.duration'),
            children:
              seconds === undefined
                ? t('common.empty')
                : formatDuration(seconds, t),
          },
          {
            key: 'outcome',
            label: t('pages.provision.run.outcome'),
            children: run.outcome
              ? outcomeText(run.outcome)
              : t('common.empty'),
          },
          {
            key: 'applied',
            label: t('pages.provision.run.applied'),
            children:
              run.kind === 'apply'
                ? t(
                    run.applied
                      ? 'pages.provision.common.yes'
                      : 'pages.provision.common.no',
                  )
                : t('common.empty'),
          },
          {
            key: 'plan',
            label: t('pages.provision.run.plan'),
            children: run.planId ? (
              <Link to={`/provision/plan/${run.planId}`}>
                {run.planId.slice(0, 8)}
              </Link>
            ) : (
              t('common.empty')
            ),
          },
          ...(run.kind === 'detach'
            ? [
                {
                  key: 'detached',
                  label: t('pages.provision.detach.detachedCount'),
                  children: run.detached ?? 0,
                },
              ]
            : []),
          ...(run.executorImage
            ? [
                {
                  key: 'executorImage',
                  label: t('pages.provision.run.executorImage'),
                  span: 3,
                  children: <Code copyable>{run.executorImage}</Code>,
                },
              ]
            : []),
        ]}
      />

      <Tabs
        style={{ marginTop: 8 }}
        // 隐藏的页签卸载：日志 / 进度各自的轮询随之停止
        destroyOnHidden
        items={[
          {
            key: 'log',
            label: t('pages.provision.run.tab.log'),
            children: <RunLog runId={run.id} truncated={run.logTruncated} />,
          },
          {
            key: 'events',
            label: t('pages.provision.run.tab.events'),
            children: <EventsTab run={run} />,
          },
          ...(run.kind === 'plan'
            ? [
                {
                  key: 'changeset',
                  label: t('pages.provision.run.tab.changeset'),
                  children: <ChangeSetView changeset={run.changeset} />,
                },
              ]
            : []),
          ...(run.kind === 'check' || run.kind === 'sync' || run.drift
            ? [
                {
                  key: 'drift',
                  label: t('pages.provision.run.tab.drift'),
                  children: (
                    <ChangeSetView
                      changeset={run.drift}
                      emptyText={t('pages.provision.run.drift.empty')}
                    />
                  ),
                },
              ]
            : []),
        ]}
      />
    </div>
  );
};

const ProvisionRunDetailPage: React.FC = () => {
  const { id = '' } = useParams<{ id: string }>();
  const visible = usePageVisible();
  const { data, error, isLoading, refetch } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'run', id],
    queryFn: () =>
      getProvisionRun(id, { silent: true }).then((result) => result.run),
    refetchInterval: (query) =>
      visible && isActiveRun(query.state.data) ? 3000 : false,
  });
  return (
    <DetailShell
      loading={isLoading}
      error={!data && error ? getProvisionErrorMessage(error) : undefined}
      onRetry={() => void refetch()}
    >
      {data && <RunView run={data} onChanged={() => void refetch()} />}
    </DetailShell>
  );
};

export default ProvisionRunDetailPage;
