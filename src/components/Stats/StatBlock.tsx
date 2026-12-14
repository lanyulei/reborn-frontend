/**
 * 统计页的一块内容（各模块统计页共用）：各块各取各的，互不拖累。
 * - useStatBlock  取数状态。换参数 / 重试期间保留上一次的结果（数据或失败文案）只转圈，新结果回来再换；
 *                 所以失败也作为结果留存，而不是抛给 react-query。
 * - StatBlock     外框。首次加载转圈、失败给出文案与重试、有数据时渲染正文。
 * - StatFailures  一页有好几块时，把各块的失败合成页面顶部的一条提示（原因去重、一个重试）；配合 StatBlock 的
 *                 quiet，块内只留一行不起眼的说明，不再每块各出一个错误框。
 */
import { ReloadOutlined } from '@ant-design/icons';
import { useQuery } from '@umijs/max';
import { Alert, Button, Card, Spin, Typography } from 'antd';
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
  quiet,
  failedTitle,
  children,
}: {
  title?: string;
  extra?: React.ReactNode;
  state: StatBlockState<T>;
  /** 不套卡片（指标卡本身带边框，直接铺在页面上） */
  bare?: boolean;
  /**
   * 失败时不出错误框：页面顶部已经有 StatFailures 汇总。带卡片的块里留一行灰色说明与重试，
   * 不套卡片的块（指标卡）什么都不画。
   */
  quiet?: boolean;
  /** 失败提示的标题；缺省「加载失败」 */
  failedTitle?: string;
  children: (data: T) => React.ReactNode;
}) => {
  const t = useT();
  if (quiet && bare && state.error !== undefined) return null;
  const body =
    state.error !== undefined ? (
      quiet ? (
        <div className="py-8 text-center">
          <Typography.Text type="secondary">
            {failedTitle ?? t('component.stats.loadFailed')}
          </Typography.Text>
          <Button
            type="link"
            size="small"
            loading={state.loading}
            onClick={state.reload}
          >
            {t('common.action.retry')}
          </Button>
        </div>
      ) : (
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
      )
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

/**
 * 一页里各块的失败合成一条提示：只占一行，原因相同的只写一次，重试把失败的几块一起重取。没有失败时不渲染。
 */
export const StatFailures: React.FC<{
  states: StatBlockState<unknown>[];
  className?: string;
}> = ({ states, className }) => {
  const t = useT();
  const failed = states.filter((state) => state.error !== undefined);
  if (failed.length === 0) return null;
  const reasons = [...new Set(failed.map((state) => state.error))].filter(
    Boolean,
  );
  const title =
    failed.length === states.length
      ? t('component.stats.loadFailed')
      : t('component.stats.loadFailedPartial');
  return (
    <Alert
      className={className}
      type="error"
      showIcon
      title={reasons.length > 0 ? `${title}：${reasons.join('；')}` : title}
      action={
        <Button
          type="link"
          size="small"
          icon={<ReloadOutlined />}
          loading={failed.some((state) => state.loading)}
          onClick={() => {
            for (const state of failed) state.reload();
          }}
        >
          {t('common.action.retry')}
        </Button>
      }
    />
  );
};

export default StatBlock;
