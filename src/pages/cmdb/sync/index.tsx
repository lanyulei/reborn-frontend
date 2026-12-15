/**
 * 资源同步：采集源（云账号 / 虚拟化平台）配置、手动触发、运行记录。
 * 采集与对账由独立的数据面进程（backend/cmdb）执行；本页只写配置与任务、读结果。
 * 凭据只写不读：新建必填，编辑留空 = 保留。
 */
import { DownOutlined, PlayCircleOutlined } from '@ant-design/icons';
import type {
  ActionType,
  ProColumns,
  ProFormInstance,
} from '@ant-design/pro-components';
import {
  DrawerForm,
  PageContainer,
  ProFormDependency,
  ProFormSelect,
  ProFormText,
  ProTable,
} from '@ant-design/pro-components';
import { history, useQuery } from '@umijs/max';
import {
  App,
  Badge,
  Dropdown,
  type MenuProps,
  Space,
  Tag,
  Tooltip,
} from 'antd';
import type React from 'react';
import { useMemo, useRef, useState } from 'react';
import { HintIcon } from '@/components/HintIcon';
import { CreateButton } from '@/components/TableActions';
import { HALF } from '@/constants/layout';
import {
  createSource,
  deleteSource,
  isBuiltinProvider,
  listSources,
  listSyncProviders,
  type SyncSource,
  triggerSync,
  updateSource,
} from '@/services/cmdb/sync';
import { usePermissions } from '@/services/system/permissions';
import {
  useEnumText,
  useFormRules,
  useOptions,
  useSubmitter,
  useT,
  useValueEnum,
} from '@/utils/i18n';
import { toTableResult } from '@/utils/table';
import { usePageVisible } from '@/utils/usePageVisible';
import { ConflictsDrawer } from './ConflictsDrawer';
import {
  CMDB_PROVIDER_META,
  CMDB_PROVIDER_ORDER,
  CMDB_RUN_STATUS_META,
} from './meta';
import { RunsDrawer } from './RunsDrawer';
import {
  buildConfig,
  CommonFields,
  configRegions,
  configResources,
  ProviderFields,
  type SourceFormValues,
  toFormValues,
} from './SourceFormFields';
import { WebhookModal } from './WebhookModal';

const SyncSourcePage: React.FC = () => {
  const t = useT();
  const { message, modal } = App.useApp();
  const has = usePermissions();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const actionRef = useRef<ActionType>(null);
  const createFormRef = useRef<ProFormInstance<SourceFormValues> | undefined>(
    undefined,
  );
  const builtinProviderEnum = useValueEnum(CMDB_PROVIDER_META);
  const builtinProviderOptions = useOptions(
    CMDB_PROVIDER_META,
    CMDB_PROVIDER_ORDER,
  );
  // 提供方 = 内置的 + 登记在资源采集器分组下的插件。取不到插件清单（接口失败、没有权限）时只有内置的，
  // 原有功能不受影响。
  const { data: providerData } = useQuery({
    queryKey: ['cmdb', 'sync', 'providers'],
    queryFn: listSyncProviders,
    retry: false,
  });
  const { providerEnum, providerOptions } = useMemo(() => {
    const plugins = (providerData?.items ?? []).filter(
      (item) => !item.builtin && !isBuiltinProvider(item.name),
    );
    const label = (item: { name: string; title?: string }) =>
      item.title ? `${item.title}（${item.name}）` : item.name;
    return {
      providerEnum: {
        ...builtinProviderEnum,
        ...Object.fromEntries(
          plugins.map((item) => [item.name, { text: label(item) }]),
        ),
      },
      providerOptions: [
        ...builtinProviderOptions,
        ...plugins.map((item) => ({
          value: item.name,
          label: item.enabled
            ? label(item)
            : `${label(item)}${t('pages.cmdb.sync.provider.pluginDisabled')}`,
          disabled: !item.enabled,
        })),
      ],
    };
  }, [providerData, builtinProviderEnum, builtinProviderOptions, t]);
  const statusText = useEnumText(CMDB_RUN_STATUS_META);
  const [createOpen, setCreateOpen] = useState(false);
  const [editRow, setEditRow] = useState<SyncSource | null>(null);
  const [runsRow, setRunsRow] = useState<SyncSource | null>(null);
  const [conflictsRow, setConflictsRow] = useState<SyncSource | null>(null);
  const [webhookRow, setWebhookRow] = useState<SyncSource | null>(null);
  const reload = () => actionRef.current?.reload();
  // 有正在执行的同步时轮询列表，直到都结束；后台标签页不轮询，恢复可见时刷新一次
  const [running, setRunning] = useState(false);
  const pageVisible = usePageVisible(() => {
    if (running) reload();
  });
  const hasAnyAction =
    has('cmdb.sync.edit') ||
    has('cmdb.sync.delete') ||
    has('cmdb.sync.trigger') ||
    has('cmdb.sync.webhook');

  const columns: ProColumns<SyncSource>[] = [
    {
      title: t('common.column.keyword'),
      dataIndex: 'keyword',
      hideInTable: true,
      fieldProps: { placeholder: t('pages.cmdb.sync.search.placeholder') },
    },
    {
      title: t('pages.cmdb.sync.column.name'),
      dataIndex: 'name',
      search: false,
      ellipsis: true,
      render: (_, r) => (
        <>
          {r.name}
          {!r.enabled && (
            <Tag style={{ marginInlineStart: 8 }}>
              {t('pages.cmdb.sync.disabled')}
            </Tag>
          )}
        </>
      ),
    },
    {
      title: t('pages.cmdb.sync.column.provider'),
      dataIndex: 'provider',
      valueEnum: providerEnum,
      width: 110,
    },
    {
      title: t('pages.cmdb.sync.column.target'),
      search: false,
      ellipsis: true,
      render: (_, r) => {
        // 插件提供方的配置结构由插件自己定义，这里不猜
        if (!isBuiltinProvider(r.provider)) return t('common.empty');
        if (r.provider === 'push') {
          const models = Array.isArray(r.config.models)
            ? (r.config.models as string[])
            : [];
          return t('pages.cmdb.sync.target.push', {
            models: models.join(', ') || t('common.empty'),
          });
        }
        if (r.provider === 'container') {
          const ids = Array.isArray(r.config.cluster_ids)
            ? (r.config.cluster_ids as string[])
            : [];
          return ids.length
            ? t('pages.cmdb.sync.target.container.some', { count: ids.length })
            : t('pages.cmdb.sync.target.container.all');
        }
        const c = r.config as Record<string, string | undefined>;
        // vmware 用地址；云厂商用「地域 · 账号标识」（各家字段名不同）
        if (c.url) return c.url;
        const region = configRegions(r.config).join(', ');
        const account = c.access_key_id ?? c.secret_id;
        // 采集的资源类型按平台的模型称呼（各家产品名不同）
        const resources = configResources(r.config)
          .map((code) => t(`pages.cmdb.sync.resource.${code}`))
          .join(t('pages.cmdb.sync.resource.separator'));
        return (
          [region, account, resources].filter(Boolean).join(' · ') ||
          t('common.empty')
        );
      },
    },
    {
      title: t('pages.cmdb.sync.form.env'),
      dataIndex: 'env',
      search: false,
      width: 90,
      render: (_, r) => r.env || t('common.empty'),
    },
    {
      title: t('pages.cmdb.sync.column.schedule'),
      search: false,
      width: 150,
      render: (_, r) =>
        t('pages.cmdb.sync.schedule', {
          interval: Math.round(r.intervalSeconds / 60),
          grace: Math.round(r.gracePeriodSeconds / 3600),
        }),
    },
    {
      title: t('pages.cmdb.sync.column.lastStatus'),
      search: false,
      width: 120,
      render: (_, r) => (
        <Space size={4}>
          <Badge
            status={
              CMDB_RUN_STATUS_META[r.lastStatus]?.status?.toLowerCase() as never
            }
            text={statusText(r.lastStatus)}
          />
          {r.activeTask && (
            <Tooltip title={t('pages.cmdb.sync.activeTask')}>
              <Badge status="processing" />
            </Tooltip>
          )}
        </Space>
      ),
    },
    {
      title: t('pages.cmdb.sync.column.lastRunTime'),
      dataIndex: 'lastRunTime',
      valueType: 'dateTime',
      search: false,
      width: 160,
    },
    {
      title: t('pages.cmdb.sync.column.staleCount'),
      dataIndex: 'staleCount',
      search: false,
      width: 90,
      tooltip: t('pages.cmdb.sync.staleCount.tip'),
      render: (_, r) => {
        const n = Number(r.staleCount ?? 0);
        if (!n) return 0;
        // 资源实例页按来源 + 陈旧筛选（模型由用户在左侧选；与运营统计的跳转一样不按权限隐藏链接）
        const params = new URLSearchParams({
          source: r.id,
          stale: '1',
          sourceName: r.name,
        });
        return (
          <a onClick={() => history.push(`/cmdb/ci?${params.toString()}`)}>
            {n}
          </a>
        );
      },
    },
    {
      title: t('pages.cmdb.sync.column.nextRunTime'),
      dataIndex: 'nextRunTime',
      valueType: 'dateTime',
      search: false,
      width: 160,
      // 推送型采集源不按周期跑：快照推过来才同步
      render: (dom, r) =>
        r.provider === 'push' ? t('pages.cmdb.sync.nextRun.push') : dom,
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 170,
      hideInTable: !hasAnyAction,
      render: (_, r) => {
        // 高频的「立即同步」外露，其余收进「更多」（同用户管理页）
        const items: MenuProps['items'] = [
          { key: 'runs', label: t('pages.cmdb.sync.action.runs') },
          { key: 'conflicts', label: t('pages.cmdb.sync.action.conflicts') },
        ];
        if (has('cmdb.sync.webhook')) {
          items.push({
            key: 'webhook',
            label: `${t('pages.cmdb.sync.action.webhook')}${r.webhookEnabled ? ' ✓' : ''}`,
          });
        }
        if (has('cmdb.sync.edit')) {
          items.push({ key: 'edit', label: t('common.action.edit') });
        }
        if (has('cmdb.sync.delete')) {
          items.push({ type: 'divider' });
          items.push({
            key: 'delete',
            label: t('common.action.delete'),
            danger: true,
          });
        }
        const actions: React.ReactNode[] = [];
        if (has('cmdb.sync.trigger')) {
          actions.push(
            <a
              key="trigger"
              onClick={async () => {
                try {
                  await triggerSync(r.id);
                  message.success(t('pages.cmdb.sync.triggered'));
                } catch {
                  // authRequest 已按后端 message 提示（如任务已在排队）
                }
                reload();
              }}
            >
              <PlayCircleOutlined /> {t('pages.cmdb.sync.action.trigger')}
            </a>,
          );
        }
        actions.push(
          <Dropdown
            key="more"
            menu={{
              items,
              onClick: ({ key }) => {
                if (key === 'runs') {
                  setRunsRow(r);
                } else if (key === 'conflicts') {
                  setConflictsRow(r);
                } else if (key === 'webhook') {
                  setWebhookRow(r);
                } else if (key === 'edit') {
                  setEditRow(r);
                } else if (key === 'delete') {
                  modal.confirm({
                    title: t('pages.cmdb.sync.delete.title'),
                    content: t('pages.cmdb.sync.delete.description'),
                    okButtonProps: { danger: true },
                    onOk: async () => {
                      await deleteSource(r.id);
                      message.success(t('common.msg.deleted'));
                      reload();
                    },
                  });
                }
              },
            }}
          >
            <a>
              {t('common.action.more')} <DownOutlined />
            </a>
          </Dropdown>,
        );
        return actions;
      },
    },
  ];

  return (
    <PageContainer title={false}>
      <ProTable<SyncSource>
        columnEmptyText={t('common.empty')}
        cardBordered
        rowKey="id"
        actionRef={actionRef}
        search={{ labelWidth: 'auto' }}
        columns={columns}
        scroll={{ x: 'max-content' }}
        headerTitle={
          <Space size={12}>
            {has('cmdb.sync.create') && (
              <CreateButton onClick={() => setCreateOpen(true)}>
                {t('pages.cmdb.sync.create.title')}
              </CreateButton>
            )}
            <HintIcon>{t('pages.cmdb.sync.intro')}</HintIcon>
          </Space>
        }
        polling={running && pageVisible ? 5_000 : undefined}
        request={async (params) => {
          const result = await listSources({
            page: params.current,
            pageSize: params.pageSize,
            keyword: params.keyword || undefined,
            provider: (params.provider as string | undefined) || undefined,
          });
          setRunning(
            result.items.some(
              (r) => r.activeTask || r.lastStatus === 'running',
            ),
          );
          return toTableResult(result);
        }}
      />
      <DrawerForm<SourceFormValues>
        key="create-source"
        formRef={createFormRef}
        // 换提供方时清掉与厂商相关的项：地域、接入地址各家不通用，留着上一家的值只会到采集时才报错
        onValuesChange={(changed) => {
          if ('provider' in changed) {
            createFormRef.current?.setFieldsValue({
              regions: undefined,
              endpoint: undefined,
              resources: ['cloud_host'],
            });
          }
        }}
        title={t('pages.cmdb.sync.create.title')}
        width={720}
        grid
        rowProps={{ gutter: 16 }}
        open={createOpen}
        onOpenChange={setCreateOpen}
        drawerProps={{ destroyOnHidden: true }}
        initialValues={{
          provider: 'aliyun',
          resources: ['cloud_host'],
          intervalMinutes: 60,
          graceHours: 24,
          enabled: true,
        }}
        submitter={submitter.create}
        onFinish={async (values) => {
          await createSource({
            name: values.name,
            provider: values.provider,
            config: buildConfig(values),
            credential: values.credential ?? '',
            env: values.env || undefined,
            intervalSeconds: values.intervalMinutes * 60,
            gracePeriodSeconds: values.graceHours * 3600,
            enabled: values.enabled,
          });
          message.success(t('common.msg.created'));
          reload();
          return true;
        }}
      >
        <ProFormText
          name="name"
          label={t('pages.cmdb.sync.column.name')}
          colProps={HALF}
          rules={[
            rules.required(t('pages.cmdb.sync.column.name')),
            rules.max(64),
          ]}
        />
        <ProFormSelect
          name="provider"
          label={t('pages.cmdb.sync.column.provider')}
          colProps={HALF}
          options={providerOptions}
          allowClear={false}
        />
        <ProFormDependency name={['provider']}>
          {({ provider }) => (
            <ProviderFields provider={(provider as string) ?? 'aliyun'} />
          )}
        </ProFormDependency>
        <CommonFields />
      </DrawerForm>
      {editRow && (
        <DrawerForm<SourceFormValues>
          key={`edit-source-${editRow.id}`}
          title={t('pages.cmdb.sync.edit.title', { name: editRow.name })}
          width={720}
          grid
          rowProps={{ gutter: 16 }}
          open={!!editRow}
          onOpenChange={(open) => {
            if (!open) setEditRow(null);
          }}
          drawerProps={{ destroyOnHidden: true }}
          initialValues={toFormValues(editRow)}
          submitter={submitter.save}
          onFinish={async (values) => {
            await updateSource(editRow.id, {
              version: editRow.version,
              name: values.name,
              config: buildConfig({
                ...values,
                provider: editRow.provider,
                // 不是表单项，提交的值里没有：按原配置的写法补上
                regionsAsList: toFormValues(editRow).regionsAsList,
              }),
              credential: values.credential || undefined,
              env: values.env ?? '',
              intervalSeconds: values.intervalMinutes * 60,
              gracePeriodSeconds: values.graceHours * 3600,
              enabled: values.enabled,
            });
            message.success(t('common.msg.saved'));
            reload();
            return true;
          }}
        >
          <ProFormText
            name="name"
            label={t('pages.cmdb.sync.column.name')}
            colProps={HALF}
            rules={[
              rules.required(t('pages.cmdb.sync.column.name')),
              rules.max(64),
            ]}
          />
          <ProFormSelect
            name="provider"
            label={t('pages.cmdb.sync.column.provider')}
            colProps={HALF}
            options={providerOptions}
            disabled
          />
          <ProviderFields provider={editRow.provider} editing />
          <CommonFields />
        </DrawerForm>
      )}
      <RunsDrawer source={runsRow} onClose={() => setRunsRow(null)} />
      <ConflictsDrawer
        source={conflictsRow}
        onClose={() => setConflictsRow(null)}
      />
      <WebhookModal
        source={webhookRow}
        onClose={() => setWebhookRow(null)}
        onChanged={reload}
      />
    </PageContainer>
  );
};

export default SyncSourcePage;
