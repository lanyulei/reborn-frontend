/**
 * webhook 投递页签：代码源 webhook 的投递记录查询与重放。
 * 从 index.tsx 原样搬出（纯代码移动，行为不变）。
 */
import { CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { Link, useQuery } from '@umijs/max';
import { App, Space, Tag } from 'antd';
import type React from 'react';
import { useRef } from 'react';
import { ConfirmLink } from '@/components/TableActions';
import { formatTime } from '@/features/cicd/format';
import { DELIVERY_RESULT_META } from '@/features/cicd/meta';
import { useCicdStyles } from '@/features/cicd/styles';
import { listCicdScmSources } from '@/services/cicd/integration';
import {
  listCicdWebhookDeliveries,
  replayCicdWebhookDelivery,
} from '@/services/cicd/run';
import type {
  CicdWebhookDelivery,
  DeliveryResult,
} from '@/services/cicd/typings';
import { usePermissions } from '@/services/system/permissions';
import { useT, useValueEnum } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { toTableResult } from '@/utils/table';

// ---------------------------------------------------------------------------
// webhook 投递
// ---------------------------------------------------------------------------

export const WebhookTab: React.FC = () => {
  const t = useT();
  const { message } = App.useApp();
  const { styles } = useCicdStyles();
  const has = usePermissions();
  const actionRef = useRef<ActionType>(null);
  const resultEnum = useValueEnum(DELIVERY_RESULT_META);
  const sources = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'webhook', 'sources'],
    queryFn: async () =>
      (await listCicdScmSources(undefined, { silent: true })).items ?? [],
  });

  const columns: ProColumns<CicdWebhookDelivery>[] = [
    {
      title: t('pages.cicd.wizard.scm'),
      dataIndex: 'sourceId',
      hideInTable: true,
      valueType: 'select',
      fieldProps: {
        options: (sources.data ?? []).map((s) => ({
          value: s.id,
          label: s.spec.name,
        })),
      },
    },
    {
      title: t('pages.cicd.app.column.repo'),
      dataIndex: 'repo',
      hideInTable: true,
    },
    {
      title: t('pages.cicd.webhook.column.result'),
      dataIndex: 'result',
      hideInTable: true,
      valueType: 'select',
      valueEnum: resultEnum,
    },
    {
      title: t('common.column.createTime'),
      dataIndex: 'createTime',
      search: false,
      width: 170,
      render: (_, d) => formatTime(d.createTime),
    },
    {
      title: t('pages.cicd.webhook.column.result'),
      dataIndex: 'result',
      search: false,
      width: 110,
      render: (_, d) => {
        const meta = d.result ? DELIVERY_RESULT_META[d.result] : undefined;
        return meta ? (
          <Tag
            color={meta.color}
            icon={
              d.result === 1 ? (
                <CheckCircleOutlined />
              ) : d.result === 3 ? (
                <CloseCircleOutlined />
              ) : undefined
            }
            style={{ marginInlineEnd: 0 }}
          >
            {t(meta.textId)}
          </Tag>
        ) : (
          t('common.empty')
        );
      },
    },
    {
      title: t('pages.cicd.wizard.scm'),
      dataIndex: 'sourceName',
      search: false,
      width: 140,
    },
    {
      title: t('pages.cicd.webhook.column.event'),
      dataIndex: 'event',
      search: false,
      width: 120,
      render: (_, d) => <span className={styles.code}>{d.event}</span>,
    },
    {
      title: t('pages.cicd.app.column.repo'),
      dataIndex: 'repo',
      search: false,
      render: (_, d) => (
        <div>
          <span className={styles.code}>{d.repo}</span>
          <div className={styles.cellSub}>{d.ref}</div>
        </div>
      ),
    },
    {
      title: t('pages.cicd.webhook.column.reason'),
      dataIndex: 'reason',
      search: false,
      render: (_, d) =>
        d.runIds?.length ? (
          <Space size={4} wrap>
            {d.runIds.map((id) => (
              <Link key={id} to={`/cicd/run/${id}`} className={styles.code}>
                {id.slice(0, 8)}
              </Link>
            ))}
          </Space>
        ) : (
          <span className={styles.cellSub}>
            {d.reason || t('common.empty')}
          </span>
        ),
    },
    {
      title: t('pages.cicd.webhook.column.deliveryId'),
      dataIndex: 'deliveryId',
      search: false,
      width: 160,
      render: (_, d) => (
        <span className={styles.code}>{d.deliveryId?.slice(0, 16)}</span>
      ),
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      width: 90,
      hideInTable: !has('cicd.integration.webhook'),
      render: (_, d) => [
        <ConfirmLink
          key="replay"
          title={t('pages.cicd.webhook.replay.title')}
          description={t('pages.cicd.webhook.replay.description')}
          onConfirm={async () => {
            await replayCicdWebhookDelivery(d.id);
            message.success(t('pages.cicd.webhook.replayed'));
            actionRef.current?.reload();
          }}
        >
          {t('pages.cicd.webhook.replay')}
        </ConfirmLink>,
      ],
    },
  ];

  return (
    <ProTable<CicdWebhookDelivery>
      cardBordered
      rowKey="id"
      actionRef={actionRef}
      search={{ labelWidth: 'auto' }}
      columns={columns}
      columnEmptyText={t('common.empty')}
      scroll={{ x: 'max-content' }}
      request={async (p) =>
        toTableResult(
          await listCicdWebhookDeliveries({
            page: p.current,
            pageSize: p.pageSize,
            sourceId: p.sourceId || undefined,
            repo: p.repo || undefined,
            result: p.result ? (Number(p.result) as DeliveryResult) : undefined,
          }),
        )
      }
    />
  );
};
