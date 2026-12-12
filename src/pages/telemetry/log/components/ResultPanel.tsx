/**
 * 结果区：工具条（行数、耗时、视图切换、展示列）+ 列表。列表按时间倒序、滚动触底自动加载下一页；
 * 实时追踪时改为按时间正序、新行追加在末尾并自动滚到底。行数多时用窗口化列表，只渲染视口附近的行。
 */
import { PauseOutlined, PlayCircleOutlined } from '@ant-design/icons';
import { Button, Empty, Segmented, Select, Space, Spin, Tag } from 'antd';
import { createStyles } from 'antd-style';
import type React from 'react';
import { useCallback, useMemo, useState } from 'react';
import { STD_FIELD_META } from '@/features/telemetry/meta';
import { getTelemetryErrorMessage } from '@/services/telemetry/request';
import type { LogRow, TelemetryStdField } from '@/services/telemetry/typings';
import { formatNumber } from '@/utils/format';
import { useT } from '@/utils/i18n';
import type { LogSearchState } from '../hooks/useLogSearch';
import type { TailPhase } from '../hooks/useLogTail';
import type { FieldItem } from '../lib/fields';
import { type LogViewMode, MAX_COLUMNS } from '../lib/queryState';
import { LogRowItem } from './LogRowItem';
import { LogErrorState } from './ResultState';
import type { RowDetailActions } from './RowDetail';
import { ROW_HEIGHT, useRowStyles } from './rowStyle';
import { VirtualList } from './VirtualList';

const useStyles = createStyles(({ token, css }) => ({
  toolbar: css`
    display: flex;
    flex-wrap: wrap;
    gap: ${token.marginXS}px ${token.margin}px;
    align-items: center;
    justify-content: space-between;
    padding: ${token.paddingXS}px ${token.paddingSM}px;
    border-bottom: ${token.lineWidth}px solid ${token.colorSplit};
  `,
  summary: css`
    display: flex;
    flex-wrap: wrap;
    gap: ${token.marginXS}px;
    align-items: center;
    color: ${token.colorTextSecondary};
  `,
  columns: css`
    width: 260px;
  `,
  head: css`
    display: flex;
    gap: ${token.marginSM}px;
    align-items: center;
    padding: ${token.paddingXXS}px ${token.paddingSM}px ${token.paddingXXS}px 0;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
    background: ${token.colorFillQuaternary};
    border-bottom: ${token.lineWidth}px solid ${token.colorSplit};
  `,
  /** 表头里与行首的色条、展开箭头等宽的占位 */
  headPad: css`
    flex: none;
    width: ${3 + token.marginSM + token.fontSizeSM - 2}px;
  `,
  headTime: css`
    flex: none;
    width: 23ch;
    font-family: ${token.fontFamilyCode};
  `,
  list: css`
    height: calc(100vh - 340px);
    min-height: 420px;
  `,
  center: css`
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 320px;
  `,
  footer: css`
    display: flex;
    gap: ${token.marginXS}px;
    align-items: center;
    justify-content: center;
    padding: ${token.paddingSM}px;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
  footerWarn: css`
    color: ${token.colorWarning};
  `,
  footerError: css`
    color: ${token.colorError};
  `,
}));

export interface TailView {
  phase: Exclude<TailPhase, 'off'>;
  /** 因只保留最近若干行而丢弃的行数 */
  trimmed: number;
  error?: unknown;
  /** 最长持续多久（分钟） */
  maxMinutes: number;
  onPause: () => void;
  onResume: () => void;
}

export interface ResultPanelProps
  extends Omit<RowDetailActions, 'showMessage'> {
  /** 换了一次查询：回到顶部、收起全部展开的行 */
  resetKey: string | number;
  rows: readonly LogRow[];
  view: LogViewMode;
  columns: readonly string[];
  /** 可选作展示列的字段 */
  columnOptions: readonly FieldItem[];
  keyword?: string;
  search: Pick<
    LogSearchState,
    | 'loading'
    | 'loaded'
    | 'error'
    | 'moreError'
    | 'hasMore'
    | 'loadingMore'
    | 'loadMore'
    | 'dropped'
    | 'truncated'
    | 'tookMs'
  >;
  /** 数据源一次检索最多可取的行数 */
  maxRows?: number;
  /** 实时追踪中（给出时列表显示追踪到的行） */
  tail?: TailView;
  syntaxHint?: React.ReactNode;
  onRetry: () => void;
  onViewChange: (view: LogViewMode) => void;
  onColumnsChange: (columns: string[]) => void;
}

const rowKey = (row: LogRow) => row.id;

export const ResultPanel: React.FC<ResultPanelProps> = ({
  resetKey,
  rows,
  view,
  columns,
  columnOptions,
  keyword,
  search,
  maxRows,
  tail,
  syntaxHint,
  onRetry,
  onViewChange,
  onColumnsChange,
  filterable,
  contextable,
  traceLinked,
  onFilter,
  onContext,
}) => {
  const { styles, cx } = useStyles();
  const { styles: rowStyles } = useRowStyles();
  const t = useT();

  const [expanded, setExpanded] = useState<ReadonlySet<string>>(new Set());
  const [seenKey, setSeenKey] = useState(resetKey);
  if (seenKey !== resetKey) {
    setSeenKey(resetKey);
    setExpanded(new Set());
  }
  const toggle = useCallback((id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }, []);

  const options = useMemo(
    () =>
      columnOptions.map((item) => ({
        value: item.key,
        label: item.std
          ? t('pages.telemetry.nameWithDetail', {
              name: t(STD_FIELD_META[item.key as TelemetryStdField].textId),
              detail: item.key,
            })
          : item.key,
      })),
    [columnOptions, t],
  );

  const { hasMore, loadingMore, moreError, loadMore } = search;
  // 滚动触底：翻页失败后不自动重试，等用户点「重试」
  const onReachEnd = useCallback(() => {
    if (!tail && hasMore && !moreError) loadMore();
  }, [tail, hasMore, moreError, loadMore]);

  const renderItem = useCallback(
    (row: LogRow) => (
      <LogRowItem
        row={row}
        expanded={expanded.has(row.id)}
        view={view}
        columns={columns}
        keyword={keyword}
        filterable={filterable}
        contextable={contextable}
        traceLinked={traceLinked}
        onToggle={toggle}
        onFilter={onFilter}
        onContext={onContext}
      />
    ),
    [
      expanded,
      view,
      columns,
      keyword,
      filterable,
      contextable,
      traceLinked,
      toggle,
      onFilter,
      onContext,
    ],
  );

  const count = formatNumber(rows.length);
  const tailError = tail?.error
    ? getTelemetryErrorMessage(tail.error)
    : undefined;

  const footer = tail ? (
    <div
      className={cx(
        styles.footer,
        tail.phase === 'failed' && styles.footerError,
        tail.phase === 'expired' && styles.footerWarn,
      )}
    >
      {tail.phase === 'running' && <Spin size="small" />}
      {t(`pages.telemetry.log.tail.phase.${tail.phase}`, {
        minutes: tail.maxMinutes,
      })}
      {tailError &&
        t('pages.telemetry.log.tail.errorDetail', { detail: tailError })}
    </div>
  ) : (
    <div
      className={cx(
        styles.footer,
        moreError !== undefined && styles.footerError,
        !hasMore &&
          maxRows !== undefined &&
          rows.length >= maxRows &&
          styles.footerWarn,
      )}
    >
      {loadingMore ? (
        <>
          <Spin size="small" />
          {t('pages.telemetry.log.result.loadingMore')}
        </>
      ) : moreError !== undefined ? (
        <>
          {getTelemetryErrorMessage(moreError)}
          <Button size="small" onClick={loadMore}>
            {t('common.action.retry')}
          </Button>
        </>
      ) : hasMore ? (
        <Button size="small" onClick={loadMore}>
          {t('pages.telemetry.log.result.loadMore')}
        </Button>
      ) : maxRows !== undefined && rows.length >= maxRows ? (
        t('pages.telemetry.log.result.capped', { count })
      ) : (
        t('pages.telemetry.log.result.end', { count })
      )}
    </div>
  );

  let content: React.ReactNode;
  if (!tail && search.error !== undefined) {
    content = (
      <LogErrorState
        error={search.error}
        syntaxHint={syntaxHint}
        onRetry={onRetry}
      />
    );
  } else if (!tail && search.loading) {
    content = (
      <div className={styles.center}>
        <Spin />
      </div>
    );
  } else if (!tail && !search.loaded) {
    // 请求被取消后停在这里
    content = (
      <div className={styles.center}>
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={t('pages.telemetry.log.result.idle')}
        />
      </div>
    );
  } else if (rows.length === 0 && !tail) {
    content = (
      <div className={styles.center}>
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={t('pages.telemetry.log.result.empty')}
        />
      </div>
    );
  } else {
    content = (
      <>
        {view === 'list' && (
          <div className={styles.head}>
            <span className={styles.headPad} />
            <span className={styles.headTime}>
              {t('enum.telemetry.stdField.time')}
            </span>
            <span className={rowStyles.level}>
              {t('enum.telemetry.stdField.level')}
            </span>
            {columns.map((column) => (
              <span key={column} className={rowStyles.cell} title={column}>
                {column}
              </span>
            ))}
            <span>{t('enum.telemetry.stdField.message')}</span>
          </div>
        )}
        <VirtualList
          key={`${resetKey}:${tail ? 'tail' : 'search'}`}
          className={styles.list}
          items={rows}
          getKey={rowKey}
          estimateHeight={ROW_HEIGHT}
          renderItem={renderItem}
          followEnd={tail?.phase === 'running'}
          onReachEnd={onReachEnd}
          footer={footer}
        />
      </>
    );
  }

  return (
    <>
      <div className={styles.toolbar}>
        <div className={styles.summary}>
          {tail ? (
            <>
              <Tag color={tail.phase === 'running' ? 'processing' : 'default'}>
                {t('pages.telemetry.log.tail.title')}
              </Tag>
              <span>{t('pages.telemetry.log.tail.count', { count })}</span>
              {tail.trimmed > 0 && (
                <span>
                  {t('pages.telemetry.log.tail.trimmed', {
                    count: formatNumber(tail.trimmed),
                  })}
                </span>
              )}
              {tail.phase === 'running' && (
                <Button
                  size="small"
                  icon={<PauseOutlined />}
                  onClick={tail.onPause}
                >
                  {t('pages.telemetry.log.tail.pause')}
                </Button>
              )}
              {tail.phase === 'paused' && (
                <Button
                  size="small"
                  icon={<PlayCircleOutlined />}
                  onClick={tail.onResume}
                >
                  {t('pages.telemetry.log.tail.resume')}
                </Button>
              )}
            </>
          ) : (
            search.loaded && (
              <>
                <span>{t('pages.telemetry.log.result.count', { count })}</span>
                {search.tookMs !== undefined && (
                  <span>
                    {t('pages.telemetry.log.result.took', {
                      ms: search.tookMs,
                    })}
                  </span>
                )}
                {search.dropped > 0 && (
                  <Tag
                    color="warning"
                    title={t('pages.telemetry.log.result.dropped.hint')}
                  >
                    {t('pages.telemetry.log.result.dropped', {
                      count: search.dropped,
                    })}
                  </Tag>
                )}
                {search.truncated && (
                  <span>{t('pages.telemetry.log.result.truncated')}</span>
                )}
              </>
            )
          )}
        </div>
        <Space wrap>
          {view === 'list' && (
            <Select<string[]>
              mode="multiple"
              className={styles.columns}
              value={[...columns]}
              options={options}
              maxCount={MAX_COLUMNS}
              maxTagCount="responsive"
              allowClear
              showSearch={{ optionFilterProp: 'label' }}
              placeholder={t('pages.telemetry.log.result.columns')}
              onChange={onColumnsChange}
            />
          )}
          <Segmented<LogViewMode>
            value={view}
            options={[
              { value: 'list', label: t('pages.telemetry.log.view.list') },
              { value: 'raw', label: t('pages.telemetry.log.view.raw') },
            ]}
            onChange={onViewChange}
          />
        </Space>
      </div>
      {content}
    </>
  );
};
