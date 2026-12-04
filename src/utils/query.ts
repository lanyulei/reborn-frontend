import { useRef } from 'react';

/**
 * 页面取数的 react-query 口径（服务端数据一律走 useQuery，见 CLAUDE.md「State」）。
 *
 * PAGE_QUERY_OPTIONS 与原先手写的「useEffect 里请求 + useState 存结果」行为一致：
 * - 每次进入页面（组件挂载）、每次参数变化各请求一次；离开页面即丢弃结果，不跨页面缓存，
 *   所以再次进入不会先闪出上一次的旧数据；
 * - 失败不自动重试（请求层已经提示过）；切回窗口、网络重连时不自动刷新。
 * - 离线时照常发出请求并失败（networkMode: 'always'）：缺省的 online 模式会把请求挂起，
 *   页面一直停在加载态；原先的写法是立刻失败并走各自的失败分支。
 *
 * 需要跨页面复用的参考数据（选项、名称映射）另用带 staleTime 的口径，
 * 见 @/features/monitor/hooks 的 REFERENCE_QUERY_OPTIONS。
 */
export const PAGE_QUERY_OPTIONS = {
  networkMode: 'always',
  retry: false,
  refetchOnWindowFocus: false,
  refetchOnReconnect: false,
  staleTime: 0,
  gcTime: 0,
} as const;

/**
 * 最近一次有值的结果，用来还原原先「请求失败时不动已有数据」的写法：换查询条件后新结果还没
 * 回来、或新请求失败时，继续显示上一次成功的数据（配合 isError 显示错误提示）。
 * react-query 换键后失败的查询没有数据，placeholderData 也只在加载期间生效，所以要自己留。
 *
 * 只用于原先失败时保留旧数据的地方。原先失败即清空的，改为在 queryFn 里接住错误、返回空值
 * （并配合 placeholderData 在加载期间保留上一次的结果），否则下一次加载会把更早的成功数据带回来。
 */
export const useLastDefined = <T>(value: T | undefined): T | undefined => {
  const last = useRef(value);
  if (value !== undefined) last.current = value;
  return last.current;
};

/**
 * 一次加载结束时才更新的错误，用来还原原先「失败时 setError、成功时才清掉」的写法：重新加载
 * （重试、换条件）期间继续显示上一次的错误，直到这次加载有了结果。react-query 在没有数据的
 * 查询重新请求时会先把错误清掉，所以要自己留。
 */
export const useSettledError = (error: unknown, fetching: boolean): unknown => {
  const settled = useRef<unknown>(null);
  if (!fetching) settled.current = error ?? null;
  return settled.current;
};
