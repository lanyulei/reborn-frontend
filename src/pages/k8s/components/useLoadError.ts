import { getK8sErrorMessage } from '@/services/k8s/request';
import { useSettledError } from '@/utils/query';

/**
 * 读取失败的提示文案：重新加载（或换参数）期间上一次的错误继续显示，直到这次加载有了结果
 * （口径见 @/utils/query 的 useSettledError）。
 */
export const useLoadError = (query: {
  error: unknown;
  isFetching: boolean;
}): string | undefined => {
  const settled = useSettledError(query.error, query.isFetching);
  return settled ? getK8sErrorMessage(settled) : undefined;
};
