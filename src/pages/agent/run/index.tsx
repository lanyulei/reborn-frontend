import { ExportOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { useQuery, useSearchParams } from '@umijs/max';
import {
  Alert,
  App,
  Button,
  Collapse,
  Descriptions,
  Drawer,
  Input,
  Space,
  Spin,
  Tag,
  Timeline,
  Typography,
} from 'antd';
import { createStyles } from 'antd-style';
import React, { useEffect, useRef, useState } from 'react';
import { HintIcon } from '@/components/HintIcon';
import { JsonView } from '@/components/JsonView';
import { ConfirmLink } from '@/components/TableActions';
import {
  cancelFollowup,
  cancelRun,
  decideRun,
  getRun,
  getRunMessages,
  listAgents,
  listFollowups,
  listRuns,
} from '@/services/agent/agent';
import { distillSkill } from '@/services/agent/skill';
import type {
  AgentFollowup,
  AgentRun,
  FollowupStatus,
  RunMessage,
  RunStatus,
  RunToolCall,
} from '@/services/agent/typings';
import { usePermissions } from '@/services/system/permissions';
import { downloadEvalCase } from '@/utils/evalCase';
import { formatTime } from '@/utils/format';
import { useEnumText, useT, useValueEnum } from '@/utils/i18n';
import { operationTitle } from '@/utils/operationTitle';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { toTableResult } from '@/utils/table';
import {
  FOLLOWUP_STATUS_META,
  RUN_KIND_META,
  RUN_STATUS_META,
  TOOL_STATUS_TEXT,
  VERIFY_STATUS_META,
} from '../meta';

/** 详情打开期间的刷新周期（运行在数据面执行，状态异步变化）；只有未结束的运行才轮询，结束的不再刷新 */
const REFRESH_MS = 5_000;

const isOpen = (status?: RunStatus) =>
  status === 'pending' || status === 'waiting';

const parseJSON = (text?: string): unknown => {
  if (!text) return undefined;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
};

const ToolCallItem: React.FC<{ call: RunToolCall }> = ({ call }) => {
  const t = useT();
  const color =
    call.status === 'succeeded'
      ? 'success'
      : call.status === 'pending'
        ? 'warning'
        : call.status === 'approved'
          ? 'processing'
          : 'error';
  return (
    <Collapse
      size="small"
      items={[
        {
          key: call.id,
          label: (
            <Space size={8}>
              <Tag color={color}>
                {TOOL_STATUS_TEXT[call.status]
                  ? t(TOOL_STATUS_TEXT[call.status])
                  : call.status}
              </Tag>
              <span>{operationTitle(call.toolName, call.title)}</span>
              {call.write && (
                <Tag color="warning">{t('pages.agent.run.tool.write')}</Tag>
              )}
              {call.autoApproved && (
                <Tag color="processing">{t('pages.agent.run.tool.auto')}</Tag>
              )}
            </Space>
          ),
          children: (
            <Space vertical style={{ width: '100%' }}>
              <Typography.Text type="secondary">
                {call.toolName}
              </Typography.Text>
              <JsonView value={parseJSON(call.input)} maxHeight={160} />
              {call.error ? (
                <Typography.Text type="danger">{call.error}</Typography.Text>
              ) : (
                <JsonView value={parseJSON(call.output)} maxHeight={200} />
              )}
            </Space>
          ),
        },
      ]}
    />
  );
};

const Messages: React.FC<{ items: RunMessage[] }> = ({ items }) => {
  const t = useT();
  if (items.length === 0)
    return (
      <Typography.Text type="secondary">
        {t('pages.agent.run.messages.empty')}
      </Typography.Text>
    );
  return (
    <Timeline
      items={items.map((m, i) => ({
        key: `${i}-${m.createTime ?? ''}`,
        color: m.role === 'user' ? 'blue' : 'green',
        content: (
          <Space vertical style={{ width: '100%' }} size={4}>
            <Typography.Text type="secondary">
              {m.role === 'user'
                ? t('pages.agent.run.messages.user')
                : t('pages.agent.run.messages.assistant')}{' '}
              · {formatTime(m.createTime)}
            </Typography.Text>
            {m.content && (
              <Typography.Paragraph
                style={{ whiteSpace: 'pre-wrap', marginBottom: 0 }}
              >
                {m.content}
              </Typography.Paragraph>
            )}
            {(m.toolCalls ?? []).map((call) => (
              <ToolCallItem key={call.id} call={call} />
            ))}
          </Space>
        ),
      }))}
    />
  );
};

/** 运行详情抽屉：基本信息、挂起的写操作（可裁决）、会话消息（每 5 秒刷新）。 */
const RunDrawer: React.FC<{
  run: AgentRun | null;
  onClose: () => void;
  onChanged: () => void;
}> = ({ run, onClose, onChanged }) => {
  const t = useT();
  const { message } = App.useApp();
  const has = usePermissions();
  const statusText = useEnumText(RUN_STATUS_META);
  const kindText = useEnumText(RUN_KIND_META);
  const verifyText = useEnumText(VERIFY_STATUS_META);
  const id = run?.id;
  const { data, isLoading, refetch } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['agent', 'run', id],
    queryFn: () => getRun(id as string),
    enabled: !!id,
    refetchInterval: (query) =>
      isOpen(query.state.data?.run.status ?? run?.status) ? REFRESH_MS : false,
  });
  const { data: messages, refetch: refetchMessages } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['agent', 'run', id, 'messages'],
    queryFn: () => getRunMessages(id as string),
    enabled: !!id && !!(data?.run.conversationId ?? run?.conversationId),
    // 消息要经 core 转发到数据面取：只在运行未结束时轮询
    refetchInterval: isOpen(data?.run.status ?? run?.status)
      ? REFRESH_MS
      : false,
  });
  // 运行刚结束时轮询随即停下，而上一次取消息可能在几秒之前：最后一批消息（往往正是最终回答）
  // 要再补取一次。只认同一条运行由未结束变为结束，换一条运行不算
  const running = isOpen(data?.run.status ?? run?.status);
  const hasConversation = !!(data?.run.conversationId ?? run?.conversationId);
  const lastRunning = useRef<{ id?: string; running: boolean }>({
    running: false,
  });
  useEffect(() => {
    const last = lastRunning.current;
    lastRunning.current = { id, running };
    if (id && last.id === id && last.running && !running && hasConversation) {
      void refetchMessages();
    }
  }, [id, running, hasConversation, refetchMessages]);
  const [deciding, setDeciding] = useState(false);
  const [note, setNote] = useState('');
  const [distilling, setDistilling] = useState(false);
  const current = data?.run ?? run;
  const decide = async (approved: boolean) => {
    if (!current?.pendingTool) return;
    setDeciding(true);
    try {
      await decideRun(
        current.id,
        current.pendingTool.id,
        approved,
        note.trim(),
      );
      setNote('');
      message.success(
        approved
          ? t('pages.agent.run.decide.approved')
          : t('pages.agent.run.decide.rejected'),
      );
      await Promise.all([refetch(), refetchMessages()]);
      onChanged();
    } catch (err) {
      console.error(err);
    } finally {
      setDeciding(false);
    }
  };

  return (
    <Drawer
      title={
        current
          ? t('pages.agent.run.detail.title', {
              name: current.agentName ?? current.agentId,
            })
          : ''
      }
      size={880}
      open={!!run}
      onClose={onClose}
      destroyOnHidden
    >
      <Spin spinning={isLoading && !current}>
        {current && (
          <Space vertical size={16} style={{ width: '100%' }}>
            <Descriptions
              size="small"
              column={2}
              items={[
                {
                  key: 'status',
                  label: t('common.column.status'),
                  children: (
                    <>
                      {statusText(current.status)}
                      {current.running
                        ? ` · ${t('pages.agent.run.running')}`
                        : ''}
                    </>
                  ),
                },
                {
                  key: 'kind',
                  label: t('pages.agent.run.column.kind'),
                  children: kindText(current.kind),
                },
                ...((current.followupSeq ?? 0) > 0 ||
                (current.chainDepth ?? 0) > 0 ||
                current.anchorPosted
                  ? [
                      {
                        key: 'lineage',
                        label: t('pages.agent.run.column.lineage'),
                        span: 2,
                        children: (
                          <Space size={4} wrap>
                            {(current.followupSeq ?? 0) > 0 && (
                              <Tag>
                                {t('pages.agent.run.lineage.followup', {
                                  n: current.followupSeq ?? 0,
                                })}
                              </Tag>
                            )}
                            {(current.chainDepth ?? 0) > 0 && (
                              <Tag>
                                {t('pages.agent.run.lineage.chain', {
                                  n: current.chainDepth ?? 0,
                                })}
                              </Tag>
                            )}
                            {current.anchorPosted && current.anchorType && (
                              <Tag color="success">
                                {t('pages.agent.run.lineage.posted')}
                              </Tag>
                            )}
                            {current.sourceRunId && (
                              <a href={`/agent/run?id=${current.sourceRunId}`}>
                                {t('pages.agent.run.lineage.source')}
                              </a>
                            )}
                          </Space>
                        ),
                      },
                    ]
                  : []),
                {
                  key: 'created',
                  label: t('common.column.createTime'),
                  children: formatTime(current.createTime),
                },
                {
                  key: 'finished',
                  label: t('pages.agent.run.column.finishTime'),
                  children: formatTime(current.finishTime),
                },
                {
                  key: 'usage',
                  label: t('pages.agent.run.column.usage'),
                  children: t('pages.agent.run.usage', {
                    steps: current.steps ?? 0,
                    prompt: current.promptTokens ?? '0',
                    completion: current.completionTokens ?? '0',
                  }),
                },
                {
                  key: 'attempts',
                  label: t('pages.agent.run.column.attempts'),
                  children: current.attempts ?? 0,
                },
                {
                  key: 'prompt',
                  label: t('pages.agent.run.column.prompt'),
                  span: 2,
                  children: (
                    <Typography.Paragraph
                      style={{ whiteSpace: 'pre-wrap', marginBottom: 0 }}
                    >
                      {current.prompt}
                    </Typography.Paragraph>
                  ),
                },
                ...(current.lastError
                  ? [
                      {
                        key: 'error',
                        label: t('pages.agent.run.column.error'),
                        span: 2,
                        children: (
                          <Typography.Text type="danger">
                            {current.lastError}
                          </Typography.Text>
                        ),
                      },
                    ]
                  : []),
                ...(current.result
                  ? [
                      {
                        key: 'result',
                        label: t('pages.agent.run.column.result'),
                        span: 2,
                        children: (
                          <Typography.Paragraph
                            style={{ whiteSpace: 'pre-wrap', marginBottom: 0 }}
                          >
                            {current.result}
                          </Typography.Paragraph>
                        ),
                      },
                    ]
                  : []),
                ...(current.verifyStatus
                  ? [
                      {
                        key: 'verify',
                        label: t('pages.agent.run.column.verify'),
                        span: 2,
                        children: (
                          <Space vertical size={4} style={{ width: '100%' }}>
                            <Tag
                              color={
                                current.verifyStatus === 'verified'
                                  ? 'success'
                                  : current.verifyStatus === 'unverified'
                                    ? 'warning'
                                    : 'default'
                              }
                            >
                              {verifyText(current.verifyStatus)}
                            </Tag>
                            {(current.verifyIssues ?? []).map((issue) => (
                              <Typography.Text key={issue} type="warning">
                                · {issue}
                              </Typography.Text>
                            ))}
                          </Space>
                        ),
                      },
                    ]
                  : []),
                ...(current.resultJson
                  ? [
                      {
                        key: 'resultJson',
                        label: t('pages.agent.run.column.resultJson'),
                        span: 2,
                        children: (
                          <JsonView
                            value={parseJSON(current.resultJson)}
                            maxHeight={240}
                          />
                        ),
                      },
                    ]
                  : []),
              ]}
            />
            <Space wrap>
              {(messages?.items ?? []).some(
                (m) => (m.toolCalls ?? []).length > 0,
              ) && (
                <Button
                  icon={<ExportOutlined />}
                  onClick={() =>
                    downloadEvalCase({
                      input: current.prompt,
                      steps: (messages?.items ?? []).flatMap((m) =>
                        (m.toolCalls ?? []).map((call) => ({
                          tool: call.toolName,
                          title: call.title,
                          write: call.write,
                          status: call.status,
                          input: call.input,
                          output: call.output,
                        })),
                      ),
                      source: t('pages.agent.run.action.exportEval.source'),
                    })
                  }
                >
                  {t('pages.agent.run.action.exportEval')}
                </Button>
              )}
              {current.status === 'succeeded' && has('agent.skill.distill') && (
                <Button
                  loading={distilling}
                  onClick={async () => {
                    setDistilling(true);
                    try {
                      const { skill } = await distillSkill(current.id);
                      message.success(
                        t('pages.agent.run.distill.success', {
                          name: skill.name,
                        }),
                      );
                    } catch (err) {
                      console.error(err);
                    } finally {
                      setDistilling(false);
                    }
                  }}
                >
                  {t('pages.agent.run.action.distill')}
                </Button>
              )}
            </Space>
            {current.status === 'waiting' && current.pendingTool && (
              <Alert
                type="warning"
                showIcon
                title={t('pages.agent.run.pending.title', {
                  tool: operationTitle(
                    current.pendingTool.tool,
                    current.pendingTool.title,
                  ),
                })}
                description={
                  <Space vertical style={{ width: '100%' }}>
                    {current.pendingTool.intent && (
                      <Typography.Text>
                        {current.pendingTool.intent}
                      </Typography.Text>
                    )}
                    <JsonView
                      value={parseJSON(current.pendingTool.input)}
                      maxHeight={200}
                    />
                    {has('agent.run.decide') && (
                      <Input.TextArea
                        rows={2}
                        maxLength={2000}
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder={t(
                          'pages.agent.run.decide.note.placeholder',
                        )}
                      />
                    )}
                    {has('agent.run.decide') && (
                      <Space>
                        <Button
                          type="primary"
                          loading={deciding}
                          onClick={() => decide(true)}
                        >
                          {t('pages.agent.run.decide.approve')}
                        </Button>
                        <Button
                          danger
                          loading={deciding}
                          onClick={() => decide(false)}
                        >
                          {t('pages.agent.run.decide.reject')}
                        </Button>
                      </Space>
                    )}
                  </Space>
                }
              />
            )}
            <Messages items={messages?.items ?? []} />
          </Space>
        )}
      </Spin>
    </Drawer>
  );
};

/** 跟进事项抽屉：Agent 给自己排的「到点再看」，人可以取消待触发的。 */
// 只作用于跟进事项抽屉：去掉查询表单自带的内边距。
const useFollowupStyles = createStyles(({ css }) => ({
  drawer: css`
    .ant-pro-query-filter.ant-pro-query-filter {
      /* 搜索行与下方表格之间留 16；其余方向贴齐抽屉内容区 */
      padding: 0 0 16px;
    }
  `,
}));

const FollowupsDrawer: React.FC<{
  open: boolean;
  canCancel: boolean;
  onClose: () => void;
}> = ({ open, canCancel, onClose }) => {
  const t = useT();
  const { styles } = useFollowupStyles();
  const { message } = App.useApp();
  const actionRef = useRef<ActionType>(null);
  const statusEnum = useValueEnum(FOLLOWUP_STATUS_META);
  const columns: ProColumns<AgentFollowup>[] = [
    {
      title: t('pages.agent.run.column.agent'),
      dataIndex: 'agentName',
      search: false,
      width: 140,
      render: (_, r) => r.agentName || r.agentId,
    },
    {
      title: t('pages.agent.followup.column.note'),
      dataIndex: 'note',
      search: false,
      ellipsis: true,
    },
    {
      title: t('pages.agent.followup.column.seq'),
      dataIndex: 'seq',
      search: false,
      width: 70,
    },
    {
      title: t('pages.agent.followup.column.due'),
      dataIndex: 'dueTime',
      valueType: 'dateTime',
      search: false,
      width: 160,
    },
    {
      title: t('common.column.status'),
      dataIndex: 'status',
      valueEnum: statusEnum,
      width: 100,
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      width: 120,
      render: (_, r) => [
        r.firedRunId ? (
          <a key="run" href={`/agent/run?id=${r.firedRunId}`}>
            {t('pages.agent.followup.action.run')}
          </a>
        ) : null,
        r.status === 'pending' && canCancel ? (
          <ConfirmLink
            key="cancel"
            danger
            title={t('pages.agent.followup.cancel.title')}
            onConfirm={async () => {
              await cancelFollowup(r.id);
              message.success(t('common.msg.saved'));
              actionRef.current?.reload();
            }}
          >
            {t('pages.agent.run.action.cancel')}
          </ConfirmLink>
        ) : null,
      ],
    },
  ];
  return (
    <Drawer
      title={t('pages.agent.followup.title')}
      rootClassName={styles.drawer}
      size={960}
      open={open}
      onClose={onClose}
      destroyOnHidden
    >
      <Alert
        type="info"
        showIcon
        style={{ marginBottom: 16 }}
        title={t('pages.agent.followup.intro')}
      />
      <ProTable<AgentFollowup>
        columnEmptyText={t('common.empty')}
        rowKey="id"
        size="small"
        actionRef={actionRef}
        search={{ labelWidth: 'auto' }}
        options={false}
        columns={columns}
        request={async (params) => {
          const result = await listFollowups({
            page: params.current,
            pageSize: params.pageSize,
            status: (params.status as FollowupStatus | undefined) || undefined,
          });
          return toTableResult(result);
        }}
      />
    </Drawer>
  );
};

/** 运行记录：自主运行的队列与结果；写操作挂起时在这里裁决。 */
const RunList: React.FC = () => {
  const actionRef = useRef<ActionType>(null);
  const { message } = App.useApp();
  const has = usePermissions();
  const t = useT();
  const statusEnum = useValueEnum(RUN_STATUS_META);
  const kindEnum = useValueEnum(RUN_KIND_META);
  // 通知里的链接带运行 ID（/agent/run?id=…）：进页面直接打开详情；关闭时把参数去掉，刷新不再弹出
  const [searchParams, setSearchParams] = useSearchParams();
  const [detailRow, setDetailRow] = useState<AgentRun | null>(() => {
    const id = searchParams.get('id');
    return id
      ? ({
          id,
          agentId: '',
          kind: 'manual',
          status: 'pending',
          prompt: '',
        } as AgentRun)
      : null;
  });
  const closeDetail = () => {
    setDetailRow(null);
    if (searchParams.has('id')) {
      const next = new URLSearchParams(searchParams);
      next.delete('id');
      setSearchParams(next, { replace: true });
    }
  };
  const reload = () => actionRef.current?.reload();
  const [followupsOpen, setFollowupsOpen] = useState(false);

  const columns: ProColumns<AgentRun>[] = [
    {
      title: t('pages.agent.run.column.agent'),
      dataIndex: 'agentId',
      valueType: 'select',
      request: async () => {
        const result = await listAgents({ page: 1, pageSize: 100 });
        return (result.items ?? []).map((a) => ({
          label: a.title || a.name,
          value: a.id,
        }));
      },
      render: (_, record) => record.agentName ?? record.agentId,
      width: 160,
    },
    {
      title: t('pages.agent.run.column.kind'),
      dataIndex: 'kind',
      valueEnum: kindEnum,
      search: false,
      width: 100,
    },
    {
      title: t('common.column.status'),
      dataIndex: 'status',
      valueEnum: statusEnum,
      width: 110,
      render: (dom, record) => (
        <Space size={4}>
          {dom}
          {record.running && (
            <Tag color="processing">{t('pages.agent.run.running')}</Tag>
          )}
        </Space>
      ),
    },
    {
      title: t('pages.agent.run.column.prompt'),
      dataIndex: 'prompt',
      search: false,
      ellipsis: true,
    },
    {
      title: t('pages.agent.run.column.result'),
      dataIndex: 'result',
      search: false,
      ellipsis: true,
      width: 240,
    },
    {
      title: t('common.column.createTime'),
      dataIndex: 'createTime',
      valueType: 'dateTime',
      search: false,
      width: 160,
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 120,
      render: (_, record) => {
        const actions: React.ReactNode[] = [
          <a key="detail" onClick={() => setDetailRow(record)}>
            {t('common.action.view')}
          </a>,
        ];
        if (
          has('agent.run.cancel') &&
          (record.status === 'pending' || record.status === 'waiting')
        ) {
          actions.push(
            <ConfirmLink
              key="cancel"
              danger
              title={t('pages.agent.run.cancel.title')}
              description={t('pages.agent.run.cancel.description')}
              onConfirm={async () => {
                await cancelRun(record.id);
                message.success(t('pages.agent.run.cancel.success'));
                reload();
              }}
            >
              {t('pages.agent.run.action.cancel')}
            </ConfirmLink>,
          );
        }
        return actions;
      },
    },
  ];

  return (
    <>
      <PageContainer title={false}>
        <ProTable<AgentRun>
          columnEmptyText={t('common.empty')}
          cardBordered
          rowKey="id"
          headerTitle={
            <Space size={12}>
              <Button onClick={() => setFollowupsOpen(true)}>
                {t('pages.agent.followup.title')}
              </Button>
              <HintIcon>{t('pages.agent.run.intro')}</HintIcon>
            </Space>
          }
          actionRef={actionRef}
          search={{ labelWidth: 'auto' }}
          columns={columns}
          scroll={{ x: 'max-content' }}
          polling={15_000}
          request={async (params) => {
            const result = await listRuns({
              page: params.current,
              pageSize: params.pageSize,
              agentId: (params.agentId as string | undefined) || undefined,
              status: (params.status as RunStatus | undefined) || undefined,
            });
            return toTableResult(result);
          }}
        />
      </PageContainer>
      <RunDrawer run={detailRow} onClose={closeDetail} onChanged={reload} />
      <FollowupsDrawer
        open={followupsOpen}
        canCancel={has('agent.run.cancel')}
        onClose={() => setFollowupsOpen(false)}
      />
    </>
  );
};

export default RunList;
