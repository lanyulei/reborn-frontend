/**
 * 其它模块 → 日志 / 链路检索的入口链接（容器组、主机、告警、故障等页面用）。
 *
 * 宿主页面只管给上下文，能不能显示由这里判断：模块不可用（数据面未部署、状态取不到）、当前用户没有
 * 对应菜单权限、或没有可查的数据源时渲染 null。组件自带错误边界，内部出任何错都只是不显示入口，
 * 不会让宿主页面报错。
 *
 *   <TelemetryLink signal="log" ctx={{ cluster, namespace, pod }} from={startMs} to={endMs} />
 *   <TelemetryLink signal="trace" traceId={traceId} />
 *   <TelemetryLink signal="trace" ctx={{ service }} from={startMs} to={endMs} />
 */
import { Link, useAccess } from '@umijs/max';
import React from 'react';
import { useT } from '@/utils/i18n';
import { useTelemetryStatus } from './hooks';
import { logLinkPath, type TelemetryLinkContext, traceLinkPath } from './link';

export interface TelemetryLinkProps {
  /** 跳到日志检索还是链路检索 */
  signal: 'log' | 'trace';
  /** 上下文键值（cluster / namespace / pod / host / service 等）；空值的键忽略 */
  ctx?: TelemetryLinkContext;
  /** 时间范围（Unix 毫秒、Date 或时间字符串）；不给则用检索页的缺省范围。链路检索只在带上下文检索时使用 */
  from?: number | Date | string | null;
  to?: number | Date | string | null;
  /** 链路 ID：给出时直接打开这条链路 */
  traceId?: string | null;
  /** 在新标签页打开 */
  newTab?: boolean;
  className?: string;
  /** 链接文字；缺省「查看日志」/「查看链路」 */
  children?: React.ReactNode;
}

/** 当前用户能否进入日志 / 链路检索（模块可用 + 菜单权限 + 有可查的数据源） */
export const useTelemetryEntry = (signal: 'log' | 'trace'): boolean => {
  const access = useAccess() as Record<string, unknown>;
  const allowed = Boolean(
    signal === 'log' ? access.canTelemetryLog : access.canTelemetryTrace,
  );
  const { hasLog, hasTrace } = useTelemetryStatus(allowed);
  return allowed && (signal === 'log' ? hasLog : hasTrace);
};

/** 时间 → Unix 毫秒；不是有效时间时为 undefined */
const toMs = (value?: number | Date | string | null): number | undefined => {
  if (value === undefined || value === null || value === '') return undefined;
  const ms =
    typeof value === 'number' ? value : new Date(value as string).getTime();
  return Number.isFinite(ms) && ms > 0 ? Math.trunc(ms) : undefined;
};

/**
 * 带上下文检索链路时把时间范围写成链路检索页自己的 from / to 参数（自定义范围）；
 * 直接打开某条链路（带 traceId）时不需要时间范围。起止不合法或 to 不晚于 from 时不带。
 */
const withTraceWindow = (
  path: string,
  from?: number | Date | string | null,
  to?: number | Date | string | null,
): string => {
  const fromMs = toMs(from);
  const toMsValue = toMs(to);
  if (fromMs === undefined || toMsValue === undefined || toMsValue <= fromMs)
    return path;
  const search = new URLSearchParams();
  search.set('from', String(fromMs));
  search.set('to', String(toMsValue));
  return `${path}${path.includes('?') ? '&' : '?'}${search.toString()}`;
};

const LinkInner: React.FC<TelemetryLinkProps> = ({
  signal,
  ctx,
  from,
  to,
  traceId,
  newTab,
  className,
  children,
}) => {
  const t = useT();
  const visible = useTelemetryEntry(signal);
  if (!visible) return null;
  // 只带 traceId 才有意义的入口：没有 traceId 也没有上下文时不显示
  if (signal === 'trace' && !traceId && !Object.values(ctx ?? {}).some(Boolean))
    return null;
  const path =
    signal === 'log'
      ? logLinkPath(ctx, from, to)
      : traceId
        ? traceLinkPath(traceId, ctx)
        : withTraceWindow(traceLinkPath(undefined, ctx), from, to);
  return (
    <Link
      to={path}
      className={className}
      {...(newTab ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children ??
        t(
          signal === 'log'
            ? 'pages.telemetry.link.viewLogs'
            : 'pages.telemetry.link.viewTraces',
        )}
    </Link>
  );
};

/** 入口出错时只是不显示，不向上抛 */
class Silent extends React.Component<
  { children: React.ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export const TelemetryLink: React.FC<TelemetryLinkProps> = (props) => (
  <Silent>
    <LinkInner {...props} />
  </Silent>
);

export default TelemetryLink;
