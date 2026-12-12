/**
 * 链路检索页（/telemetry/trace）。两个视图共用一个地址：
 * - 检索：查询栏 + 结果列表，全部条件在地址栏里；
 * - 详情：地址带 traceId 时显示这条链路的瀑布图（可直接分享），返回后检索结果还在。
 * 其它模块带着 traceId / ctx.* 跳进来时由 useTraceDatasource 决定用哪个数据源。
 * 文案在 locales/<语言>/telemetryTrace.ts。
 */
import { PageContainer } from '@ant-design/pro-components';
import { Card, Result, Spin } from 'antd';
import type React from 'react';
import { useState } from 'react';
import {
  useTelemetryDatasourceOptions,
  useTelemetryStatus,
} from '@/features/telemetry/hooks';
import { SIGNAL_TRACE } from '@/features/telemetry/meta';
import { FALLBACK_RANGE_MINUTES } from '@/features/telemetry/util';
import { useT } from '@/utils/i18n';
import { TraceDetail } from './detail/TraceDetail';
import { useTraceDatasource, useTraceUrl } from './hooks';
import { SearchView } from './SearchView';

const TraceSearch: React.FC = () => {
  const t = useT();
  const { status, available, loaded } = useTelemetryStatus();
  const datasources = useTelemetryDatasourceOptions(SIGNAL_TRACE, available);
  const { state, link, write } = useTraceUrl();
  const datasource = useTraceDatasource(state, link, datasources, available);
  // 直接打开某条链路时先不发检索请求；回到列表后才开始，之后再进详情也保留着结果
  const [listActive, setListActive] = useState(!state.traceId);
  if (!state.traceId && !listActive) setListActive(true);

  let content: React.ReactNode;
  if (!loaded) {
    content = (
      <Card variant="outlined">
        <Spin style={{ display: 'block', padding: 48 }} />
      </Card>
    );
  } else if (!available) {
    content = (
      <Card variant="outlined">
        <Result
          status="warning"
          title={t('pages.telemetry.trace.state.unavailable.title')}
          subTitle={t('pages.telemetry.trace.state.unavailable.desc')}
        />
      </Card>
    );
  } else {
    content = (
      <>
        {state.traceId && (
          <TraceDetail
            traceId={state.traceId}
            datasource={datasource}
            datasources={datasources}
            onBack={() =>
              write(
                {
                  ...state,
                  // 按跳转上下文解析出来的数据源带回列表，不让列表悄悄换成别的数据源
                  datasourceId:
                    state.datasourceId ??
                    (datasource.status === 'ready'
                      ? datasource.datasource.id
                      : undefined),
                  traceId: undefined,
                },
                { push: true },
              )
            }
            onPickDatasource={(id) => write({ ...state, datasourceId: id })}
          />
        )}
        <div hidden={!!state.traceId}>
          <SearchView
            state={state}
            link={link}
            datasource={datasource}
            datasources={datasources}
            defaultRangeMinutes={
              status.defaultRangeMinutes || FALLBACK_RANGE_MINUTES
            }
            active={listActive}
            onWrite={write}
          />
        </div>
      </>
    );
  }
  return <PageContainer title={false}>{content}</PageContainer>;
};

export default TraceSearch;
