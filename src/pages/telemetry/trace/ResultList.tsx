/**
 * 检索结果：起始时间、入口服务与操作、总耗时（附相对最长耗时的比例条）、span 数、错误数、涉及的服务。
 * 可按时间 / 耗时排序（只对当前这批结果排序，不重新查询）；点一行打开详情。
 */
import { Link } from '@umijs/max';
import { Table, Tag, Tooltip } from 'antd';
import type React from 'react';
import { useMemo } from 'react';
import type {
  SearchTracesResult,
  TraceSummary,
} from '@/services/telemetry/typings';
import { useT } from '@/utils/i18n';
import {
  durationNsOf,
  formatDuration,
  formatNsTime,
  parseNs,
} from './lib/nano';
import { useTraceStyles } from './style';

/** 服务标签最多直接显示几个，其余折叠成 +N */
const MAX_SERVICE_TAGS = 3;

interface Row extends TraceSummary {
  duration: number;
  start: bigint;
}

const compareBigInt = (a: bigint, b: bigint) => (a < b ? -1 : a > b ? 1 : 0);

export const ResultList: React.FC<{
  result?: SearchTracesResult;
  loading: boolean;
  limit: number;
  /** 某条链路详情页的地址（相对路径） */
  traceHref: (traceId: string) => string;
  onOpen: (traceId: string) => void;
}> = ({ result, loading, limit, traceHref, onOpen }) => {
  const t = useT();
  const { styles } = useTraceStyles();
  const rows = useMemo<Row[]>(
    () =>
      (result?.traces ?? []).map((trace) => ({
        ...trace,
        duration: durationNsOf(trace.durationNs),
        start: parseNs(trace.startNs) ?? 0n,
      })),
    [result],
  );
  const longest = useMemo(
    () => rows.reduce((max, row) => Math.max(max, row.duration), 0),
    [rows],
  );
  const unknown = t('pages.telemetry.trace.unknownService');

  return (
    <>
      {result && (
        <div className={styles.resultMeta}>
          <span>
            {t('pages.telemetry.trace.result.count', {
              n: rows.length,
              ms: result.tookMs ?? 0,
            })}
          </span>
          {rows.length + (result.dropped ?? 0) >= limit && (
            <span>{t('pages.telemetry.trace.result.limited', { limit })}</span>
          )}
          {(result.dropped ?? 0) > 0 && (
            <span>
              {t('pages.telemetry.trace.result.dropped', { n: result.dropped })}
            </span>
          )}
        </div>
      )}
      <Table<Row>
        size="small"
        rowKey="traceId"
        loading={loading}
        dataSource={rows}
        pagination={{ pageSize: 50, hideOnSinglePage: true }}
        scroll={{ x: 'max-content' }}
        rowClassName={() => styles.clickableRow}
        onRow={(row) => ({ onClick: () => onOpen(row.traceId) })}
        locale={{ emptyText: t('pages.telemetry.trace.result.empty') }}
        columns={[
          {
            title: t('pages.telemetry.trace.column.start'),
            key: 'start',
            width: 200,
            sorter: (a, b) => compareBigInt(a.start, b.start),
            render: (_, row) => formatNsTime(row.startNs) || t('common.empty'),
          },
          {
            title: t('pages.telemetry.trace.column.root'),
            key: 'root',
            render: (_, row) => (
              <Link
                className={styles.rootName}
                to={traceHref(row.traceId)}
                title={`${row.rootService || unknown} · ${row.rootOperation ?? ''}`}
                // 行本身也可点：链接自己处理跳转（支持在新标签页打开），不再冒泡触发一次
                onClick={(event) => event.stopPropagation()}
              >
                {row.rootService || unknown}
                <span className={styles.rootOperation}>
                  {row.rootOperation ? ` · ${row.rootOperation}` : ''}
                </span>
              </Link>
            ),
          },
          {
            title: t('pages.telemetry.trace.column.duration'),
            key: 'duration',
            width: 240,
            sorter: (a, b) => a.duration - b.duration,
            render: (_, row) => (
              <div className={styles.durationCell}>
                <span>{formatDuration(row.duration)}</span>
                <div className={styles.durationTrack}>
                  <div
                    className={styles.durationBar}
                    style={{
                      width: `${longest > 0 ? (row.duration / longest) * 100 : 0}%`,
                    }}
                  />
                </div>
              </div>
            ),
          },
          {
            title: t('pages.telemetry.trace.column.spans'),
            dataIndex: 'spanCount',
            width: 90,
            align: 'right',
            render: (_, row) => row.spanCount ?? 0,
          },
          {
            title: t('pages.telemetry.trace.column.errors'),
            dataIndex: 'errorCount',
            width: 90,
            align: 'right',
            render: (_, row) =>
              (row.errorCount ?? 0) > 0 ? (
                <span className={styles.errorText}>{row.errorCount}</span>
              ) : (
                0
              ),
          },
          {
            title: t('pages.telemetry.trace.column.services'),
            key: 'services',
            render: (_, row) => {
              const services = row.services ?? [];
              const rest = services.slice(MAX_SERVICE_TAGS);
              return (
                <>
                  {services.slice(0, MAX_SERVICE_TAGS).map((service) => (
                    <Tag key={service.name ?? ''}>
                      {service.name || unknown}
                      {service.spanCount ? ` (${service.spanCount})` : ''}
                    </Tag>
                  ))}
                  {rest.length > 0 && (
                    <Tooltip
                      title={rest
                        .map(
                          (service) =>
                            `${service.name || unknown} (${service.spanCount ?? 0})`,
                        )
                        .join(t('pages.telemetry.separator'))}
                    >
                      <Tag>+{rest.length}</Tag>
                    </Tooltip>
                  )}
                </>
              );
            },
          },
        ]}
      />
    </>
  );
};
