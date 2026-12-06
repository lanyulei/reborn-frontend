/**
 * 「让助手分析」抽屉：ExplainCicdRunFailure → 一句话结论、失败分类、可能原因、修复建议与相关链接。
 * 功能开关关闭 / AI 未部署按提示展示；失败可重试。
 */
import { ReloadOutlined } from '@ant-design/icons';
import { Link, useQuery } from '@umijs/max';
import { Alert, Button, Drawer, Space, Spin, Tag, Typography } from 'antd';
import type React from 'react';
import { SectionTitle } from '@/components/SectionTitle';
import { isAssistUnavailable } from '@/features/cicd/GeneratePipelineModal';
import { explainCicdRunFailure } from '@/services/cicd/assist';
import { getCicdErrorMessage } from '@/services/cicd/request';
import type { ExplainCicdRunFailureResponse } from '@/services/cicd/typingsInsight';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

const CATEGORY_COLOR: Record<string, string> = {
  user: 'blue',
  config: 'gold',
  policy: 'purple',
  infra: 'red',
  waiting: 'default',
};
const KNOWN_CATEGORIES = Object.keys(CATEGORY_COLOR);

const Bullets: React.FC<{ title: string; items?: string[] }> = ({
  title,
  items,
}) => {
  if (!items?.length) return null;
  return (
    <>
      <SectionTitle style={{ margin: '16px 0 8px' }}>{title}</SectionTitle>
      <ul style={{ margin: 0, paddingInlineStart: 20 }}>
        {items.map((item) => (
          <li key={item} style={{ whiteSpace: 'pre-wrap' }}>
            {item}
          </li>
        ))}
      </ul>
    </>
  );
};

export const ExplainDrawer: React.FC<{
  runId: string;
  number?: string;
  onClose: () => void;
}> = ({ runId, number, onClose }) => {
  const t = useT();
  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'run', runId, 'explain'],
    queryFn: async (): Promise<{
      result?: ExplainCicdRunFailureResponse;
      failure?: unknown;
    }> => {
      try {
        return { result: await explainCicdRunFailure(runId) };
      } catch (failure) {
        return { failure };
      }
    },
  });
  const result = query.data?.result;
  const failure = query.data?.failure;
  const category = result?.category;

  return (
    <Drawer
      open
      size={560}
      title={t('pages.cicd.assist.explain.title', { number: number ?? '' })}
      onClose={onClose}
      destroyOnHidden
      extra={
        <Button
          icon={<ReloadOutlined />}
          loading={query.isFetching}
          onClick={() => void query.refetch()}
        >
          {t('pages.cicd.assist.explain.retry')}
        </Button>
      }
    >
      {query.isFetching && !query.data ? (
        <Space style={{ width: '100%', justifyContent: 'center', padding: 32 }}>
          <Spin />
          <Typography.Text type="secondary">
            {t('pages.cicd.assist.explain.loading')}
          </Typography.Text>
        </Space>
      ) : failure !== undefined ? (
        <Alert
          type={isAssistUnavailable(failure) ? 'warning' : 'error'}
          showIcon
          title={getCicdErrorMessage(failure)}
        />
      ) : result ? (
        <>
          <Space align="start" wrap>
            {category && (
              <Tag color={CATEGORY_COLOR[category] ?? 'default'}>
                {KNOWN_CATEGORIES.includes(category)
                  ? t(`pages.cicd.assist.category.${category}`)
                  : category}
              </Tag>
            )}
          </Space>
          <SectionTitle style={{ margin: '16px 0 8px' }}>
            {t('pages.cicd.assist.explain.conclusion')}
          </SectionTitle>
          <Typography.Paragraph style={{ whiteSpace: 'pre-wrap' }}>
            {result.conclusion || t('common.empty')}
          </Typography.Paragraph>
          <Bullets
            title={t('pages.cicd.assist.explain.causes')}
            items={result.causes}
          />
          <Bullets
            title={t('pages.cicd.assist.explain.fixes')}
            items={result.fixes}
          />
          {(result.links?.length ?? 0) > 0 && (
            <>
              <SectionTitle style={{ margin: '16px 0 8px' }}>
                {t('pages.cicd.assist.explain.links')}
              </SectionTitle>
              <Space orientation="vertical" size={4}>
                {(result.links ?? []).map((link) =>
                  link.url?.startsWith('/') ? (
                    <Link key={`${link.title}${link.url}`} to={link.url}>
                      {link.title || link.url}
                    </Link>
                  ) : (
                    <a
                      key={`${link.title}${link.url}`}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {link.title || link.url}
                    </a>
                  ),
                )}
              </Space>
            </>
          )}
        </>
      ) : null}
    </Drawer>
  );
};
