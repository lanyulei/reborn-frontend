/**
 * 运行详情（/cicd/run/:id）：头部（状态、流水线、触发、提交、耗时、操作：取消 / 重跑 / 仅重跑失败），
 * 作业图（点选作业），所选作业的步骤与实时日志（SSE）。运行未结束时每 3 秒刷新作业状态。
 * 失败作业保留了工作区时，触发者可开调试终端（抽屉）；作业卡底部列出其调试会话。
 */
import {
  BulbOutlined,
  CodeOutlined,
  DownOutlined,
  ReloadOutlined,
  StopOutlined,
} from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import {
  history,
  Link,
  useModel,
  useParams,
  useQuery,
  useSearchParams,
} from '@umijs/max';
import {
  Alert,
  App,
  Button,
  Card,
  Descriptions,
  Dropdown,
  Empty,
  Flex,
  Result,
  Skeleton,
  Space,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import type React from 'react';
import { useEffect, useMemo, useState } from 'react';
import {
  formatDuration,
  formatTime,
  secondsBetween,
  shortSha,
} from '@/features/cicd/format';
import { useNow, usePageVisible } from '@/features/cicd/hooks';
import { JobLogPanel } from '@/features/cicd/JobLogPanel';
import { isActiveRun } from '@/features/cicd/meta';
import { PipelineGraph } from '@/features/cicd/PipelineGraph';
import { useCicdStyles } from '@/features/cicd/styles';
import {
  FailureClassTag,
  JobStatusTag,
  RunStatusTag,
  TriggerTag,
} from '@/features/cicd/tags';
import { TelemetryLink } from '@/features/telemetry/TelemetryLink';
import { getCicdErrorMessage, getErrorStatus } from '@/services/cicd/request';
import { cancelCicdRun, getCicdRun, rerunCicdRun } from '@/services/cicd/run';
import type { CicdJob } from '@/services/cicd/typings';
import { usePermissions } from '@/services/system/permissions';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';
import { ArtifactsCard } from './ArtifactsCard';
import { DebugDrawer } from './DebugDrawer';
import { DebugSessions } from './DebugSessions';
import { ExplainDrawer } from './ExplainDrawer';

const REFRESH_MS = 3000;

const RunDetailView: React.FC<{ id: string }> = ({ id }) => {
  const t = useT();
  const { message, modal } = App.useApp();
  const has = usePermissions();
  const { styles } = useCicdStyles();
  const visible = usePageVisible();
  const [params, setParams] = useSearchParams();
  const [selected, setSelected] = useState<string | undefined>(
    params.get('job') ?? undefined,
  );
  const [explaining, setExplaining] = useState(false);
  const [rerunning, setRerunning] = useState(false);
  const [debugging, setDebugging] = useState(false);
  // 调试抽屉每关闭一次加一：会话列表据此重新取
  const [debugSeq, setDebugSeq] = useState(0);
  const { initialState } = useModel('@@initialState');
  const currentUserId = initialState?.currentUser?.id;

  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'run', id],
    queryFn: () => getCicdRun(id, { silent: true }),
    refetchInterval: (q) =>
      visible && isActiveRun(q.state.data?.run.status) ? REFRESH_MS : false,
  });
  const data = useLastDefined(query.data);
  const active = isActiveRun(data?.run.status);
  const now = useNow(visible && active);

  const jobs = data?.jobs ?? [];
  const selectedJob = useMemo<CicdJob | undefined>(
    () =>
      jobs.find((j) => j.name === selected) ??
      jobs.find((j) => j.status === 3 || j.status === 6) ??
      jobs[0],
    [jobs, selected],
  );

  useEffect(() => {
    if (selectedJob && params.get('job') !== selectedJob.name) {
      params.set('job', selectedJob.name);
      setParams(params, { replace: true });
    }
  }, [selectedJob, params, setParams]);

  if (!data) {
    if (query.isError) {
      const status = getErrorStatus(query.error);
      return (
        <Result
          status={status === 404 ? '404' : status === 403 ? '403' : 'warning'}
          title={t('pages.cicd.run.loadFailed')}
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
  const { run, specJson } = data;
  const duration = secondsBetween(run.startTime, run.finishTime, now);
  const queued =
    run.status === 2
      ? secondsBetween(run.createTime, undefined, now)
      : undefined;

  const confirmCancel = () =>
    modal.confirm({
      title: t('pages.cicd.run.cancel.title', { number: run.number ?? '' }),
      content: t('pages.cicd.run.cancel.description'),
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await cancelCicdRun(id);
          message.success(t('pages.cicd.run.cancel.requested'));
        } catch {
          // 已由请求层提示
        }
        void query.refetch();
      },
    });

  const rerun = async (failedOnly: boolean) => {
    if (rerunning) return;
    setRerunning(true);
    try {
      const { runId } = await rerunCicdRun(id, failedOnly);
      message.success(t('pages.cicd.pipeline.run.started'));
      history.push(`/cicd/run/${runId}`);
    } catch {
      // 已由请求层提示
    } finally {
      setRerunning(false);
    }
  };

  const failedJobs = jobs.filter(
    (j) => j.status === 6 || j.status === 7 || j.status === 9,
  );
  // 调试终端：有权限、运行与所选作业均失败、工作区仍在保留期、且是触发者本人
  const canDebug = has('cicd.run.debug');
  const debuggable =
    canDebug &&
    run.status === 5 &&
    selectedJob?.status === 6 &&
    !!selectedJob.debugUntil &&
    new Date(selectedJob.debugUntil).getTime() > now &&
    !!currentUserId &&
    run.actorId === currentUserId;

  return (
    <>
      <Card variant="outlined">
        <Flex justify="space-between" align="flex-start" gap={16} wrap>
          <div className={styles.headMain}>
            <Space align="center" wrap>
              <Typography.Title level={4} className={styles.headTitle}>
                <Link to={`/cicd/pipeline/${run.pipelineId}`}>
                  {run.pipelineName}
                </Link>
                <span className={styles.code} style={{ marginInlineStart: 8 }}>
                  #{run.number}
                </span>
              </Typography.Title>
              <RunStatusTag status={run.status} />
              <FailureClassTag failureClass={run.failureClass} />
              {run.cancelRequested && active && (
                <Tag color="warning">{t('pages.cicd.run.cancelling')}</Tag>
              )}
            </Space>
            <Space size={6} wrap>
              <Tag>{run.projectName}</Tag>
              {run.appId && run.appName && (
                <Link to={`/cicd/app/${run.appId}`}>
                  <Tag color="blue">{run.appName}</Tag>
                </Link>
              )}
              {run.appName && (
                // 运行期间这个应用的日志：应用名当作服务名，窗口是开始（没开始就按创建）到结束，未结束到现在
                <TelemetryLink
                  signal="log"
                  ctx={{ service: run.appName }}
                  from={run.startTime ?? run.createTime}
                  to={run.finishTime ?? now}
                />
              )}
              <TriggerTag trigger={run.trigger} />
              {run.releaseId && (
                <Link to={`/cicd/release/${run.releaseId}`}>
                  <Tag color="magenta">{t('pages.cicd.run.release')}</Tag>
                </Link>
              )}
            </Space>
          </div>
          <Space>
            {has('cicd.run.cancel') && active && (
              <Button
                danger
                icon={<StopOutlined />}
                disabled={run.cancelRequested}
                onClick={confirmCancel}
              >
                {t('pages.cicd.run.action.cancel')}
              </Button>
            )}
            {has('cicd.run.explain') && run.status === 5 && (
              <Button
                icon={<BulbOutlined />}
                onClick={() => setExplaining(true)}
              >
                {t('pages.cicd.assist.explain')}
              </Button>
            )}
            {has('cicd.run.rerun') && !active && run.trigger !== 8 && (
              <Space.Compact>
                <Button
                  icon={<ReloadOutlined />}
                  loading={rerunning}
                  onClick={() => void rerun(false)}
                >
                  {t('pages.cicd.run.action.rerun')}
                </Button>
                <Dropdown
                  menu={{
                    items: [
                      {
                        key: 'failed',
                        label: t('pages.cicd.run.action.rerunFailed'),
                        disabled: failedJobs.length === 0 || rerunning,
                        onClick: () => void rerun(true),
                      },
                    ],
                  }}
                >
                  <Button icon={<DownOutlined />} disabled={rerunning} />
                </Dropdown>
              </Space.Compact>
            )}
          </Space>
        </Flex>
        <Descriptions
          size="small"
          column={{ xs: 1, md: 2, xl: 4 }}
          className={styles.headMeta}
        >
          <Descriptions.Item label={t('pages.cicd.run.column.ref')}>
            <span className={styles.code}>
              {run.event?.tag ??
                run.event?.branch ??
                run.event?.ref ??
                t('common.empty')}
            </span>
          </Descriptions.Item>
          <Descriptions.Item label={t('pages.cicd.run.column.commit')}>
            {run.event?.sha ? (
              run.event.url ? (
                <a
                  href={run.event.url}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.code}
                >
                  {shortSha(run.event.sha)}
                </a>
              ) : (
                <span className={styles.code}>{shortSha(run.event.sha)}</span>
              )
            ) : (
              t('common.empty')
            )}
            {run.event?.message ? (
              <span className={styles.cellSub}>
                {' '}
                {run.event.message.split('\n')[0]}
              </span>
            ) : null}
          </Descriptions.Item>
          <Descriptions.Item label={t('pages.cicd.run.column.actor')}>
            {run.actorName ||
              run.event?.authorUserName ||
              run.event?.author ||
              t('common.empty')}
          </Descriptions.Item>
          <Descriptions.Item label={t('pages.cicd.run.column.duration')}>
            {duration !== undefined ? (
              <span className={styles.tabular}>
                {formatDuration(duration, t)}
              </span>
            ) : queued !== undefined ? (
              t('pages.cicd.run.queuedFor', { text: formatDuration(queued, t) })
            ) : (
              t('common.empty')
            )}
          </Descriptions.Item>
          <Descriptions.Item label={t('common.column.createTime')}>
            {formatTime(run.createTime)}
          </Descriptions.Item>
          <Descriptions.Item label={t('pages.cicd.run.column.startTime')}>
            {run.startTime ? formatTime(run.startTime) : t('common.empty')}
          </Descriptions.Item>
          <Descriptions.Item label={t('pages.cicd.run.column.finishTime')}>
            {run.finishTime ? formatTime(run.finishTime) : t('common.empty')}
          </Descriptions.Item>
          {run.versionName && (
            <Descriptions.Item label={t('pages.cicd.run.column.version')}>
              <span className={styles.code}>{run.versionName}</span>
            </Descriptions.Item>
          )}
          {Number(run.event?.mrIid) > 0 && (
            <Descriptions.Item label={t('pages.cicd.run.column.mr')} span={2}>
              {run.event?.url ? (
                <a href={run.event?.url} target="_blank" rel="noreferrer">
                  !{run.event?.mrIid} {run.event?.mrTitle}
                </a>
              ) : (
                `!${run.event?.mrIid} ${run.event?.mrTitle ?? ''}`
              )}
              <span className={styles.cellSub}>
                {' '}
                {run.event?.mrSource} → {run.event?.mrTarget}
              </span>
            </Descriptions.Item>
          )}
        </Descriptions>
        {run.error && (
          <Alert
            type={run.status === 7 ? 'warning' : 'error'}
            showIcon
            style={{ marginTop: 12 }}
            title={run.error}
          />
        )}
        {queued !== undefined && queued > 30 && (
          <Alert
            type="warning"
            showIcon
            style={{ marginTop: 12 }}
            title={t('pages.cicd.run.queuedHint')}
          />
        )}
      </Card>

      <Card
        variant="outlined"
        title={t('pages.cicd.run.jobs')}
        style={{ marginTop: 16 }}
      >
        <PipelineGraph
          spec={specJson}
          jobs={jobs}
          selected={selectedJob?.name}
          onSelect={(_, spec) => setSelected(spec.name)}
          now={now}
        />
      </Card>

      <Card
        variant="outlined"
        style={{ marginTop: 16 }}
        title={
          selectedJob ? (
            <Space size={8} wrap>
              <span>{selectedJob.name}</span>
              <JobStatusTag status={selectedJob.status} />
              <FailureClassTag failureClass={selectedJob.failureClass} />
              {selectedJob.runnerName && (
                <span className={styles.cellSub}>
                  {t('pages.cicd.run.job.runner', {
                    name: selectedJob.runnerName,
                  })}
                </span>
              )}
              {(selectedJob.attempt ?? 1) > 1 && (
                <span className={styles.cellSub}>
                  {t('pages.cicd.graph.attempt', { n: selectedJob.attempt })}
                </span>
              )}
            </Space>
          ) : (
            t('pages.cicd.run.job.title')
          )
        }
        extra={
          <Space>
            {selectedJob?.externalRef && (
              <Tooltip title={t('pages.cicd.run.job.externalRef')}>
                <Link to={`/cicd/release/${selectedJob.externalRef}`}>
                  {t('pages.cicd.run.release')}
                </Link>
              </Tooltip>
            )}
            {debuggable && (
              <Tooltip
                title={t('pages.cicd.debug.retainedUntil', {
                  time: formatTime(selectedJob.debugUntil),
                })}
              >
                <Button
                  size="small"
                  icon={<CodeOutlined />}
                  onClick={() => setDebugging(true)}
                >
                  {t('pages.cicd.debug.action')}
                </Button>
              </Tooltip>
            )}
          </Space>
        }
      >
        {!selectedJob ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={t('pages.cicd.run.job.pick')}
          />
        ) : (
          <>
            {selectedJob.error && (
              <Alert
                type={selectedJob.status === 9 ? 'warning' : 'error'}
                showIcon
                style={{ marginBottom: 12 }}
                title={selectedJob.error}
              />
            )}
            {Object.keys(selectedJob.outputs ?? {}).length > 0 && (
              <Descriptions
                size="small"
                column={2}
                style={{ marginBottom: 12 }}
                title={t('pages.cicd.run.job.outputs')}
              >
                {Object.entries(selectedJob.outputs ?? {}).map(([k, v]) => (
                  <Descriptions.Item
                    key={k}
                    label={<span className={styles.code}>{k}</span>}
                  >
                    <Typography.Text className={styles.code} copyable>
                      {v}
                    </Typography.Text>
                  </Descriptions.Item>
                ))}
              </Descriptions>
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
                title={t(`pages.cicd.run.job.notStarted.${selectedJob.status}`)}
              />
            ) : (
              <JobLogPanel
                key={selectedJob.id}
                runId={id}
                job={selectedJob}
                onState={() => void query.refetch()}
              />
            )}
            {run.status === 5 && (
              <DebugSessions
                runId={id}
                jobId={selectedJob.id}
                canDebug={canDebug}
                refreshKey={debugSeq}
              />
            )}
          </>
        )}
      </Card>
      <ArtifactsCard runId={id} finished={!active} />
      {explaining && (
        <ExplainDrawer
          runId={id}
          number={run.number}
          onClose={() => setExplaining(false)}
        />
      )}
      {debugging && selectedJob && (
        <DebugDrawer
          runId={id}
          run={run}
          job={selectedJob}
          onClose={() => {
            // 关闭即卸载终端（连接随之断开、会话结束），然后刷新会话列表
            setDebugging(false);
            setDebugSeq((n) => n + 1);
          }}
        />
      )}
    </>
  );
};

const RunDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  return (
    <PageContainer title={false}>
      {id && <RunDetailView key={id} id={id} />}
    </PageContainer>
  );
};

export default RunDetail;
