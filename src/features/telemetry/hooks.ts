/**
 * 日志与链路追踪的共享取数 hook：模块可用状态、数据源选项。都是多个页面 / 多个模块共用的参考数据，
 * 走 react-query 的共享缓存（口径同 @/features/monitor/hooks 的 REFERENCE_QUERY_OPTIONS）：同一个缓存键
 * 在并发的调用方之间只请求一次，30 秒内复用；失败不重试、不提示。
 */
import { useModel, useQuery } from '@umijs/max';
import { useMemo } from 'react';
import {
  listTelemetryDatasourceOptions,
  listTelemetryDatasources,
} from '@/services/telemetry/datasource';
import { getTelemetryStatus } from '@/services/telemetry/setting';
import type {
  TelemetryDatasource,
  TelemetryDatasourceOption,
  TelemetrySignal,
  TelemetryStatus,
} from '@/services/telemetry/typings';
import { useT } from '@/utils/i18n';
import { fetchAllPages } from '@/utils/paging';
import { KIND_META } from './meta';

const REFERENCE_QUERY_OPTIONS = {
  retry: false,
  refetchOnWindowFocus: false,
  refetchOnReconnect: false,
  staleTime: 30_000,
} as const;

/** 模块不可用时的状态（请求失败、未登录、数据面未部署都按它处理） */
export const TELEMETRY_UNAVAILABLE: TelemetryStatus = { available: false };

export const TELEMETRY_STATUS_QUERY_KEY = ['telemetry', 'status'] as const;

/** 取模块状态；任何失败（接口不存在、无权、网络错误）都按不可用处理，不提示 */
export const fetchTelemetryStatus = async (): Promise<TelemetryStatus> => {
  try {
    return await getTelemetryStatus();
  } catch {
    return TELEMETRY_UNAVAILABLE;
  }
};

/**
 * 模块可用状态（共享缓存，按登录用户分开）。available=false 时其它模块里的入口不显示，本模块各页给出「服务不可用」的提示（菜单只看权限，与其它模块一致）；
 * hasLog / hasTrace 表示当前用户有没有可查的日志 / 链路数据源。加载中与失败都按不可用返回，
 * loaded 区分「还没取到」与「确实不可用」。enabled=false 时不请求。
 */
export const useTelemetryStatus = (enabled = true) => {
  const { initialState } = useModel('@@initialState');
  const userId = initialState?.currentUser?.id;
  const active = enabled && !!userId;
  const { data, isPending } = useQuery({
    ...REFERENCE_QUERY_OPTIONS,
    queryKey: [...TELEMETRY_STATUS_QUERY_KEY, userId],
    enabled: active,
    queryFn: fetchTelemetryStatus,
  });
  const status = data ?? TELEMETRY_UNAVAILABLE;
  return {
    status,
    available: status.available === true,
    hasLog: status.available === true && status.hasLog === true,
    hasTrace: status.available === true && status.hasTrace === true,
    loaded: active && !isPending,
  };
};

/** 数据源选项的缓存键：数据源、范围规则增删改后让它失效 */
export const TELEMETRY_DATASOURCE_OPTIONS_QUERY_KEY = [
  'telemetry',
  'datasource-options',
] as const;
const NO_OPTIONS: TelemetryDatasourceOption[] = [];

/**
 * 当前用户可查的数据源选项（已启用、有数据范围；按名称排序），给检索页与采集覆盖度用。
 * signal 给出时只取该信号类型；enabled=false 时不请求。失败按空列表处理。
 */
export const useTelemetryDatasourceOptions = (
  signal?: TelemetrySignal,
  enabled = true,
) => {
  const t = useT();
  const { data, isPending } = useQuery({
    ...REFERENCE_QUERY_OPTIONS,
    queryKey: [...TELEMETRY_DATASOURCE_OPTIONS_QUERY_KEY, signal ?? 0],
    enabled,
    queryFn: async (): Promise<TelemetryDatasourceOption[]> => {
      try {
        return (await listTelemetryDatasourceOptions(signal)).items ?? [];
      } catch {
        return NO_OPTIONS;
      }
    },
  });
  const items = data ?? NO_OPTIONS;
  const options = useMemo(
    () =>
      items.map((item) => ({
        value: item.id,
        label: item.env
          ? t('pages.telemetry.nameWithDetail', {
              name: item.name,
              detail: item.env,
            })
          : item.name,
        kind: item.kind,
        kindText: t(KIND_META[item.kind]?.textId ?? item.kind),
      })),
    [items, t],
  );
  const byId = useMemo(
    () => new Map(items.map((item) => [item.id, item])),
    [items],
  );
  return { items, options, byId, loaded: enabled && !isPending };
};

/** useTelemetryDatasourceOptions 的返回值：页面取一次，下传给各子组件 */
export type TelemetryDatasourceOptionsState = ReturnType<
  typeof useTelemetryDatasourceOptions
>;

/** 全部数据源的缓存键（配置页用）：数据源增删改后让它失效 */
export const TELEMETRY_DATASOURCES_QUERY_KEY = [
  'telemetry',
  'datasources',
] as const;
const NO_DATASOURCES: TelemetryDatasource[] = [];

/**
 * 全部数据源（含停用的，不受调用者数据范围限制），给配置页的数据源下拉用：范围规则、关联规则、
 * 脱敏规则。取自数据源管理的列表接口（这几个页面的菜单权限都带着它），取全量。失败按空列表处理。
 */
export const useAllTelemetryDatasources = (enabled = true) => {
  const t = useT();
  const { data, isPending } = useQuery({
    ...REFERENCE_QUERY_OPTIONS,
    queryKey: TELEMETRY_DATASOURCES_QUERY_KEY,
    enabled,
    queryFn: async (): Promise<TelemetryDatasource[]> => {
      try {
        return await fetchAllPages((page, pageSize) =>
          listTelemetryDatasources({ page, pageSize }, { silent: true }),
        );
      } catch {
        return NO_DATASOURCES;
      }
    },
  });
  const items = data ?? NO_DATASOURCES;
  const options = useMemo(
    () =>
      items.map((item) => ({
        value: item.id,
        label: [
          item.spec.name,
          item.spec.enabled
            ? ''
            : t('pages.telemetry.datasource.disabledSuffix'),
        ]
          .filter(Boolean)
          .join(' '),
        signal: item.signal ?? KIND_META[item.spec.kind]?.signal,
        kind: item.spec.kind,
      })),
    [items, t],
  );
  return { items, options, loaded: enabled && !isPending };
};
