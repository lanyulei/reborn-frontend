/**
 * 检索视图：查询栏 + 结果区。条件来自地址栏；结果区按情况呈现：数据源还没定、没有可用数据源、
 * Jaeger 需要先选服务、查询失败（各类错误）、结果列表。
 */
import { Link, useAccess } from '@umijs/max';
import { Alert, Button, Card, Result, Spin } from 'antd';
import type React from 'react';
import type { TelemetryDatasourceOptionsState } from '@/features/telemetry/hooks';
import type { TelemetryLinkParams } from '@/features/telemetry/link';
import { safeExternalUrl } from '@/features/telemetry/util';
import { useT } from '@/utils/i18n';
import {
  requiresService,
  type TraceDatasourceState,
  useTraceSearch,
} from './hooks';
import { encodeTraceQuery, type TraceQueryState } from './lib/urlState';
import { QueryBar } from './QueryBar';
import { QueryError, QueryNotice } from './QueryError';
import { ResultList } from './ResultList';

export const SearchView: React.FC<{
  state: TraceQueryState;
  link: TelemetryLinkParams;
  datasource: TraceDatasourceState;
  datasources: TelemetryDatasourceOptionsState;
  defaultRangeMinutes: number;
  /** 检索视图显示过（直接打开某条链路时，在回到列表之前不发检索请求） */
  active: boolean;
  onWrite: (next: TraceQueryState, options?: { push?: boolean }) => void;
}> = ({
  state,
  link,
  datasource,
  datasources,
  defaultRangeMinutes,
  active,
  onWrite,
}) => {
  const t = useT();
  const access = useAccess() as Record<string, unknown>;
  const current =
    datasource.status === 'ready' ? datasource.datasource : undefined;
  // 生效的条件：数据源取已确定的那个；跳转带来的 ctx.service 作为服务条件的初值
  const effective: TraceQueryState = {
    ...state,
    datasourceId: current?.id,
    service: state.service ?? link.ctx.service,
    traceId: undefined,
  };
  const needService = requiresService(current) && !effective.service;
  const search = useTraceSearch({
    datasource: current,
    state: effective,
    defaultRangeMinutes,
    enabled: active && !needService,
  });

  const effectiveKey = encodeTraceQuery(effective).toString();
  const urlKey = encodeTraceQuery({ ...state, traceId: undefined }).toString();
  const submit = (next: TraceQueryState) => {
    const nextKey = encodeTraceQuery(next).toString();
    // 条件没变：重新查一次（快捷时间范围会取到最新的一段）；变了就写进地址栏，由新的条件触发查询
    if (nextKey === effectiveKey && !state.traceId) search.refetch();
    // 自动选中的数据源、跳转带来的服务这时还不在地址栏里：一并写进去，复制地址才能还原这次检索
    if (nextKey !== urlKey || state.traceId) onWrite(next);
  };
  const openTrace = (traceId: string) =>
    onWrite({ ...effective, traceId }, { push: true });
  const traceHref = (traceId: string) =>
    `?${encodeTraceQuery({ ...effective, traceId }).toString()}`;

  let result: React.ReactNode;
  if (datasource.status === 'loading') {
    result = <Spin style={{ display: 'block', padding: 48 }} />;
  } else if (datasource.status === 'none') {
    result = (
      <Result
        status="info"
        title={t('pages.telemetry.trace.state.noDatasource.title')}
        subTitle={t('pages.telemetry.trace.state.noDatasource.desc')}
        extra={
          access.canTelemetryDatasource ? (
            <Link to="/telemetry/datasource">
              <Button>
                {t('pages.telemetry.trace.state.noDatasource.manage')}
              </Button>
            </Link>
          ) : undefined
        }
      />
    );
  } else if (datasource.status === 'external') {
    const url = safeExternalUrl(datasource.url);
    result = (
      <Result
        status="info"
        title={t('pages.telemetry.trace.state.external.title')}
        subTitle={t(
          url
            ? 'pages.telemetry.trace.state.external.searchDesc'
            : 'pages.telemetry.trace.state.external.unsafe',
        )}
        extra={
          url ? (
            <Button
              type="primary"
              href={url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('pages.telemetry.trace.state.external.open')}
            </Button>
          ) : undefined
        }
      />
    );
  } else if (!current) {
    result = (
      <Result
        status="info"
        title={t('pages.telemetry.trace.state.invalidDatasource.title')}
        subTitle={t('pages.telemetry.trace.state.choose.searchDesc')}
      />
    );
  } else if (needService) {
    result = <QueryNotice kind="needService" scope="search" />;
  } else if (search.error !== undefined && !search.fetching) {
    result = (
      <QueryError
        error={search.error}
        scope="search"
        jaegerWithoutService={requiresService(current) && !effective.service}
        onRetry={search.refetch}
      />
    );
  } else {
    result = (
      <>
        {current.healthStatus === 2 && (
          <Alert
            type="warning"
            showIcon
            style={{ marginBottom: 12 }}
            title={t('pages.telemetry.trace.state.unhealthy')}
          />
        )}
        <ResultList
          result={search.data}
          loading={search.fetching}
          limit={effective.limit}
          traceHref={traceHref}
          onOpen={openTrace}
        />
      </>
    );
  }

  return (
    <>
      <QueryBar
        value={effective}
        datasources={datasources}
        defaultRangeMinutes={defaultRangeMinutes}
        active={active}
        searching={search.fetching}
        onSubmit={submit}
        onOpenTrace={openTrace}
      />
      <Card variant="outlined" style={{ marginTop: 16 }}>
        {result}
      </Card>
    </>
  );
};
