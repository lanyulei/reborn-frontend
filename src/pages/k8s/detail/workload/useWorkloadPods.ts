/** 工作负载的容器组：按选择器列出 Pod，并补上所在节点的内网 IP。 */
import { useQuery } from '@umijs/max';
import { useCallback, useMemo } from 'react';
import type { ListRow, ResourceRef } from '@/services/k8s/typings';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { usePodSelector } from '../../components/Insight';
import { useLoadError } from '../../components/useLoadError';
import { GVRS, listRows, listRowsStrict } from '../../forms/shared/kube';
import type { WorkloadKind } from '../../forms/workload/types';
import { matchWorkloadPod, toWorkloadPod, type WorkloadPod } from './helpers';

const NO_NODE_IPS: Record<string, string> = {};
const NO_ROWS: ListRow[] = [];

/** 节点名 → 内网 IP（无权查看节点时为空表，节点 IP 一列留空） */
const useNodeIPs = (clusterId: string): Record<string, string> => {
  const { data } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['k8s', 'detail', 'workload', 'nodeIPs', clusterId],
    queryFn: async () => {
      const rows = await listRows(clusterId, GVRS.node);
      return Object.fromEntries(
        rows.flatMap((row) => {
          const ip = row.cells?.internalIP;
          return typeof ip === 'string' && ip ? [[row.name, ip]] : [];
        }),
      ) as Record<string, string>;
    },
    placeholderData: (previous) => previous,
  });
  return data ?? NO_NODE_IPS;
};

const useWorkloadPods = (
  clusterId: string,
  kind: WorkloadKind,
  ref: ResourceRef,
  /** 对象自己的 matchLabels：服务端解析结果回来之前（或解析失败时）先用它；对象未取到时为 undefined */
  fallbackSelector?: string,
) => {
  // 选择器由服务端解析（含 matchExpressions）
  const selector = usePodSelector(clusterId, ref, true);
  const nodeIPs = useNodeIPs(clusterId);
  const labelSelector = selector
    ? selector.empty
      ? ''
      : selector.labelSelector
    : fallbackSelector;
  const namespace = ref.namespace;
  const name = ref.name ?? '';
  // 选择器为空（或没有命名空间）时不请求，直接按没有容器组处理
  const listable = !!labelSelector && !!namespace;

  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: [
      'k8s',
      'detail',
      'workload',
      'pods',
      clusterId,
      namespace,
      labelSelector,
    ],
    // 列不出来时抛出：页面显示错误与重试，而不是「没有容器组」
    queryFn: () =>
      listRowsStrict(clusterId, GVRS.pod, namespace, { labelSelector }),
    enabled: listable,
    // 选择器由对象自带的换成服务端解析的那一刻，继续显示已列出的容器组
    placeholderData: (previous) => previous,
  });
  const { refetch } = query;
  const loadError = useLoadError(query);
  const rows = listable ? (query.data?.rows ?? NO_ROWS) : NO_ROWS;
  // 选择器还不知道：保持加载中
  const loading =
    labelSelector === undefined ? true : listable && query.isFetching;

  const reload = useCallback(async () => {
    if (listable) await refetch();
  }, [listable, refetch]);

  const pods = useMemo<WorkloadPod[]>(
    () =>
      rows
        .filter((row) => matchWorkloadPod(row.name, kind, name))
        .map((row) => toWorkloadPod(row, nodeIPs)),
    [rows, kind, name, nodeIPs],
  );

  return {
    loading,
    pods,
    reload,
    error: listable ? loadError : undefined,
    truncated: listable && query.data?.truncated === true,
  };
};

export default useWorkloadPods;
