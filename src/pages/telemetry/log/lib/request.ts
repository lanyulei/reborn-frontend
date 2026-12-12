/**
 * 把查询状态换成一次检索的请求（纯函数）：定下生效的数据源、查询模式与时间范围，判断能不能查。
 */
import type {
  LogQueryBase,
  TelemetryDatasourceOption,
} from '@/services/telemetry/typings';
import type { LogQueryMode, LogQueryState } from './queryState';
import {
  defaultRange,
  exceedsMaxRange,
  type LogTimeRange,
  resolveRange,
} from './timeRange';

export interface ResolvedLogQuery {
  /** 生效的数据源；没有可用的数据源、或地址里的数据源不可用时为 undefined */
  datasource?: TelemetryDatasourceOption;
  /** 地址里指定了数据源，但它不在可用的数据源里（已删除、已停用或无权查询） */
  datasourceMissing: boolean;
  /** 当前数据源与权限下能否用原生查询 */
  nativeAvailable: boolean;
  /** 生效的查询模式（不能用原生查询时退回过滤构造器） */
  mode: LogQueryMode;
  range: LogTimeRange;
  fromMs: number;
  toMs: number;
  /** 时间跨度超过了数据源的上限 */
  rangeTooLarge: boolean;
  /** 检索条件；不能查（没有数据源、跨度超限）时为 undefined */
  base?: LogQueryBase;
}

export const resolveLogQuery = (
  state: LogQueryState,
  context: {
    /** 可用的日志数据源，按 ID 索引 */
    byId: ReadonlyMap<string, TelemetryDatasourceOption>;
    /** 地址里没有指定数据源时用哪个（上次的选择或第一个） */
    fallbackId?: string;
    canNative: boolean;
    defaultRangeMinutes?: number;
    /** 相对范围以它为终点（提交查询的时刻） */
    nowMs: number;
  },
): ResolvedLogQuery => {
  const wanted = state.datasourceId ?? context.fallbackId;
  const datasource = wanted ? context.byId.get(wanted) : undefined;
  const datasourceMissing = !!state.datasourceId && !datasource;
  const nativeAvailable =
    context.canNative && datasource?.capabilities?.native === true;
  const mode: LogQueryMode =
    state.mode === 'native' && nativeAvailable ? 'native' : 'builder';
  const range = state.range ?? defaultRange(context.defaultRangeMinutes);
  const { fromMs, toMs } = resolveRange(range, context.nowMs);
  const rangeTooLarge =
    !!datasource && exceedsMaxRange(range, datasource.limits?.maxRangeHours);

  let base: LogQueryBase | undefined;
  if (datasource && !rangeTooLarge) {
    if (mode === 'native') {
      // 原生查询留空 = 不加条件（过滤构造器里的条件不带过去，免得界面上看不到的条件在生效）
      const native = state.native.trim();
      base = {
        datasourceId: datasource.id,
        fromMs,
        toMs,
        ...(native ? { native } : {}),
      };
    } else {
      base = {
        datasourceId: datasource.id,
        fromMs,
        toMs,
        ...(state.filters.length ? { filters: state.filters } : {}),
        ...(state.keyword.trim() ? { keyword: state.keyword.trim() } : {}),
      };
    }
  }
  return {
    datasource,
    datasourceMissing,
    nativeAvailable,
    mode,
    range,
    fromMs,
    toMs,
    rangeTooLarge,
    base,
  };
};
