/**
 * 持续交付页面共享 hook：项目 / 代码源 / 镜像仓库 / 环境 / 模板选项，页面可见性，随时间跳动的当前时刻，
 * 自动刷新的表格请求。
 */
import { useQuery } from '@umijs/max';
import { App } from 'antd';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import {
  listCicdRegistries,
  listCicdRunnerZones,
  listCicdScmSources,
} from '@/services/cicd/integration';
import { listCicdTemplates } from '@/services/cicd/pipeline';
import {
  listCicdEnvironments,
  listCicdProjectOptions,
} from '@/services/cicd/project';
import { getCicdErrorMessage, getErrorStatus } from '@/services/cicd/request';
import type {
  CicdEnvironment,
  CicdProjectOption,
  CicdRegistry,
  CicdScmSource,
  CicdTemplate,
} from '@/services/cicd/typings';
import type { PagedResult } from '@/services/system/typings';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { toTableResult } from '@/utils/table';

const NO_ITEMS: never[] = [];

/** 加载一次的选项列表；失败静默为空。缓存键带调用方实例：页面与它打开的抽屉各取各的。 */
const useLoadOnce = <T>(
  purpose: string,
  load: () => Promise<T[]>,
  enabled = true,
): T[] => {
  const instance = useId();
  const { data } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'options', purpose, instance],
    queryFn: load,
    enabled,
  });
  return data ?? NO_ITEMS;
};

const loadProjects = async () =>
  (await listCicdProjectOptions({ silent: true })).items ?? [];
const loadScm = async () =>
  (await listCicdScmSources(undefined, { silent: true })).items ?? [];
const loadRegistries = async () =>
  (await listCicdRegistries(undefined, { silent: true })).items ?? [];
const loadZones = async () =>
  (await listCicdRunnerZones({ silent: true })).zones ?? [];

/** 当前用户可见的项目选项（附档位） */
export const useProjectOptions = (): CicdProjectOption[] =>
  useLoadOnce('projects', loadProjects);

/** 代码源 */
export const useScmSources = (): CicdScmSource[] => useLoadOnce('scm', loadScm);

/** 镜像仓库 */
export const useRegistries = (): CicdRegistry[] =>
  useLoadOnce('registries', loadRegistries);

/** 流水线模板（内置 + 已发布版本）；传 projectId 时该项目灰度中的版本也可见 */
export const useTemplates = (projectId?: string): CicdTemplate[] => {
  const instance = useId();
  const { data } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'options', 'templates', projectId ?? '', instance],
    queryFn: async () =>
      (await listCicdTemplates({ projectId }, { silent: true })).items ?? [],
  });
  return data ?? NO_ITEMS;
};

/** 已登记的执行节点区域 → AutoComplete 选项 */
export const useZoneOptions = () => {
  const zones = useLoadOnce('zones', loadZones);
  return zones.map((zone) => ({ value: zone }));
};

/** 某项目的环境（按顺序）；projectId 为空时不请求 */
export const useEnvironments = (projectId?: string): CicdEnvironment[] => {
  const instance = useId();
  const { data } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'environments', projectId ?? '', instance],
    queryFn: async () =>
      (await listCicdEnvironments(projectId ?? '', { silent: true })).items ??
      [],
    enabled: Boolean(projectId),
  });
  return data ?? NO_ITEMS;
};

/** 页面（浏览器标签页）是否可见；轮询只在可见时进行 */
export const usePageVisible = (): boolean => {
  const [visible, setVisible] = useState(
    () => document.visibilityState === 'visible',
  );
  useEffect(() => {
    const onChange = () => setVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onChange);
    return () => document.removeEventListener('visibilitychange', onChange);
  }, []);
  return visible;
};

/** 每 intervalMs 更新一次的当前时刻（毫秒）；enabled 为 false 时停止跳动 */
export const useNow = (enabled: boolean, intervalMs = 1000): number => {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (!enabled) return;
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), intervalMs);
    return () => clearInterval(timer);
  }, [enabled, intervalMs]);
  return now;
};

/** 自动刷新的表格请求包装：请求层静默，连续失败只提示一次；失败时 ProTable 保留上次的数据。 */
export const usePolledRequest = () => {
  const { message } = App.useApp();
  const failing = useRef(false);
  return useCallback(
    async <T>(load: () => Promise<PagedResult<T>>) => {
      try {
        const result = await load();
        failing.current = false;
        return toTableResult(result);
      } catch (error) {
        if (!failing.current && getErrorStatus(error) !== 401) {
          message.error(getCicdErrorMessage(error));
        }
        failing.current = true;
        return { data: [] as T[], total: 0, success: false };
      }
    },
    [message],
  );
};
