import { DownOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import {
  DrawerForm,
  PageContainer,
  ProTable,
} from '@ant-design/pro-components';
import { useQuery, useQueryClient } from '@umijs/max';
import type { MenuProps } from 'antd';
import {
  Alert,
  App,
  Badge,
  Button,
  Dropdown,
  Space,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import React, { useRef, useState } from 'react';
import { HintIcon } from '@/components/HintIcon';
import { ENABLED_META } from '@/constants';
import { usePermissions } from '@/services/system/permissions';
import type { PluginBundle, PluginGroup } from '@/services/system/plugin';
import {
  deleteBundle,
  getBundle,
  listBundles,
  listDiscoveries,
  listHosts,
  restartBundle,
  setBundleEnabled,
  updateBundle,
} from '@/services/system/plugin';
import { useSubmitter, useT, useValueEnum } from '@/utils/i18n';
import { toTableResult } from '@/utils/table';
import { BundleFields } from './BundleFields';
import { DetailDrawer } from './DetailDrawer';
import { DISCOVERY_QUERY_KEY, DiscoveryDrawer } from './DiscoveryDrawer';
import {
  buildUpdatePayload,
  hostProblems,
  instanceSummary,
  PLUGIN_GROUP_META,
  type PluginFormValues,
  pendingDiscoveries,
  toFormValues,
} from './model';

/** 插件清单列最多直接展示的个数，其余折叠成「+N」 */
const ITEM_TAG_MAX = 2;

/** 待登记数量与宿主安全状态的刷新周期 */
const OVERVIEW_REFRESH_MS = 30_000;

/**
 * 插件管理：已登记的插件包（一个可执行文件，承载一个或多个插件），按分组由对应的服务加载。
 * 没有手工录入：可执行文件发布到各宿主实例的插件目录后，宿主自动发现并上报（摘要、清单、签名），
 * 在「待登记」里确认即可；各实例随后自动加载 / 热替换，并把实际状态写回（详情里可见）。
 * 这里能改的只有资源上限与备注，以及启停、重启、删除。
 */
const PluginList: React.FC = () => {
  const actionRef = useRef<ActionType>(null);
  const { message, modal } = App.useApp();
  const queryClient = useQueryClient();
  const has = usePermissions();
  const t = useT();
  const submitter = useSubmitter();
  const enabledEnum = useValueEnum(ENABLED_META);
  const groupEnum = useValueEnum(PLUGIN_GROUP_META);

  const [discoveryOpen, setDiscoveryOpen] = useState(false);
  const [editRow, setEditRow] = useState<PluginBundle | null>(null);
  const [detailRow, setDetailRow] = useState<PluginBundle | null>(null);

  // 待登记的文件数（按钮上的角标）与宿主实例的安全状态（顶部提示）；失败不打扰
  const canRegister = has('system.plugin.create') || has('system.plugin.edit');
  const { data: discoveries } = useQuery({
    queryKey: DISCOVERY_QUERY_KEY,
    queryFn: () => listDiscoveries(),
    enabled: canRegister,
    refetchInterval: OVERVIEW_REFRESH_MS,
    retry: false,
  });
  const { data: hosts } = useQuery({
    queryKey: ['system', 'plugin', 'host'],
    queryFn: () => listHosts(),
    refetchInterval: OVERVIEW_REFRESH_MS,
    retry: false,
  });
  const pending = pendingDiscoveries(discoveries?.items);
  const problems = hostProblems(hosts?.items);
  const hostWarnings = [
    {
      ids: problems.conflict,
      textId: 'pages.system.plugin.host.conflict',
    },
    {
      ids: problems.unsigned,
      textId: 'pages.system.plugin.host.unsigned',
    },
    {
      ids: problems.noCgroup,
      textId: 'pages.system.plugin.host.noCgroup',
    },
  ].filter((w) => w.ids.length > 0);

  /** 列表、待登记数量与（开着的）详情一起刷新 */
  const reload = () => {
    actionRef.current?.reload();
    void queryClient.invalidateQueries({ queryKey: ['system', 'plugin'] });
  };

  /** 二次确认后执行；失败时请求层已按后端原因提示，这里只关闭弹窗 */
  const confirm = (
    title: string,
    content: string,
    danger: boolean,
    run: () => Promise<void>,
  ) => {
    modal.confirm({
      title,
      content,
      okButtonProps: danger ? { danger: true } : undefined,
      onOk: async () => {
        try {
          await run();
        } catch (err) {
          console.error(err);
        }
      },
    });
  };

  const columns: ProColumns<PluginBundle>[] = [
    {
      title: t('common.column.keyword'),
      dataIndex: 'keyword',
      hideInTable: true,
      fieldProps: {
        placeholder: t('pages.system.plugin.search.placeholder'),
      },
    },
    {
      title: t('pages.system.plugin.column.name'),
      dataIndex: 'name',
      copyable: true,
      ellipsis: true,
      // 模糊搜索由「搜索项」覆盖（后端 keyword 匹配包名与备注）
      search: false,
    },
    {
      title: t('pages.system.plugin.column.group'),
      dataIndex: 'group',
      valueEnum: groupEnum,
      width: 110,
    },
    {
      title: t('pages.system.plugin.column.version'),
      dataIndex: 'version',
      search: false,
      width: 100,
      ellipsis: true,
    },
    {
      title: t('pages.system.plugin.column.items'),
      dataIndex: 'items',
      search: false,
      render: (_, record) => {
        const items = record.items ?? [];
        const rest = items.slice(ITEM_TAG_MAX);
        return (
          <Space size={4} wrap>
            {items.slice(0, ITEM_TAG_MAX).map((item) => (
              <Tooltip key={item.name} title={item.title || undefined}>
                <Tag>{item.name}</Tag>
              </Tooltip>
            ))}
            {rest.length > 0 && (
              <Tooltip title={rest.map((item) => item.name).join('、')}>
                <Tag>+{rest.length}</Tag>
              </Tooltip>
            )}
          </Space>
        );
      },
    },
    {
      title: t('pages.system.plugin.column.instances'),
      dataIndex: 'instanceTotal',
      tooltip: t('pages.system.plugin.column.instances.tooltip'),
      search: false,
      width: 130,
      render: (_, record) => {
        const { total, failed } = instanceSummary(record);
        if (total === 0) {
          return (
            <Typography.Text type="secondary">
              {t('pages.system.plugin.instances.none')}
            </Typography.Text>
          );
        }
        return failed > 0 ? (
          <Tag color="error">
            {t('pages.system.plugin.instances.failed', { failed, total })}
          </Tag>
        ) : (
          <Tag color="success">
            {t('pages.system.plugin.instances.ok', { total })}
          </Tag>
        );
      },
    },
    {
      title: t('common.column.status'),
      dataIndex: 'enabled',
      valueEnum: enabledEnum,
      // 后端列表不按启停过滤
      search: false,
      width: 90,
    },
    {
      title: t('common.column.updateTime'),
      dataIndex: 'updateTime',
      valueType: 'dateTime',
      search: false,
      width: 160,
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 170,
      render: (_, record) => {
        // 「详情」「编辑」外露，其余收进「更多」（同采集源页）
        const items: NonNullable<MenuProps['items']> = [];
        if (has('system.plugin.toggle')) {
          items.push({
            key: 'toggle',
            label: record.enabled
              ? t('pages.system.plugin.action.disable')
              : t('pages.system.plugin.action.enable'),
          });
        }
        if (has('system.plugin.restart')) {
          items.push({
            key: 'restart',
            label: t('pages.system.plugin.action.restart'),
            disabled: !record.enabled,
          });
        }
        if (has('system.plugin.delete')) {
          if (items.length > 0) items.push({ type: 'divider' });
          items.push({
            key: 'delete',
            label: t('common.action.delete'),
            danger: true,
          });
        }
        const onMenuClick = (key: string) => {
          if (key === 'toggle' && record.enabled) {
            confirm(
              t('pages.system.plugin.disable.title', { name: record.name }),
              t('pages.system.plugin.disable.description'),
              true,
              async () => {
                await setBundleEnabled(record.id, false);
                message.success(t('pages.system.plugin.disable.success'));
                reload();
              },
            );
          } else if (key === 'toggle') {
            // 启用不是破坏性操作：直接执行
            setBundleEnabled(record.id, true)
              .then(() => {
                message.success(t('pages.system.plugin.enable.success'));
              })
              .catch(() => {
                // 请求层已提示
              })
              .finally(reload);
          } else if (key === 'restart') {
            confirm(
              t('pages.system.plugin.restart.title', { name: record.name }),
              t('pages.system.plugin.restart.description'),
              false,
              async () => {
                await restartBundle(record.id);
                message.success(t('pages.system.plugin.restart.success'));
                reload();
              },
            );
          } else if (key === 'delete') {
            confirm(
              t('pages.system.plugin.delete.title', { name: record.name }),
              t('pages.system.plugin.delete.description'),
              true,
              async () => {
                await deleteBundle(record.id);
                message.success(t('common.msg.deleted'));
                reload();
              },
            );
          }
        };
        const actions: React.ReactNode[] = [
          <a
            key="detail"
            onClick={() => {
              setDetailRow(record);
            }}
          >
            {t('pages.system.plugin.action.detail')}
          </a>,
        ];
        if (has('system.plugin.edit')) {
          actions.push(
            <a
              key="edit"
              onClick={() => {
                setEditRow(record);
              }}
            >
              {t('common.action.edit')}
            </a>,
          );
        }
        if (items.length > 0) {
          actions.push(
            <Dropdown
              key="more"
              menu={{ items, onClick: ({ key }) => onMenuClick(key) }}
            >
              <a>
                {t('common.action.more')} <DownOutlined />
              </a>
            </Dropdown>,
          );
        }
        return actions;
      },
    },
  ];

  return (
    <>
      <PageContainer title={false}>
        {hostWarnings.length > 0 && (
          <Alert
            type="warning"
            showIcon
            style={{ marginBottom: 16 }}
            title={t('pages.system.plugin.host.warning')}
            description={hostWarnings.map((w) => (
              <div key={w.textId}>
                {t(w.textId)}
                {w.ids.join('、')}
              </div>
            ))}
          />
        )}
        <ProTable<PluginBundle>
          columnEmptyText={t('common.empty')}
          cardBordered
          headerTitle={
            <Space size={12}>
              {canRegister && (
                <Badge count={pending} offset={[-4, 4]}>
                  <Button
                    type="primary"
                    onClick={() => {
                      setDiscoveryOpen(true);
                    }}
                  >
                    {t('pages.system.plugin.discovery.title')}
                  </Button>
                </Badge>
              )}
              <HintIcon>{t('pages.system.plugin.intro')}</HintIcon>
            </Space>
          }
          rowKey="id"
          actionRef={actionRef}
          search={{ labelWidth: 'auto' }}
          columns={columns}
          scroll={{ x: 'max-content' }}
          request={async (params) => {
            const result = await listBundles({
              page: params.current,
              pageSize: params.pageSize,
              keyword: params.keyword || undefined,
              group: (params.group as PluginGroup | undefined) || undefined,
            });
            return toTableResult(result);
          }}
        />
      </PageContainer>

      <DiscoveryDrawer
        open={discoveryOpen}
        onClose={() => {
          setDiscoveryOpen(false);
        }}
        onChanged={reload}
      />

      {/* 编辑插件包（抽屉）：只改上限与备注；上限有变化时各实例随后重新加载 */}
      {editRow && (
        <DrawerForm<PluginFormValues>
          key={`edit-plugin-${editRow.id}`}
          title={t('pages.system.plugin.edit.title', { name: editRow.name })}
          width={720}
          grid
          rowProps={{ gutter: 16 }}
          open={!!editRow}
          onOpenChange={(open) => {
            if (!open) setEditRow(null);
          }}
          drawerProps={{ destroyOnHidden: true }}
          params={{ id: editRow.id }}
          request={async ({ id }) => {
            const { bundle } = await getBundle(id);
            return toFormValues(bundle);
          }}
          submitter={submitter.save}
          onFinish={async (values) => {
            await updateBundle(editRow.id, buildUpdatePayload(values));
            message.success(t('common.msg.saved'));
            reload();
            return true;
          }}
        >
          <BundleFields />
        </DrawerForm>
      )}

      <DetailDrawer
        bundle={detailRow}
        onClose={() => {
          setDetailRow(null);
        }}
      />
    </>
  );
};

export default PluginList;
