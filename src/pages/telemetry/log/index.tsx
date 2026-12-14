/**
 * 日志检索（/telemetry/log）：选数据源与时间范围，用过滤构造器或原生查询检索日志；结果按时间倒序、游标翻页，
 * 配直方图、字段侧栏、上下文、实时追踪、保存的查询、导出。全部查询条件都在地址栏里，复制地址即可复现。
 * 其它页面带 ctx.* 跳转进来时先按关联规则换成数据源与过滤条件再检索。
 *
 * 本文件只做编排：状态与取数在 ./hooks，纯逻辑在 ./lib，界面在 ./components。
 */
import { PageContainer } from '@ant-design/pro-components';
import { useModel, useSearchParams } from '@umijs/max';
import { App, Card, Spin } from 'antd';
import type React from 'react';
import { useCallback, useMemo, useState } from 'react';
import {
  useTelemetryDatasourceOptions,
  useTelemetryStatus,
} from '@/features/telemetry/hooks';
import { SIGNAL_LOG } from '@/features/telemetry/meta';
import { useTelemetryEntry } from '@/features/telemetry/TelemetryLink';
import { TelemetryUnavailable } from '@/features/telemetry/Unavailable';
import { useUnmaskToggle } from '@/features/telemetry/useUnmaskToggle';
import { utf8Bytes } from '@/features/telemetry/util';
import { usePermissions } from '@/services/system/permissions';
import type { LogRow, SavedQuery } from '@/services/telemetry/typings';
import { useT } from '@/utils/i18n';
import { usePageVisible } from '@/utils/usePageVisible';
import { ContextDrawer } from './components/ContextDrawer';
import { ExportButton } from './components/ExportButton';
import { FieldSidebar } from './components/FieldSidebar';
import { Histogram } from './components/Histogram';
import { LinkNoticeBar } from './components/LinkNoticeBar';
import { NativeSyntaxHint, QueryBar } from './components/QueryBar';
import { ResultPanel } from './components/ResultPanel';
import { LogBlockState } from './components/ResultState';
import { SavedQueries } from './components/SavedQueries';
import { useLinkResolve } from './hooks/useLinkResolve';
import { useLogFields } from './hooks/useLogFields';
import { useLogHistogram } from './hooks/useLogHistogram';
import { readLastDatasource, useLogQueryState } from './hooks/useLogQueryState';
import { useLogSearch } from './hooks/useLogSearch';
import { useLogTail } from './hooks/useLogTail';
import { useSavedQueries } from './hooks/useSavedQueries';
import { buildFieldItems, fieldItemsFromRows } from './lib/fields';
import {
  applyValueFilter,
  FILTER_LIMITS,
  sanitizeFilters,
} from './lib/filters';
import {
  fromSavedPayload,
  MAX_COLUMNS,
  toSavedPayload,
} from './lib/queryState';
import { resolveLogQuery } from './lib/request';
import { splitHours } from './lib/timeRange';
import { useLogPageStyles } from './style';

/** 设置取不到时的缺省值（与后端设置的缺省值一致） */
const FALLBACK_TAIL_MINUTES = 30;
const FALLBACK_EXPORT_ROWS = 50000;
const FALLBACK_PAGE_SIZE = 100;

const LogSearch: React.FC = () => {
  const t = useT();
  const { styles } = useLogPageStyles();
  const { message } = App.useApp();
  const has = usePermissions();
  const { initialState } = useModel('@@initialState');
  const isAdmin = initialState?.currentUser?.isAdmin === true;
  const traceLinked = useTelemetryEntry('trace');
  const visible = usePageVisible();

  const { status, available, loaded: statusLoaded } = useTelemetryStatus();
  const datasources = useTelemetryDatasourceOptions(SIGNAL_LOG, available);
  const [searchParams] = useSearchParams();
  const controller = useLogQueryState();
  const { committed, draft, runAt, commit, rerun, setView } = controller;
  const link = useLinkResolve(searchParams, commit, available);

  // 地址里没有指定数据源时：上次用的那个（还在的话），否则第一个
  const [lastDatasource] = useState(readLastDatasource);
  const fallbackId =
    lastDatasource && datasources.byId.has(lastDatasource)
      ? lastDatasource
      : datasources.items[0]?.id;
  const canNative = has('telemetry.log.native');
  const resolved = useMemo(
    () =>
      resolveLogQuery(committed, {
        byId: datasources.byId,
        fallbackId,
        canNative,
        defaultRangeMinutes: status.defaultRangeMinutes,
        nowMs: runAt,
      }),
    [
      committed,
      datasources.byId,
      fallbackId,
      canNative,
      status.defaultRangeMinutes,
      runAt,
    ],
  );
  const { datasource, base } = resolved;
  const caps = datasource?.capabilities;
  const limits = datasource?.limits;
  const builder = resolved.mode === 'builder';

  const {
    canUnmask,
    on: unmaskOn,
    unmask,
    toggle: changeUnmask,
  } = useUnmaskToggle('telemetry.log.unmask', {
    title: t('pages.telemetry.log.unmask.confirm.title'),
    content: t('pages.telemetry.log.unmask.confirm.description'),
    okText: t('pages.telemetry.log.unmask.confirm.ok'),
  });
  const [tailOn, setTailOn] = useState(false);
  const [tailPaused, setTailPaused] = useState(false);
  const [contextRow, setContextRow] = useState<LogRow>();

  // 数据源选项取回、跳转参数换算完之后才开始检索
  const ready = datasources.loaded && !link.resolving;
  const canTail = caps?.tail === true && !!base;
  // 换到不能追踪的数据源 / 条件时把开关关掉：换回来不该悄悄接着追
  if (tailOn && ready && !canTail) setTailOn(false);
  const tailing = tailOn && canTail;

  const search = useLogSearch(base, {
    unmask,
    runAt,
    enabled: ready && !tailing,
  });
  const tailBase = useMemo(() => {
    if (!base) return undefined;
    const { fromMs: _from, toMs: _to, ...rest } = base;
    return rest;
  }, [base]);
  const tail = useLogTail({
    on: tailing,
    paused: tailPaused,
    visible,
    base: tailBase,
    unmask,
    limit: limits?.pageSize ?? FALLBACK_PAGE_SIZE,
    maxMinutes: status.tailMaxMinutes ?? FALLBACK_TAIL_MINUTES,
    maxRangeHours: limits?.maxRangeHours,
  });
  // 直方图、字段列表等辅助请求等列表的首页回来再发：数据源与并发配额先让给列表
  const auxReady = ready && (tailing || search.loaded);
  const histogram = useLogHistogram(base, {
    runAt,
    enabled: auxReady && caps?.histogram === true && !tailing,
  });
  // 字段列表、取值补全只按数据源与时间范围统计
  const rangeBase = useMemo(
    () =>
      base
        ? {
            datasourceId: base.datasourceId,
            fromMs: base.fromMs,
            toMs: base.toMs,
          }
        : undefined,
    [base],
  );
  const fields = useLogFields(rangeBase, auxReady && caps?.fields === true);
  const saved = useSavedQueries(available);

  const rows = tailing ? tail.rows : search.rows;
  const fieldItems = useMemo(() => {
    const listed = buildFieldItems(datasource?.mappedFields, fields.fields);
    if (caps?.fields === true) return listed;
    // 数据源不提供字段列表：用已加载的行里出现过的字段补上
    const known = new Set(listed.map((item) => item.key));
    return [
      ...listed,
      ...fieldItemsFromRows(rows).filter((item) => !known.has(item.key)),
    ];
  }, [datasource?.mappedFields, fields.fields, caps?.fields, rows]);

  const onFilter = useCallback(
    (field: string, value: string, action: 'include' | 'exclude') => {
      if (utf8Bytes(value) > FILTER_LIMITS.valueBytes) {
        message.warning(t('pages.telemetry.log.filter.valueTooLong'));
        return;
      }
      const { filters, result } = applyValueFilter(
        sanitizeFilters(draft.filters),
        field,
        value,
        action,
      );
      if (result === 'limit') {
        message.warning(t('pages.telemetry.log.filter.limit'));
        return;
      }
      if (result === 'exists') {
        message.info(t('pages.telemetry.log.filter.exists'));
        return;
      }
      commit({ filters, mode: 'builder' });
    },
    [draft.filters, commit, message, t],
  );

  const setColumns = useCallback(
    (columns: string[]) => setView({ columns: columns.slice(0, MAX_COLUMNS) }),
    [setView],
  );
  const toggleColumn = useCallback(
    (key: string) => {
      const current = committed.columns;
      if (current.includes(key)) {
        setColumns(current.filter((column) => column !== key));
      } else if (current.length >= MAX_COLUMNS) {
        message.warning(
          t('pages.telemetry.log.result.columns.limit', { max: MAX_COLUMNS }),
        );
      } else {
        setColumns([...current, key]);
      }
    },
    [committed.columns, setColumns, message, t],
  );

  /** 当前生效的查询（数据源、范围、模式都按生效的写）：分享与保存用 */
  const effective = {
    ...committed,
    datasourceId: datasource?.id,
    range: resolved.range,
    mode: resolved.mode,
  };

  const share = () => {
    navigator.clipboard.writeText(controller.shareUrl(effective)).then(
      () => message.success(t('pages.telemetry.log.share.copied')),
      () => message.error(t('pages.telemetry.log.copyFailed')),
    );
  };

  const applySaved = (item: SavedQuery) => {
    const wanted = item.spec.datasourceId;
    const usable = wanted && datasources.byId.has(wanted);
    if (wanted && !usable) {
      message.warning(t('pages.telemetry.log.saved.datasourceMissing'));
    }
    commit({
      ...fromSavedPayload(item.spec.query),
      datasourceId: usable ? wanted : datasource?.id,
    });
  };

  const changeTail = (on: boolean) => {
    setTailPaused(false);
    setTailOn(on);
    // 关掉追踪：按已提交的条件重新检索一次（没提交的草稿不跟着提交）
    if (!on) rerun();
  };

  if (statusLoaded && !available) {
    return (
      <PageContainer title={false}>
        <Card variant="outlined">
          <TelemetryUnavailable />
        </Card>
      </PageContainer>
    );
  }

  const noDatasource = datasources.loaded && datasources.items.length === 0;
  const maxRange = limits?.maxRangeHours
    ? splitHours(limits.maxRangeHours)
    : undefined;

  return (
    <PageContainer title={false}>
      <div className={styles.stack}>
        <LinkNoticeBar notice={link.notice} onClose={link.dismiss} />
        {!ready ? (
          <Card variant="outlined">
            <Spin />
          </Card>
        ) : noDatasource ? (
          <Card variant="outlined">
            <LogBlockState reason="noDatasource" />
          </Card>
        ) : (
          <>
            <Card variant="outlined">
              <QueryBar
                controller={controller}
                resolved={resolved}
                datasources={datasources}
                defaultRangeMinutes={status.defaultRangeMinutes}
                fieldItems={fieldItems}
                suggestBase={
                  caps?.fieldValues === true && auxReady ? rangeBase : undefined
                }
                loading={!tailing && search.fetching}
                onCancel={search.cancel}
                tail={
                  caps?.tail === true
                    ? { on: tailOn, onChange: changeTail }
                    : undefined
                }
                unmask={
                  canUnmask
                    ? { on: unmaskOn, onChange: changeUnmask }
                    : undefined
                }
                onShare={share}
                extra={
                  <>
                    <SavedQueries
                      saved={saved}
                      canSave={has('telemetry.log.save')}
                      isAdmin={isAdmin}
                      savable={!!datasource}
                      onApply={applySaved}
                      onSave={(name, shared) =>
                        saved.save({
                          name,
                          shared,
                          datasourceId: datasource?.id,
                          query: toSavedPayload(effective),
                        })
                      }
                    />
                    {has('telemetry.log.export') && (
                      <ExportButton
                        base={base}
                        unmask={unmask}
                        datasourceName={datasource?.name ?? ''}
                        maxRows={Math.min(
                          status.exportMaxRows ?? FALLBACK_EXPORT_ROWS,
                          limits?.maxRows ?? Number.MAX_SAFE_INTEGER,
                        )}
                      />
                    )}
                  </>
                }
              />
            </Card>
            {histogram.model && !tailing && (
              <Card variant="outlined" size="small">
                <Histogram
                  model={histogram.model}
                  stale={histogram.stale}
                  onSelectRange={(fromMs, toMs) =>
                    commit({ range: { kind: 'absolute', fromMs, toMs } })
                  }
                />
              </Card>
            )}
            <div className={styles.body}>
              {caps?.fields === true && base && (
                <FieldSidebar
                  items={fieldItems}
                  loading={fields.loading}
                  base={base}
                  unmask={unmask}
                  valuesSupported={caps.fieldValues === true}
                  filterable={builder}
                  columns={committed.columns}
                  onToggleColumn={toggleColumn}
                  onFilter={onFilter}
                />
              )}
              <Card
                className={styles.main}
                variant="outlined"
                styles={{ body: { padding: 0 } }}
              >
                {resolved.datasourceMissing ? (
                  <LogBlockState reason="datasourceMissing" />
                ) : resolved.rangeTooLarge ? (
                  <LogBlockState
                    reason="rangeTooLarge"
                    rangeLimit={
                      maxRange
                        ? t(`pages.telemetry.log.range.unit.${maxRange.unit}`, {
                            count: maxRange.value,
                          })
                        : ''
                    }
                  />
                ) : (
                  <ResultPanel
                    resetKey={runAt}
                    rows={rows}
                    view={committed.view}
                    columns={committed.columns}
                    columnOptions={fieldItems}
                    keyword={builder ? committed.keyword : undefined}
                    search={search}
                    maxRows={limits?.maxRows}
                    tail={
                      tailing && tail.phase !== 'off'
                        ? {
                            phase: tail.phase,
                            trimmed: tail.trimmed,
                            error: tail.error,
                            maxMinutes:
                              status.tailMaxMinutes ?? FALLBACK_TAIL_MINUTES,
                            onPause: () => setTailPaused(true),
                            onResume: () => setTailPaused(false),
                          }
                        : undefined
                    }
                    syntaxHint={
                      builder ? undefined : (
                        <NativeSyntaxHint kind={datasource?.kind} />
                      )
                    }
                    filterable={builder}
                    contextable={caps?.context === true}
                    traceLinked={traceLinked}
                    onRetry={() => commit()}
                    onViewChange={(view) => setView({ view })}
                    onColumnsChange={setColumns}
                    onFilter={onFilter}
                    onContext={setContextRow}
                  />
                )}
              </Card>
            </div>
          </>
        )}
      </div>
      <ContextDrawer
        datasourceId={datasource?.id}
        anchor={contextRow}
        unmask={unmask}
        onClose={() => setContextRow(undefined)}
      />
    </PageContainer>
  );
};

export default LogSearch;
