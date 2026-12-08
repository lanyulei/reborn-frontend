import { useQuery } from '@umijs/max';
import {
  Alert,
  Badge,
  Descriptions,
  Drawer,
  Space,
  Spin,
  Table,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type React from 'react';
import { SectionTitle } from '@/components/SectionTitle';
import type {
  PluginAudit,
  PluginBundle,
  PluginInstance,
  PluginLimits,
} from '@/services/system/plugin';
import { getBundle, listAudits } from '@/services/system/plugin';
import { formatBytes, formatTime } from '@/utils/format';
import { useEnumText, useT } from '@/utils/i18n';
import {
  auditSummary,
  PLUGIN_AUDIT_ACTIONS,
  PLUGIN_GROUP_META,
  PLUGIN_LIMIT_KEYS,
  PLUGIN_STATE_META,
} from './model';

/** 详情里展示的最近操作记录条数 */
const AUDIT_LIMIT = 10;

/** 详情打开期间的刷新周期：宿主缺省每 10 秒上报一次 */
const REFRESH_MS = 10_000;

const BADGE_STATUS = {
  Success: 'success',
  Error: 'error',
  Warning: 'warning',
  Processing: 'processing',
  Default: 'default',
} as const;

/** 上限摘要：只列出设置过的项，其余取缺省值 */
const LimitsText: React.FC<{ limits?: PluginLimits }> = ({ limits }) => {
  const t = useT();
  const set = PLUGIN_LIMIT_KEYS.filter((key) => Number(limits?.[key] ?? 0) > 0);
  if (set.length === 0) return <>{t('pages.system.plugin.limit.allDefault')}</>;
  return (
    <Space size={4} wrap>
      {set.map((key) => (
        <Tag key={key}>
          {t(`pages.system.plugin.limit.${key}`)}：{String(limits?.[key])}
        </Tag>
      ))}
    </Space>
  );
};

/**
 * 插件包详情抽屉：登记信息 + 它在各宿主实例上的实际状态（每 10 秒刷新）。
 * 实例状态由宿主上报，最多滞后一个比对周期。
 */
export const DetailDrawer: React.FC<{
  bundle: PluginBundle | null;
  onClose: () => void;
}> = ({ bundle, onClose }) => {
  const t = useT();
  const groupText = useEnumText(PLUGIN_GROUP_META);
  const stateText = useEnumText(PLUGIN_STATE_META);
  const id = bundle?.id;
  const { data, isLoading } = useQuery({
    queryKey: ['system', 'plugin', 'bundle', id],
    queryFn: () => getBundle(id as string),
    enabled: !!id,
    refetchInterval: REFRESH_MS,
    retry: false,
  });
  const { data: audits } = useQuery({
    queryKey: ['system', 'plugin', 'audit', id],
    queryFn: () => listAudits({ bundleId: id, page: 1, pageSize: AUDIT_LIMIT }),
    enabled: !!id,
    retry: false,
  });
  const auditColumns: ColumnsType<PluginAudit> = [
    {
      title: t('pages.system.plugin.audit.time'),
      dataIndex: 'createTime',
      width: 170,
      render: (_, r) => formatTime(r.createTime) || t('common.empty'),
    },
    {
      title: t('pages.system.plugin.audit.action'),
      dataIndex: 'action',
      width: 100,
      render: (_, r) =>
        PLUGIN_AUDIT_ACTIONS.includes(r.action)
          ? t(`enum.plugin.audit.${r.action}`)
          : r.action,
    },
    {
      title: t('pages.system.plugin.audit.operator'),
      dataIndex: 'operatorName',
      width: 140,
      ellipsis: true,
      render: (_, r) => r.operatorName || r.operatorId || t('common.empty'),
    },
    {
      title: t('pages.system.plugin.audit.detail'),
      dataIndex: 'detail',
      ellipsis: true,
      render: (_, r) => auditSummary(r) || t('common.empty'),
    },
  ];
  // 列表行先顶上，详情回来后以详情为准（含最新的规格版本）
  const current = data?.bundle ?? bundle;
  const instances = data?.instances ?? [];

  const columns: ColumnsType<PluginInstance> = [
    {
      title: t('pages.system.plugin.instance.id'),
      dataIndex: 'instanceId',
      ellipsis: true,
    },
    {
      title: t('common.column.status'),
      dataIndex: 'state',
      width: 100,
      render: (_, r) => {
        // 失联的实例：最后上报的状态已不可信，只提示失联（悬停可见最后的状态）
        const meta = PLUGIN_STATE_META[r.state];
        const text = meta ? stateText(r.state) : r.state;
        return r.stale ? (
          <Tooltip title={text}>
            <Badge
              status="default"
              text={t('pages.system.plugin.instance.stale')}
            />
          </Tooltip>
        ) : (
          <Badge status={BADGE_STATUS[meta?.status ?? 'Default']} text={text} />
        );
      },
    },
    {
      title: t('pages.system.plugin.column.version'),
      dataIndex: 'version',
      width: 130,
      render: (_, r) =>
        Number(r.revision) > 0 ? (
          <>
            {r.version}
            {!r.inSync && (
              <Tag color="warning" style={{ marginInlineStart: 8 }}>
                {t('pages.system.plugin.instance.outOfSync')}
              </Tag>
            )}
          </>
        ) : (
          <Typography.Text type="secondary">
            {t('pages.system.plugin.instance.notLoaded')}
          </Typography.Text>
        ),
    },
    {
      title: t('pages.system.plugin.instance.isolation'),
      dataIndex: 'isolation',
      width: 96,
      render: (_, r) =>
        r.isolation ? (
          <Tag color={r.isolation === 'cgroup' ? 'success' : 'warning'}>
            {r.isolation}
          </Tag>
        ) : (
          t('common.empty')
        ),
    },
    {
      title: 'PID',
      dataIndex: 'pid',
      width: 64,
      render: (_, r) => r.pid || t('common.empty'),
    },
    {
      title: t('pages.system.plugin.instance.memory'),
      dataIndex: 'memoryBytes',
      width: 84,
      render: (_, r) => formatBytes(r.memoryBytes) || t('common.empty'),
    },
    {
      title: t('pages.system.plugin.instance.starts'),
      dataIndex: 'starts',
      width: 80,
      render: (_, r) => r.starts ?? 0,
    },
    {
      title: t('pages.system.plugin.instance.reportTime'),
      dataIndex: 'reportTime',
      width: 170,
      render: (_, r) => formatTime(r.reportTime) || t('common.empty'),
    },
  ];

  return (
    <Drawer
      title={
        current
          ? t('pages.system.plugin.detail.title', { name: current.name })
          : ''
      }
      size={960}
      open={!!bundle}
      onClose={onClose}
      destroyOnHidden
    >
      {current && (
        <>
          <Descriptions
            bordered
            size="small"
            column={2}
            styles={{ label: { width: 120, whiteSpace: 'nowrap' } }}
            items={[
              {
                key: 'group',
                label: t('pages.system.plugin.column.group'),
                children: groupText(current.group) || current.group,
              },
              {
                key: 'enabled',
                label: t('common.column.status'),
                children: (
                  <Badge
                    status={current.enabled ? 'success' : 'error'}
                    text={t(`enum.enabled.${current.enabled}`)}
                  />
                ),
              },
              {
                key: 'version',
                label: t('pages.system.plugin.column.version'),
                children: `${current.version}（${t(
                  'pages.system.plugin.detail.revision',
                  { n: current.revision },
                )}）`,
              },
              {
                key: 'fileName',
                label: t('pages.system.plugin.form.fileName'),
                children: current.fileName,
              },
              {
                key: 'sha256',
                label: 'SHA-256',
                span: 2,
                children: (
                  <Typography.Text copyable style={{ wordBreak: 'break-all' }}>
                    {current.sha256}
                  </Typography.Text>
                ),
              },
              {
                key: 'signature',
                label: t('pages.system.plugin.form.signature'),
                children: current.signature
                  ? t('pages.system.plugin.detail.signed')
                  : t('pages.system.plugin.detail.unsigned'),
              },
              {
                key: 'updateTime',
                label: t('common.column.updateTime'),
                children: formatTime(current.updateTime) || t('common.empty'),
              },
              {
                key: 'items',
                label: t('pages.system.plugin.column.items'),
                span: 2,
                children: (current.items ?? []).map((item) => (
                  <div key={item.name}>
                    <Typography.Text code>{item.name}</Typography.Text>
                    {item.title && <span> {item.title}</span>}
                    {!!item.models?.length && (
                      <Typography.Text type="secondary">
                        {' '}
                        → {item.models.join('、')}
                      </Typography.Text>
                    )}
                  </div>
                )),
              },
              {
                key: 'limits',
                label: t('pages.system.plugin.section.limits'),
                span: 2,
                children: <LimitsText limits={current.limits} />,
              },
              {
                key: 'remark',
                label: t('pages.system.plugin.form.remark'),
                span: 2,
                children: current.remark || t('common.empty'),
              },
            ]}
          />

          <SectionTitle>{t('pages.system.plugin.instance.title')}</SectionTitle>
          <Typography.Paragraph type="secondary">
            {t('pages.system.plugin.instance.tip')}
          </Typography.Paragraph>
          {isLoading ? (
            <Spin style={{ display: 'block', margin: '40px auto' }} />
          ) : (
            <>
              {instances.length === 0 && (
                <Alert
                  type="info"
                  showIcon
                  style={{ marginBottom: 16 }}
                  title={t('pages.system.plugin.instance.empty')}
                />
              )}
              <Table<PluginInstance>
                rowKey="instanceId"
                size="small"
                pagination={false}
                columns={columns}
                dataSource={instances}
                expandable={{
                  rowExpandable: (r) => !!r.lastError,
                  expandedRowRender: (r) => (
                    <Typography.Text
                      type="danger"
                      style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}
                    >
                      {r.lastError}
                    </Typography.Text>
                  ),
                }}
              />
            </>
          )}

          <SectionTitle>{t('pages.system.plugin.audit.title')}</SectionTitle>
          <Table<PluginAudit>
            rowKey="id"
            size="small"
            pagination={false}
            columns={auditColumns}
            dataSource={audits?.items ?? []}
          />
        </>
      )}
    </Drawer>
  );
};

export default DetailDrawer;
