/**
 * 故障详情「AI 诊断」页签：召唤 / 停止 Agent，当前任务状态，历次运行（状态 / Profile / 发现标题 / 评价），运行详情抽屉。
 */
import {
  ModalForm,
  ProFormSelect,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import {
  Alert,
  App,
  Badge,
  Button,
  Empty,
  Space,
  Spin,
  Table,
  Tag,
} from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import { num, RUN_STATUS_META, TASK_STATUS_META } from '@/features/agent/meta';
import { badgeStatus, RunDrawer } from '@/features/agent/RunDrawer';
import { ACTIVE_STATUSES } from '@/features/incident/meta';
import { useIncidentStyles } from '@/features/incident/styles';
import { listProfiles } from '@/services/agent/profile';
import { getAgentErrorMessage } from '@/services/agent/request';
import {
  cancelTask,
  listIncidentRuns,
  runForIncident,
} from '@/services/agent/task';
import type { AgentRun } from '@/services/agent/typings';
import type { Incident } from '@/services/incident/typings';
import { usePermissions } from '@/services/system/permissions';
import { formatTime } from '@/utils/format';
import { useEnumText, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';

const REFRESH_MS = 10_000;
const NO_RUNS: AgentRun[] = [];

export const AgentPanel: React.FC<{
  incident: Incident;
  refreshKey: number;
  onChanged: () => void;
}> = ({ incident, refreshKey, onChanged }) => {
  const t = useT();
  const has = usePermissions();
  const { message, modal } = App.useApp();
  const { styles } = useIncidentStyles();
  const statusText = useEnumText(RUN_STATUS_META);
  const taskStatusText = useEnumText(TASK_STATUS_META);
  const [runId, setRunId] = useState<string>();
  const [summon, setSummon] = useState(false);
  // 是否轮询看页面上展示的当前任务（加载失败时它照旧展示，轮询也照旧）
  const polling = useRef(false);
  // refreshKey 在键里：父级刷新即重新取数。有进行中的任务时每 10 秒静默刷新（页面不可见时不刷）
  const {
    data,
    error: failure,
    isError,
    isFetching,
    isFetched,
    refetch: load,
  } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['incident', 'detail', 'agent-runs', incident.id, refreshKey],
    queryFn: () => listIncidentRuns(incident.id, { silent: true }),
    refetchInterval: () => (polling.current ? REFRESH_MS : false),
  });
  // 只有换故障 / 父级刷新后的第一次加载转圈；之后的静默刷新（轮询、操作后重取）不转
  const loading = isFetching && !isFetched;
  // 最近一次成功取到的结果：加载期间、刷新 / 轮询失败时列表与当前任务照旧展示
  const last = useLastDefined(data);
  const runs = last?.items ?? NO_RUNS;
  const active = last?.activeTask ?? null;
  polling.current = !!active;
  // 错误提示留到下一次成功为止（下一次加载期间也还在）
  const error = useLastDefined(
    isError ? getAgentErrorMessage(failure) : data ? '' : undefined,
  );

  const canRun =
    has('incident.list.diagnose') && ACTIVE_STATUSES.includes(incident.status);

  const stop = () => {
    if (!active) return;
    modal.confirm({
      title: t('pages.incident.agent.stop'),
      content: t('pages.agent.task.cancelConfirm'),
      okButtonProps: { danger: true },
      onOk: async () => {
        await cancelTask(active.id);
        message.success(t('pages.agent.task.cancelled'));
        void load();
        onChanged();
      },
    });
  };

  return (
    <div>
      <Space style={{ marginBottom: 16 }} wrap>
        {canRun && !active && (
          <Button type="primary" onClick={() => setSummon(true)}>
            {t('pages.incident.agent.run')}
          </Button>
        )}
        {canRun && active && (
          <Button danger onClick={stop}>
            {t('pages.incident.agent.stop')}
          </Button>
        )}
        {active && (
          <Space size={6}>
            <span className={styles.hint}>
              {t('pages.incident.agent.active')}：
            </span>
            <Badge
              status={active.status === 'running' ? 'processing' : 'default'}
              text={taskStatusText(active.status)}
            />
            {active.profile?.name && <Tag>{active.profile.name}</Tag>}
            <span className={styles.hint}>{formatTime(active.queuedTime)}</span>
          </Space>
        )}
      </Space>
      {error && (
        <Alert
          type="error"
          showIcon
          title={error}
          style={{ marginBottom: 16 }}
        />
      )}
      <Spin spinning={loading}>
        {runs.length === 0 && !loading ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={t('pages.incident.agent.empty')}
          />
        ) : (
          <Table<AgentRun>
            size="small"
            rowKey="id"
            pagination={false}
            dataSource={runs}
            onRow={(r) => ({
              onClick: () => setRunId(r.id),
              style: { cursor: 'pointer' },
            })}
            columns={[
              {
                title: t('pages.agent.task.column.status'),
                dataIndex: 'status',
                width: 120,
                render: (_, r) => (
                  <Space size={4}>
                    <Badge
                      status={badgeStatus(r.status)}
                      text={statusText(r.status)}
                    />
                    {r.dryRun && <Tag>{t('pages.agent.task.dryRun')}</Tag>}
                  </Space>
                ),
              },
              {
                title: t('pages.agent.run.finding'),
                dataIndex: 'finding',
                ellipsis: true,
                render: (_, r) =>
                  r.finding?.title ? (
                    <Space size={6}>
                      <span>{r.finding.title}</span>
                      {r.finding.confidence !== undefined && (
                        <Tag>
                          {t('pages.agent.run.confidence', {
                            n: r.finding.confidence,
                          })}
                        </Tag>
                      )}
                    </Space>
                  ) : (
                    <span className={styles.hint}>
                      {t('pages.agent.run.noFinding')}
                    </span>
                  ),
              },
              {
                title: t('pages.agent.task.column.profile'),
                dataIndex: 'profile',
                width: 140,
                ellipsis: true,
                render: (_, r) => r.profile?.name ?? t('common.empty'),
              },
              {
                title: t('pages.agent.tokens'),
                dataIndex: 'promptTokens',
                width: 120,
                align: 'right',
                render: (_, r) =>
                  `${num(r.promptTokens).toLocaleString()} / ${num(r.completionTokens).toLocaleString()}`,
              },
              {
                title: t('pages.agent.run.rate'),
                dataIndex: 'feedback',
                width: 90,
                render: (_, r) =>
                  r.feedback
                    ? t(`enum.agent.feedback.${r.feedback}`)
                    : t('common.empty'),
              },
              {
                title: t('pages.agent.task.column.queuedTime'),
                dataIndex: 'startTime',
                width: 160,
                render: (_, r) => formatTime(r.startTime),
              },
            ]}
          />
        )}
      </Spin>
      <RunDrawer
        runId={runId}
        onClose={() => setRunId(undefined)}
        onChanged={() => void load()}
      />
      {summon && (
        <ModalForm<{ profileId?: string; input?: string }>
          title={t('pages.incident.agent.run')}
          width={520}
          open
          onOpenChange={(open) => {
            if (!open) setSummon(false);
          }}
          modalProps={{ destroyOnHidden: true }}
          onFinish={async (values) => {
            const res = await runForIncident({
              incidentId: incident.id,
              profileId: values.profileId,
              input: values.input?.trim() || undefined,
            });
            message.success(
              res.existing
                ? t('pages.incident.agent.existing')
                : t('pages.incident.agent.queued'),
            );
            void load();
            onChanged();
            return true;
          }}
        >
          <ProFormSelect
            name="profileId"
            label={t('pages.incident.agent.profile')}
            allowClear
            request={async () => {
              const res = await listProfiles(
                { enabled: true, page: 1, pageSize: 100 },
                { silent: true },
              );
              // 「让 Agent 分析」只用诊断类 Profile；经验沉淀由复盘完成自动触发
              return res.items
                .filter((p) => p.spec.kind !== 'postmortem')
                .map((p) => ({
                  label: p.spec.name,
                  value: p.id,
                }));
            }}
          />
          <ProFormTextArea
            name="input"
            label={t('pages.incident.agent.runInput')}
            placeholder={t('pages.incident.agent.runInputPlaceholder')}
            fieldProps={{ rows: 3, maxLength: 2000, showCount: true }}
          />
        </ModalForm>
      )}
    </div>
  );
};

export default AgentPanel;
