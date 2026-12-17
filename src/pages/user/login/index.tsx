import {
  DingtalkOutlined,
  LoginOutlined,
  WechatWorkOutlined,
} from '@ant-design/icons';
import {
  FormattedMessage,
  Helmet,
  SelectLang,
  useIntl,
  useModel,
  useQuery,
} from '@umijs/max';
import {
  Alert,
  Button,
  ConfigProvider,
  Flex,
  Form,
  Input,
  Tabs,
  Tooltip,
} from 'antd';
import { createStyles } from 'antd-style';
import React, { useState } from 'react';
import { Footer } from '@/components';
import { startExternalAuth, useFinishLogin } from '@/features/identity/flow';
import MfaChallenge from '@/features/identity/MfaChallenge';
import { login, type MfaMethod } from '@/services/system/auth';
import { ldapLogin, listLoginProviders } from '@/services/system/identity';
import { getErrorMessage } from '@/services/system/request';
import type { IdentityProviderType } from '@/services/system/typings';
import { encodeSensitive } from '@/utils/encoding';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

/** 登录方式里「密码登录」的 key；其余 key 是 LDAP 身份源的编码（编码不含冒号，不会撞） */
const PASSWORD_METHOD = ':password';

/** 跳转授权按钮的图标：有品牌图标的用品牌图标，其余用中性图标 */
const PROVIDER_ICONS: Partial<Record<IdentityProviderType, React.ReactNode>> = {
  dingtalk: <DingtalkOutlined />,
  wecom: <WechatWorkOutlined />,
};

/** 登录页固定浅色视觉稿：配色取自设计稿，不随主题色变化 */
const ACCENT = '#4788ec';
const PAGE_BG = '#f0f2fb';
/** 卡片提亮后输入框与胶囊按钮靠这条浅边与卡片底色区分 */
const INPUT_BORDER = '#e1e7f7';
const CARD_THEME = {
  token: { colorPrimary: ACCENT, borderRadius: 4, controlHeightLG: 46 },
};

const useStyles = createStyles(({ token, css, responsive }) => {
  return {
    lang: css`
      position: fixed;
      top: 8px;
      right: 16px;
      z-index: 2;
      width: 42px;
      height: 42px;
      line-height: 42px;
      border-radius: ${token.borderRadius}px;
      &:hover {
        background-color: ${token.colorBgTextHover};
      }
    `,
    /* 整页铺满：左侧等距插画与斜向地面都在背景图里，锚定左下角 */
    container: css`
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      overflow: auto;
      background: ${PAGE_BG} url('/login-bg.webp') left bottom / 100% auto
        no-repeat;
    `,
    main: css`
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding: 24px 10.6vw 24px 24px;
      ${responsive.lg} {
        justify-content: center;
        padding: 24px;
      }
    `,
    cardWrap: css`
      position: relative;
      width: clamp(440px, 33.6vw, 594px);
      max-width: 100%;
    `,
    /* 卡片两角的叠层三角装饰，压在卡片下面，被毛玻璃虚化一角 */
    deco: css`
      position: absolute;
      width: 104px;
      height: 104px;
      pointer-events: none;
      ${responsive.lg} {
        display: none;
      }
    `,
    decoTop: css`
      top: -64px;
      right: -60px;
    `,
    decoBottom: css`
      right: -164px;
      bottom: -72px;
      transform: rotate(-8deg);
    `,
    /* 右侧毛玻璃登录卡片：开启三方登录后内容变高，垂直留白按视口收一档，避免中段挤、上下空 */
    card: css`
      position: relative;
      padding: clamp(36px, 8vh, 88px) clamp(24px, 6.3vw, 112px)
        clamp(36px, 9vh, 104px);
      border-radius: 40px;
      border: 1px solid ${token.colorWhite};
      background: linear-gradient(
        145deg,
        rgba(255, 255, 255, 0.94),
        rgba(247, 249, 255, 0.88)
      );
      backdrop-filter: blur(22px);
      box-shadow:
        0 40px 80px -24px rgba(88, 104, 214, 0.45),
        0 8px 24px -8px rgba(88, 104, 214, 0.2);
    `,
    brand: css`
      display: flex;
      align-items: center;
      gap: 8px;
      color: ${ACCENT};
      font-size: 22px;
      font-weight: 600;
      line-height: 1.3;
      img {
        height: 24px;
      }
    `,
    heading: css`
      margin: 10px 0 24px;
      font-size: 34px;
      font-weight: 600;
      line-height: 1.3;
      color: ${token.colorTextHeading};
    `,
    /* 仅在系统配置了登录页子标题时出现 */
    subTitle: css`
      margin: -12px 0 24px;
      color: ${token.colorTextSecondary};
    `,
    /* 页签与下方表单的间距放在 .ant-tabs 自身上：nav 的内部 margin 会发生外边距折叠
       （实测表单第一项与页签零间距），移到外层后间距稳定为 20px */
    tabs: css`
      margin-bottom: 20px;
      .ant-tabs-nav {
        margin-bottom: 0;
      }
    `,
    form: css`
      .ant-form-item {
        margin-bottom: 24px;
      }
      && .ant-form-item-label {
        padding: 0 0 6px;
        line-height: 1;
      }
      && .ant-form-item-label > label {
        height: auto;
        font-size: ${token.fontSizeSM}px;
        color: ${token.colorText};
      }
      .ant-input-outlined {
        height: 46px;
        font-size: ${token.fontSize}px;
        background: ${token.colorBgContainer};
        &:not(.ant-input-status-error):not(:focus):not(:focus-within) {
          border-color: ${INPUT_BORDER};
        }
      }
      .ant-input-affix-wrapper,
      input.ant-input-outlined {
        padding-inline: 20px;
      }
    `,
    submit: css`
      margin-top: 16px;
      font-size: ${token.fontSizeLG}px;
      font-weight: 500;
      box-shadow: none;
    `,
    externalTitle: css`
      margin: 28px 0 12px;
      text-align: center;
      font-size: ${token.fontSizeSM}px;
      color: ${token.colorText};
    `,
    provider: css`
      flex: 1;
      height: 46px;
      font-size: 20px;
      border-color: ${INPUT_BORDER};
      box-shadow: none;
    `,
  };
});

/** 叠层三角装饰（设计稿里卡片右上、右下的半透明三角） */
const Deco: React.FC<{ className: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 104 104" aria-hidden="true">
    <defs>
      <linearGradient id="login-deco" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#a9bdf7" />
        <stop offset="1" stopColor="#5b84ee" />
      </linearGradient>
    </defs>
    {[0, 9, 18].map((offset) => (
      <polygon
        key={offset}
        points="4,2 78,10 44,84"
        fill="url(#login-deco)"
        opacity="0.38"
        transform={`translate(${offset} ${offset * 0.6})`}
      />
    ))}
  </svg>
);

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
        marginBottom: 20,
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
  const [submitting, setSubmitting] = useState(false);
  const [redirecting, setRedirecting] = useState<string>();
  // 第一步通过、账号开启了二次验证：卡片换成第二步（票据只在内存里，刷新页面即回到第一步）
  const [mfa, setMfa] = useState<{ token: string; methods: MfaMethod[] }>();
  const { initialState } = useModel('@@initialState');
  const finishLogin = useFinishLogin();
  // settings 的 logo 不在 ProSettings 类型内（见 app.tsx 合并逻辑），收窄读取；
  // 子标题仅登录页展示：直接读 systemConfig（不进 settings，避免 ProLayout
  // 向各页面页头下发 subTitle）
  const branding = initialState?.settings as
    | { title?: string; logo?: string }
    | undefined;
  const configSubTitle = (
    initialState?.systemConfig as { subTitle?: string } | undefined
  )?.subTitle;
  const { styles, cx } = useStyles();
  const intl = useIntl();

  const title = branding?.title || 'Reborn';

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
    setSubmitting(true);
    try {
      const credentials = {
        username: values.username,
        password: encodeSensitive(values.password),
      };
      const result =
        method === PASSWORD_METHOD
          ? await login(credentials)
          : await ldapLogin({ provider: method, ...credentials });
      if (result.mfaRequired && result.mfaToken) {
        setMfa({ token: result.mfaToken, methods: result.mfaMethods ?? [] });
        return;
      }
      await finishLogin(result, redirectParam());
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
    } finally {
      setSubmitting(false);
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
      <div className={styles.main}>
        <div className={styles.cardWrap}>
          <Deco className={cx(styles.deco, styles.decoTop)} />
          <Deco className={cx(styles.deco, styles.decoBottom)} />
          <ConfigProvider theme={CARD_THEME}>
            <div className={styles.card}>
              <div className={styles.brand}>
                <img alt="logo" src={branding?.logo || '/logo.svg'} />
                <span>{title}</span>
              </div>
              <div className={styles.heading}>
                {intl.formatMessage(
                  mfa
                    ? { id: 'pages.login.mfa.title' }
                    : { id: 'menu.login', defaultMessage: '登录' },
                )}
              </div>
              {mfa && (
                <MfaChallenge
                  mfaToken={mfa.token}
                  methods={mfa.methods}
                  onSuccess={(result) => finishLogin(result, redirectParam())}
                  onRestart={(text) => {
                    setMfa(undefined);
                    setErrorMessage(text ?? '');
                  }}
                />
              )}
              {!mfa && configSubTitle && (
                <div className={styles.subTitle}>{configSubTitle}</div>
              )}
              {!mfa && ldapProviders.length > 0 && (
                <Tabs
                  className={styles.tabs}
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
              {!mfa && errorMessage && <LoginMessage content={errorMessage} />}
              <Form<{ username: string; password: string }>
                className={styles.form}
                hidden={!!mfa}
                layout="vertical"
                requiredMark={false}
                size="large"
                onFinish={handleSubmit}
              >
                <Form.Item
                  name="username"
                  label={intl.formatMessage({
                    id: 'pages.login.username.label',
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
                >
                  <Input
                    placeholder={intl.formatMessage({
                      id: 'pages.login.username.placeholder',
                      defaultMessage: '请输入用户名',
                    })}
                  />
                </Form.Item>
                <Form.Item
                  name="password"
                  label={intl.formatMessage({
                    id: 'pages.login.password.label',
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
                >
                  <Input.Password
                    placeholder={intl.formatMessage({
                      id: 'pages.login.password.placeholder',
                      defaultMessage: '请输入密码',
                    })}
                  />
                </Form.Item>
                <Button
                  className={styles.submit}
                  type="primary"
                  htmlType="submit"
                  block
                  loading={submitting}
                >
                  {intl.formatMessage({ id: 'pages.login.submit' })}
                </Button>
              </Form>
              {!mfa && redirectProviders.length > 0 && (
                <>
                  <div className={styles.externalTitle}>
                    {intl.formatMessage({ id: 'pages.login.external.title' })}
                  </div>
                  <Flex gap={12}>
                    {redirectProviders.map((item) => (
                      <Tooltip key={item.code} title={item.name}>
                        <Button
                          className={styles.provider}
                          shape="round"
                          icon={PROVIDER_ICONS[item.type] ?? <LoginOutlined />}
                          aria-label={item.name}
                          loading={redirecting === item.code}
                          disabled={!!redirecting && redirecting !== item.code}
                          onClick={() => handleExternal(item.code)}
                        />
                      </Tooltip>
                    ))}
                  </Flex>
                </>
              )}
            </div>
          </ConfigProvider>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Login;
