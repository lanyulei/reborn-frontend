/** 读取一个对象（以用户身份直接读自集群），带加载 / 错误状态与刷新。 */
import { useQuery } from '@umijs/max';
import { useCallback, useRef } from 'react';
import { getK8sErrorMessage } from '@/services/k8s/request';
import { getObject } from '@/services/k8s/resource';
import type { ResourceRef } from '@/services/k8s/typings';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';

const useObject = (clusterId: string, ref: ResourceRef) => {
  // 调用方每次渲染都可能新建 ref 对象：按内容比较
  const key = JSON.stringify(ref);
  const {
    data: fresh,
    isFetching,
    error,
    refetch,
  } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['k8s', 'detail', 'object', clusterId, key],
    queryFn: () =>
      getObject(clusterId, JSON.parse(key) as ResourceRef, { silent: true }),
  });

  // 读取失败（含换集群后失败）时保留上一次读到的对象
  const data = useLastDefined(fresh);
  // 错误提示只在一次读取结束时更新：重新读取期间仍显示上一次的错误
  const settledError = useRef<string>(undefined);
  if (!isFetching) {
    settledError.current = error ? getK8sErrorMessage(error) : undefined;
  }

  const reload = useCallback(async () => {
    await refetch();
  }, [refetch]);

  return {
    data,
    loading: isFetching,
    error: settledError.current,
    reload,
  };
};

export default useObject;
