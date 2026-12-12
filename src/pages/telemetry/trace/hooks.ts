/**
 * 链路检索页的状态与取数 hook：
 * - useTraceUrl          地址栏里的查询条件（读 + 整体写回）
 * - useTraceDatasource   这次用哪个数据源（地址指定 / 唯一可用 / 按上下文解析 / 让用户选）
 * - useTraceSearch、useTraceServices、useTraceOperations、useTraceDetail  服务端数据（react-query）
 * 查询失败都不弹全局提示（silent），错误交给结果区呈现。
 */
import { useQuery, useSearchParams } from '@umijs/max';
import { useMemo } from 'react';
import type { TelemetryDatasourceOptionsState } from '@/features/telemetry/hooks';
import {
  parseTelemetryLink,
  stripTelemetryLink,
} from '@/features/telemetry/link';
import { SIGNAL_TRACE } from '@/features/telemetry/meta';
import { FALLBACK_RANGE_MINUTES } from '@/features/telemetry/util';
import { resolveTelemetryLink } from '@/services/telemetry/link';
import {
  getTrace,
  listTraceOperations,
  listTraceServices,
  searchTraces,
} from '@/services/telemetry/trace';
import type {
  GetTraceResult,
  TelemetryDatasourceOption,
} from '@/services/telemetry/typings';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { durationToMs } from './lib/nano';
import {
  decodeTraceQuery,
  encodeTraceQuery,
  resolveRange,
  type TraceQueryState,
  type TraceRange,
} from './lib/urlState';

/** 地址栏里的查询条件。write 整体写回并去掉跳转带来的 ctx.* 参数（它们已经换算进条件里了） */
export const useTraceUrl = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const state = useMemo(() => decodeTraceQuery(searchParams), [searchParams]);
  const link = useMemo(() => parseTelemetryLink(searchParams), [searchParams]);
  const write = (next: TraceQueryState, options?: { push?: boolean }) =>
    setSearchParams(encodeTraceQuery(next, stripTelemetryLink(searchParams)), {
      replace: !options?.push,
    });
  return { state, link, write };
};

export type TraceDatasourceState =
  /** 数据源选项或跳转解析还没回来 */
  | { status: 'loading' }
  | { status: 'ready'; datasource: TelemetryDatasourceOption }
  /** 跳转命中了外链型数据源：url 是渲染好的外部地址 */
  | { status: 'external'; url: string }
  /** 有多个可用数据源、定不下来：让用户选 */
  | { status: 'choose'; invalid: boolean }
  /** 没有任何可用的链路数据源 */
  | { status: 'none' };

/**
 * 决定用哪个数据源：
 * 1. 地址里指定了且在可用列表里 → 用它；指定了但不可用 → 让用户重选（invalid）；
 * 2. 只有一个可用的 → 直接用；
 * 3. 带着跳转上下文（traceId 或 ctx.*）→ 调 link:resolve；命中外链型给出外部地址，命中可用的数据源就用它；
 * 4. 仍定不下来：打开某条链路时让用户选，检索时先用列表里的第一个。
 */
export const useTraceDatasource = (
  state: TraceQueryState,
  link: ReturnType<typeof parseTelemetryLink>,
  datasources: TelemetryDatasourceOptionsState,
  enabled: boolean,
): TraceDatasourceState => {
  const { items, byId, loaded } = datasources;
  const fromUrl = state.datasourceId ? byId.get(state.datasourceId) : undefined;
  const fromLink = Boolean(link.traceId) || link.hasCtx;
  const needResolve =
    enabled && loaded && !state.datasourceId && items.length !== 1 && fromLink;
  const ctxKey = JSON.stringify(link.ctx);
  const { data: resolved, isPending } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['telemetry', 'trace', 'resolve', ctxKey, link.traceId ?? ''],
    enabled: needResolve,
    // 解析失败（没有规则、无权调用）按未命中处理
    queryFn: async ({ signal }) => {
      try {
        return await resolveTelemetryLink(
          {
            signal: SIGNAL_TRACE,
            // 后端限制每个取值不超过 253 个字符，超长的不带
            context: Object.fromEntries(
              Object.entries(link.ctx).filter(([, v]) => v.length <= 253),
            ),
            traceId: link.traceId,
          },
          { signal, silent: true },
        );
      } catch {
        return null;
      }
    },
  });

  if (!enabled || !loaded) return { status: 'loading' };
  if (fromUrl) return { status: 'ready', datasource: fromUrl };
  if (state.datasourceId)
    return items.length > 0
      ? { status: 'choose', invalid: true }
      : { status: 'none' };
  if (items.length === 1) return { status: 'ready', datasource: items[0] };
  if (needResolve) {
    if (isPending) return { status: 'loading' };
    if (resolved?.matched) {
      if (resolved.kind === 'link' && resolved.externalUrl)
        return { status: 'external', url: resolved.externalUrl };
      const hit = resolved.datasourceId
        ? byId.get(resolved.datasourceId)
        : undefined;
      if (hit) return { status: 'ready', datasource: hit };
    }
  }
  if (items.length === 0) return { status: 'none' };
  return link.traceId
    ? { status: 'choose', invalid: false }
    : { status: 'ready', datasource: items[0] };
};

/** 数据源允许的最大时间跨度（分钟）；未知为 undefined */
export const maxRangeMinutes = (
  datasource?: TelemetryDatasourceOption,
): number | undefined => {
  const hours = datasource?.limits?.maxRangeHours;
  return hours && hours > 0 ? hours * 60 : undefined;
};

/** Jaeger 的检索接口必须带服务名 */
export const requiresService = (datasource?: TelemetryDatasourceOption) =>
  datasource?.kind === 'jaeger';

const rangeKey = (range: TraceRange): string =>
  range.kind === 'custom'
    ? `${range.fromMs}-${range.toMs}`
    : `p${range.minutes ?? ''}`;

interface SearchInput {
  datasource?: TelemetryDatasourceOption;
  state: TraceQueryState;
  defaultRangeMinutes?: number;
  enabled: boolean;
}

/**
 * 检索链路。快捷时间范围在发请求时才换算成起止时间（缓存键里只放「近 N 分钟」），
 * 所以重新查询（refetch）取到的是最新的一段。
 */
export const useTraceSearch = ({
  datasource,
  state,
  defaultRangeMinutes,
  enabled,
}: SearchInput) => {
  const fallback = defaultRangeMinutes || FALLBACK_RANGE_MINUTES;
  const maxMinutes = maxRangeMinutes(datasource);
  const minMs = durationToMs(
    state.minDuration?.value,
    state.minDuration?.unit ?? 'ms',
    'floor',
  );
  const maxMs = durationToMs(
    state.maxDuration?.value,
    state.maxDuration?.unit ?? 'ms',
    'ceil',
  );
  const tags = Object.fromEntries(
    state.tags.map((tag) => [tag.key, tag.value]),
  );
  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: [
      'telemetry',
      'trace',
      'search',
      datasource?.id,
      rangeKey(state.range),
      fallback,
      maxMinutes,
      state.service,
      state.operation,
      minMs,
      maxMs,
      state.errorsOnly,
      JSON.stringify(tags),
      state.limit,
    ],
    enabled: enabled && !!datasource,
    queryFn: ({ signal }) => {
      const { fromMs, toMs } = resolveRange(
        state.range,
        fallback,
        maxMinutes,
        Date.now(),
      );
      return searchTraces(
        {
          datasourceId: datasource?.id ?? '',
          fromMs,
          toMs,
          service: state.service,
          operation: state.operation,
          minDurationMs: minMs,
          maxDurationMs: maxMs,
          status: state.errorsOnly ? 1 : 0,
          tags: state.tags.length > 0 ? tags : undefined,
          limit: state.limit,
        },
        { signal, silent: true },
      );
    },
  });
  return {
    data: query.data,
    error: query.isError ? (query.error as unknown) : undefined,
    fetching: query.isFetching,
    refetch: () => {
      void query.refetch();
    },
  };
};

const NO_NAMES: string[] = [];

/** 服务下拉的选项：数据源在所选时间范围里出现过的服务名。失败按空列表处理（仍可手工输入条件） */
export const useTraceServices = (
  datasource: TelemetryDatasourceOption | undefined,
  range: TraceRange,
  defaultRangeMinutes?: number,
) => {
  const fallback = defaultRangeMinutes || FALLBACK_RANGE_MINUTES;
  const maxMinutes = maxRangeMinutes(datasource);
  const { data, isFetching } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: [
      'telemetry',
      'trace',
      'services',
      datasource?.id,
      rangeKey(range),
      fallback,
      maxMinutes,
    ],
    enabled: !!datasource,
    queryFn: async ({ signal }) => {
      try {
        return await listTraceServices(
          {
            datasourceId: datasource?.id ?? '',
            ...resolveRange(range, fallback, maxMinutes, Date.now()),
          },
          { signal, silent: true },
        );
      } catch {
        return NO_NAMES;
      }
    },
  });
  return { services: data ?? NO_NAMES, loading: isFetching };
};

/** 操作下拉的选项：随服务联动，没选服务时不请求 */
export const useTraceOperations = (
  datasource: TelemetryDatasourceOption | undefined,
  service?: string,
) => {
  const { data, isFetching } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['telemetry', 'trace', 'operations', datasource?.id, service],
    enabled: !!datasource && !!service,
    queryFn: async ({ signal }) => {
      try {
        return await listTraceOperations(
          { datasourceId: datasource?.id ?? '', service: service ?? '' },
          { signal, silent: true },
        );
      } catch {
        return NO_NAMES;
      }
    },
  });
  return {
    operations: service ? (data ?? NO_NAMES) : NO_NAMES,
    loading: isFetching,
  };
};

/** 一条链路的全部 span */
export const useTraceDetail = (
  datasourceId?: string,
  traceId?: string,
  unmask = false,
) => {
  const query = useQuery<GetTraceResult>({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['telemetry', 'trace', 'detail', datasourceId, traceId, unmask],
    // 切换「显示原文」时先留着上一份内容，瀑布图的折叠 / 选中状态不丢
    placeholderData: (previous) => previous,
    enabled: !!datasourceId && !!traceId,
    queryFn: ({ signal }) =>
      getTrace(
        traceId ?? '',
        {
          datasourceId: datasourceId ?? '',
          ...(unmask ? { unmask: true } : {}),
        },
        { signal, silent: true },
      ),
  });
  return {
    data: query.data,
    error: query.isError ? (query.error as unknown) : undefined,
    fetching: query.isFetching,
    refetch: () => {
      void query.refetch();
    },
  };
};
