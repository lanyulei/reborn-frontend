/**
 * 资源实例：左侧模型选择（吸顶；搜索 / 分组 / 收藏置顶），右侧实例表格
 * （工具栏左置 新建 / 导入 / 导出）。
 * 当前模型进 URL（?model=），分享与返回不丢上下文；
 * 搜索表单按字段类型生成「属性条件」（等值）；批量支持删除 / 状态流转 / 关联；
 * 导出携带当前筛选；空模型给出新建引导。
 */
import {
  DeleteOutlined,
  DownloadOutlined,
  SearchOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import type {
  ActionType,
  ProColumns,
  ProFormInstance,
} from '@ant-design/pro-components';
import {
  ModalForm,
  PageContainer,
  ProForm,
  ProFormCheckbox,
  ProFormDependency,
  ProFormSelect,
  ProTable,
} from '@ant-design/pro-components';
import { history, useModel, useQuery, useSearchParams } from '@umijs/max';
import type { MenuProps } from 'antd';
import {
  Alert,
  App,
  Button,
  Dropdown,
  Empty,
  Input,
  Menu,
  Space,
  Spin,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import dayjs from 'dayjs';
import type React from 'react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { IconGlyph } from '@/components/IconPicker';
import {
  ConfirmLink,
  CreateButton,
  DeleteConfirmLink,
} from '@/components/TableActions';
import {
  CMDB_CI_STATUS_META,
  CMDB_CI_STATUS_ORDER,
} from '@/features/cmdb/meta';
import { staleReasonKey } from '@/features/cmdb/stale';
import { useCmdbStyles } from '@/features/cmdb/styles';
import {
  type BatchCIsResult,
  batchDeleteCIs,
  batchTransitionCIs,
  batchUpdateCIs,
  deleteCI,
  exportCIs,
  listCIs,
  purgeCIs,
  restoreCI,
} from '@/services/cmdb/ci';
import { getQuality } from '@/services/cmdb/insight';
import { getModel } from '@/services/cmdb/model';
import { linkCIs } from '@/services/cmdb/relation';
import type {
  CmdbCI,
  CmdbCIStatus,
  CmdbDirection,
  CmdbField,
  CmdbQualityIssue,
  CmdbRelationType,
} from '@/services/cmdb/typings';
import { usePermissions } from '@/services/system/permissions';
import { saveBlob } from '@/utils/download';
import { useEnumText, useT, useValueEnum } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { toTableResult } from '@/utils/table';
import { CIForm } from '../components/CIForm';
import { CISelect } from '../components/CISelect';
import { EnvFormItem } from '../components/EnvSelect';
import { ImportModal } from '../components/ImportModal';
import { OwnerSelect } from '../components/OwnerSelect';
import { SavedViews } from '../components/SavedViews';
import { useAttrColumns } from '../components/schema';
import { useCatalog } from '../components/useCatalog';
import { runBatch } from './runBatch';
import { useCIFilters } from './useCIFilters';

const NO_FIELDS: CmdbField[] = [];
const NO_REL_TYPES: CmdbRelationType[] = [];

const fmtDateTime = (v: string) =>
  dayjs(v).isValid() ? dayjs(v).format('YYYY-MM-DD HH:mm') : v;

const QUALITY_ISSUE_KEYS: readonly CmdbQualityIssue[] = [
  'missing_required',
  'no_owner',
  'orphan',
  'stale',
  'outdated',
];

const CIListPage: React.FC = () => {
  const t = useT();
  const { styles } = useCmdbStyles();
  const { message, modal } = App.useApp();
  const has = usePermissions();
  const actionRef = useRef<ActionType>(null);
  const formRef = useRef<ProFormInstance | undefined>(undefined);
  const statusEnum = useValueEnum(CMDB_CI_STATUS_META);
  const statusText = useEnumText(CMDB_CI_STATUS_META);
  const { loading, models, groups, favorites, refreshCounts } = useCatalog();
  const [searchParams] = useSearchParams();
  // 本地保存的列设置按账号区分
  const { initialState } = useModel('@@initialState');
  const userId = initialState?.currentUser?.id ?? 'anonymous';
  const [modelKeyword, setModelKeyword] = useState('');
  const [activeCode, setActiveCode] = useState<string | undefined>(
    () => searchParams.get('model') ?? undefined,
  );
  // 数据质量问题筛选：从统计页带入（?issue=），显示为可关闭的提示条；切换模型即清除
  const [issue, setIssue] = useState<CmdbQualityIssue | undefined>(() => {
    const v = searchParams.get('issue');
    return QUALITY_ISSUE_KEYS.includes(v as CmdbQualityIssue)
      ? (v as CmdbQualityIssue)
      : undefined;
  });
  // 来源 / 陈旧筛选：从资源同步页带入（?source=<采集源 ID>&stale=1），显示为可关闭的提示条；切换模型保留
  // （同一采集源的陈旧资源可能分布在多个模型里），关闭提示条即清除
  const [sourceFilter, setSourceFilter] = useState<
    { source?: string; stale?: boolean; sourceName?: string } | undefined
  >(() => {
    const source = searchParams.get('source') ?? undefined;
    const stale = searchParams.get('stale') === '1' || undefined;
    if (!source && !stale) return undefined;
    return {
      source,
      stale,
      sourceName: searchParams.get('sourceName') ?? undefined,
    };
  });
  // 「长期未更新」的天数阈值由后端随数据质量结果返回；取到之前（或取不到时）提示条不写具体天数
  const { data: outdatedDays } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cmdb', 'ci-list', 'outdated-days'],
    enabled: issue === 'outdated',
    queryFn: () =>
      getQuality().then(
        (res) => res.outdatedDays ?? null,
        () => null,
      ),
  });
  // 切换类型：拉取字段定义，表格列与筛选条件随之变化
  // 模型编码进 queryKey：切换后新模型的字段到达前为空，旧模型的字段不会驱动新模型的列与表单
  const { data: modelDetail } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cmdb', 'ci-list', 'model', activeCode],
    enabled: !!activeCode,
    queryFn: () => getModel(activeCode ?? ''),
  });
  const fields = modelDetail?.fields ?? NO_FIELDS;
  const relTypes = modelDetail?.relationTypes ?? NO_REL_TYPES;
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [batchOpen, setBatchOpen] = useState(false);
  const [batchEditOpen, setBatchEditOpen] = useState(false);
  // 回收站视图：只列已删除的资源，行操作为「恢复」
  const [recycle, setRecycle] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  // 从统计页「未登记的监控对象」带入的新建预填（?create=1&value=<取值>&attr=<属性>）：打开一次就从地址里去掉，
  // 刷新不再弹
  const [createPreset, setCreatePreset] = useState<
    { name?: string; attrs?: Record<string, unknown> } | undefined
  >(() => {
    if (searchParams.get('create') !== '1') return undefined;
    const value = searchParams.get('value')?.trim();
    if (!value) return undefined;
    const attr = searchParams.get('attr')?.trim();
    return { name: value, attrs: attr ? { [attr]: value } : undefined };
  });
  const [editRow, setEditRow] = useState<CmdbCI | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [exporting, setExporting] = useState(false);
  const attrColumns = useAttrColumns<CmdbCI>(fields);
  const activeModel = useMemo(
    () => models.find((m) => m.code === activeCode),
    [models, activeCode],
  );
  // 列表与左侧模型实例数一并刷新
  const reload = () => {
    actionRef.current?.reload();
    refreshCounts();
  };

  // 目录只列启用模型；URL 指定的模型不可见（无权限 / 停用）时回退菜单第一个
  const enabled = useMemo(() => models.filter((m) => m.status === 1), [models]);
  // 默认选中左侧菜单可见的第一个模型（收藏置顶，其次按分组顺序），
  // 不是接口平铺顺序的首行：接口按 create_time+code 排序，证书恰好字母序最小
  const firstMenuCode = useMemo(() => {
    if (favorites) {
      const fav = enabled.find((m) => favorites.includes(m.code));
      if (fav) return fav.code;
    }
    for (const g of groups) {
      const first = enabled.find((m) => m.category === g.code);
      if (first) return first.code;
    }
    return enabled[0]?.code;
  }, [favorites, enabled, groups]);

  const selectModel = useCallback((code: string) => {
    setActiveCode(code);
    setSelectedIds([]);
    setRecycle(false);
    setIssue(undefined);
    // 来源 / 陈旧筛选跟着模型切换保留在地址里（用 history 拿当前地址：回调不依赖 searchParams 的快照）
    const current = new URLSearchParams(history.location.search);
    const next = new URLSearchParams({ model: code });
    for (const key of ['source', 'stale', 'sourceName']) {
      const v = current.get(key);
      if (v) next.set(key, v);
    }
    history.replace(`/cmdb/ci?${next.toString()}`);
  }, []);
  const clearSourceFilter = () => {
    setSourceFilter(undefined);
    if (activeCode) history.replace(`/cmdb/ci?model=${activeCode}`);
  };
  useEffect(() => {
    if (loading || !firstMenuCode) return;
    if (!activeCode || !enabled.some((m) => m.code === activeCode)) {
      selectModel(firstMenuCode);
    }
  }, [loading, enabled, firstMenuCode, activeCode, selectModel]);
  // 带着预填进来：模型与字段就绪后打开新建抽屉，并把一次性参数从地址里去掉
  useEffect(() => {
    if (!createPreset || !activeModel || fields === NO_FIELDS) return;
    setCreateOpen(true);
    history.replace(`/cmdb/ci?model=${activeModel.code}`);
  }, [createPreset, activeModel, fields]);

  // 导出当前类型（随当前筛选，与列表一致）为 CSV/JSON 并触发下载
  const onExport = async (
    format: 'csv' | 'json' = 'csv',
    withRelations = false,
  ) => {
    if (!activeModel) return;
    const values = formRef.current?.getFieldsValue?.() ?? {};
    setExporting(true);
    try {
      const blob = await exportCIs({
        modelCode: activeModel.code,
        ...buildFilters(values),
        // 与列表一致：从数据质量看板带入的问题筛选同样作用于导出
        issue,
        source: sourceFilter?.source,
        stale: sourceFilter?.stale,
        format,
        withRelations: withRelations || undefined,
      });
      saveBlob(blob, `cmdb-${activeModel.code}.${format}`);
    } catch {
      // authRequest 已按后端 message 提示
    } finally {
      setExporting(false);
    }
  };

  const kw = modelKeyword.trim().toLowerCase();
  const visibleModels = useMemo(
    () =>
      enabled.filter(
        (m) =>
          !kw ||
          m.name.toLowerCase().includes(kw) ||
          m.code.toLowerCase().includes(kw),
      ),
    [enabled, kw],
  );

  const menuItems = useMemo<MenuProps['items']>(() => {
    const menuItem = (m: (typeof visibleModels)[number]) => ({
      key: m.code,
      label: (
        <span className={styles.modelMenuItem}>
          <IconGlyph icon={m.icon} size={16} />
          <span className={styles.modelMenuName}>{m.name}</span>
          <span className={styles.modelMenuCount}>
            {m.ciCount ? Number(m.ciCount) : 0}
          </span>
        </span>
      ),
    });
    const items: MenuProps['items'] = [];
    if (favorites) {
      const favs = visibleModels.filter((m) => favorites.includes(m.code));
      if (favs.length > 0) {
        items.push({
          key: 'favorites',
          type: 'group' as const,
          label: t('pages.cmdb.overview.favorites'),
          children: favs.map(menuItem),
        });
      }
    }
    for (const g of groups) {
      const list = visibleModels.filter((m) => m.category === g.code);
      if (list.length === 0) continue;
      items.push({
        key: `group-${g.code}`,
        type: 'group' as const,
        label: g.name,
        children: list.map(menuItem),
      });
    }
    return items;
  }, [favorites, groups, visibleModels, t, styles]);

  const {
    relationOptions,
    relationValueEnum,
    splitRelation,
    buildFilters,
    attrFilterColumns,
  } = useCIFilters(fields, relTypes, activeCode);

  // 批量操作结果汇报：全部成功给提示；有失败时列出每条失败的资源与原因
  const reportBatch = (results: NonNullable<BatchCIsResult['results']>) => {
    const failures = results.filter((r) => !r.ok);
    const text = t('pages.cmdb.ci.batch.done', {
      ok: results.length - failures.length,
      failed: failures.length,
    });
    if (failures.length === 0) {
      message.success(text);
    } else {
      modal.warning({
        title: text,
        width: 560,
        content: (
          <div style={{ maxHeight: 320, overflow: 'auto' }}>
            {failures.map((r) => (
              <div key={r.id} style={{ padding: '4px 0' }}>
                <Typography.Text>{r.name || r.id}</Typography.Text>
                <Typography.Text type="secondary">
                  {' — '}
                  {r.message}
                </Typography.Text>
              </div>
            ))}
          </div>
        ),
      });
    }
    setSelectedIds([]);
    reload();
  };
  const onBatchDelete = () => {
    modal.confirm({
      title: t('pages.cmdb.ci.batch.delete.title', { n: selectedIds.length }),
      content: t('pages.cmdb.ci.batch.delete.description'),
      okButtonProps: { danger: true },
      onOk: async () => {
        reportBatch(
          await runBatch(
            selectedIds,
            batchDeleteCIs,
            t('pages.cmdb.ci.batch.notProcessed'),
          ),
        );
      },
    });
  };
  // 彻底删除（回收站）：单条与批量走同一个接口，逐条汇报结果
  const purge = async (ids: string[]) => {
    reportBatch(
      await runBatch(ids, purgeCIs, t('pages.cmdb.ci.batch.notProcessed')),
    );
  };
  const onBatchPurge = () => {
    modal.confirm({
      title: t('pages.cmdb.ci.recycle.purge.batchTitle', {
        n: selectedIds.length,
      }),
      content: t('pages.cmdb.ci.recycle.purge.description'),
      okText: t('pages.cmdb.ci.recycle.purge'),
      okButtonProps: { danger: true },
      onOk: () => purge(selectedIds),
    });
  };
  const onBatchTransition = (status: CmdbCIStatus) => {
    modal.confirm({
      title: t('pages.cmdb.detail.transition'),
      content: t('pages.cmdb.detail.transition.confirm', {
        status: statusText(status),
      }),
      onOk: async () => {
        reportBatch(
          await runBatch(
            selectedIds,
            (ids) => batchTransitionCIs(ids, status),
            t('pages.cmdb.ci.batch.notProcessed'),
          ),
        );
      },
    });
  };

  const canSelect = recycle
    ? has('cmdb.ci.purge')
    : has('cmdb.ci.link') ||
      has('cmdb.ci.delete') ||
      has('cmdb.ci.transition') ||
      has('cmdb.ci.edit');
  const hasAnyAction = recycle
    ? has('cmdb.ci.delete') || has('cmdb.ci.purge')
    : has('cmdb.ci.edit') || has('cmdb.ci.delete');
  const columns: ProColumns<CmdbCI>[] = [
    {
      title: t('common.column.keyword'),
      dataIndex: 'keyword',
      hideInTable: true,
      fieldProps: { placeholder: t('pages.cmdb.ci.search.placeholder') },
    },
    ...attrFilterColumns,
    {
      title: t('pages.cmdb.ci.filter.relation'),
      dataIndex: 'relation',
      hideInTable: true,
      valueType: 'select',
      valueEnum: relationValueEnum,
      fieldProps: {
        placeholder: t('pages.cmdb.ci.filter.relation.placeholder'),
      },
    },
    {
      title: t('pages.cmdb.ci.filter.relMode'),
      dataIndex: 'relMode',
      hideInTable: true,
      valueType: 'select',
      valueEnum: {
        any: { text: t('pages.cmdb.ci.filter.relMode.any') },
        none: { text: t('pages.cmdb.ci.filter.relMode.none') },
        target: { text: t('pages.cmdb.ci.filter.relMode.target') },
      },
    },
    {
      title: t('pages.cmdb.ci.filter.relTarget'),
      dataIndex: 'relTargetId',
      hideInTable: true,
      formItemRender: (_, { value, onChange }, form) => {
        const rel = relationOptions.find(
          (o) => o.value === form.getFieldValue('relation'),
        );
        return (
          <CISelect
            value={value as string | undefined}
            onChange={onChange}
            modelCode={rel?.target}
            placeholder={t('pages.cmdb.ci.filter.relTarget.placeholder')}
          />
        );
      },
    },
    {
      title: t('pages.cmdb.ci.column.name'),
      dataIndex: 'name',
      search: false,
      ellipsis: true,
      fixed: 'left',
      render: (_, r) =>
        // 已删除的资源没有详情页
        recycle ? (
          r.name
        ) : (
          <a onClick={() => history.push(`/cmdb/ci/${r.id}`)}>
            {r.name}
            {r.stale && (
              <Tooltip
                title={
                  <>
                    {t(staleReasonKey(r))}
                    {r.lastSyncedAt &&
                      ` · ${t('pages.cmdb.detail.lastSyncedAt')} ${fmtDateTime(r.lastSyncedAt)}`}
                  </>
                }
              >
                <Tag color="warning" style={{ marginInlineStart: 8 }}>
                  {t('pages.cmdb.ci.stale')}
                </Tag>
              </Tooltip>
            )}
          </a>
        ),
    },
    {
      title: t('common.column.status'),
      dataIndex: 'status',
      valueEnum: statusEnum,
      width: 90,
    },
    { title: t('pages.cmdb.ci.column.env'), dataIndex: 'env', width: 100 },
    ...attrColumns,
    {
      title: t('pages.cmdb.ci.column.owner'),
      dataIndex: 'owner',
      width: 120,
      ellipsis: true,
      render: (_, r) => r.ownerName || r.owner || t('common.empty'),
      formItemRender: (_, { value, onChange }) => (
        <OwnerSelect
          value={value as string | undefined}
          onChange={onChange}
          placeholder={t('pages.cmdb.ci.form.owner.placeholder')}
        />
      ),
    },
    {
      title: t('pages.cmdb.ci.column.tags'),
      dataIndex: 'tag',
      width: 160,
      ellipsis: true,
      render: (_, r) =>
        r.tags?.length
          ? r.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)
          : t('common.empty'),
    },
    recycle
      ? {
          title: t('pages.cmdb.ci.recycle.deleteTime'),
          dataIndex: 'deleteTime',
          valueType: 'dateTime',
          search: false,
          width: 160,
        }
      : {
          title: t('common.column.updateTime'),
          dataIndex: 'updateTime',
          valueType: 'dateTime',
          search: false,
          width: 160,
        },
    {
      title: t('common.column.action'),
      valueType: 'option',
      width: 140,
      fixed: 'right',
      hideInTable: !hasAnyAction,
      render: (_, r) => {
        const actions: React.ReactNode[] = [];
        if (recycle) {
          if (has('cmdb.ci.delete')) {
            actions.push(
              <ConfirmLink
                key="restore"
                title={t('pages.cmdb.ci.recycle.restore.confirm', {
                  name: r.name,
                })}
                onConfirm={async () => {
                  try {
                    await restoreCI(r.id);
                  } catch {
                    return; // authRequest 已提示（名称 / 唯一规则被占用等）
                  }
                  message.success(t('pages.cmdb.ci.recycle.restored'));
                  reload();
                }}
              >
                {t('pages.cmdb.ci.recycle.restore')}
              </ConfirmLink>,
            );
          }
          if (has('cmdb.ci.purge')) {
            actions.push(
              <DeleteConfirmLink
                key="purge"
                title={t('pages.cmdb.ci.recycle.purge.title', { name: r.name })}
                description={t('pages.cmdb.ci.recycle.purge.description')}
                onConfirm={() => purge([r.id])}
              >
                {t('pages.cmdb.ci.recycle.purge')}
              </DeleteConfirmLink>,
            );
          }
          return actions.length ? actions : t('common.empty');
        }
        if (has('cmdb.ci.edit')) {
          actions.push(
            <a key="edit" onClick={() => setEditRow(r)}>
              {t('common.action.edit')}
            </a>,
          );
        }
        if (has('cmdb.ci.delete')) {
          actions.push(
            <DeleteConfirmLink
              key="delete"
              title={t('pages.cmdb.ci.delete.title')}
              description={t('pages.cmdb.ci.delete.description')}
              onConfirm={async () => {
                await deleteCI(r.id);
                message.success(t('common.msg.deleted'));
                // 已删除的行从勾选里去掉（跨页保留勾选时不会自动清理）
                setSelectedIds((ids) => ids.filter((id) => id !== r.id));
                reload();
              }}
            />,
          );
        }
        return actions.length ? actions : t('common.empty');
      },
    },
  ];

  return (
    <PageContainer title={false}>
      <div className={styles.split}>
        <aside className={styles.splitSide}>
          <div className={styles.splitSideTitle}>
            {t('pages.cmdb.ci.models.title')}
          </div>
          <div style={{ padding: '8px 16px 0' }}>
            <Input
              allowClear
              prefix={<SearchOutlined />}
              placeholder={t('pages.cmdb.ci.models.search')}
              value={modelKeyword}
              onChange={(e) => setModelKeyword(e.target.value)}
            />
          </div>
          {loading && models.length === 0 ? (
            <div style={{ padding: 24, textAlign: 'center' }}>
              <Spin />
            </div>
          ) : visibleModels.length === 0 ? (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={t('pages.cmdb.ci.models.empty')}
              style={{ padding: 24 }}
            />
          ) : (
            <Menu
              mode="inline"
              inlineIndent={12}
              className={styles.modelMenu}
              selectedKeys={activeCode ? [activeCode] : []}
              items={menuItems}
              onClick={({ key }) => selectModel(key)}
              style={{
                borderInlineEnd: 0,
                marginTop: 4,
                marginBottom: 6,
                background: 'transparent',
              }}
            />
          )}
        </aside>
        <div className={styles.splitMain}>
          {activeModel && issue && !recycle && (
            <Alert
              type="info"
              showIcon
              closable={{ onClose: () => setIssue(undefined) }}
              title={t('pages.cmdb.ci.issue.tip', {
                issue:
                  issue === 'outdated' && !outdatedDays
                    ? t('pages.cmdb.quality.issue.outdated.unknown')
                    : t(`pages.cmdb.quality.issue.${issue}`, {
                        days: outdatedDays,
                      }),
              })}
              style={{ marginBottom: 16 }}
            />
          )}
          {activeModel && sourceFilter && !recycle && (
            <Alert
              type="warning"
              showIcon
              closable={{ onClose: clearSourceFilter }}
              title={t(
                sourceFilter.stale
                  ? sourceFilter.source
                    ? 'pages.cmdb.ci.sourceFilter.staleOf'
                    : 'pages.cmdb.ci.sourceFilter.stale'
                  : 'pages.cmdb.ci.sourceFilter.of',
                {
                  source:
                    sourceFilter.source === 'manual'
                      ? t('pages.cmdb.detail.source.manual')
                      : sourceFilter.sourceName || sourceFilter.source,
                },
              )}
              style={{ marginBottom: 16 }}
            />
          )}
          {activeModel && (
            <ProTable<CmdbCI>
              columnEmptyText={t('common.empty')}
              cardBordered
              key={`${activeModel.code}-${recycle ? 'bin' : 'live'}-${issue ?? ''}-${sourceFilter?.source ?? ''}-${sourceFilter?.stale ? 's' : ''}`}
              rowKey="id"
              actionRef={actionRef}
              formRef={formRef}
              headerTitle={
                <Space size={8}>
                  {!recycle && has('cmdb.ci.create') && (
                    <CreateButton onClick={() => setCreateOpen(true)}>
                      {t('common.action.create')}
                    </CreateButton>
                  )}
                  {!recycle && has('cmdb.ci.import') && (
                    <Button
                      icon={<UploadOutlined />}
                      onClick={() => setImportOpen(true)}
                    >
                      {t('pages.cmdb.import.action')}
                    </Button>
                  )}
                  {!recycle && has('cmdb.ci.export') && (
                    <Dropdown
                      menu={{
                        items: [
                          { key: 'csv', label: 'CSV' },
                          { key: 'json', label: 'JSON' },
                          { type: 'divider' },
                          {
                            key: 'csv:rel',
                            label: t('pages.cmdb.export.withRelations', {
                              format: 'CSV',
                            }),
                          },
                          {
                            key: 'json:rel',
                            label: t('pages.cmdb.export.withRelations', {
                              format: 'JSON',
                            }),
                          },
                        ],
                        onClick: ({ key }) =>
                          void onExport(
                            key.split(':')[0] as 'csv' | 'json',
                            key.endsWith(':rel'),
                          ),
                      }}
                    >
                      <Button icon={<DownloadOutlined />} loading={exporting}>
                        {t('pages.cmdb.export.action')}
                      </Button>
                    </Dropdown>
                  )}
                  {!recycle && (
                    <SavedViews
                      // 换模型即重建：不带着上一个模型的视图列表
                      key={activeModel.code}
                      modelCode={activeModel.code}
                      getValues={() =>
                        formRef.current?.getFieldsValue?.() ?? {}
                      }
                      onApply={(values) => {
                        formRef.current?.resetFields();
                        formRef.current?.setFieldsValue(values);
                        formRef.current?.submit();
                      }}
                    />
                  )}
                  {(has('cmdb.ci.delete') || has('cmdb.ci.purge')) && (
                    <Button
                      type={recycle ? 'primary' : 'default'}
                      ghost={recycle}
                      icon={<DeleteOutlined />}
                      onClick={() => {
                        setSelectedIds([]);
                        setRecycle((v) => !v);
                      }}
                    >
                      {t(
                        recycle
                          ? 'pages.cmdb.ci.recycle.back'
                          : 'pages.cmdb.ci.recycle.action',
                      )}
                    </Button>
                  )}
                  {recycle && (
                    <Typography.Text type="secondary">
                      {t('pages.cmdb.ci.recycle.tip')}
                    </Typography.Text>
                  )}
                </Space>
              }
              // 列显示 / 顺序按模型记在浏览器本地
              columnsState={{
                // 回收站的列不同（删除时间），单独记
                persistenceKey: `cmdb.ci.columns.${userId}.${activeModel.code}${recycle ? '.bin' : ''}`,
                persistenceType: 'localStorage',
              }}
              search={{ labelWidth: 'auto' }}
              // 筛选条件变化后清空勾选：避免批量操作落到当前已看不见的行上
              onSubmit={() => setSelectedIds([])}
              onReset={() => setSelectedIds([])}
              rowSelection={
                canSelect
                  ? {
                      selectedRowKeys: selectedIds,
                      // 跨页保留勾选（批量接口按 ID 提交，不依赖行数据）
                      preserveSelectedRowKeys: true,
                      onChange: (keys) => setSelectedIds(keys as string[]),
                    }
                  : undefined
              }
              tableAlertOptionRender={() =>
                recycle ? (
                  <Button
                    type="link"
                    size="small"
                    danger
                    onClick={onBatchPurge}
                  >
                    {t('pages.cmdb.ci.recycle.purge')}
                  </Button>
                ) : (
                  <>
                    {has('cmdb.ci.edit') && (
                      <Button
                        type="link"
                        size="small"
                        onClick={() => setBatchEditOpen(true)}
                      >
                        {t('pages.cmdb.ci.batch.edit')}
                      </Button>
                    )}
                    {has('cmdb.ci.delete') && (
                      <Button
                        type="link"
                        size="small"
                        danger
                        onClick={onBatchDelete}
                      >
                        {t('pages.cmdb.ci.batch.delete')}
                      </Button>
                    )}
                    {has('cmdb.ci.transition') && (
                      <Dropdown
                        menu={{
                          items: CMDB_CI_STATUS_ORDER.map((s) => ({
                            key: s,
                            label: statusText(s),
                          })),
                          onClick: ({ key }) =>
                            void onBatchTransition(key as CmdbCIStatus),
                        }}
                      >
                        <Button type="link" size="small">
                          {t('pages.cmdb.ci.batch.transition')}
                        </Button>
                      </Dropdown>
                    )}
                    {has('cmdb.ci.link') && relationOptions.length > 0 && (
                      <Button
                        type="link"
                        size="small"
                        onClick={() => setBatchOpen(true)}
                      >
                        {t('pages.cmdb.ci.batchLink.action')}
                      </Button>
                    )}
                  </>
                )
              }
              scroll={{ x: 'max-content' }}
              columns={columns}
              request={async (params) => {
                const result = await listCIs({
                  page: params.current,
                  pageSize: params.pageSize,
                  modelCode: activeModel.code,
                  deleted: recycle || undefined,
                  issue: recycle ? undefined : issue,
                  source: recycle ? undefined : sourceFilter?.source,
                  stale: recycle ? undefined : sourceFilter?.stale,
                  ...buildFilters(params),
                });
                return toTableResult(result);
              }}
            />
          )}
        </div>
      </div>
      {activeModel && (
        <CIForm
          open={createOpen}
          onOpenChange={(open) => {
            setCreateOpen(open);
            if (!open) setCreatePreset(undefined);
          }}
          model={activeModel}
          fields={fields}
          preset={createPreset}
          onSuccess={reload}
        />
      )}
      {activeModel && (
        <ImportModal
          open={importOpen}
          onClose={() => setImportOpen(false)}
          model={activeModel}
          fields={fields}
          onImported={reload}
        />
      )}
      {/* 批量关联：把选中的资源一次关联到同一个目标（在目标侧调用，方向取反） */}
      {activeModel && (
        <ModalForm<{ relation: string; targetId: string }>
          key={`batch-link-${activeModel.code}`}
          title={t('pages.cmdb.ci.batchLink.title', { n: selectedIds.length })}
          width={520}
          open={batchOpen}
          onOpenChange={setBatchOpen}
          modalProps={{ destroyOnHidden: true }}
          onFinish={async (values) => {
            const rel = splitRelation(values.relation);
            if (!rel) return false;
            const reverse: CmdbDirection =
              rel.relDirection === 'outgoing' ? 'incoming' : 'outgoing';
            const { linked } = await linkCIs(
              values.targetId,
              rel.relType,
              reverse,
              selectedIds,
            );
            message.success(
              t('pages.cmdb.detail.relation.linked', { count: linked }),
            );
            setSelectedIds([]);
            reload();
            return true;
          }}
        >
          <ProFormSelect
            name="relation"
            label={t('pages.cmdb.ci.filter.relation')}
            options={relationOptions.map((o) => ({
              label: o.label,
              value: o.value,
            }))}
            rules={[
              {
                required: true,
                message: t('common.validation.select', {
                  label: t('pages.cmdb.ci.filter.relation'),
                }),
              },
            ]}
          />
          <ProFormDependency name={['relation']}>
            {({ relation }) => {
              const rel = relationOptions.find((o) => o.value === relation);
              return (
                <ProForm.Item
                  name="targetId"
                  label={t('pages.cmdb.ci.filter.relTarget')}
                  rules={[
                    {
                      required: true,
                      message: t('common.validation.select', {
                        label: t('pages.cmdb.ci.filter.relTarget'),
                      }),
                    },
                  ]}
                >
                  <CISelect
                    modelCode={rel?.target}
                    placeholder={t(
                      'pages.cmdb.ci.filter.relTarget.placeholder',
                    )}
                  />
                </ProForm.Item>
              );
            }}
          </ProFormDependency>
        </ModalForm>
      )}
      {/* 批量编辑：只提交填写了的项（负责人 / 环境 / 增删标签） */}
      <ModalForm<{
        owner?: string;
        clearOwner?: boolean;
        env?: string;
        addTags?: string[];
        removeTags?: string[];
      }>
        title={t('pages.cmdb.ci.batch.edit.title', { n: selectedIds.length })}
        width={520}
        open={batchEditOpen}
        onOpenChange={setBatchEditOpen}
        modalProps={{ destroyOnHidden: true }}
        onFinish={async (values) => {
          const addTags = values.addTags ?? [];
          const removeTags = values.removeTags ?? [];
          const env = values.env?.trim();
          // 负责人：勾选「清空」提交空串；否则选了才提交
          const owner = values.clearOwner ? '' : values.owner || undefined;
          if (
            owner === undefined &&
            !env &&
            !addTags.length &&
            !removeTags.length
          ) {
            message.warning(t('pages.cmdb.ci.batch.edit.empty'));
            return false;
          }
          reportBatch(
            await runBatch(
              selectedIds,
              (ids) =>
                batchUpdateCIs({
                  ids,
                  owner,
                  env: env || undefined,
                  addTags: addTags.length ? addTags : undefined,
                  removeTags: removeTags.length ? removeTags : undefined,
                }),
              t('pages.cmdb.ci.batch.notProcessed'),
            ),
          );
          return true;
        }}
      >
        <Typography.Paragraph type="secondary">
          {t('pages.cmdb.ci.batch.edit.tip')}
        </Typography.Paragraph>
        <ProFormDependency name={['clearOwner']}>
          {({ clearOwner }) =>
            !clearOwner && (
              <ProForm.Item
                name="owner"
                label={t('pages.cmdb.ci.column.owner')}
              >
                <OwnerSelect
                  placeholder={t('pages.cmdb.ci.form.owner.placeholder')}
                />
              </ProForm.Item>
            )
          }
        </ProFormDependency>
        <ProFormCheckbox name="clearOwner">
          {t('pages.cmdb.ci.batch.edit.clearOwner')}
        </ProFormCheckbox>
        <EnvFormItem />
        <ProFormSelect
          name="addTags"
          label={t('pages.cmdb.ci.batch.edit.addTags')}
          fieldProps={{
            mode: 'tags',
            open: false,
            tokenSeparators: [',', ' '],
            maxCount: 20,
          }}
        />
        <ProFormSelect
          name="removeTags"
          label={t('pages.cmdb.ci.batch.edit.removeTags')}
          fieldProps={{
            mode: 'tags',
            open: false,
            tokenSeparators: [',', ' '],
            maxCount: 20,
          }}
        />
      </ModalForm>
      {activeModel && editRow && (
        <CIForm
          open={!!editRow}
          onOpenChange={(open) => {
            if (!open) setEditRow(null);
          }}
          model={activeModel}
          fields={fields}
          ci={editRow}
          onSuccess={reload}
        />
      )}
    </PageContainer>
  );
};

export default CIListPage;
