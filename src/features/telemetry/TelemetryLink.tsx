/**
 * 其它模块 → 日志 / 链路检索的入口链接（容器组、主机、告警、故障等页面用）。
 *
 * 宿主页面只管给上下文，能不能显示由这里判断：模块不可用（数据面未部署、状态取不到）、当前用户没有
 * 对应菜单权限、或没有可查的数据源时渲染 null。组件自带错误边界，内部出任何错都只是不显示入口，
 * 不会让宿主页面报错。
 *
 *   <TelemetryLink signal="log" ctx={{ cluster, namespace, pod }} from={startMs} to={endMs} />
 *   <TelemetryLink signal="trace" traceId={traceId} />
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
  /** 日志的时间范围（Unix 毫秒、Date 或时间字符串）；不给则用检索页的缺省范围 */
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
    signal === 'log' ? logLinkPath(ctx, from, to) : traceLinkPath(traceId, ctx);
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
