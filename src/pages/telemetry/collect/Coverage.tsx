/**
 * 接入状态：选一个日志数据源和（或）一个链路数据源，列出最近一段时间里各服务有没有日志、有没有链路，
 * 用来发现「只接了日志没接链路」之类的缺口。选择记在地址里（?log=&trace=&range=）。
 */
import { ReloadOutlined } from '@ant-design/icons';
import { useQuery, useSearchParams } from '@umijs/max';
import { Alert, Badge, Button, Card, Empty, Select, Table } from 'antd';
import type React from 'react';
import { useTelemetryDatasourceOptions } from '@/features/telemetry/hooks';
import { listCollectCoverage } from '@/services/telemetry/collect';
import { getTelemetryErrorMessage } from '@/services/telemetry/request';
import type { CollectServiceCoverage } from '@/services/telemetry/typings';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';
import { useTelemetryStyles } from '../style';

/** 回看的时长（小时） */
const RANGES = [1, 6, 24] as const;
const DEFAULT_RANGE = 1;

export const Coverage: React.FC = () => {
  const t = useT();
  const { styles } = useTelemetryStyles();
  const [searchParams, setSearchParams] = useSearchParams();
  const logs = useTelemetryDatasourceOptions(1);
  const traces = useTelemetryDatasourceOptions(2);

  const logId = searchParams.get('log') ?? undefined;
  const traceId = searchParams.get('trace') ?? undefined;
  const rangeParam = Number(searchParams.get('range'));
  const range = RANGES.find((hours) => hours === rangeParam) ?? DEFAULT_RANGE;

  const setParam = (name: string, value?: string) => {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(name, value);
    else next.delete(name);
    setSearchParams(next, { replace: true });
  };

  const enabled = !!logId || !!traceId;
  const { data, error, isError, isFetching, refetch } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['telemetry', 'collect-coverage', logId, traceId, range],
    enabled,
    queryFn: () => {
      // 时间范围在请求时取当下：缓存键里只放时长，重新加载就是最新的一段
      const toMs = Date.now();
      return listCollectCoverage({
        logDatasourceId: logId,
        traceDatasourceId: traceId,
        fromMs: toMs - range * 3_600_000,
        toMs,
      });
    },
  });
  // 换条件后新结果还没回来、或请求失败时，继续显示上一次的结果
  const result = useLastDefined(data);
  const services = enabled ? (result?.services ?? []) : [];
  const noLogs = services.filter((service) => !service.hasLogs).length;
  const noTraces = services.filter((service) => !service.hasTraces).length;

  const mark = (has?: boolean) => (
    <Badge
      status={has ? 'success' : 'default'}
      text={t(
        has
          ? 'pages.telemetry.collect.coverage.has'
          : 'pages.telemetry.collect.coverage.none',
      )}
    />
  );
  const hasFilters = [
    { text: t('pages.telemetry.collect.coverage.has'), value: true },
    { text: t('pages.telemetry.collect.coverage.none'), value: false },
  ];

  return (
    <Card
      variant="outlined"
      title={t('pages.telemetry.collect.coverage.title')}
      style={{ marginTop: 16 }}
    >
      <div className={styles.toolbar}>
        <Select
          style={{ width: 240 }}
          allowClear
          showSearch={{ optionFilterProp: 'label' }}
          loading={!logs.loaded}
          value={logId}
          placeholder={t('pages.telemetry.collect.coverage.logDatasource')}
          options={logs.options}
          onChange={(value?: string) => setParam('log', value)}
        />
        <Select
          style={{ width: 240 }}
          allowClear
          showSearch={{ optionFilterProp: 'label' }}
          loading={!traces.loaded}
          value={traceId}
          placeholder={t('pages.telemetry.collect.coverage.traceDatasource')}
          options={traces.options}
          onChange={(value?: string) => setParam('trace', value)}
        />
        <Select
          style={{ width: 140 }}
          value={range}
          options={RANGES.map((hours) => ({
            value: hours,
            label: t('pages.telemetry.collect.coverage.range', { hours }),
          }))}
          onChange={(value: number) =>
            setParam(
              'range',
              value === DEFAULT_RANGE ? undefined : String(value),
            )
          }
        />
        <Button
          icon={<ReloadOutlined />}
          disabled={!enabled}
          loading={isFetching}
          onClick={() => void refetch()}
        >
          {t('pages.telemetry.collect.coverage.refresh')}
        </Button>
      </div>
      {!enabled ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={t('pages.telemetry.collect.coverage.pick')}
        />
      ) : (
        <>
          {isError && (
            <Alert
              type="error"
              showIcon
              style={{ marginBottom: 12 }}
              title={getTelemetryErrorMessage(error)}
            />
          )}
          {result?.truncated && (
            <Alert
              type="warning"
              showIcon
              style={{ marginBottom: 12 }}
              title={t('pages.telemetry.collect.coverage.truncated')}
            />
          )}
          <div className={styles.hint} style={{ marginBottom: 8 }}>
            {t('pages.telemetry.collect.coverage.summary', {
              total: services.length,
              noLogs,
              noTraces,
            })}
          </div>
          <Table<CollectServiceCoverage>
            size="small"
            rowKey="name"
            loading={isFetching}
            dataSource={services}
            pagination={{ pageSize: 20, hideOnSinglePage: true }}
            columns={[
              {
                title: t('pages.telemetry.collect.coverage.service'),
                dataIndex: 'name',
              },
              {
                title: t('pages.telemetry.collect.coverage.logs'),
                dataIndex: 'hasLogs',
                width: 160,
                filters: hasFilters,
                onFilter: (value, record) =>
                  (record.hasLogs ?? false) === value,
                render: (_, record) => mark(record.hasLogs),
              },
              {
                title: t('pages.telemetry.collect.coverage.traces'),
                dataIndex: 'hasTraces',
                width: 160,
                filters: hasFilters,
                onFilter: (value, record) =>
                  (record.hasTraces ?? false) === value,
                render: (_, record) => mark(record.hasTraces),
              },
            ]}
          />
        </>
      )}
    </Card>
  );
};
