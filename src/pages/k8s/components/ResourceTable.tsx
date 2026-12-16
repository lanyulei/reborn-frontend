/**
 * 通用资源列表：列定义来自接口（k8scontract.ListResponse.columns），按列类型渲染。
 * - 走缓存的资源：服务端分页、关键字、状态筛选、排序与准确总数；订阅变更通知后自动刷新当前页。
 * - 其余资源（含 CRD）：只支持标签筛选，用 continue 游标「加载更多」，需手动刷新。
 */
import { ReloadOutlined, SearchOutlined } from '@ant-design/icons';
import type { ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { Alert, Button, Flex, Input, Select, Tag, Tooltip, theme } from 'antd';
import { createStyles } from 'antd-style';
import type React from 'react';
import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AgeText, renderCell, StateBadge } from '@/features/k8s/cells';
import { gvrKey, STATE_META, STATE_ORDER } from '@/features/k8s/meta';
import { columnTitle } from '@/features/k8s/serverText';
import { getK8sErrorMessage } from '@/services/k8s/request';
import { listResources } from '@/services/k8s/resource';
import type {
  GVR,
  ListCapabilities,
  ListColumn,
  ListQuery,
  ListRow,
} from '@/services/k8s/typings';
import { useT } from '@/utils/i18n';
import { usePageVisible } from '@/utils/usePageVisible';
import { keepStream } from './stream';

/** 行里已单独成列的键：接口若也返回这些列则跳过，避免重复 */
const BUILTIN_KEYS = new Set(['name', 'namespace', 'age', 'createTime']);
const DEFAULT_PAGE_SIZE = 20;
/** 变更通知触发的刷新至少间隔这么久 */
const WATCH_REFRESH_MS = 1500;
/** 变更接连不断（活跃集群）时刷新间隔逐步放宽到这个上限；安静这么久之后恢复最短间隔 */
const WATCH_REFRESH_MAX_MS = 10_000;
/** 连续这么多轮刷新之后仍有变更才开始放宽：零星的几次变化保持最短间隔 */
const WATCH_BUSY_ROUNDS = 3;

/** 内容没变就沿用原来的引用：自动刷新拿到相同数据时不触发整表重渲染 */
const keepIfSame = <T,>(prev: T, next: T): T =>
  JSON.stringify(prev) === JSON.stringify(next) ? prev : next;

// 直接作为页签内容（flushToolbar）时工具栏容器的纵向内边距收紧：上 0、下 16px（与事件页签一致）
const useStyles = createStyles(() => ({
  tabToolbar: {
    '.ant-pro-table-list-toolbar-container': {
      paddingBlock: '0 16px',
    },
  },
}));

/**
 * 紧凑模式的搜索框。缺省是带搜索按钮的样式；plain（页签布局）时与事件页签的搜索框一致：
 * 普通输入框 + 右侧搜索图标，回车或清空时搜索，live 时输入即搜（防抖）。
 */
const FilterInput: React.FC<{
  plain?: boolean;
  live?: boolean;
  placeholder: string;
  maxLength: number;
  onSearch: (value: string) => void;
}> = ({ plain, live, placeholder, maxLength, onSearch }) => {
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const search = useRef(onSearch);
  search.current = onSearch;
  useEffect(() => () => clearTimeout(timer.current), []);

  if (!plain) {
    return (
      <Input.Search
        allowClear
        style={{ width: 220 }}
        placeholder={placeholder}
        maxLength={maxLength}
        onSearch={(value) => onSearch(value.trim())}
      />
    );
  }
  const run = (value: string, delay: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => search.current(value.trim()), delay);
  };
  return (
    <Input
      allowClear
      style={{ width: 260 }}
      placeholder={placeholder}
      maxLength={maxLength}
      suffix={<SearchOutlined />}
      onChange={(event) => {
        const { value } = event.target;
        // 清空立即生效；其余按需防抖
        if (value === '') run('', 0);
        else if (live) run(value, 400);
      }}
      onPressEnter={(event) => run(event.currentTarget.value, 0)}
    />
  );
};

export interface ResourceTableHandle {
  reload: () => void;
}

export interface ExtraColumn {
  key: string;
  title: string;
  width?: number;
  render: (row: ListRow) => React.ReactNode;
  /** 列表每次加载成功后调用（含自动刷新 / 行操作后的刷新）：附加列自己的数据随列表一起刷新 */
  onLoaded?: () => void;
}

export interface ResourceTableProps {
  clusterId: string;
  gvr: GVR;
  /** 命名空间；空 = 全部命名空间（集群级资源恒为空） */
  namespace?: string;
  /** 是否命名空间级资源：全部命名空间时显示命名空间列 */
  namespaced?: boolean;
  /** 固定的筛选条件（如某节点上的 Pod、某工作负载下的 Pod） */
  fixed?: Pick<ListQuery, 'node' | 'owner' | 'labelSelector'>;
  /** 表头左侧的内容（新建按钮等） */
  toolbar?: React.ReactNode;
  /** 点击名称 */
  onOpen?: (row: ListRow) => void;
  /** 操作列 */
  rowActions?: (row: ListRow) => React.ReactNode[];
  /** 嵌在抽屉里：小号表格、无卡片边框 */
  compact?: boolean;
  /**
   * 详情页签里的布局（需同时 compact）：筛选在表头左侧，右侧是刷新 / 密度 / 列设置，
   * 常规行高、每页 10 条——与事件页签一致。
   */
  tabLayout?: boolean;
  /**
   * 表格直接作为页签内容时收紧工具栏的纵向内边距（上 0、下 16px，与事件页签一致）；
   * 表格只是页签或页面里的一个小节时不要开。
   */
  flushToolbar?: boolean;
  /** 接口返回的列之后追加的列（数据由调用方另行提供，如命名空间的配额用量） */
  extraColumns?: ExtraColumn[];
  /** 标签列最多占几行：给出后标签全部列出，放不下的以省略号收尾并悬停显示全部；缺省沿用「前几个 + N」 */
  labelRows?: number;
  /** 批量操作：给出后表格可勾选，勾选后在表格上方显示这些操作（返回空数组则不可勾选） */
  /** 没有任何对象（且没有筛选条件）时的空状态内容，如带「新建」按钮的引导 */
  emptyHint?: React.ReactNode;
  batchActions?: (rows: ListRow[], clear: () => void) => React.ReactNode[];
  tableRef?: React.Ref<ResourceTableHandle>;
}

export const ResourceTable: React.FC<ResourceTableProps> = ({
  clusterId,
  gvr,
  namespace = '',
  namespaced = true,
  fixed,
  toolbar,
  onOpen,
  rowActions,
  compact,
  tabLayout,
  flushToolbar,
  extraColumns,
  labelRows,
  batchActions,
  emptyHint,
  tableRef,
}) => {
  const t = useT();
  const { styles } = useStyles();
  const { token } = theme.useToken();
  const [rows, setRows] = useState<ListRow[]>([]);
  const [columns, setColumns] = useState<ListColumn[]>([]);
  const [caps, setCaps] = useState<ListCapabilities>();
  const [total, setTotal] = useState(0);
  const [next, setNext] = useState('');
  const [partial, setPartial] = useState<string[]>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(tabLayout ? 10 : DEFAULT_PAGE_SIZE);
  const [keyword, setKeyword] = useState('');
  const [state, setState] = useState<string>();
  const [labelSelector, setLabelSelector] = useState('');
  const [sort, setSort] = useState<{ by: string; desc: boolean }>();
  const [showWide, setShowWide] = useState(false);
  const [selected, setSelected] = useState<ListRow[]>([]);
  const clearSelected = useCallback(() => setSelected([]), []);
  const batchNodes = batchActions?.(selected, clearSelected) ?? [];
  /** 请求序号：只采纳最后一次请求的结果 */
  const seq = useRef(0);
  const extraColumnsRef = useRef(extraColumns);
  extraColumnsRef.current = extraColumns;

  const resource = gvrKey(gvr);
  const fixedKey = JSON.stringify(fixed ?? {});

  const query = useMemo<ListQuery>(
    () => ({
      ...gvr,
      namespace: namespaced ? namespace : '',
      keyword: keyword || undefined,
      state,
      sortBy: sort?.by,
      sortDesc: sort?.desc,
      ...(JSON.parse(fixedKey) as ResourceTableProps['fixed']),
      // 固定的标签选择器与用户输入的取并（K8s 语法以逗号表示「且」）
      labelSelector:
        [
          (JSON.parse(fixedKey) as { labelSelector?: string }).labelSelector,
          labelSelector,
        ]
          .filter(Boolean)
          .join(',') || undefined,
    }),
    [
      resource,
      namespace,
      namespaced,
      keyword,
      state,
      sort,
      fixedKey,
      labelSelector,
    ],
  );

  const load = useCallback(
    async (opts: { silent?: boolean; more?: string } = {}) => {
      const id = ++seq.current;
      if (!opts.silent) setLoading(true);
      try {
        const res = await listResources(
          clusterId,
          { ...query, page, pageSize, continue: opts.more },
          { silent: true },
        );
        if (id !== seq.current) return;
        const list = res.rows ?? [];
        // 当前页已越界（别人删除 / 缩容，或自己删掉末页最后一行）：退回末页重新取，
        // 不显示「空表 + 非零总数」
        if (
          !opts.more &&
          res.capabilities?.total &&
          page > 1 &&
          list.length === 0 &&
          res.total > 0
        ) {
          setPage(Math.max(1, Math.ceil(res.total / pageSize)));
          return;
        }
        setRows((prev) =>
          opts.more ? [...prev, ...list] : keepIfSame(prev, list),
        );
        setColumns((prev) => keepIfSame(prev, res.columns ?? []));
        setCaps((prev) => keepIfSame(prev, res.capabilities));
        setTotal(res.total);
        setNext(res.continue ?? '');
        setPartial((prev) => keepIfSame(prev, res.partialNamespaces));
        setError(undefined);
        for (const extra of extraColumnsRef.current ?? []) extra.onLoaded?.();
      } catch (err) {
        if (id !== seq.current) return;
        // 自动刷新失败时保留已有数据，只更新错误提示
        setError(getK8sErrorMessage(err));
        if (!opts.silent && !opts.more) setRows([]);
      } finally {
        if (id === seq.current) setLoading(false);
      }
    },
    [clusterId, query, page, pageSize],
  );

  useEffect(() => {
    void load();
  }, [load]);

  const loadRef = useRef(load);
  loadRef.current = load;
  useImperativeHandle(
    tableRef,
    () => ({ reload: () => void loadRef.current() }),
    [],
  );

  // 走缓存的资源：订阅变更通知，收到后静默刷新当前页（节流）
  const watchable = caps?.watch === true;
  // 订阅因不可重试的错误（无权限、并发流超限等）停止后的标记；点击提示可重新订阅
  const [watchStopped, setWatchStopped] = useState(false);
  const [watchTick, setWatchTick] = useState(0);
  // 页面不可见时关闭订阅（不占用连接），恢复可见后重新订阅并刷新一次
  const pageVisible = usePageVisible();
  const wasHidden = useRef(false);
  useEffect(() => {
    if (!watchable) return;
    if (!pageVisible) {
      wasHidden.current = true;
      return;
    }
    if (wasHidden.current) {
      wasHidden.current = false;
      void loadRef.current({ silent: true });
    }
    setWatchStopped(false);
    let timer: ReturnType<typeof setTimeout> | undefined;
    let last = 0;
    // 连续「刚刷新完又来变更」的轮数：超过 WATCH_BUSY_ROUNDS 后间隔逐轮翻倍，直到上限
    let busy = 0;
    const refresh = () => {
      timer = undefined;
      last = Date.now();
      // 页面不可见时不刷新；恢复可见后下一条通知再刷
      if (document.visibilityState === 'visible') {
        void loadRef.current({ silent: true });
      }
    };
    const stop = keepStream({
      clusterId,
      path: '/watch',
      body: () => ({ ...gvr, namespace: namespaced ? namespace : '' }),
      onEvent: (event) => {
        if (event.event !== 'change' || timer) return;
        const idle = Date.now() - last;
        // 变更间隔不超过当前刷新间隔两倍才算持续繁忙；零星变更（每隔几秒一次）保持最短间隔
        const current = Math.min(
          WATCH_REFRESH_MS * 2 ** Math.max(0, busy - WATCH_BUSY_ROUNDS),
          WATCH_REFRESH_MAX_MS,
        );
        busy = idle < current * 2 ? busy + 1 : 0;
        const interval = Math.min(
          WATCH_REFRESH_MS * 2 ** Math.max(0, busy - WATCH_BUSY_ROUNDS),
          WATCH_REFRESH_MAX_MS,
        );
        timer = setTimeout(refresh, Math.max(0, interval - idle));
      },
      onState: (state) => {
        if (state === 'failed') setWatchStopped(true);
      },
    });
    return () => {
      stop();
      if (timer) clearTimeout(timer);
    };
  }, [
    watchable,
    clusterId,
    resource,
    namespace,
    namespaced,
    pageVisible,
    watchTick,
  ]);

  const empty = t('common.empty');
  const showNamespace = namespaced && !namespace;
  const sortable = caps?.sort === true;
  const hasWide = columns.some((column) => (column.priority ?? 0) > 0);

  // 列定义只关心「有没有行带状态」，不随每次刷新的行数据重算
  const rowsHaveState = useMemo(() => rows.some((row) => row.state), [rows]);
  const tableColumns = useMemo(() => {
    const sortOrder = (key: string) =>
      sort?.by === key ? (sort.desc ? 'descend' : 'ascend') : null;
    // 查询表单字段（与集群 / 系统管理等页一致）；抽屉内嵌的小表格仍用工具栏筛选
    const searchFields: ProColumns<ListRow>[] = compact
      ? []
      : [
          ...(caps?.keyword
            ? ([
                {
                  title: t('common.column.keyword'),
                  dataIndex: 'keyword',
                  hideInTable: true,
                  hideInSetting: true,
                  fieldProps: {
                    placeholder: t('pages.k8s.table.keyword'),
                    maxLength: 253,
                  },
                },
              ] as ProColumns<ListRow>[])
            : []),
          ...(caps?.filters?.includes('state')
            ? ([
                {
                  title: t('common.column.status'),
                  dataIndex: 'state',
                  hideInTable: true,
                  hideInSetting: true,
                  valueType: 'select',
                  fieldProps: {
                    allowClear: true,
                    options: STATE_ORDER.map((value) => ({
                      value,
                      label: t(STATE_META[value].textId),
                    })),
                  },
                },
              ] as ProColumns<ListRow>[])
            : []),
          {
            title: t('pages.k8s.table.labelSelector.label'),
            dataIndex: 'labelSelector',
            hideInTable: true,
            hideInSetting: true,
            fieldProps: {
              placeholder: t('pages.k8s.table.labelSelector'),
              maxLength: 1024,
            },
          },
        ];
    const list: ProColumns<ListRow>[] = [
      ...searchFields,
      {
        title: t('pages.k8s.column.name'),
        key: 'name',
        dataIndex: 'name',
        fixed: 'left',
        sorter: sortable,
        sortOrder: sortOrder('name'),
        render: (_, row) =>
          onOpen ? <a onClick={() => onOpen(row)}>{row.name}</a> : row.name,
      },
    ];
    if (showNamespace) {
      list.push({
        title: t('pages.k8s.column.namespace'),
        key: 'namespace',
        dataIndex: 'namespace',
        sorter: sortable,
        sortOrder: sortOrder('namespace'),
      });
    }
    const hasStateColumn = columns.some((column) => column.type === 'state');
    if (!hasStateColumn && rowsHaveState) {
      list.push({
        title: t('common.column.status'),
        key: '__state',
        render: (_, row) => <StateBadge state={row.state || undefined} />,
      });
    }
    for (const column of columns) {
      if (BUILTIN_KEYS.has(column.key)) continue;
      // 次要列：整页表格由列设置控制显隐（见 columnsState）；抽屉内嵌仍用「更多列」开关
      // 页签布局下次要列交给列设置（默认隐藏）
      if ((column.priority ?? 0) > 0 && compact && !tabLayout && !showWide)
        continue;
      list.push({
        title: columnTitle(column.key, column.title),
        key: column.key,
        sorter: sortable && column.sortable === true,
        sortOrder: sortOrder(column.key),
        render: (_, row) =>
          renderCell(column, row.cells?.[column.key], empty, labelRows),
      });
    }
    for (const extra of extraColumns ?? []) {
      list.push({
        title: extra.title,
        key: extra.key,
        width: extra.width,
        render: (_, row) => extra.render(row),
      });
    }
    list.push({
      title: t('pages.k8s.column.age'),
      key: 'createTime',
      width: 90,
      sorter: sortable,
      sortOrder: sortOrder('createTime'),
      render: (_, row) => <AgeText value={row.createTime} />,
    });
    if (rowActions) {
      list.push({
        title: t('common.column.action'),
        key: '__action',
        fixed: 'right',
        render: (_, row) => (
          <Flex gap={12} wrap={false}>
            {rowActions(row)}
          </Flex>
        ),
      });
    }
    return list;
  }, [
    columns,
    rowsHaveState,
    sort,
    sortable,
    showNamespace,
    showWide,
    onOpen,
    rowActions,
    extraColumns,
    labelRows,
    caps,
    compact,
    tabLayout,
    t,
    empty,
  ]);

  const resetPage = () => setPage(1);

  // 紧凑模式的筛选控件：放在表头左侧（与页签布局、整页的工具栏位置一致）
  const filters = [
    compact && caps?.keyword && (
      <FilterInput
        key="keyword"
        plain={tabLayout}
        // 页签布局：输入即搜（与事件页签一致）
        live
        placeholder={t('pages.k8s.table.keyword')}
        maxLength={253}
        onSearch={(value) => {
          setKeyword(value);
          resetPage();
        }}
      />
    ),
    compact && caps?.filters?.includes('state') && (
      <Select
        key="state"
        allowClear
        style={{ width: 130 }}
        placeholder={t('common.column.status')}
        value={state}
        onChange={(value) => {
          setState(value);
          resetPage();
        }}
        options={STATE_ORDER.map((value) => ({
          value,
          label: t(STATE_META[value].textId),
        }))}
      />
    ),
    compact && (
      <FilterInput
        key="label"
        plain={tabLayout}
        placeholder={t('pages.k8s.table.labelSelector')}
        maxLength={1024}
        onSearch={(value) => {
          setLabelSelector(value);
          resetPage();
        }}
      />
    ),
  ];

  return (
    <>
      {error && (
        <Alert
          type="error"
          showIcon
          style={{ marginBottom: 16 }}
          title={error}
          action={
            <Button size="small" onClick={() => void load()}>
              {t('pages.k8s.table.retry')}
            </Button>
          }
        />
      )}
      {partial && partial.length > 0 && (
        <Alert
          type="info"
          showIcon
          style={{ marginBottom: 16 }}
          title={t('pages.k8s.table.partial', {
            namespaces: partial.join('、'),
          })}
        />
      )}
      {/* 不走缓存的资源：直接说明能力限制，用户不用悬停猜图标 */}
      {caps && !caps.cached && (
        <Alert
          type="info"
          showIcon
          style={{ marginBottom: 16 }}
          title={t('pages.k8s.table.uncached.tooltip')}
        />
      )}
      <ProTable<ListRow>
        columnEmptyText={t('common.empty')}
        cardBordered={!compact}
        ghost={compact}
        className={flushToolbar ? styles.tabToolbar : undefined}
        size={compact && !tabLayout ? 'small' : undefined}
        rowKey="uid"
        rowSelection={
          batchNodes.length > 0
            ? {
                selectedRowKeys: selected.map((row) => row.uid),
                onChange: (_, rows) => setSelected(rows.filter(Boolean)),
              }
            : undefined
        }
        tableAlertOptionRender={() => (
          <Flex gap={16} align="center">
            {batchNodes}
            <a onClick={clearSelected}>
              {t('pages.k8s.action.clearSelection')}
            </a>
          </Flex>
        )}
        search={compact ? false : { labelWidth: 'auto' }}
        options={
          compact && !tabLayout
            ? false
            : {
                // 数据不走 request：传回调接管内置刷新按钮，图标样式与集群等页一致
                reload: () => void load(),
                density: true,
                setting: true,
              }
        }
        loading={loading}
        locale={
          emptyHint && !loading && !keyword && !state && !labelSelector
            ? { emptyText: emptyHint }
            : undefined
        }
        dataSource={rows}
        columns={tableColumns}
        // 次要列默认收进列设置（勾选即显示、按资源持久化、重置回到默认）；用户的选择优先于默认值
        columnsState={
          compact && !tabLayout
            ? undefined
            : {
                persistenceKey: `k8s-columns-${tabLayout ? 'tab-' : ''}${resource}`,
                persistenceType: 'localStorage',
                defaultValue: Object.fromEntries(
                  columns
                    .filter((column) => (column.priority ?? 0) > 0)
                    .map((column) => [column.key, { show: false }]),
                ),
              }
        }
        scroll={{ x: 'max-content' }}
        // headerTitle 容器（list-toolbar-title）自身无间距：包一层统一行内 8px 间距；
        // 筛选控件与提示一律放左侧（紧凑模式的筛选控件只在 compact 下有内容）
        headerTitle={
          (toolbar || tabLayout || compact) && (
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                // 工具栏标题容器带 500 字重 / 16px：非整页布局下恢复筛选控件的默认字体
                ...(tabLayout || compact
                  ? { fontSize: token.fontSize, fontWeight: 400 }
                  : undefined),
              }}
            >
              {toolbar}
              {filters}
              {compact && !tabLayout && hasWide && (
                <Button key="wide" onClick={() => setShowWide((v) => !v)}>
                  {t(
                    showWide
                      ? 'pages.k8s.table.lessColumns'
                      : 'pages.k8s.table.moreColumns',
                  )}
                </Button>
              )}
              {watchable && watchStopped && (
                <Tooltip title={t('pages.k8s.table.watchStopped.tip')}>
                  <Tag
                    color="warning"
                    style={{ cursor: 'pointer', marginInlineEnd: 0 }}
                    onClick={() => setWatchTick((n) => n + 1)}
                  >
                    {t('pages.k8s.table.watchStopped')}
                  </Tag>
                </Tooltip>
              )}
            </span>
          )
        }
        // 数据自行管理（不走 request）：查询表单提交 / 重置时回填筛选条件
        onSubmit={(values) => {
          const v = values as {
            keyword?: string;
            state?: string;
            labelSelector?: string;
          };
          setKeyword(v.keyword?.trim() ?? '');
          setState(v.state);
          setLabelSelector(v.labelSelector?.trim() ?? '');
          resetPage();
        }}
        onReset={() => {
          setKeyword('');
          setState(undefined);
          setLabelSelector('');
          resetPage();
        }}
        toolBarRender={() => [
          // 紧凑（抽屉）模式没有内置工具条：右侧只留刷新，与整页表格三件套的位置一致
          compact && !tabLayout && (
            <Tooltip key="reload" title={t('pages.k8s.table.reload')}>
              <Button icon={<ReloadOutlined />} onClick={() => void load()} />
            </Tooltip>
          ),
        ]}
        pagination={
          caps?.total
            ? {
                current: page,
                pageSize,
                total,
                showSizeChanger: true,
                pageSizeOptions: tabLayout
                  ? [10, 20, 50, 100]
                  : [20, 50, 100, 200],
              }
            : false
        }
        onChange={(pagination, _filters, sorter) => {
          const single = Array.isArray(sorter) ? sorter[0] : sorter;
          const by = single?.order ? String(single.columnKey ?? '') : '';
          const nextSort = by
            ? { by, desc: single.order === 'descend' }
            : undefined;
          if (nextSort?.by !== sort?.by || nextSort?.desc !== sort?.desc) {
            setSort(nextSort);
            setPage(1);
          } else {
            setPage(pagination.current ?? 1);
          }
          setPageSize(pagination.pageSize ?? DEFAULT_PAGE_SIZE);
        }}
      />
      {!caps?.total && next && (
        <Flex justify="center" style={{ marginTop: 12 }}>
          <Button loading={loading} onClick={() => void load({ more: next })}>
            {t('pages.k8s.table.loadMore')}
          </Button>
        </Flex>
      )}
    </>
  );
};
