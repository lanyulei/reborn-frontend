/**
 * 从别的页面跳转进来（地址带 ctx.<键>=<值>，可选 from / to）：调 link:resolve 把上下文换成数据源与过滤条件，
 * 写进本页自己的地址参数（ctx.* 随之去掉）并自动检索。
 * - 命中外链型数据源：提示并给出打开外部地址的按钮（只接受 http / https，点击时才打开）；
 * - 没有命中规则、或解析失败：停在检索页并提示，把上下文里属于标准字段的键保留成过滤条件，不报错。
 */
import { useQuery } from '@umijs/max';
import { useEffect, useMemo, useState } from 'react';
import { parseTelemetryLink } from '@/features/telemetry/link';
import { SCOPE_FIELDS, SIGNAL_LOG } from '@/features/telemetry/meta';
import { safeExternalUrl } from '@/features/telemetry/util';
import { resolveTelemetryLink } from '@/services/telemetry/link';
import type {
  LogFilter,
  ResolveTelemetryLinkResult,
} from '@/services/telemetry/typings';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { sanitizeFilters } from '../lib/filters';
import type { LogQueryController } from './useLogQueryState';

export type LinkNotice =
  /** 命中外链型数据源；url 缺失或不是 http(s) 地址时为 undefined */
  | { kind: 'external'; url?: string }
  /** 没有为这个来源配置关联规则（或命中的数据源当前用户不可查） */
  | { kind: 'noRule' }
  /** 解析请求失败 */
  | { kind: 'failed'; error: unknown };

/** 上下文里属于标准字段的键 → 「等于」过滤条件 */
export const contextFilters = (ctx: Record<string, string>): LogFilter[] =>
  sanitizeFilters(
    SCOPE_FIELDS.filter((field) => ctx[field]).map((field) => ({
      field,
      op: 'eq',
      values: [ctx[field]],
    })),
  );

type Outcome = { result: ResolveTelemetryLinkResult } | { error: unknown };

export const useLinkResolve = (
  search: URLSearchParams,
  commit: LogQueryController['commit'],
  enabled: boolean,
) => {
  const searchKey = search.toString();
  const link = useMemo(() => parseTelemetryLink(searchKey), [searchKey]);
  const [notice, setNotice] = useState<LinkNotice>();

  const { data } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: [
      'telemetry',
      'link-resolve',
      SIGNAL_LOG,
      link.ctx,
      link.fromMs,
      link.toMs,
    ],
    enabled: enabled && link.hasCtx,
    // 结果用来改写地址栏：内容相同也要当成新的一次（见 CLAUDE.md「State」）
    structuralSharing: false,
    queryFn: async ({ signal }): Promise<Outcome> => {
      try {
        const result = await resolveTelemetryLink(
          {
            signal: SIGNAL_LOG,
            context: link.ctx,
            ...(link.fromMs ? { fromMs: link.fromMs } : {}),
            ...(link.toMs ? { toMs: link.toMs } : {}),
          },
          { signal, silent: true },
        );
        return { result };
      } catch (error) {
        return { error };
      }
    },
  });

  // 解析结果 → 本页的查询状态。提交之后地址里不再有 ctx.*，这里不会再进来
  useEffect(() => {
    if (!data || !link.hasCtx) return;
    const fallback = contextFilters(link.ctx);
    if ('error' in data) {
      setNotice({ kind: 'failed', error: data.error });
      commit({ filters: fallback, mode: 'builder' }, { replace: true });
      return;
    }
    const { result } = data;
    if (result.matched && result.kind === 'link') {
      setNotice({ kind: 'external', url: safeExternalUrl(result.externalUrl) });
      commit({ filters: fallback, mode: 'builder' }, { replace: true });
    } else if (result.matched && result.datasourceId) {
      setNotice(undefined);
      commit(
        {
          datasourceId: result.datasourceId,
          filters: sanitizeFilters(result.filters ?? []),
          mode: 'builder',
        },
        { replace: true },
      );
    } else {
      setNotice({ kind: 'noRule' });
      commit({ filters: fallback, mode: 'builder' }, { replace: true });
    }
  }, [data, link, commit]);

  return {
    /** 正在把跳转参数换成查询条件：这期间先不检索 */
    resolving: link.hasCtx,
    notice,
    dismiss: () => setNotice(undefined),
  };
};
