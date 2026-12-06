import { PageContainer } from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import { Alert, Card, Segmented, Space, Spin, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import React, { useState } from 'react';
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

const WINDOWS = [1, 7, 30, 90];

const num = (v?: string) => Number(v ?? 0);

/** 百分比文本（分母为 0 显示 -）。 */
const pct = (part: number, total: number) =>
  total > 0 ? `${((part / total) * 100).toFixed(1)}%` : '-';

/** 智能体洞察：工具调用统计（找描述不清的工具）、轮次统计（质量与成本）。只读聚合，来源数据面的审计与度量表。 */
const InsightPage: React.FC = () => {
  const t = useT();
  const [days, setDays] = useState(7);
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
      title: t('pages.agent.insight.col.awaiting'),
      dataIndex: 'awaiting',
      width: 80,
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
      title: t('pages.agent.insight.col.compacted'),
      dataIndex: 'compacted',
      width: 80,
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
      render: (v) => v || '-',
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
        num(r.turns) > 0 ? (num(r.steps) / num(r.turns)).toFixed(1) : '-',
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
      title: t('pages.agent.insight.col.escalated'),
      dataIndex: 'escalated',
      width: 90,
      render: (v) => num(v),
    },
    {
      title: t('pages.agent.insight.col.fallback'),
      dataIndex: 'fallback',
      width: 90,
      render: (v) => (num(v) > 0 ? <Tag color="warning">{num(v)}</Tag> : 0),
    },
    {
      title: t('pages.agent.insight.col.guardBlocks'),
      dataIndex: 'guardBlocks',
      width: 100,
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
      render: (_, r) => r.agentName || r.userName || '-',
    },
    {
      title: t('pages.agent.insight.col.model'),
      dataIndex: 'model',
      width: 150,
      render: (v) => v || '-',
    },
    {
      title: t('pages.agent.insight.col.note'),
      dataIndex: 'feedbackNote',
      ellipsis: true,
      render: (v) => v || '-',
    },
    {
      title: t('common.column.action'),
      key: 'action',
      width: 110,
      render: (_, r) =>
        r.runId ? (
          <a href={`/agent/run?id=${r.runId}`}>
            {t('pages.agent.insight.action.openRun')}
          </a>
        ) : (
          '-'
        ),
    },
  ];

  return (
    <PageContainer
      title={false}
      extra={
        <Segmented<number>
          value={days}
          onChange={setDays}
          options={WINDOWS.map((d) => ({
            label: `${d} ${t('pages.agent.insight.days.unit')}`,
            value: d,
          }))}
        />
      }
    >
      <Alert
        type="info"
        showIcon
        style={{ marginBottom: 16 }}
        title={t('pages.agent.insight.intro')}
      />
      <Space vertical size={16} style={{ width: '100%' }}>
        <Card size="small" title={t('pages.agent.insight.turns.title')}>
          <Spin spinning={turns.isLoading}>
            <Table<TurnKindStat>
              size="small"
              rowKey="kind"
              pagination={false}
              columns={turnColumns}
              dataSource={turns.data?.kinds ?? []}
            />
          </Spin>
        </Card>
        <Card size="small" title={t('pages.agent.insight.models.title')}>
          <Spin spinning={turns.isLoading}>
            <Table<ModelStat>
              size="small"
              rowKey="model"
              pagination={false}
              columns={modelColumns}
              dataSource={turns.data?.models ?? []}
              scroll={{ x: 'max-content' }}
            />
          </Spin>
        </Card>
        <Card
          size="small"
          title={t('pages.agent.insight.candidates.title')}
          extra={t('pages.agent.insight.candidates.hint')}
        >
          <Spin spinning={turns.isLoading}>
            <Table<EvalCandidate>
              size="small"
              rowKey="turnId"
              pagination={{ pageSize: 10, hideOnSinglePage: true }}
              columns={candidateColumns}
              dataSource={turns.data?.candidates ?? []}
              scroll={{ x: 'max-content' }}
            />
          </Spin>
        </Card>
        <Card size="small" title={t('pages.agent.insight.tools.title')}>
          <Spin spinning={tools.isLoading}>
            <Table<ToolStat>
              size="small"
              rowKey="toolName"
              pagination={{ pageSize: 20, hideOnSinglePage: true }}
              columns={toolColumns}
              dataSource={tools.data?.items ?? []}
              scroll={{ x: 'max-content' }}
            />
          </Spin>
        </Card>
      </Space>
    </PageContainer>
  );
};

export default InsightPage;
