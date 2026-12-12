import { history } from '@umijs/max';
import { App, Button, Card, Result, Spin } from 'antd';
import React, { useEffect, useRef, useState } from 'react';
import {
  EXTERNAL_CALLBACK_PATH,
  type ExternalAuthMode,
  takePendingExternalAuth,
  useEnterApp,
  useFinishLogin,
} from '@/features/identity/flow';
import MfaChallenge from '@/features/identity/MfaChallenge';
import type { MfaMethod } from '@/services/system/auth';
import {
  getErrorReason,
  getErrorStatus,
} from '@/services/system/domainRequest';
import {
  completeExternalLogin,
  completeIdentityBind,
} from '@/services/system/identity';
import { type Translate, useT } from '@/utils/i18n';

const BINDING_URL = '/account/settings?tab=binding';

interface Failure {
  mode: ExternalAuthMode;
  text: string;
  /** 登录页的 ?redirect= 原值：回登录页时带回去 */
  redirect: string | null;
}

/** 后端拒绝的原因 → 给用户的说明；细分不了的一律是通用的「没有完成」 */
const rejectionText = (
  error: unknown,
  mode: ExternalAuthMode,
  t: Translate,
): string => {
  if (getErrorStatus(error) === 429) return t('app.request.tooFrequent');
  switch (getErrorReason(error)) {
    case 'EXTERNAL_ACCOUNT_UNBOUND':
      return t('pages.login.callback.unbound');
    case 'EXTERNAL_IDENTITY_BOUND':
      return t('pages.login.callback.identityBound');
    case 'ACCOUNT_DISABLED':
      return t('pages.login.callback.accountDisabled');
    default:
      return t(
        mode === 'bind'
          ? 'pages.login.callback.bindFailed'
          : 'pages.login.callback.failed',
      );
  }
};

/**
 * 三方登录回调页：身份源授权后浏览器回到这里（免登录、无主布局）。
 * 先在浏览器里核对 state 与发起授权时记下的一致（防登录 CSRF），一致才提交给后端换取令牌 / 完成绑定。
 */
const ExternalCallback: React.FC = () => {
  const t = useT();
  const { message } = App.useApp();
  const enterApp = useEnterApp();
  const finishLogin = useFinishLogin();
  const [failure, setFailure] = useState<Failure | null>(null);
  // 外部身份已确认、账号开启了二次验证：在本页完成第二步
  const [mfa, setMfa] = useState<{
    token: string;
    methods: MfaMethod[];
    redirect: string | null;
  }>();
  // state 在服务端是一次性的：StrictMode 下 effect 会跑两次，只处理第一次
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    const query = new URLSearchParams(window.location.search);
    const state = query.get('state');
    // 钉钉的授权码参数名是 authCode
    const code = query.get('code') || query.get('authCode');
    const denied = query.has('error') || query.has('error_description');
    // 读完即从地址栏去掉：授权码不留在地址与历史记录里，刷新也不会重复提交
    history.replace(EXTERNAL_CALLBACK_PATH);

    const pending = takePendingExternalAuth();
    const mode = pending?.mode ?? 'login';
    const redirect = pending?.redirect ?? null;
    const fail = (text: string) => setFailure({ mode, text, redirect });

    // 不是本标签页发起的授权，或 state 对不上：不提交给后端
    if (!pending || pending.state !== state) {
      fail(t('pages.login.callback.stateMismatch'));
      return;
    }
    if (denied) {
      fail(t('pages.login.callback.denied'));
      return;
    }
    if (!code) {
      fail(
        t(
          mode === 'bind'
            ? 'pages.login.callback.bindFailed'
            : 'pages.login.callback.failed',
        ),
      );
      return;
    }

    const complete = async () => {
      if (mode === 'bind') {
        await completeIdentityBind({ state, code });
        message.success(t('pages.login.callback.bindSuccess'));
        await enterApp(BINDING_URL);
        return;
      }
      const result = await completeExternalLogin({ state, code });
      if (result.mfaRequired && result.mfaToken) {
        setMfa({
          token: result.mfaToken,
          methods: result.mfaMethods ?? [],
          redirect,
        });
        return;
      }
      await finishLogin(result, redirect);
    };
    complete().catch((error) => fail(rejectionText(error, mode, t)));
  }, []);

  if (mfa && !failure) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Card title={t('pages.login.mfa.title')} style={{ width: 420 }}>
          <MfaChallenge
            mfaToken={mfa.token}
            methods={mfa.methods}
            onSuccess={(result) => finishLogin(result, mfa.redirect)}
            onRestart={(text) => {
              // 授权码已用掉：只能回登录页重新发起
              if (text) message.error(text);
              history.replace(
                mfa.redirect
                  ? `/user/login?redirect=${encodeURIComponent(mfa.redirect)}`
                  : '/user/login',
              );
            }}
          />
        </Card>
      </div>
    );
  }

  if (!failure) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Spin size="large" />
      </div>
    );
  }

  const bind = failure.mode === 'bind';
  return (
    <div className="flex h-screen items-center justify-center">
      <Result
        status="error"
        title={t(
          bind
            ? 'pages.login.callback.bindFailed.title'
            : 'pages.login.callback.failed.title',
        )}
        subTitle={failure.text}
        extra={
          <Button
            type="primary"
            onClick={() => {
              if (bind) {
                // 本页免登录、没有拉过登录态：整页进入个人设置，由 getInitialState 取登录态
                window.location.assign(BINDING_URL);
                return;
              }
              history.replace(
                failure.redirect
                  ? `/user/login?redirect=${encodeURIComponent(failure.redirect)}`
                  : '/user/login',
              );
            }}
          >
            {t(
              bind
                ? 'pages.login.callback.backToBinding'
                : 'pages.login.callback.backToLogin',
            )}
          </Button>
        }
      />
    </div>
  );
};

export default ExternalCallback;
