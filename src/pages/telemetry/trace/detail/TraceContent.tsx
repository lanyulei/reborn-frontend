/**
 * 一条链路的内容：概要（TraceID、起始时间、总耗时、span / 服务 / 错误数）、被隐藏与截断的提示、
 * 瀑布图，以及右侧的 span 详情与各服务耗时占比。数据源已经确定后才渲染这里。
 */
import { Alert, Card, Segmented, Spin, Typography } from 'antd';
import type React from 'react';
import { useState } from 'react';
import { useUnmaskToggle } from '@/features/telemetry/useUnmaskToggle';
import type { TraceSpan } from '@/services/telemetry/typings';
import { useT } from '@/utils/i18n';
import { useTraceDetail } from '../hooks';
import { formatDuration, formatNsTime } from '../lib/nano';
import { QueryError, QueryNotice } from '../QueryError';
import { useServiceColor } from './palette';
import { ServiceBreakdown } from './ServiceBreakdown';
import { SpanPanel } from './SpanPanel';
import { useDetailStyles } from './style';
import { useTraceView } from './useTraceView';
import { Waterfall } from './Waterfall';
import { WaterfallToolbar } from './WaterfallToolbar';

type SideTab = 'span' | 'services';

const Loaded: React.FC<{
  traceId: string;
  spans: readonly TraceSpan[];
  hiddenSpans: number;
  truncated: boolean;
  unmask?: { on: boolean; onChange: (on: boolean) => void };
}> = ({ traceId, spans, hiddenSpans, truncated, unmask }) => {
  const t = useT();
  const { styles } = useDetailStyles();
  const view = useTraceView(spans);
  const { model } = view;
  const colorOf = useServiceColor(model.services);
  const [tab, setTab] = useState<SideTab>('services');
  const selectedNode =
    view.selected === undefined ? undefined : model.nodes[view.selected];
  const select = (index: number) => {
    view.select(index);
    setTab('span');
  };

  const summary: [string, React.ReactNode][] = [
    [
      t('pages.telemetry.trace.summary.start'),
      model.startNs > 0n
        ? formatNsTime(String(model.startNs))
        : t('common.empty'),
    ],
    [
      t('pages.telemetry.trace.summary.duration'),
      formatDuration(model.duration),
    ],
    [t('pages.telemetry.trace.summary.spans'), model.nodes.length],
    [t('pages.telemetry.trace.summary.services'), model.services.length],
    [
      t('pages.telemetry.trace.summary.errors'),
      model.errorCount > 0 ? (
        <span key="errors" className={styles.errorText}>
          {model.errorCount}
        </span>
      ) : (
        0
      ),
    ],
  ];

  return (
    <>
      <Card variant="outlined">
        <Typography.Text className={styles.mono} copyable>
          {traceId}
        </Typography.Text>
        <div className={styles.summary}>
          {summary.map(([label, value]) => (
            <div key={label} className={styles.summaryItem}>
              <span className={styles.summaryLabel}>{label}</span>
              <span className={styles.summaryValue}>{value}</span>
            </div>
          ))}
        </div>
        {hiddenSpans > 0 && (
          <Alert
            className={styles.notice}
            type="info"
            showIcon
            title={t('pages.telemetry.trace.notice.hidden', { n: hiddenSpans })}
          />
        )}
        {unmask?.on && (
          <Alert
            className={styles.notice}
            type="warning"
            showIcon
            title={t('pages.telemetry.trace.unmask.active')}
          />
        )}
        {truncated && (
          <Alert
            className={styles.notice}
            type="warning"
            showIcon
            title={t('pages.telemetry.trace.notice.truncated', {
              n: model.nodes.length,
            })}
          />
        )}
      </Card>
      <div className={styles.detailBody}>
        <Card variant="outlined" className={styles.detailMain}>
          <WaterfallToolbar
            view={view}
            unmask={unmask}
            // 搜索定位会选中目标 span：右侧切到它的详情
            onJump={(delta) => {
              view.jump(delta);
              setTab('span');
            }}
          />
          <Waterfall
            model={model}
            rows={view.rows}
            collapsed={view.collapsed}
            selected={view.selected}
            matchSet={view.matchSet}
            currentMatch={view.currentMatch}
            focus={view.focus}
            colorOf={colorOf}
            onSelect={select}
            onToggle={view.toggle}
          />
        </Card>
        <Card variant="outlined" className={styles.detailSide}>
          <Segmented<SideTab>
            block
            value={tab}
            options={[
              {
                value: 'services',
                label: t('pages.telemetry.trace.side.services'),
              },
              { value: 'span', label: t('pages.telemetry.trace.side.span') },
            ]}
            onChange={setTab}
          />
          <div className={styles.sideScroll} style={{ marginTop: 12 }}>
            {tab === 'services' ? (
              <ServiceBreakdown model={model} colorOf={colorOf} />
            ) : selectedNode ? (
              <SpanPanel model={model} node={selectedNode} traceId={traceId} />
            ) : (
              <div className={styles.hint}>
                {t('pages.telemetry.trace.side.pickSpan')}
              </div>
            )}
          </div>
        </Card>
      </div>
    </>
  );
};

export const TraceContent: React.FC<{
  datasourceId: string;
  traceId: string;
}> = ({ datasourceId, traceId }) => {
  const t = useT();
  const {
    canUnmask,
    on: unmaskOn,
    unmask,
    toggle: changeUnmask,
  } = useUnmaskToggle('telemetry.trace.unmask', {
    title: t('pages.telemetry.trace.unmask.confirm.title'),
    content: t('pages.telemetry.trace.unmask.confirm.description'),
    okText: t('pages.telemetry.trace.unmask.switch'),
  });
  const { data, error, fetching, refetch } = useTraceDetail(
    datasourceId,
    traceId,
    unmask,
  );
  if (error !== undefined && !fetching)
    return (
      <Card variant="outlined">
        <QueryError error={error} scope="detail" onRetry={refetch} />
      </Card>
    );
  if (!data)
    return (
      <Card variant="outlined">
        <Spin style={{ display: 'block', padding: 48 }} />
      </Card>
    );
  const spans = data.spans ?? [];
  // 后端对「没有范围内的 span」返回 404；万一返回了空列表，按同一种情况呈现
  if (spans.length === 0)
    return (
      <Card variant="outlined">
        <QueryNotice kind="notFound" scope="detail" onRetry={refetch} />
      </Card>
    );
  return (
    <Spin spinning={fetching}>
      <Loaded
        traceId={data.traceId || traceId}
        spans={spans}
        hiddenSpans={data.hiddenSpans ?? 0}
        truncated={data.truncated === true}
        unmask={
          canUnmask ? { on: unmaskOn, onChange: changeUnmask } : undefined
        }
      />
    </Spin>
  );
};
