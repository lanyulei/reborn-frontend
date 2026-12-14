/**
 * 告警 → 日志检索的入口（监控告警详情、故障详情的关联告警、即时查询的序列用）。上下文取告警标签里的
 * cluster / namespace / pod / service / host（有哪个带哪个），并按惯例补几个常见标签：instance 像主机名时
 * 当作 host，deployment / statefulset / daemonset 当作 service，container 原样带上；一个都没有就不显示。
 * 时间窗口是触发时间前后各 15 分钟，未恢复的告警取到当前。能不能显示由 TelemetryLink 判断（模块不可用、
 * 无权限、没有可查的日志数据源时渲染 null），这里不发任何请求。
 */
import type React from 'react';
import type { TelemetryLinkContext } from './link';
import { TelemetryLink } from './TelemetryLink';

const CONTEXT_LABELS = ['cluster', 'namespace', 'pod', 'service', 'host'];
/** 没有 service 标签时，工作负载名称当作服务名（Prometheus 的 kube-state-metrics 系列指标带这些标签） */
const WORKLOAD_LABELS = ['deployment', 'statefulset', 'daemonset'];
const WINDOW_MS = 15 * 60_000;
const MAX_WINDOW_MS = 24 * 3_600_000;

/**
 * instance 标签 → 主机名：Prometheus 的 instance 通常是「主机:端口」，去掉端口后像主机名（不含路径、
 * 不是 localhost）才算；不像的（如带路径的抓取地址）不带，避免落成查不到的过滤条件
 */
export const instanceToHost = (instance?: string): string | undefined => {
  const value = (instance ?? '').trim();
  if (!value || value.includes('/')) return undefined;
  // IPv6 带中括号「[::1]:9100」；其它按最后一个冒号拆端口
  const host = value.startsWith('[')
    ? value.slice(1, value.indexOf(']') > 0 ? value.indexOf(']') : undefined)
    : value.replace(/:\d{1,5}$/, '');
  if (!host || host === 'localhost' || host === '127.0.0.1') return undefined;
  return host;
};

/** 告警标签 → 跳转上下文；没有任何可用的标签时为 undefined */
export const alertLogContext = (
  labels?: Record<string, string>,
): TelemetryLinkContext | undefined => {
  const entries = CONTEXT_LABELS.filter((key) => labels?.[key]).map(
    (key) => [key, labels?.[key]] as const,
  );
  const ctx: Record<string, string | undefined> = Object.fromEntries(entries);
  if (!ctx.host) ctx.host = instanceToHost(labels?.instance);
  if (!ctx.service) {
    const workload = WORKLOAD_LABELS.find((key) => labels?.[key]);
    if (workload) ctx.service = labels?.[workload];
  }
  if (labels?.container) ctx.container = labels.container;
  const out = Object.fromEntries(
    Object.entries(ctx).filter(([, value]) => Boolean(value)),
  );
  return Object.keys(out).length > 0 ? out : undefined;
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

/** 告警 → 链路检索的入口：标签里带 service 时按服务检索，时间窗口同「查看日志」；没有 service 不显示 */
export const AlertTraceLink: React.FC<{
  labels?: Record<string, string>;
  fireTime?: string;
  resolveTime?: string;
  className?: string;
  children?: React.ReactNode;
}> = ({ labels, fireTime, resolveTime, className, children }) => {
  const service = labels?.service;
  if (!service) return null;
  const range = alertLogWindow(fireTime, Boolean(resolveTime), Date.now());
  return (
    <TelemetryLink
      signal="trace"
      ctx={{ service }}
      from={range?.from}
      to={range?.to}
      className={className}
    >
      {children}
    </TelemetryLink>
  );
};
