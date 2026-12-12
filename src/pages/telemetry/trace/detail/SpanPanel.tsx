/**
 * span 详情：基本信息、属性表、资源表、事件列表，以及带着这个 span 的上下文跳到日志检索的入口。
 * 属性与事件内容来自被观测的应用，一律按纯文本渲染（React 文本节点），值可复制。
 */
import { Tag, Typography } from 'antd';
import type React from 'react';
import { TelemetryLink } from '@/features/telemetry/TelemetryLink';
import { useT } from '@/utils/i18n';
import { spanLogContext, spanLogWindow } from '../lib/links';
import {
  clampToNumber,
  formatDuration,
  formatNsTime,
  parseNs,
} from '../lib/nano';
import type { SpanNode, TraceModel } from '../lib/tree';
import { useDetailStyles } from './style';

const KeyValues: React.FC<{ data?: Record<string, string> }> = ({ data }) => {
  const t = useT();
  const { styles } = useDetailStyles();
  const entries = Object.entries(data ?? {}).sort(([a], [b]) =>
    a.localeCompare(b),
  );
  if (entries.length === 0)
    return (
      <div className={styles.hint}>{t('pages.telemetry.trace.span.none')}</div>
    );
  return (
    <table className={styles.kvTable}>
      <tbody>
        {entries.map(([key, value]) => (
          <tr key={key}>
            <td className={styles.kvKey}>{key}</td>
            <td>
              <Typography.Text
                className={styles.kvValue}
                copyable={value ? { text: value } : false}
              >
                {value}
              </Typography.Text>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export const SpanPanel: React.FC<{
  model: TraceModel;
  node: SpanNode;
  traceId: string;
}> = ({ model, node, traceId }) => {
  const t = useT();
  const { styles } = useDetailStyles();
  const { span } = node;
  const logWindow = spanLogWindow(span);
  const events = span.events ?? [];
  const info: [string, React.ReactNode][] = [
    [
      t('pages.telemetry.trace.span.id'),
      <Typography.Text key="id" className={styles.kvValue} copyable>
        {span.spanId}
      </Typography.Text>,
    ],
    [
      t('pages.telemetry.trace.span.service'),
      span.service || t('common.empty'),
    ],
    [
      t('pages.telemetry.trace.span.operation'),
      span.operation || t('common.empty'),
    ],
    [t('pages.telemetry.trace.span.kind'), span.kind || t('common.empty')],
    [t('pages.telemetry.trace.span.offset'), `+${formatDuration(node.start)}`],
    [
      t('pages.telemetry.trace.span.startTime'),
      formatNsTime(span.startNs) || t('common.empty'),
    ],
    [t('pages.telemetry.trace.span.duration'), formatDuration(node.duration)],
    [
      t('pages.telemetry.trace.span.status'),
      span.error ? (
        <Tag key="status" color="error">
          {t('pages.telemetry.trace.span.error')}
        </Tag>
      ) : (
        t('pages.telemetry.trace.span.ok')
      ),
    ],
  ];

  return (
    <div>
      <div className={styles.panelTitle}>
        {span.service || t('pages.telemetry.trace.unknownService')}
        {span.operation ? ` · ${span.operation}` : ''}
      </div>
      {node.orphan && (
        <div className={styles.hint}>
          {t('pages.telemetry.trace.span.orphan')}
        </div>
      )}
      <TelemetryLink
        signal="log"
        ctx={spanLogContext(span, traceId)}
        from={logWindow?.from}
        to={logWindow?.to}
      >
        {t('pages.telemetry.trace.span.viewLogs')}
      </TelemetryLink>
      <table className={styles.kvTable} style={{ marginTop: 8 }}>
        <tbody>
          {info.map(([label, value]) => (
            <tr key={label}>
              <td className={styles.kvKey}>{label}</td>
              <td>{value}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className={styles.panelSection}>
        {t('pages.telemetry.trace.span.attributes')}
      </div>
      <KeyValues data={span.attributes} />

      <div className={styles.panelSection}>
        {t('pages.telemetry.trace.span.resource')}
      </div>
      <KeyValues data={span.resource} />

      <div className={styles.panelSection}>
        {t('pages.telemetry.trace.span.events', { n: events.length })}
      </div>
      {events.length === 0 ? (
        <div className={styles.hint}>
          {t('pages.telemetry.trace.span.none')}
        </div>
      ) : (
        events.map((event, i) => {
          const ts = parseNs(event.tsNs);
          return (
            // 事件没有唯一标识，同名同时刻的事件可能重复：用位置作键（列表不会重排）
            // biome-ignore lint/suspicious/noArrayIndexKey: 见上
            <div key={i} className={styles.event}>
              <div className={styles.eventHead}>
                <span className={styles.eventName}>
                  {event.name || t('common.empty')}
                </span>
                <span className={styles.hint} title={formatNsTime(event.tsNs)}>
                  {ts === undefined
                    ? t('common.empty')
                    : `+${formatDuration(clampToNumber(ts - model.startNs))}`}
                </span>
              </div>
              {Object.keys(event.attributes ?? {}).length > 0 && (
                <KeyValues data={event.attributes} />
              )}
            </div>
          );
        })
      )}
    </div>
  );
};
