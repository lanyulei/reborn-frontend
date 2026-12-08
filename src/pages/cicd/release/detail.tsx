/**
 * 发布详情（/cicd/release/:id）：状态与基本信息、审批工单 / 变更单链接、所属发布单与批号、分批发布批间等待时的
 * 「继续下一批」、
 * 渐进式发布的灰度进度（推进 / 中止，见 ./RolloutCard）、GitOps 提交、自动回滚的来源与结果、关联的发布运行（作业图 + 日志）。
 * 未结束时每 3 秒刷新；发布成功后的告警观察窗内每 15 秒刷新。
 */
import { PlayCircleOutlined, StopOutlined } from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { Link, useParams, useQuery } from '@umijs/max';
import {
  Alert,
  App,
  Button,
  Card,
  Descriptions,
  Flex,
  Result,
  Skeleton,
  Space,
  Steps,
  Tag,
  Typography,
} from 'antd';
import dayjs from 'dayjs';
import type React from 'react';
import { useMemo, useState } from 'react';
import {
  formatDuration,
  formatTime,
  secondsBetween,
  shortSha,
} from '@/features/cicd/format';
import { useNow, usePageVisible } from '@/features/cicd/hooks';
import { JobLogPanel } from '@/features/cicd/JobLogPanel';
import {
  isActiveRelease,
  isActiveRun,
  RELEASE_KIND_META,
} from '@/features/cicd/meta';
import { PipelineGraph } from '@/features/cicd/PipelineGraph';
import { useCicdStyles } from '@/features/cicd/styles';
import {
  EnvClassTag,
  JobStatusTag,
  ReleaseStatusTag,
  TriggerTag,
} from '@/features/cicd/tags';
import {
  cancelCicdRelease,
  getCicdRelease,
  resumeCicdRelease,
} from '@/services/cicd/release';
import { getCicdErrorMessage, getErrorStatus } from '@/services/cicd/request';
import { getCicdRun } from '@/services/cicd/run';
import type { CicdJob, ReleaseStatus } from '@/services/cicd/typings';
import { usePermissions } from '@/services/system/permissions';
import { useEnumText, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';
import { RolloutCard } from './RolloutCard';

const REFRESH_MS = 3000;
/** 发布成功后的告警观察窗内低频刷新，等自动回滚的结果 */
const WATCH_REFRESH_MS = 15_000;

/** 状态 → 进度条步骤（审批 → 排队 → 执行 → 完成） */
const stepOf = (
  status?: ReleaseStatus,
  needsApproval?: boolean,
): { current: number; status: 'wait' | 'process' | 'finish' | 'error' } => {
  const offset = needsApproval ? 0 : -1;
  switch (status) {
    case 1:
      return { current: 0, status: 'process' };
    case 2:
      return { current: 1 + offset, status: 'process' };
    case 3:
      return { current: 2 + offset, status: 'process' };
    case 4:
      return { current: 3 + offset, status: 'finish' };
    case 6:
      return { current: 0, status: 'error' };
    case 5:
      return { current: 2 + offset, status: 'error' };
    default:
      return { current: 3 + offset, status: 'error' };
  }
};

const ReleaseDetailView: React.FC<{ id: string }> = ({ id }) => {
  const t = useT();
  const { message, modal } = App.useApp();
  const has = usePermissions();
  const { styles } = useCicdStyles();
  const visible = usePageVisible();
  const kindText = useEnumText(RELEASE_KIND_META);
  const [selected, setSelected] = useState<string>();

  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'release', id],
    queryFn: () => getCicdRelease(id, { silent: true }),
    refetchInterval: (q) => {
      const current = q.state.data?.release;
      if (!visible) return false;
      if (isActiveRelease(current?.status)) return REFRESH_MS;
      return current?.watchUntil && dayjs(current.watchUntil).isAfter(dayjs())
        ? WATCH_REFRESH_MS
        : false;
    },
  });
  const data = useLastDefined(query.data);
  const release = data?.release;
  const runQuery = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'release', id, 'run', release?.runId ?? ''],
    queryFn: () => getCicdRun(release?.runId ?? '', { silent: true }),
    enabled: Boolean(release?.runId),
    // 发布先于运行进入终态时，运行还要再轮询到自己的终态，否则作业状态会停在「运行中」
    refetchInterval: (q) =>
      visible &&
      (isActiveRelease(release?.status) ||
        isActiveRun(q.state.data?.run.status))
        ? REFRESH_MS
        : false,
  });
  const runData = useLastDefined(runQuery.data);
  const now = useNow(visible && isActiveRelease(release?.status));
  const jobs = runData?.jobs ?? [];
  const selectedJob = useMemo<CicdJob | undefined>(
    () =>
      jobs.find((j) => j.name === selected) ??
      jobs.find((j) => j.status === 3 || j.status === 6 || j.status === 4) ??
      jobs[0],
    [jobs, selected],
  );

  if (!release) {
    if (query.isError) {
      const status = getErrorStatus(query.error);
      return (
        <Result
          status={status === 404 ? '404' : status === 403 ? '403' : 'warning'}
          title={t('pages.cicd.release.loadFailed')}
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
  const active = isActiveRelease(release.status);
  const needsApproval =
    Boolean(release.ticketId) || release.status === 1 || release.status === 6;
  const progress = stepOf(release.status, needsApproval);
  const duration = secondsBetween(release.startTime, release.finishTime, now);
  const watching =
    Boolean(release.watchUntil) && dayjs(release.watchUntil).isAfter(dayjs());

  const confirmCancel = () =>
    modal.confirm({
      title: t('pages.cicd.release.cancel.title'),
      content: t(
        release.status === 1
          ? 'pages.cicd.release.cancel.description.approval'
          : 'pages.cicd.release.cancel.description.running',
      ),
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await cancelCicdRelease(id);
          message.success(t('pages.cicd.release.cancel.requested'));
        } catch {
          // 已由请求层提示
        }
        void query.refetch();
      },
    });
  const confirmResume = () =>
    modal.confirm({
      title: t('pages.cicd.release.resume.title'),
      content: t('pages.cicd.release.resume.description'),
      onOk: async () => {
        try {
          await resumeCicdRelease(id);
          message.success(t('pages.cicd.release.resume.done'));
        } catch {
          // 已由请求层提示
        }
        void query.refetch();
      },
    });

  return (
    <>
      <Card variant="outlined">
        <Flex justify="space-between" align="flex-start" gap={16} wrap>
          <div className={styles.headMain}>
            <Space align="center" wrap>
              <Typography.Title level={4} className={styles.headTitle}>
                <Link to={`/cicd/app/${release.appId}`}>{release.appName}</Link>
                <span style={{ marginInline: 8 }}>→</span>
                {release.envName}
              </Typography.Title>
              <EnvClassTag envClass={release.envClass} />
              <ReleaseStatusTag status={release.status} />
            </Space>
            <Space size={6} wrap>
              <Tag color="magenta">{kindText(release.kind ?? 1)}</Tag>
              <TriggerTag trigger={release.trigger} />
              {release.trainId && (
                <Link to={`/cicd/release-train/${release.trainId}`}>
                  <Tag color="geekblue" style={{ marginInlineEnd: 0 }}>
                    {t('pages.cicd.train.releaseMark', {
                      n: release.batch || 1,
                    })}
                  </Tag>
                </Link>
              )}
            </Space>
          </div>
          <Space>
            {has('cicd.release.resume') && release.batchWaiting && (
              <Button
                type="primary"
                icon={<PlayCircleOutlined />}
                onClick={confirmResume}
              >
                {t('pages.cicd.release.action.resume')}
              </Button>
            )}
            {has('cicd.release.cancel') && active && (
              <Button danger icon={<StopOutlined />} onClick={confirmCancel}>
                {t('pages.cicd.release.action.cancel')}
              </Button>
            )}
          </Space>
        </Flex>
        <Steps
          size="small"
          current={progress.current}
          status={progress.status}
          style={{ marginTop: 20, maxWidth: 720 }}
          items={[
            ...(needsApproval
              ? [
                  {
                    title: t('pages.cicd.release.step.approval'),
                    description: release.ticketNumber ? (
                      <Link to={`/ticket/detail/${release.ticketId}`}>
                        {release.ticketNumber}
                      </Link>
                    ) : undefined,
                  },
                ]
              : []),
            { title: t('pages.cicd.release.step.queued') },
            { title: t('pages.cicd.release.step.deploy') },
            { title: t('pages.cicd.release.step.done') },
          ]}
        />
        <Descriptions
          size="small"
          column={{ xs: 1, md: 2, xl: 4 }}
          className={styles.headMeta}
        >
          <Descriptions.Item
            label={t('pages.cicd.release.column.version')}
            span={2}
          >
            <Typography.Text ellipsis={{ tooltip: true }}>
              <span className={styles.code}>
                {release.versionName || t('common.empty')}
              </span>
              {release.previousVersionName && (
                <span className={styles.cellSub}>
                  {'  '}
                  {t('pages.cicd.release.from', {
                    version: release.previousVersionName,
                  })}
                </span>
              )}
            </Typography.Text>
          </Descriptions.Item>
          <Descriptions.Item label={t('pages.cicd.release.column.actor')}>
            {release.actorName || t('common.empty')}
          </Descriptions.Item>
          <Descriptions.Item label={t('pages.cicd.run.column.duration')}>
            {duration !== undefined
              ? formatDuration(duration, t)
              : t('common.empty')}
          </Descriptions.Item>
          <Descriptions.Item label={t('common.column.createTime')}>
            {formatTime(release.createTime)}
          </Descriptions.Item>
          <Descriptions.Item label={t('pages.cicd.run.column.startTime')}>
            {release.startTime
              ? formatTime(release.startTime)
              : t('common.empty')}
          </Descriptions.Item>
          <Descriptions.Item label={t('pages.cicd.run.column.finishTime')}>
            {release.finishTime
              ? formatTime(release.finishTime)
              : t('common.empty')}
          </Descriptions.Item>
          {release.runId && (
            <Descriptions.Item label={t('pages.cicd.release.column.run')}>
              <Link to={`/cicd/run/${release.runId}`}>
                {t('pages.cicd.release.openRun')}
              </Link>
            </Descriptions.Item>
          )}
          {/* 镜像带摘要时很长：独占一行、单行省略，悬停看全称，可复制 */}
          <Descriptions.Item
            label={t('pages.cicd.release.target.image')}
            span="filled"
          >
            {release.image ? (
              <Typography.Text
                className={styles.code}
                ellipsis={{ tooltip: release.image }}
                copyable={{ text: release.image }}
              >
                {release.image}
              </Typography.Text>
            ) : (
              t('common.empty')
            )}
          </Descriptions.Item>
          {release.ticketNumber && (
            <Descriptions.Item label={t('pages.cicd.release.column.ticket')}>
              <Link to={`/ticket/detail/${release.ticketId}`}>
                {release.ticketNumber}
              </Link>
            </Descriptions.Item>
          )}
          {(release.changeIds?.length ?? 0) > 0 && (
            <Descriptions.Item label={t('pages.cicd.release.column.changes')}>
              <Space size={4} wrap>
                {release.changeIds?.map((cid) => (
                  <Link
                    key={cid}
                    to={`/k8s/change?id=${cid}`}
                    className={styles.code}
                  >
                    {cid.slice(0, 8)}
                  </Link>
                ))}
              </Space>
            </Descriptions.Item>
          )}
          {(release.gitopsCommits?.length ?? 0) > 0 && (
            <Descriptions.Item label={t('pages.cicd.gitops.commits')}>
              <Space size={4} wrap>
                {release.gitopsCommits?.map((c) =>
                  c.url ? (
                    <a
                      key={`${c.repo}@${c.sha}`}
                      href={c.url}
                      target="_blank"
                      rel="noreferrer"
                      title={c.repo}
                      className={styles.code}
                    >
                      {shortSha(c.sha)}
                    </a>
                  ) : (
                    <span
                      key={`${c.repo}@${c.sha}`}
                      title={c.repo}
                      className={styles.code}
                    >
                      {shortSha(c.sha)}
                    </span>
                  ),
                )}
              </Space>
            </Descriptions.Item>
          )}
          {release.trainId && (
            <Descriptions.Item label={t('pages.cicd.release.column.train')}>
              <Link to={`/cicd/release-train/${release.trainId}`}>
                {t('pages.cicd.train.openTrain')}
              </Link>
              <span className={styles.cellSub}>
                {' '}
                {t('pages.cicd.train.batchNo', { n: release.batch || 1 })}
              </span>
            </Descriptions.Item>
          )}
        </Descriptions>
        {release.batchWaiting && (
          <Alert
            type="warning"
            showIcon
            style={{ marginTop: 12 }}
            title={t('pages.cicd.release.batchWaiting.hint')}
            action={
              has('cicd.release.resume') && (
                <Button size="small" type="primary" onClick={confirmResume}>
                  {t('pages.cicd.release.action.resume')}
                </Button>
              )
            }
          />
        )}
        {release.error && (
          <Alert
            type="error"
            showIcon
            style={{ marginTop: 12 }}
            title={release.error}
          />
        )}
        {release.status === 1 && (
          <Alert
            type="info"
            showIcon
            style={{ marginTop: 12 }}
            title={t('pages.cicd.release.pendingApproval.hint')}
          />
        )}
        {release.autoRollbackOf && (
          <Alert
            type="info"
            showIcon
            style={{ marginTop: 12 }}
            title={
              <>
                {t('pages.cicd.autoRollback.of')}{' '}
                <Link to={`/cicd/release/${release.autoRollbackOf}`}>
                  {t('pages.cicd.autoRollback.viewOrigin')}
                </Link>
              </>
            }
          />
        )}
        {release.rolledBackBy && (
          <Alert
            type="warning"
            showIcon
            style={{ marginTop: 12 }}
            title={
              <>
                {t('pages.cicd.autoRollback.by')}{' '}
                <Link to={`/cicd/release/${release.rolledBackBy}`}>
                  {t('pages.cicd.autoRollback.viewRollback')}
                </Link>
              </>
            }
          />
        )}
        {watching && (
          <div className={styles.hint} style={{ marginTop: 12 }}>
            {t('pages.cicd.autoRollback.watching', {
              time: dayjs(release.watchUntil).format('HH:mm'),
            })}
          </div>
        )}
        {release.autoRollbackNote && (
          <div className={styles.hint} style={{ marginTop: 12 }}>
            {t('pages.cicd.autoRollback.note', {
              note: release.autoRollbackNote,
            })}
          </div>
        )}
      </Card>

      {release.rollout && (
        <RolloutCard
          release={release}
          rollout={release.rollout}
          onChanged={() => void query.refetch()}
        />
      )}

      {runData && (
        <>
          <Card
            variant="outlined"
            title={t('pages.cicd.release.runJobs')}
            style={{ marginTop: 16 }}
          >
            <PipelineGraph
              spec={runData.specJson}
              jobs={jobs}
              selected={selectedJob?.name}
              onSelect={(_, spec) => setSelected(spec.name)}
              now={now}
            />
          </Card>
          {selectedJob && (
            <Card
              variant="outlined"
              style={{ marginTop: 16 }}
              title={
                <Space size={8}>
                  <span>{selectedJob.name}</span>
                  <JobStatusTag status={selectedJob.status} />
                </Space>
              }
            >
              {selectedJob.error && (
                <Alert
                  type="error"
                  showIcon
                  style={{ marginBottom: 12 }}
                  title={selectedJob.error}
                />
              )}
              {(selectedJob.kind ?? 1) === 2 ? (
                <Alert
                  type="info"
                  showIcon
                  title={t('pages.cicd.run.job.platform', {
                    uses: selectedJob.uses ?? '',
                  })}
                  description={
                    selectedJob.status === 4
                      ? t('pages.cicd.run.job.waitingExternal')
                      : undefined
                  }
                />
              ) : selectedJob.status === 1 ||
                selectedJob.status === 2 ||
                selectedJob.status === 8 ? (
                <Alert
                  type="info"
                  showIcon
                  title={t(
                    `pages.cicd.run.job.notStarted.${selectedJob.status}`,
                  )}
                />
              ) : (
                <JobLogPanel
                  key={selectedJob.id}
                  runId={runData.run.id}
                  job={selectedJob}
                  onState={() => void runQuery.refetch()}
                />
              )}
            </Card>
          )}
        </>
      )}
    </>
  );
};

const ReleaseDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  return (
    <PageContainer title={false}>
      {id && <ReleaseDetailView key={id} id={id} />}
    </PageContainer>
  );
};

export default ReleaseDetail;
