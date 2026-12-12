import type {
  ActionType,
  ProColumns,
  ProFormInstance,
} from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { Link, useAccess, useSearchParams } from '@umijs/max';
import { Descriptions, Space, Tag, Typography } from 'antd';
import React, { useRef } from 'react';
import { JsonView } from '@/components/JsonView';
import { NOTIFY_DISPATCH_STATUS_META } from '@/constants';
import { listDispatches } from '@/services/notify/dispatch';
import type {
  NotifyDispatch,
  NotifyDispatchStatus,
  NotifyReceipt,
} from '@/services/notify/typings';
import { formatTime } from '@/utils/format';
import { useT, useValueEnum } from '@/utils/i18n';
import { timeRangeColumn, toTableResult } from '@/utils/table';
import { useChannelFilter } from '../components/bizScope';

/** 通话结果的标签色：已接听绿、没接到（可重拨的几种）橙、其余红 */
const CALL_RESULT_COLOR: Record<number, string> = {
  1: 'green',
  2: 'orange',
  3: 'orange',
  4: 'red',
  5: 'orange',
  6: 'red',
  7: 'red',
};

/**
 * 供应商回执（语音渠道）：一行一条，按到达时间升序。
 * 通话结果给出结果、时长与供应商原始状态；按键给出按了什么、是否触发认领以及处理结果。
 */
const ReceiptList: React.FC<{ receipts: NotifyReceipt[] }> = ({ receipts }) => {
  const t = useT();
  return (
    <Space orientation="vertical" size={4}>
      {receipts.map((receipt, index) => (
        // biome-ignore lint/suspicious/noArrayIndexKey: 回执没有标识，同一任务内按到达顺序排列且只追加
        <Space key={index} size={8} wrap>
          <Typography.Text type="secondary">
            {formatTime(receipt.createTime)}
          </Typography.Text>
          {receipt.kind === 2 ? (
            <>
              <Tag color="blue">
                {t('pages.notify.dispatch.receipt.digit', {
                  digit: receipt.digit || t('common.empty'),
                })}
              </Tag>
              {receipt.action === 'ack' &&
                (receipt.handledTime ? (
                  <Typography.Text>
                    {t('pages.notify.dispatch.receipt.ack.handled', {
                      time: formatTime(receipt.handledTime),
                      note: receipt.handleNote || t('common.empty'),
                    })}
                  </Typography.Text>
                ) : (
                  <Typography.Text type="secondary">
                    {t('pages.notify.dispatch.receipt.ack.pending')}
                  </Typography.Text>
                ))}
            </>
          ) : (
            <>
              <Tag color={CALL_RESULT_COLOR[receipt.result ?? 7] ?? 'red'}>
                {t(`enum.callResult.${receipt.result ?? 7}`)}
              </Tag>
              {(receipt.durationS ?? 0) > 0 && (
                <Typography.Text>
                  {t('pages.notify.dispatch.receipt.duration', {
                    seconds: receipt.durationS,
                  })}
                </Typography.Text>
              )}
            </>
          )}
          {(receipt.code || receipt.detail) && (
            <Typography.Text type="secondary">
              {[receipt.code, receipt.detail].filter(Boolean).join(' ')}
            </Typography.Text>
          )}
        </Space>
      ))}
    </Space>
  );
};

/**
 * 通知发送任务：路由命中后生成的发送任务（事件 × 渠道 × 收件人），
 * 状态机由管道推进（含退避重试与死信转移）。排障主路径：按事件 ID 下钻
 * 查看该事件的全部投递任务，再经任务 ID 进入投递明细。
 * biz 受限用户须按渠道筛选（运行表无 biz 列，后端以渠道归属 biz 隔离）。
 * 作为「投递追踪」容器的 Tab 子页渲染；支持 ?eventId= 预填筛选（来自事件/死信页下钻）。
 */
const DispatchList: React.FC = () => {
  const actionRef = useRef<ActionType>(null);
  const formRef = useRef<ProFormInstance | undefined>(undefined);
  const access = useAccess();
  const [searchParams] = useSearchParams();
  const t = useT();
  const statusEnum = useValueEnum(NOTIFY_DISPATCH_STATUS_META);
  const channelFilter = useChannelFilter<NotifyDispatch>({
    placeholderId: 'pages.notify.dispatch.column.channel.placeholder',
    formRef,
    actionRef,
  });

  const columns: ProColumns<NotifyDispatch>[] = [
    {
      title: t('pages.notify.common.eventId'),
      dataIndex: 'eventId',
      copyable: true,
      ellipsis: true,
      fieldProps: { placeholder: t('pages.notify.common.eventId.placeholder') },
    },
    channelFilter.column,
    {
      title: t('pages.notify.common.recipient'),
      dataIndex: 'recipient',
      copyable: true,
      ellipsis: true,
      width: 200,
      search: false,
    },
    {
      title: t('common.column.status'),
      dataIndex: 'status',
      valueEnum: statusEnum,
      width: 100,
    },
    {
      title: t('pages.notify.common.attempts'),
      dataIndex: 'attempts',
      width: 90,
      search: false,
    },
    {
      title: t('pages.notify.dispatch.column.nextRetry'),
      dataIndex: 'nextRetryTime',
      valueType: 'dateTime',
      search: false,
      width: 170,
      render: (_, record) => record.nextRetryTime || t('common.empty'),
    },
    {
      title: t('pages.notify.dispatch.column.lastError'),
      dataIndex: 'lastError',
      ellipsis: true,
      width: 240,
      search: false,
      render: (_, record) => record.lastError || t('common.empty'),
    },
    {
      title: t('pages.notify.dispatch.column.createTime'),
      dataIndex: 'createTime',
      valueType: 'dateTime',
      search: false,
      width: 170,
    },
    timeRangeColumn<NotifyDispatch>(t, {
      start: 'createTimeStart',
      end: 'createTimeEnd',
    }),
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 100,
      // 下钻：任务 → 逐次投递尝试明细（需投递明细页权限）
      hideInTable: !access.canNotifyDeliveryLog,
      render: (_, record) => (
        <Link to={`/notify/trace/delivery-log?dispatchId=${record.id}`}>
          {t('pages.notify.common.viewDeliveryLog')}
        </Link>
      ),
    },
  ];

  return (
    <ProTable<NotifyDispatch>
      columnEmptyText={t('common.empty')}
      cardBordered
      rowKey="id"
      actionRef={actionRef}
      formRef={formRef}
      search={{ labelWidth: 'auto' }}
      // 下钻入口预填：事件页 / 死信页携带 eventId 跳入，筛选框可见、可清除
      form={{
        initialValues: { eventId: searchParams.get('eventId') ?? undefined },
      }}
      columns={columns}
      scroll={{ x: 'max-content' }}
      request={async (params) => {
        if (channelFilter.guard(params)) {
          return { data: [], total: 0, success: true };
        }
        const result = await listDispatches({
          page: params.current,
          pageSize: params.pageSize,
          eventId: params.eventId || undefined,
          channelId: params.channelId || undefined,
          status: params.status as NotifyDispatchStatus | undefined,
          createTimeStart: params.createTimeStart,
          createTimeEnd: params.createTimeEnd,
        });
        return toTableResult(result);
      }}
      // 展开行：渲染快照按人读字段拆开（模板 / 聚合 / 标题 / 正文），原始 JSON 块收尾备查
      expandable={{
        expandedRowRender: (record) => {
          const snapshot = record.content;
          const rendered = Boolean(snapshot?.subject || snapshot?.body);
          const templateId = snapshot?.template_id || record.templateId;
          const pending = (
            <Typography.Text type="secondary">
              {t('pages.notify.dispatch.detail.pending')}
            </Typography.Text>
          );
          return (
            <Descriptions
              bordered
              size="small"
              column={2}
              styles={{ label: { width: 120, whiteSpace: 'nowrap' } }}
              items={[
                {
                  key: 'id',
                  label: t('pages.notify.common.dispatchId'),
                  children: (
                    <Typography.Text copyable>{record.id}</Typography.Text>
                  ),
                },
                {
                  key: 'sendKey',
                  label: t('pages.notify.dispatch.detail.sendKey'),
                  children: (
                    <Typography.Text copyable>{record.sendKey}</Typography.Text>
                  ),
                },
                {
                  key: 'template',
                  label: t('pages.notify.dispatch.detail.template'),
                  children: templateId ? (
                    <>
                      <Typography.Text copyable>{templateId}</Typography.Text>
                      {snapshot?.template_version != null && (
                        <Tag style={{ marginInlineStart: 8 }}>
                          v{snapshot.template_version}
                        </Tag>
                      )}
                    </>
                  ) : (
                    <Typography.Text type="secondary">
                      {t('pages.notify.dispatch.detail.template.default')}
                    </Typography.Text>
                  ),
                },
                {
                  key: 'agg',
                  label: t('pages.notify.dispatch.detail.agg'),
                  children: snapshot?.agg ? (
                    <>
                      <Tag color="blue">
                        {t('pages.notify.dispatch.detail.agg.count', {
                          count: snapshot.agg.count,
                        })}
                      </Tag>
                      {snapshot.agg.digest ? (
                        <Tag color="orange">
                          {t('pages.notify.dispatch.detail.agg.digest')}
                        </Tag>
                      ) : (
                        <Tag>
                          {t('pages.notify.dispatch.detail.agg.samples', {
                            count: snapshot.agg.samples?.length ?? 0,
                          })}
                        </Tag>
                      )}
                    </>
                  ) : (
                    <Typography.Text type="secondary">
                      {t('pages.notify.dispatch.detail.agg.single')}
                    </Typography.Text>
                  ),
                },
                // 语音渠道才有回执；没有回执的任务不占一行
                ...(record.userId
                  ? [
                      {
                        key: 'userId',
                        label: t('pages.notify.dispatch.detail.userId'),
                        span: 2,
                        children: (
                          <Typography.Text copyable>
                            {record.userId}
                          </Typography.Text>
                        ),
                      },
                    ]
                  : []),
                ...(record.receipts?.length
                  ? [
                      {
                        key: 'receipts',
                        label: t('pages.notify.dispatch.detail.receipts'),
                        span: 2,
                        children: <ReceiptList receipts={record.receipts} />,
                      },
                    ]
                  : []),
                {
                  key: 'subject',
                  label: t('pages.notify.dispatch.detail.subject'),
                  span: 2,
                  children: rendered
                    ? snapshot?.subject || t('common.empty')
                    : pending,
                },
                {
                  key: 'body',
                  label: t('pages.notify.dispatch.detail.body'),
                  span: 2,
                  children: rendered ? (
                    <Typography.Paragraph
                      style={{ marginBottom: 0, whiteSpace: 'pre-wrap' }}
                    >
                      {snapshot?.body || t('common.empty')}
                    </Typography.Paragraph>
                  ) : (
                    pending
                  ),
                },
                {
                  key: 'raw',
                  label: t('pages.notify.dispatch.detail.raw'),
                  span: 2,
                  children: (
                    <JsonView
                      value={snapshot}
                      emptyText={t('pages.notify.dispatch.detail.raw.empty')}
                    />
                  ),
                },
              ]}
            />
          );
        },
      }}
    />
  );
};

export default DispatchList;
