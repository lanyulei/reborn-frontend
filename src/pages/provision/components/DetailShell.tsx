/** 详情页外壳：返回链接 + 卡片；加载中 / 加载失败的占位。 */
import { LeftOutlined } from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { history } from '@umijs/max';
import { Button, Card, Result, Skeleton } from 'antd';
import type React from 'react';
import { useT } from '@/utils/i18n';

export const DetailShell: React.FC<{
  backTo: string;
  backText: string;
  loading?: boolean;
  /** 加载失败的提示；有值时不渲染 children */
  error?: string;
  onRetry?: () => void;
  children?: React.ReactNode;
}> = ({ backTo, backText, loading, error, onRetry, children }) => {
  const t = useT();
  return (
    <PageContainer title={false}>
      <Button
        type="link"
        icon={<LeftOutlined />}
        style={{ paddingInline: 0, marginBottom: 12 }}
        onClick={() => history.push(backTo)}
      >
        {backText}
      </Button>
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
