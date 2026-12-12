/**
 * 三方登录的前端流程件：登录页、回调页与个人设置的「账号绑定」共用。
 * 跳转授权：取授权地址 → 把 state 记在本标签页（sessionStorage）→ 整页跳到身份源 → 回到回调页核对 state 后才提交。
 */
import { history, useModel } from '@umijs/max';
import { App } from 'antd';
import type { LoginResult } from '@/services/system/auth';
import {
  startExternalLogin,
  startIdentityBind,
} from '@/services/system/identity';
import { MFA_ENROLLMENT_URL } from '@/services/system/request';
import { setTokens } from '@/utils/auth';
import { useT } from '@/utils/i18n';

/**
 * Validate redirect URL to prevent open redirect attacks.
 * Only allow same-origin relative paths starting with '/'.
 */
export const getSafeRedirectUrl = (redirect: string | null): string => {
  if (!redirect?.startsWith('/')) return '/';

  if (redirect.startsWith('//')) return '/';

  try {
    const parsed = new URL(redirect, window.location.origin);
    if (parsed.origin !== window.location.origin) return '/';
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return '/';
  }
};

export const EXTERNAL_CALLBACK_PATH = '/user/login/callback';

/** 授权后浏览器回到的前端回调页地址；须与在身份源侧登记的回调地址一致 */
export const externalCallbackUri = (): string =>
  `${window.location.origin}${EXTERNAL_CALLBACK_PATH}`;

/** login 登录；bind 已登录用户绑定外部账号 */
export type ExternalAuthMode = 'login' | 'bind';

/** 发起授权时记下、回调时核对的内容。只有 state 与去向，不含任何密钥或口令 */
export interface PendingExternalAuth {
  state: string;
  mode: ExternalAuthMode;
  /** 登录页的 ?redirect= 原值；使用前仍要过 getSafeRedirectUrl */
  redirect: string | null;
}

const PENDING_KEY = 'reborn:external_auth';

/** 发起跳转授权：成功即整页离开本站；取授权地址失败时抛出，由调用方提示 */
export async function startExternalAuth(
  mode: ExternalAuthMode,
  provider: string,
  redirect: string | null = null,
): Promise<void> {
  const body = { provider, redirectUri: externalCallbackUri() };
  const { url, state } =
    mode === 'login'
      ? await startExternalLogin(body)
      : await startIdentityBind(body);
  const pending: PendingExternalAuth = { state, mode, redirect };
  sessionStorage.setItem(PENDING_KEY, JSON.stringify(pending));
  window.location.assign(url);
}

/** 取出并立即删除发起授权时记下的内容（一次性）；没有或内容不合规返回 null */
export function takePendingExternalAuth(): PendingExternalAuth | null {
  const raw = sessionStorage.getItem(PENDING_KEY);
  sessionStorage.removeItem(PENDING_KEY);
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<PendingExternalAuth> | null;
    if (
      typeof value?.state !== 'string' ||
      !value.state ||
      (value.mode !== 'login' && value.mode !== 'bind')
    ) {
      return null;
    }
    return {
      state: value.state,
      mode: value.mode,
      redirect: typeof value.redirect === 'string' ? value.redirect : null,
    };
  } catch {
    return null;
  }
}

/**
 * 令牌已就绪后进入站内：拉取登录态写入 initialState，再跳到目标地址。
 * 登录页与回调页都是匿名页面，getInitialState 没有拉过 /me，所以要在这里补上。
 */
export const useEnterApp = () => {
  const { initialState, setInitialState } = useModel('@@initialState');
  return async (target: string): Promise<void> => {
    const profile = await initialState?.fetchUserInfo?.();
    if (!profile?.user) {
      // 登录态拉取遇到暂时性故障：整页重载，由 getInitialState 给出重试页
      window.location.href = target;
      return;
    }
    // 已拿到完整登录态：直接写入 initialState 后站内跳转，不再整页重载重复拉 /me
    // （与 getInitialState 的字段一一对应；同一事件内的状态更新与路由切换合并为一次渲染）
    setInitialState((s) => ({
      ...s,
      currentUser: profile.user,
      roles: profile.roles,
      menus: profile.menus ?? [],
      elements: profile.elements ?? [],
      bizScope: profile.bizScope ?? [],
      bizUnrestricted: profile.bizUnrestricted,
      profileError: false,
    }));
    history.replace(target);
  };
};

/** 用恢复码登录后剩余数量不多于这个数就提醒补生成 */
const RECOVERY_CODES_LOW = 3;

/**
 * 登录成功（令牌已签发）后的统一收尾：存令牌、提示、进入站内。口令 / LDAP / 三方登录与二次验证的第二步共用。
 * 部署要求开启二次验证而账号还没有开启时，直接落到个人设置的安全页（其它页面的接口此时都会被拒）。
 */
export const useFinishLogin = () => {
  const enterApp = useEnterApp();
  const { message } = App.useApp();
  const t = useT();
  return async (
    result: LoginResult & { recoveryCodesLeft?: number },
    redirect: string | null,
  ): Promise<void> => {
    setTokens(result.accessToken, result.refreshToken, result.expiresIn);
    message.success(t('pages.login.success'));
    const left = result.recoveryCodesLeft;
    if (typeof left === 'number' && left >= 0 && left <= RECOVERY_CODES_LOW) {
      message.warning({
        content: t('pages.login.mfa.recoveryLow', { count: left }),
        duration: 8,
      });
    }
    await enterApp(
      result.mfaEnrollmentRequired
        ? MFA_ENROLLMENT_URL
        : getSafeRedirectUrl(redirect),
    );
  };
};
