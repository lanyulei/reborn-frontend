/**
 * 统计页的一块内容（各模块统计页共用）：各块各取各的，互不拖累。
 * - useStatBlock  取数状态。换参数 / 重试期间保留上一次的结果（数据或失败文案）只转圈，新结果回来再换；
 *                 所以失败也作为结果留存，而不是抛给 react-query。
 * - StatBlock     外框。首次加载转圈、失败给出文案与重试、有数据时渲染正文。
 */
import { ReloadOutlined } from '@ant-design/icons';
import { useQuery } from '@umijs/max';
import { Alert, Button, Card, Spin } from 'antd';
import type React from 'react';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

export interface StatBlockState<T> {
  data?: T;
  error?: string;
  loading: boolean;
  reload: () => void;
}

/**
 * @param key      查询键：模块 + 块名 + 这块数据依赖的全部参数，任一变化即重新取数
 * @param load     取数（请求须 silent：失败由这一块自己展示，不再弹全局提示）
 * @param errorText 把异常转成给用户看的文案（各域的 getXxxErrorMessage）
 */
export const useStatBlock = <T,>(
  key: readonly unknown[],
  load: () => Promise<T>,
  errorText: (error: unknown) => string,
): StatBlockState<T> => {
  const {
    data: settled,
    isFetching,
    refetch,
  } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: key,
    placeholderData: (previous) => previous,
    queryFn: async (): Promise<{ data?: T; error?: string }> => {
      try {
        return { data: await load() };
      } catch (e) {
        return { error: errorText(e) };
      }
    },
  });
  return {
    data: settled?.data,
    error: settled?.error,
    loading: isFetching,
    reload: () => void refetch(),
  };
};

export const StatBlock = <T,>({
  title,
  extra,
  state,
  bare,
  failedTitle,
  children,
}: {
  title?: string;
  extra?: React.ReactNode;
  state: StatBlockState<T>;
  /** 不套卡片（指标卡本身带边框，直接铺在页面上） */
  bare?: boolean;
  /** 失败提示的标题；缺省「加载失败」 */
  failedTitle?: string;
  children: (data: T) => React.ReactNode;
}) => {
  const t = useT();
  const body =
    state.error !== undefined ? (
      <Alert
        type="error"
        showIcon
        title={failedTitle ?? t('component.stats.loadFailed')}
        description={state.error}
        action={
          <Button
            size="small"
            icon={<ReloadOutlined />}
            loading={state.loading}
            onClick={state.reload}
          >
            {t('common.action.retry')}
          </Button>
        }
      />
    ) : state.data === undefined ? (
      <div className="py-12 text-center">
        <Spin />
      </div>
    ) : (
      <Spin spinning={state.loading}>{children(state.data)}</Spin>
    );
  if (bare) return <>{body}</>;
  return (
    <Card variant="outlined" title={title} extra={extra} className="h-full">
      {body}
    </Card>
  );
};

export default StatBlock;
