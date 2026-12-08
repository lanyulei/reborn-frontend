/**
 * 创建向导访问集群的辅助函数。向导只读取候选项（命名空间、已有对象的名称 / 内容），
 * 不直接写集群：生成的清单统一交给清单弹窗（ManifestModal）预检后提交。
 */
import { useQuery } from '@umijs/max';
import { useId, useState } from 'react';
import {
  getObject,
  listNamespaceOptions,
  listResources,
} from '@/services/k8s/resource';
import type { GVR, K8sObject, ListRow } from '@/services/k8s/typings';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

export { GVRS } from '@/features/k8s/meta';
export { parseObject, toYaml } from '../../components/workloadForm';

/** 候选项取不到时的空名称清单（稳定引用） */
export const NO_NAMES: string[] = [];

/**
 * 「启用轮次」：active 每次从 false 变为 true 加一。放进 queryKey 后，每次重新打开 / 重新启用
 * 都是一次全新的查询——必定重新请求，且不会先显示上一轮的结果（与原先 effect 里的取数一致）。
 */
export const useActiveRound = (active: boolean): number => {
  const [state, setState] = useState({ active, round: 0 });
  const round =
    state.active !== active && active ? state.round + 1 : state.round;
  // 渲染期间按入参校正状态：本次渲染直接用新的轮次，不多一次提交
  if (state.active !== active) {
    setState({ active, round });
  }
  return round;
};

/** 当前用户在该集群可见的命名空间（取不到时为空数组，向导里可手输） */
export const useNamespaceOptions = (
  clusterId: string,
): { namespaces: string[]; loading: boolean } => {
  // 每个调用方各自请求，互不复用
  const id = useId();
  const { data, isFetching } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['k8s', 'forms', 'namespace-options', id, clusterId],
    // 失败即为空清单：在这里接住错误，让「空」成为这次查询的结果，
    // 之后切换集群时保留的就是它，而不是更早一次成功的清单
    queryFn: async () => {
      try {
        return (
          (await listNamespaceOptions(clusterId, { silent: true })).items ?? []
        );
      } catch {
        return NO_NAMES;
      }
    },
    // 切换集群时先保留原有候选项，新结果到达后再替换
    placeholderData: (previous) => previous,
  });
  return { namespaces: data ?? NO_NAMES, loading: isFetching };
};

/** 后端单页上限 */
const PAGE_SIZE = 200;
/** 候选项至多取这么多页（1000 条）：再多的下拉没有意义，改为手输 */
const MAX_PAGES = 5;

/** 把某类资源的行逐页收进 rows；返回是否因达到页数上限而没取完。请求失败时抛出（已取到的留在 rows 里） */
const collectRows = async (
  rows: ListRow[],
  clusterId: string,
  gvr: GVR,
  namespace?: string,
  extra?: { labelSelector?: string; keyword?: string },
): Promise<boolean> => {
  let token: string | undefined;
  for (let page = 1; page <= MAX_PAGES; page += 1) {
    const res = await listResources(
      clusterId,
      {
        ...gvr,
        namespace: namespace || undefined,
        pageSize: PAGE_SIZE,
        sortBy: 'name',
        ...extra,
        // 走缓存的资源按页码翻页，其余资源用集群的 continue 令牌
        ...(token ? { continue: token } : { page }),
      },
      { silent: true },
    );
    const batch = res.rows ?? [];
    rows.push(...batch);
    token = res.continue || undefined;
    const more = res.capabilities?.cached
      ? batch.length === PAGE_SIZE
      : Boolean(token);
    if (!more) return false;
  }
  return true;
};

/**
 * 列出某类资源的行（按名称排序，自动翻页，至多 1000 条）。namespace 为空 = 全部命名空间 / 集群级资源。
 * 失败（无权限等）返回已取到的部分（可能为空）：候选项取不到时表单仍可手输。
 * 只用于表单候选项；展示事实数据（详情页的关联对象）用 listRowsStrict，失败与截断要让用户看到。
 */
export const listRows = async (
  clusterId: string,
  gvr: GVR,
  namespace?: string,
  extra?: { labelSelector?: string; keyword?: string },
): Promise<ListRow[]> => {
  const rows: ListRow[] = [];
  try {
    await collectRows(rows, clusterId, gvr, namespace, extra);
  } catch {
    // 返回已取到的部分
  }
  return rows;
};

export type ListRowsResult = {
  rows: ListRow[];
  /** 超过 1000 条，只取回了按名称排在前面的部分 */
  truncated: boolean;
};

/** 单次 listRows / listRowsStrict 至多取回的行数（截断提示文案用） */
export const LIST_ROWS_LIMIT = PAGE_SIZE * MAX_PAGES;

/**
 * 与 listRows 相同的取数，但请求失败时抛出（请求本身不弹提示，由调用方展示错误并提供重试），
 * 并告知结果是否被截断。
 */
export const listRowsStrict = async (
  clusterId: string,
  gvr: GVR,
  namespace?: string,
  extra?: { labelSelector?: string; keyword?: string },
): Promise<ListRowsResult> => {
  const rows: ListRow[] = [];
  const truncated = await collectRows(rows, clusterId, gvr, namespace, extra);
  return { rows, truncated };
};

/** 某类资源的名称清单 */
export const listNames = async (
  clusterId: string,
  gvr: GVR,
  namespace?: string,
): Promise<string[]> =>
  (await listRows(clusterId, gvr, namespace)).map((row) => row.name);

/** 取一个对象的原文；取不到返回 undefined */
export const fetchObject = async (
  clusterId: string,
  gvr: GVR,
  name: string,
  namespace?: string,
): Promise<K8sObject | undefined> => {
  try {
    const res = await getObject(
      clusterId,
      { ...gvr, namespace: namespace || undefined, name },
      { silent: true },
    );
    return res.object;
  } catch {
    return undefined;
  }
};
