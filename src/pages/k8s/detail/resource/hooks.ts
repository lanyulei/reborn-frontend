/** 通用资源详情用到的关联数据：服务的端点、使用某个持久卷声明的容器组、存储类的供应者。 */
import { useQuery } from '@umijs/max';
import { useCallback } from 'react';
import type { K8sObject, ListRow } from '@/services/k8s/typings';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { useLoadError } from '../../components/useLoadError';
import {
  fetchObject,
  GVRS,
  listRows,
  listRowsStrict,
} from '../../forms/shared/kube';
import type { ClusterServiceEndpointItem } from './types';

const NO_ENDPOINTS: ClusterServiceEndpointItem[] = [];
const NO_ROWS: ListRow[] = [];
const NO_CLAIM_PODS: { pods: ListRow[]; truncated: boolean } = {
  pods: NO_ROWS,
  truncated: false,
};

/** 分批并发取对象，避免一次打出上百个请求 */
const fetchObjects = async (
  clusterId: string,
  rows: ListRow[],
  namespace: string,
  gvr: Parameters<typeof fetchObject>[1],
) => {
  const out: K8sObject[] = [];
  for (let index = 0; index < rows.length; index += 10) {
    const batch = await Promise.all(
      rows
        .slice(index, index + 10)
        .map((row) => fetchObject(clusterId, gvr, row.name, namespace)),
    );
    out.push(...batch.filter((item) => item !== undefined));
  }
  return out;
};

/** 服务的端点：取自它的 EndpointSlice */
export const useServiceEndpoints = (
  clusterId: string,
  namespace: string | undefined,
  name: string,
  enabled: boolean,
) => {
  const { data } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: [
      'k8s',
      'detail',
      'resource',
      'serviceEndpoints',
      clusterId,
      namespace,
      name,
    ],
    queryFn: async (): Promise<ClusterServiceEndpointItem[]> => {
      const rows = await listRows(clusterId, GVRS.endpointSlice, namespace, {
        labelSelector: `kubernetes.io/service-name=${name}`,
      });
      const slices = await fetchObjects(
        clusterId,
        rows,
        namespace ?? '',
        GVRS.endpointSlice,
      );
      return slices.flatMap((slice) => {
        const ports = Array.isArray(slice.ports) ? slice.ports : [];
        const endpoints = Array.isArray(slice.endpoints)
          ? (slice.endpoints as Record<string, unknown>[])
          : [];
        return endpoints.flatMap((endpoint) => {
          const target = endpoint.targetRef as
            | { kind?: string; name?: string }
            | undefined;
          const addresses = Array.isArray(endpoint.addresses)
            ? (endpoint.addresses as string[])
            : [];
          return addresses.map((ip) => ({
            ip,
            targetKind: target?.kind,
            targetName: target?.name,
            ports,
          }));
        });
      });
    },
    enabled: enabled && !!namespace,
    placeholderData: (previous) => previous,
  });
  return data ?? NO_ENDPOINTS;
};

/**
 * 至多检查这么多个容器组（逐个读取卷定义）。列表接口没有按卷过滤的参数
 * （只有 labelSelector / keyword / state / node / owner），只能取回再筛。
 * 页面上的提示文案用到这个数，导出给页面，免得两处各写一个。
 */
export const CLAIM_POD_LIMIT = 100;

/** 使用了某个持久卷声明的容器组（名称清单） */
export const useClaimPods = (
  clusterId: string,
  namespace: string | undefined,
  claimName: string,
  enabled: boolean,
) => {
  const active = enabled && !!namespace;
  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: [
      'k8s',
      'detail',
      'resource',
      'claimPods',
      clusterId,
      namespace,
      claimName,
    ],
    queryFn: async () => {
      // 列不出容器组时抛出：页面显示错误与重试，而不是「没有容器组在用」
      const { rows } = await listRowsStrict(clusterId, GVRS.pod, namespace);
      const checked = rows.slice(0, CLAIM_POD_LIMIT);
      const objects = await fetchObjects(
        clusterId,
        checked,
        namespace ?? '',
        GVRS.pod,
      );
      const using = new Set(
        objects
          .filter((pod) =>
            (Array.isArray(pod.spec?.volumes) ? pod.spec.volumes : []).some(
              (volume: { persistentVolumeClaim?: { claimName?: string } }) =>
                volume?.persistentVolumeClaim?.claimName === claimName,
            ),
          )
          .map((pod) => pod.metadata?.name),
      );
      return {
        pods: checked.filter((row) => using.has(row.name)),
        truncated: rows.length > CLAIM_POD_LIMIT,
      };
    },
    enabled: active,
    placeholderData: (previous) => previous,
  });
  const { data, isFetching, refetch } = query;
  const error = useLoadError(query);

  const reload = useCallback(async () => {
    if (active) await refetch();
  }, [active, refetch]);

  return {
    ...(data ?? NO_CLAIM_PODS),
    error: active ? error : undefined,
    // 需要这份数据却没有命名空间时发不出请求：与取数前一样保持加载中
    loading: enabled && (!namespace || isFetching),
    reload,
  };
};

/** 存储类的供应者（持久卷声明上没有记录时回退用） */
export const useStorageClassProvisioner = (
  clusterId: string,
  storageClassName?: string,
) => {
  const { data } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: [
      'k8s',
      'detail',
      'resource',
      'storageClassProvisioner',
      clusterId,
      storageClassName,
    ],
    queryFn: async () => {
      const object = await fetchObject(
        clusterId,
        GVRS.storageClass,
        storageClassName ?? '',
      );
      // 查询结果不能是 undefined：读不到供应者时用 null 表示
      return typeof object?.provisioner === 'string'
        ? object.provisioner
        : null;
    },
    enabled: !!storageClassName,
    placeholderData: (previous) => previous,
  });
  return data ?? undefined;
};

/** 使用某个存储类的持久卷声明 */
export const useStorageClassClaims = (
  clusterId: string,
  storageClassName: string,
  enabled: boolean,
) => {
  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: [
      'k8s',
      'detail',
      'resource',
      'storageClassClaims',
      clusterId,
      storageClassName,
    ],
    queryFn: async () => {
      // 列表接口不能按存储类筛选，只能取回全部声明再筛；失败时抛出，截断时告知页面
      const { rows, truncated } = await listRowsStrict(clusterId, GVRS.pvc);
      return {
        rows: rows.filter(
          (row) => row.cells?.storageClass === storageClassName,
        ),
        truncated,
      };
    },
    enabled,
    placeholderData: (previous) => previous,
  });
  const { data, isFetching, refetch } = query;
  const error = useLoadError(query);

  const reload = useCallback(async () => {
    if (enabled) await refetch();
  }, [enabled, refetch]);

  return {
    rows: data?.rows ?? NO_ROWS,
    truncated: data?.truncated ?? false,
    error: enabled ? error : undefined,
    loading: enabled && isFetching,
    reload,
  };
};
