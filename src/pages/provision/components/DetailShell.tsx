/** 详情页外壳：卡片；加载中 / 加载失败的占位。回到列表走面包屑与菜单，不放返回链接。 */
import { PageContainer } from '@ant-design/pro-components';
import { Button, Card, Result, Skeleton } from 'antd';
import type React from 'react';
import { useT } from '@/utils/i18n';

export const DetailShell: React.FC<{
  loading?: boolean;
  /** 加载失败的提示；有值时不渲染 children */
  error?: string;
  onRetry?: () => void;
  children?: React.ReactNode;
}> = ({ loading, error, onRetry, children }) => {
  const t = useT();
  return (
    <PageContainer title={false}>
      <Card variant="outlined">
        {loading ? (
          <Skeleton active />
        ) : error ? (
          <Result
            status="warning"
            title={error}
            extra={
              onRetry && (
                <Button onClick={onRetry}>{t('common.action.retry')}</Button>
              )
            }
          />
        ) : (
          children
        )}
      </Card>
    </PageContainer>
  );
};
