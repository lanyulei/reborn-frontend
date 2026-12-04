/** 向导里用到的集群候选项查询（全部经 shared/kube，失败时返回空，表单仍可手输） */
import { useQuery } from '@umijs/max';
import { useId } from 'react';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import {
  fetchObject,
  GVRS,
  listNames,
  listRows,
  NO_NAMES,
  useActiveRound,
} from '../shared/kube';
import type { PvcOption } from './StorageSettings/resourceOptions';
import type {
  WorkloadConfigResourceType,
  WorkloadStorageCategory,
} from './types';

type ConfigResources = {
  configMaps: string[];
  secrets: string[];
  loading: boolean;
};

const EMPTY_CONFIG_RESOURCES: ConfigResources = {
  configMaps: [],
  secrets: [],
  loading: false,
};

/** 某命名空间下的配置字典与保密字典名称 */
const useConfigResources = (
  clusterId: string,
  namespace?: string,
  enabled = true,
): ConfigResources => {
  // 每个调用方各自请求，互不复用
  const id = useId();
  const active = !!namespace && enabled;
  const round = useActiveRound(active);
  const { data, isFetching } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: [
      'k8s',
      'forms',
      'config-resources',
      id,
      clusterId,
      namespace,
      round,
    ],
    enabled: active,
    queryFn: async () => {
      const [configMaps, secrets] = await Promise.all([
        listNames(clusterId, GVRS.configMap, namespace),
        listNames(clusterId, GVRS.secret, namespace),
      ]);
      return { configMaps, secrets };
    },
    // 同一轮里切换命名空间时先保留原有候选项；重新启用则从空开始
    placeholderData: (previous, previousQuery) =>
      previousQuery?.queryKey.at(-1) === round ? previous : undefined,
  });

  if (!active) {
    return EMPTY_CONFIG_RESOURCES;
  }
  return {
    configMaps: data?.configMaps ?? NO_NAMES,
    secrets: data?.secrets ?? NO_NAMES,
    loading: isFetching,
  };
};

const keysOf = (value: unknown) =>
  value && typeof value === 'object' && !Array.isArray(value)
    ? Object.keys(value)
    : [];

/** 读取一个配置字典 / 保密字典里的键（列表行不含内容，需要取对象原文） */
const fetchConfigResourceKeys = async (
  clusterId: string,
  type: WorkloadConfigResourceType,
  name: string,
  namespace: string,
): Promise<string[]> => {
  const object = (await fetchObject(
    clusterId,
    type === 'secret' ? GVRS.secret : GVRS.configMap,
    name,
    namespace,
  )) as Record<string, unknown> | undefined;

  return Array.from(
    new Set([
      ...keysOf(object?.data),
      ...keysOf(object?.binaryData),
      ...keysOf(object?.stringData),
    ]),
  ).sort();
};

/** 某个配置字典 / 保密字典的键；未选择资源或读取失败时为空数组 */
const useConfigResourceKeys = (
  clusterId: string,
  namespace: string | undefined,
  type: WorkloadConfigResourceType | undefined,
  name: string | undefined,
): { keys: string[]; loading: boolean } => {
  // 每个调用方（如每一行环境变量）各自请求，互不复用
  const id = useId();
  const active = !!namespace && !!type && !!name;
  const { data, isFetching } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: [
      'k8s',
      'forms',
      'config-resource-keys',
      id,
      clusterId,
      namespace,
      type,
      name,
    ],
    enabled: active,
    queryFn: () =>
      fetchConfigResourceKeys(
        clusterId,
        type as WorkloadConfigResourceType,
        name as string,
        namespace as string,
      ),
  });

  return { keys: data ?? NO_NAMES, loading: active && isFetching };
};

type VolumeCandidates = { pvcs: PvcOption[]; storageClasses: string[] };

const NO_PVCS: PvcOption[] = [];

/**
 * 卷相关候选项：持久卷声明（当前命名空间）或存储类（卷声明模板）。
 * 仅在存储类别为「卷」且已选命名空间时读取；类别、类型任一变化都重新读取，期间为空。
 */
const useVolumeCandidates = (
  clusterId: string,
  namespace: string | undefined,
  storageCategory: WorkloadStorageCategory | undefined,
  storageType: string | undefined,
): VolumeCandidates & { loading: boolean } => {
  const active = !!namespace && storageCategory === 'volume';
  const { data, isFetching } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: [
      'k8s',
      'forms',
      'workload-volume-candidates',
      clusterId,
      namespace,
      storageCategory,
      storageType,
    ],
    enabled: active,
    queryFn: async (): Promise<VolumeCandidates> => {
      if (storageType === 'volumeClaimTemplate') {
        return {
          pvcs: NO_PVCS,
          storageClasses: await listNames(clusterId, GVRS.storageClass),
        };
      }
      const rows = await listRows(clusterId, GVRS.pvc, namespace);
      return {
        pvcs: rows.map((row) => ({
          name: row.name,
          capacity:
            typeof row.cells?.capacity === 'string'
              ? row.cells.capacity
              : undefined,
          accessModes: Array.isArray(row.cells?.accessModes)
            ? row.cells.accessModes.map(String)
            : undefined,
          storageClassName:
            typeof row.cells?.storageClass === 'string'
              ? row.cells.storageClass
              : undefined,
        })),
        storageClasses: NO_NAMES,
      };
    },
  });

  return {
    pvcs: data?.pvcs ?? NO_PVCS,
    storageClasses: data?.storageClasses ?? NO_NAMES,
    loading: active && isFetching,
  };
};

export { useConfigResourceKeys, useConfigResources, useVolumeCandidates };
