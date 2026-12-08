import {
  DingtalkOutlined,
  LockOutlined,
  LoginOutlined,
  UserOutlined,
  WechatWorkOutlined,
} from '@ant-design/icons';
import { LoginForm, ProFormText } from '@ant-design/pro-components';
import {
  FormattedMessage,
  Helmet,
  SelectLang,
  useIntl,
  useModel,
  useQuery,
} from '@umijs/max';
import { Alert, App, Button, Divider, Flex, Tabs } from 'antd';
import { createStyles } from 'antd-style';
import React, { useState } from 'react';
import { Footer } from '@/components';
import {
  getSafeRedirectUrl,
  startExternalAuth,
  useEnterApp,
} from '@/features/identity/flow';
import { login } from '@/services/system/auth';
import { ldapLogin, listLoginProviders } from '@/services/system/identity';
import { getErrorMessage } from '@/services/system/request';
import type { IdentityProviderType } from '@/services/system/typings';
import { setTokens } from '@/utils/auth';
import { encodeSensitive } from '@/utils/encoding';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

/** 登录方式里「密码登录」的 key；其余 key 是 LDAP 身份源的编码（编码不含冒号，不会撞） */
const PASSWORD_METHOD = ':password';

/** 跳转授权按钮的图标：有品牌图标的用品牌图标，其余用中性图标 */
const PROVIDER_ICONS: Partial<Record<IdentityProviderType, React.ReactNode>> = {
  dingtalk: <DingtalkOutlined />,
  wecom: <WechatWorkOutlined />,
};

const useStyles = createStyles(({ token }) => {
  return {
    lang: {
      width: 42,
      height: 42,
      lineHeight: '42px',
      position: 'fixed',
      right: 16,
      borderRadius: token.borderRadius,
      ':hover': {
        backgroundColor: token.colorBgTextHover,
      },
    },
    container: {
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      overflow: 'auto',
      backgroundImage:
        "url('https://mdn.alipayobjects.com/yuyan_qk0oxh/afts/img/V-_oS6r-i7wAAAAAAAAAAAAAFl94AQBr')",
      backgroundSize: '100% 100%',
    },
  };
});

const Lang = () => {
  const { styles } = useStyles();

  return (
    <div className={styles.lang} data-lang>
      {SelectLang && <SelectLang />}
    </div>
  );
};

const LoginMessage: React.FC<{
  content: string;
}> = ({ content }) => {
  return (
    <Alert
      style={{
        marginBottom: 24,
      }}
      title={content}
      type="error"
      showIcon
    />
  );
};

const Login: React.FC = () => {
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [method, setMethod] = useState(PASSWORD_METHOD);
  const [redirecting, setRedirecting] = useState<string>();
  const { initialState } = useModel('@@initialState');
  const enterApp = useEnterApp();
  // settings 的 logo 不在 ProSettings 类型内（见 app.tsx 合并逻辑），收窄读取；
  // 子标题仅登录页展示：直接读 systemConfig（不进 settings，避免 ProLayout
  // 向各页面页头下发 subTitle）
  const branding = initialState?.settings as
    | { title?: string; logo?: string }
    | undefined;
  const configSubTitle = (
    initialState?.systemConfig as { subTitle?: string } | undefined
  )?.subTitle;
  const { styles } = useStyles();
  const { message } = App.useApp();
  const intl = useIntl();

  // 三方登录入口：取不到或为空时登录页与只有密码登录时完全一样
  const { data: providers = [] } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['auth', 'login-providers'],
    queryFn: () =>
      listLoginProviders()
        .then((res) => res.items ?? [])
        .catch(() => []),
  });
  const ldapProviders = providers.filter((item) => item.type === 'ldap');
  const redirectProviders = providers.filter((item) => item.type !== 'ldap');

  const redirectParam = () =>
    new URL(window.location.href).searchParams.get('redirect');

  /** 跳转授权：成功即整页离开；身份源的授权页自带扫码与一键授权 */
  const handleExternal = async (provider: string) => {
    setErrorMessage('');
    setRedirecting(provider);
    try {
      await startExternalAuth('login', provider, redirectParam());
    } catch (error) {
      setRedirecting(undefined);
      setErrorMessage(
        getErrorMessage(
          error,
          intl.formatMessage({ id: 'pages.login.external.startFailed' }),
        ),
      );
    }
  };

  const handleSubmit = async (values: {
    username: string;
    password: string;
  }) => {
    setErrorMessage('');
    try {
      const credentials = {
        username: values.username,
        password: encodeSensitive(values.password),
      };
      const result =
        method === PASSWORD_METHOD
          ? await login(credentials)
          : await ldapLogin({ provider: method, ...credentials });
      setTokens(result.accessToken, result.refreshToken, result.expiresIn);
      const defaultLoginSuccessMessage = intl.formatMessage({
        id: 'pages.login.success',
        defaultMessage: '登录成功！',
      });
      message.success(defaultLoginSuccessMessage);
      await enterApp(getSafeRedirectUrl(redirectParam()));
    } catch (error) {
      setErrorMessage(
        getErrorMessage(
          error,
          intl.formatMessage({
            id: 'pages.login.failure',
            defaultMessage: '登录失败，请重试！',
          }),
        ),
      );
    }
  };

  return (
    <div className={styles.container}>
      <Helmet>
        <title>
          {intl.formatMessage({
            id: 'menu.login',
            defaultMessage: '登录页',
          })}
          {branding?.title && ` - ${branding.title}`}
        </title>
      </Helmet>
      <Lang />
      <div
        style={{
          flex: '1',
          padding: '32px 0',
        }}
      >
        <LoginForm
          contentStyle={{
            minWidth: 280,
            maxWidth: '75vw',
          }}
          logo={<img alt="logo" src={branding?.logo || '/logo.svg'} />}
          title={branding?.title || 'LanYuLei'}
          subTitle={
            configSubTitle ||
            intl.formatMessage({
              id: 'pages.layouts.userLayout.title',
            })
          }
          onFinish={async (values) => {
            await handleSubmit(
              values as { username: string; password: string },
            );
          }}
          actions={
            redirectProviders.length > 0 && (
              <>
                <Divider plain>
                  {intl.formatMessage({ id: 'pages.login.external.title' })}
                </Divider>
                <Flex vertical gap={8}>
                  {redirectProviders.map((item) => (
                    <Button
                      key={item.code}
                      block
                      icon={PROVIDER_ICONS[item.type] ?? <LoginOutlined />}
                      loading={redirecting === item.code}
                      disabled={!!redirecting && redirecting !== item.code}
                      onClick={() => handleExternal(item.code)}
                    >
                      {item.name}
                    </Button>
                  ))}
                </Flex>
              </>
            )
          }
        >
          {ldapProviders.length > 0 && (
            <Tabs
              centered
              activeKey={method}
              onChange={(key) => {
                setMethod(key);
                setErrorMessage('');
              }}
              items={[
                {
                  key: PASSWORD_METHOD,
                  label: intl.formatMessage({
                    id: 'pages.login.method.password',
                  }),
                },
                ...ldapProviders.map((item) => ({
                  key: item.code,
                  label: item.name,
                })),
              ]}
            />
          )}
          {errorMessage && <LoginMessage content={errorMessage} />}
          <ProFormText
            name="username"
            fieldProps={{
              size: 'large',
              prefix: <UserOutlined />,
            }}
            placeholder={intl.formatMessage({
              id: 'pages.login.username.placeholder',
              defaultMessage: '请输入用户名',
            })}
            rules={[
              {
                required: true,
                message: (
                  <FormattedMessage
                    id="pages.login.username.required"
                    defaultMessage="请输入用户名!"
                  />
                ),
              },
            ]}
          />
          <ProFormText.Password
            name="password"
            fieldProps={{
              size: 'large',
              prefix: <LockOutlined />,
            }}
            placeholder={intl.formatMessage({
              id: 'pages.login.password.placeholder',
              defaultMessage: '请输入密码',
            })}
            rules={[
              {
                required: true,
                message: (
                  <FormattedMessage
                    id="pages.login.password.required"
                    defaultMessage="请输入密码！"
                  />
                ),
              },
            ]}
          />
        </LoginForm>
      </div>
      <Footer />
    </div>
  );
};

export default Login;
