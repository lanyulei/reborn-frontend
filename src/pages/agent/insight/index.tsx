import { QuestionCircleOutlined } from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { Link, useQuery } from '@umijs/max';
import { Card, Segmented, Space, Table, Tag, Tooltip, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type React from 'react';
import { getToolStats, getTurnStats } from '@/services/agent/insight';
import type {
  EvalCandidate,
  ModelStat,
  ToolStat,
  TurnKindStat,
} from '@/services/agent/typings';
import { formatTime } from '@/utils/format';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { useDaysParam, useUrlParams } from '@/utils/urlState';

const WINDOWS = [1, 7, 30, 90] as const;

const num = (v?: string) => Number(v ?? 0);

/** 带说明的列标题：名字本身说不清统计口径的列用。 */
const titleWithTip = (title: string, tip: string) => (
  <Tooltip title={tip}>
    <Space size={4}>
      {title}
      <Typography.Text type="secondary">
        <QuestionCircleOutlined />
      </Typography.Text>
    </Space>
  </Tooltip>
);

/**
 * 智能体洞察：轮次统计（质量与成本）、模型用量、工具调用统计（找描述不清的工具）、评测候选。只读聚合，来源数据面的审计与度量表。
 * 四个分区放在页头的页签里（?tab=），统计窗口在页签栏右侧（?days=），对四个分区同时生效。
 */
const InsightPage: React.FC = () => {
  const t = useT();
  const [days, setDays] = useDaysParam(WINDOWS, 7);
  const [params, patch] = useUrlParams();
  const empty = t('common.empty');
  /** 百分比文本（分母为 0 显示占位符）。 */
  const pct = (part: number, total: number) =>
    total > 0 ? `${((part / total) * 100).toFixed(1)}%` : empty;
  const tools = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['agent', 'insight', 'tool', days],
    queryFn: () => getToolStats(days, 100),
  });
  const turns = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['agent', 'insight', 'turn', days],
    queryFn: () => getTurnStats(days),
  });

  const toolColumns: ColumnsType<ToolStat> = [
    {
      title: t('pages.agent.insight.col.tool'),
      dataIndex: 'toolName',
      render: (_, r) => (
        <Space size={4}>
          <span>{r.toolName}</span>
          {r.write && <Tag color="warning">W</Tag>}
        </Space>
      ),
    },
    {
      title: t('pages.agent.insight.col.calls'),
      dataIndex: 'calls',
      width: 90,
      render: (v) => num(v),
    },
    {
      title: t('pages.agent.insight.col.succeeded'),
      dataIndex: 'succeeded',
      width: 90,
      render: (v) => num(v),
    },
    {
      title: t('pages.agent.insight.col.failed'),
      dataIndex: 'failed',
      width: 90,
      render: (v) => (num(v) > 0 ? <Tag color="error">{num(v)}</Tag> : 0),
    },
    {
      title: t('pages.agent.insight.col.denied'),
      dataIndex: 'denied',
      width: 90,
      render: (v) => num(v),
    },
    {
      title: t('pages.agent.insight.col.rejected'),
      dataIndex: 'rejected',
      width: 90,
      render: (v) => num(v),
    },
    {
      title: t('pages.agent.insight.col.retry'),
      dataIndex: 'retryAfterFailure',
      width: 120,
      render: (v) => (num(v) > 0 ? <Tag color="warning">{num(v)}</Tag> : 0),
    },
    {
      title: t('pages.agent.insight.col.avgMs'),
      dataIndex: 'avgDurationMs',
      width: 130,
      render: (v) => num(v),
    },
  ];

  const turnColumns: ColumnsType<TurnKindStat> = [
    {
      title: t('pages.agent.insight.col.kind'),
      dataIndex: 'kind',
      width: 120,
      render: (v) => t(`enum.agent.turnKind.${v}`),
    },
    {
      title: t('pages.agent.insight.col.turns'),
      dataIndex: 'turns',
      width: 80,
      render: (v) => num(v),
    },
    {
      title: t('pages.agent.insight.col.completed'),
      dataIndex: 'completed',
      width: 80,
      render: (v) => num(v),
    },
    {
      title: titleWithTip(
        t('pages.agent.insight.col.awaiting'),
        t('pages.agent.insight.col.awaiting.tip'),
      ),
      dataIndex: 'awaiting',
      width: 100,
      render: (v) => num(v),
    },
    {
      title: t('pages.agent.insight.col.failed'),
      dataIndex: 'failed',
      width: 80,
      render: (v) => num(v),
    },
    {
      title: t('pages.agent.insight.col.cancelled'),
      dataIndex: 'cancelled',
      width: 80,
      render: (v) => num(v),
    },
    {
      title: t('pages.agent.insight.col.steps'),
      dataIndex: 'steps',
      width: 80,
      render: (v) => num(v),
    },
    {
      title: t('pages.agent.insight.col.tokens'),
      key: 'tokens',
      width: 180,
      render: (_, r) => `${num(r.promptTokens)} / ${num(r.completionTokens)}`,
    },
    {
      title: t('pages.agent.insight.col.feedback'),
      key: 'feedback',
      width: 120,
      render: (_, r) => `${num(r.feedbackUp)} / ${num(r.feedbackDown)}`,
    },
    {
      title: titleWithTip(
        t('pages.agent.insight.col.compacted'),
        t('pages.agent.insight.col.compacted.tip'),
      ),
      dataIndex: 'compacted',
      width: 100,
      render: (v) => num(v),
    },
    {
      title: t('pages.agent.insight.col.avgMs'),
      dataIndex: 'avgDurationMs',
      width: 130,
      render: (v) => num(v),
    },
  ];

  const modelColumns: ColumnsType<ModelStat> = [
    {
      title: t('pages.agent.insight.col.model'),
      dataIndex: 'model',
      render: (v) => v || empty,
    },
    {
      title: t('pages.agent.insight.col.turns'),
      dataIndex: 'turns',
      width: 100,
      render: (v) => num(v),
    },
    {
      title: t('pages.agent.insight.col.successRate'),
      key: 'successRate',
      width: 100,
      render: (_, r) => pct(num(r.completed), num(r.turns)),
    },
    {
      title: t('pages.agent.insight.col.avgSteps'),
      key: 'avgSteps',
      width: 100,
      render: (_, r) =>
        num(r.turns) > 0 ? (num(r.steps) / num(r.turns)).toFixed(1) : empty,
    },
    {
      title: t('pages.agent.insight.col.avgMs'),
      dataIndex: 'avgDurationMs',
      width: 130,
      render: (v) => num(v),
    },
    {
      title: t('pages.agent.insight.col.tokens'),
      key: 'tokens',
      width: 180,
      render: (_, r) => `${num(r.promptTokens)} / ${num(r.completionTokens)}`,
    },
    {
      title: t('pages.agent.insight.col.feedback'),
      key: 'feedback',
      width: 120,
      render: (_, r) => `${num(r.feedbackUp)} / ${num(r.feedbackDown)}`,
    },
    {
      title: t('pages.agent.insight.col.toolFailRate'),
      key: 'toolFailRate',
      width: 110,
      render: (_, r) => pct(num(r.toolFailures), num(r.toolCalls)),
    },
    {
      title: titleWithTip(
        t('pages.agent.insight.col.escalated'),
        t('pages.agent.insight.col.escalated.tip'),
      ),
      dataIndex: 'escalated',
      width: 100,
      render: (v) => num(v),
    },
    {
      title: titleWithTip(
        t('pages.agent.insight.col.fallback'),
        t('pages.agent.insight.col.fallback.tip'),
      ),
      dataIndex: 'fallback',
      width: 110,
      render: (v) => (num(v) > 0 ? <Tag color="warning">{num(v)}</Tag> : 0),
    },
    {
      title: titleWithTip(
        t('pages.agent.insight.col.guardBlocks'),
        t('pages.agent.insight.col.guardBlocks.tip'),
      ),
      dataIndex: 'guardBlocks',
      width: 120,
      render: (v) => num(v),
    },
    {
      title: t('pages.agent.insight.col.verify'),
      key: 'verify',
      width: 130,
      render: (_, r) => `${num(r.verified)} / ${num(r.unverified)}`,
    },
  ];

  const candidateColumns: ColumnsType<EvalCandidate> = [
    {
      title: t('common.column.createTime'),
      dataIndex: 'createTime',
      width: 170,
      render: (v) => formatTime(v),
    },
    {
      title: t('pages.agent.insight.col.kind'),
      dataIndex: 'kind',
      width: 100,
      render: (_, r) => t(`enum.agent.turnKind.${r.kind}`),
    },
    {
      title: t('pages.agent.insight.col.reasons'),
      dataIndex: 'reasons',
      render: (_, r) => (
        <Space size={4} wrap>
          {(r.reasons ?? []).map((reason) => (
            <Tag key={reason} color="warning">
              {t(`pages.agent.insight.reason.${reason}`)}
            </Tag>
          ))}
        </Space>
      ),
    },
    {
      title: t('pages.agent.insight.col.who'),
      key: 'who',
      width: 180,
      render: (_, r) => r.agentName || r.userName || empty,
    },
    {
      title: t('pages.agent.insight.col.model'),
      dataIndex: 'model',
      width: 150,
      render: (v) => v || empty,
    },
    {
      title: t('pages.agent.insight.col.note'),
      dataIndex: 'feedbackNote',
      ellipsis: true,
      render: (v) => v || empty,
    },
    {
      title: t('common.column.action'),
      key: 'action',
      width: 110,
      render: (_, r) =>
        r.runId ? (
          <Link to={`/agent/run?id=${r.runId}`}>
            {t('pages.agent.insight.action.openRun')}
          </Link>
        ) : (
          empty
        ),
    },
  ];

  const hint = (text: string) => (
    <Typography.Paragraph type="secondary" style={{ marginBottom: 12 }}>
      {text}
    </Typography.Paragraph>
  );
  const tabs = [
    {
      key: 'turns',
      label: t('pages.agent.insight.turns.title'),
      children: (
        <Table<TurnKindStat>
          rowKey="kind"
          loading={turns.isLoading}
          pagination={false}
          columns={turnColumns}
          dataSource={turns.data?.kinds ?? []}
          scroll={{ x: 'max-content' }}
        />
      ),
    },
    {
      key: 'models',
      label: t('pages.agent.insight.models.title'),
      children: (
        <Table<ModelStat>
          rowKey="model"
          loading={turns.isLoading}
          pagination={false}
          columns={modelColumns}
          dataSource={turns.data?.models ?? []}
          scroll={{ x: 'max-content' }}
        />
      ),
    },
    {
      key: 'tools',
      label: t('pages.agent.insight.tools.title'),
      children: (
        <>
          {hint(t('pages.agent.insight.tools.hint'))}
          <Table<ToolStat>
            rowKey="toolName"
            loading={tools.isLoading}
            pagination={{ pageSize: 20, hideOnSinglePage: true }}
            columns={toolColumns}
            dataSource={tools.data?.items ?? []}
            scroll={{ x: 'max-content' }}
          />
        </>
      ),
    },
    {
      key: 'candidates',
      label: t('pages.agent.insight.candidates.title'),
      children: (
        <>
          {hint(t('pages.agent.insight.candidates.hint'))}
          <Table<EvalCandidate>
            rowKey="turnId"
            loading={turns.isLoading}
            pagination={{ pageSize: 10, hideOnSinglePage: true }}
            columns={candidateColumns}
            dataSource={turns.data?.candidates ?? []}
            scroll={{ x: 'max-content' }}
          />
        </>
      ),
    },
  ];
  const active = tabs.find((it) => it.key === params.get('tab')) ?? tabs[0];

  return (
    <PageContainer
      title={false}
      tabList={tabs.map((it) => ({ key: it.key, tab: it.label }))}
      tabActiveKey={active.key}
      onTabChange={(key) => patch({ tab: key })}
      tabBarExtraContent={
        <Segmented
          value={days}
          onChange={setDays}
          options={WINDOWS.map((d) => ({
            label: t('component.stats.days', { n: d }),
            value: d,
          }))}
        />
      }
    >
      <Card>{active.children}</Card>
    </PageContainer>
  );
};

export default InsightPage;
