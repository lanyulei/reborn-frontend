/**
 * 告警 → 日志检索的入口（监控告警详情、故障详情的关联告警用）。上下文取告警标签里的
 * cluster / namespace / pod / service / host（有哪个带哪个，一个都没有就不显示）；时间窗口是
 * 触发时间前后各 15 分钟，未恢复的告警取到当前。能不能显示由 TelemetryLink 判断（模块不可用、
 * 无权限、没有可查的日志数据源时渲染 null），这里不发任何请求。
 */
import type React from 'react';
import type { TelemetryLinkContext } from './link';
import { TelemetryLink } from './TelemetryLink';

const CONTEXT_LABELS = ['cluster', 'namespace', 'pod', 'service', 'host'];
const WINDOW_MS = 15 * 60_000;
const MAX_WINDOW_MS = 24 * 3_600_000;

/** 告警标签 → 跳转上下文；没有任何可用的标签时为 undefined */
export const alertLogContext = (
  labels?: Record<string, string>,
): TelemetryLinkContext | undefined => {
  const entries = CONTEXT_LABELS.filter((key) => labels?.[key]).map(
    (key) => [key, labels?.[key]] as const,
  );
  return entries.length > 0 ? Object.fromEntries(entries) : undefined;
};

/** 触发时间前后各 15 分钟；未恢复（resolved=false）的取到 now，至多最近一天。触发时间非法时为 undefined */
export const alertLogWindow = (
  fireTime: string | undefined,
  resolved: boolean,
  now: number,
): { from: number; to: number } | undefined => {
  const fire = fireTime ? new Date(fireTime).getTime() : Number.NaN;
  if (!Number.isFinite(fire) || fire <= 0) return undefined;
  const to = resolved ? fire + WINDOW_MS : Math.max(now, fire + WINDOW_MS);
  // 持续了很久还没恢复的告警只看最近一天：整段时间会超出数据源允许的跨度，日志页不会发起查询
  return { from: Math.max(fire - WINDOW_MS, to - MAX_WINDOW_MS), to };
};

export const AlertLogLink: React.FC<{
  labels?: Record<string, string>;
  /** 触发时间（RFC 3339） */
  fireTime?: string;
  /** 恢复时间；空 = 还没恢复 */
  resolveTime?: string;
  className?: string;
  /** 链接文字；缺省「查看日志」 */
  children?: React.ReactNode;
}> = ({ labels, fireTime, resolveTime, className, children }) => {
  const ctx = alertLogContext(labels);
  if (!ctx) return null;
  const range = alertLogWindow(fireTime, Boolean(resolveTime), Date.now());
  return (
    <TelemetryLink
      signal="log"
      ctx={ctx}
      from={range?.from}
      to={range?.to}
      className={className}
    >
      {children}
    </TelemetryLink>
  );
};
