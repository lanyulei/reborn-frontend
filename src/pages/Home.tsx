import { PageContainer } from '@ant-design/pro-components';
import { FormattedMessage, useModel } from '@umijs/max';
import { Typography, theme } from 'antd';
import React from 'react';
import { OnboardingCard } from '@/features/system/OnboardingCard';

const Home: React.FC = () => {
  const { token } = theme.useToken();
  const { initialState } = useModel('@@initialState');
  const { currentUser } = initialState ?? {};

  return (
    <PageContainer title={false}>
      <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
        <Typography.Title level={2} style={{ marginBottom: 8 }}>
          <FormattedMessage
            id="pages.home.welcomeTitle"
            defaultMessage="欢迎登录 LanYuLei"
          />
        </Typography.Title>
        <Typography.Text
          type="secondary"
          style={{ fontSize: token.fontSizeLG }}
        >
          <FormattedMessage
            id="pages.home.welcomeDesc"
            defaultMessage="{name}，您已成功登录，祝您使用愉快！"
            values={{
              name: currentUser?.nickname || currentUser?.username || '',
            }}
          />
        </Typography.Text>
      </div>
      {/* 上手清单：仅有「系统状态」权限且还有未完成步骤时出现，其余情况不渲染 */}
      <OnboardingCard />
    </PageContainer>
  );
};

export default Home;
