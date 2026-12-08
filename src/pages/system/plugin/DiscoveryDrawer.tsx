import { useQuery } from '@umijs/max';
import {
  Alert,
  App,
  Drawer,
  Space,
  Table,
  Tag,
  Tooltip,
  Typography,
  theme,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type React from 'react';
import { ConfirmLink } from '@/components/TableActions';
import { usePermissions } from '@/services/system/permissions';
import type { PluginDiscovery } from '@/services/system/plugin';
import { listDiscoveries, registerDiscovery } from '@/services/system/plugin';
import { formatBytes } from '@/utils/format';
import { useEnumText, useT } from '@/utils/i18n';
import {
  discoveryAction,
  discoveryCoverage,
  discoverySignature,
  PLUGIN_DISCOVERY_META,
  PLUGIN_GROUP_META,
} from './model';

/** 抽屉打开期间的刷新周期：宿主缺省每 10 秒上报一次 */
const REFRESH_MS = 10_000;
export const DISCOVERY_QUERY_KEY = ['system', 'plugin', 'discovery'];

const SIGNATURE_TAG = {
  verified: {
    color: 'success',
    textId: 'pages.system.plugin.discovery.sig.verified',
  },
  unverified: {
    color: 'warning',
    textId: 'pages.system.plugin.discovery.sig.unverified',
  },
  none: { color: 'default', textId: 'pages.system.plugin.discovery.sig.none' },
} as const;

/**
 * 待登记抽屉：各宿主实例在插件目录里发现的文件。文件名、摘要、版本、插件清单都来自宿主的上报与
 * 插件自带的清单，这里只做确认——新的文件「登记」，已登记的包有新文件时「升级」。
 */
export const DiscoveryDrawer: React.FC<{
  open: boolean;
  onClose: () => void;
  /** 登记 / 升级成功后回调（刷新插件包列表） */
  onChanged: () => void;
}> = ({ open, onClose, onChanged }) => {
  const { token } = theme.useToken();
  const t = useT();
  const { message } = App.useApp();
  const has = usePermissions();
  const groupText = useEnumText(PLUGIN_GROUP_META);
  const { data, isLoading, refetch } = useQuery({
    queryKey: DISCOVERY_QUERY_KEY,
    queryFn: () => listDiscoveries(),
    enabled: open,
    refetchInterval: REFRESH_MS,
    retry: false,
  });
  const items = data?.items ?? [];

  const columns: ColumnsType<PluginDiscovery> = [
    {
      title: t('pages.system.plugin.discovery.file'),
      dataIndex: 'fileName',
      render: (_, r) => (
        <>
          <div>{r.fileName}</div>
          <Typography.Text
            type="secondary"
            copyable={{ text: r.sha256 }}
            style={{ fontSize: token.fontSizeSM }}
          >
            {r.sha256.slice(0, 12)}… {formatBytes(r.sizeBytes)}
          </Typography.Text>
        </>
      ),
    },
    {
      title: t('pages.system.plugin.discovery.bundle'),
      dataIndex: 'manifest',
      render: (_, r) =>
        r.manifest ? (
          <>
            <div>
              {r.manifest.bundle}{' '}
              <Typography.Text type="secondary">
                {groupText(r.manifest.group) || r.manifest.group}
              </Typography.Text>
            </div>
            <Typography.Text
              type="secondary"
              style={{ fontSize: token.fontSizeSM }}
            >
              {discoveryAction(r) && r.currentVersion
                ? `${r.currentVersion} → ${r.manifest.version}`
                : r.manifest.version}
            </Typography.Text>
          </>
        ) : (
          t('common.empty')
        ),
    },
    {
      title: t('pages.system.plugin.column.items'),
      dataIndex: 'plugins',
      render: (_, r) => (
        <Space size={4} wrap>
          {(r.manifest?.plugins ?? []).map((item) => (
            <Tooltip
              key={item.name}
              title={
                [item.title, item.models?.join('、')]
                  .filter(Boolean)
                  .join(' → ') || undefined
              }
            >
              <Tag>{item.name}</Tag>
            </Tooltip>
          ))}
        </Space>
      ),
    },
    {
      title: t('pages.system.plugin.discovery.coverage'),
      dataIndex: 'instanceIds',
      width: 110,
      render: (_, r) => {
        const { have, total, full } = discoveryCoverage(r);
        return (
          <Tooltip title={(r.instanceIds ?? []).join('\n')}>
            <Tag color={full ? 'success' : 'warning'}>
              {have} / {total}
            </Tag>
          </Tooltip>
        );
      },
    },
    {
      title: t('pages.system.plugin.form.signature'),
      dataIndex: 'signed',
      width: 110,
      render: (_, r) => {
        const tag = SIGNATURE_TAG[discoverySignature(r)];
        return <Tag color={tag.color}>{t(tag.textId)}</Tag>;
      },
    },
    {
      title: t('common.column.status'),
      dataIndex: 'status',
      width: 100,
      render: (_, r) => {
        const meta = PLUGIN_DISCOVERY_META[r.status];
        return meta ? <Tag color={meta.color}>{t(meta.textId)}</Tag> : r.status;
      },
    },
    {
      title: t('common.column.action'),
      key: 'action',
      width: 80,
      render: (_, r) => {
        const action = discoveryAction(r);
        if (!action) return null;
        if (
          !has(
            action === 'register'
              ? 'system.plugin.create'
              : 'system.plugin.edit',
          )
        ) {
          return null;
        }
        const { have, total, full } = discoveryCoverage(r);
        const name = r.manifest?.bundle ?? r.fileName;
        const key = `pages.system.plugin.discovery.${action}`;
        return (
          <ConfirmLink
            title={t(`${key}.title`, {
              name,
              version: r.manifest?.version ?? '',
            })}
            description={
              <>
                <div>{t(`${key}.description`)}</div>
                {!r.signatureVerified && (
                  <div>
                    <Typography.Text type="warning">
                      {t('pages.system.plugin.discovery.unverified')}
                    </Typography.Text>
                  </div>
                )}
                {!full && (
                  <Typography.Text type="warning">
                    {t('pages.system.plugin.discovery.partial', {
                      have,
                      total,
                    })}
                  </Typography.Text>
                )}
              </>
            }
            onConfirm={async () => {
              await registerDiscovery({
                group: r.group,
                fileName: r.fileName,
                sha256: r.sha256,
              });
              message.success(t(`${key}.success`));
              void refetch();
              onChanged();
            }}
          >
            {t(key)}
          </ConfirmLink>
        );
      },
    },
  ];

  return (
    <Drawer
      title={t('pages.system.plugin.discovery.title')}
      size={960}
      open={open}
      onClose={onClose}
      destroyOnHidden
    >
      <Typography.Paragraph type="secondary">
        {t('pages.system.plugin.discovery.tip')}
      </Typography.Paragraph>
      {!isLoading && items.length === 0 && (
        <Alert
          type="info"
          showIcon
          style={{ marginBottom: 16 }}
          title={t('pages.system.plugin.discovery.empty')}
        />
      )}
      <Table<PluginDiscovery>
        rowKey={(r) => `${r.group}/${r.fileName}/${r.sha256}`}
        size="small"
        loading={isLoading}
        pagination={false}
        columns={columns}
        dataSource={items}
        expandable={{
          rowExpandable: (r) => !!r.problem,
          expandedRowRender: (r) => (
            <Typography.Text
              type="danger"
              style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-all' }}
            >
              {r.problem}
            </Typography.Text>
          ),
        }}
      />
    </Drawer>
  );
};

export default DiscoveryDrawer;
