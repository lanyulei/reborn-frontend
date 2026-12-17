/**
 * 三方登录：身份源管理（IdentityProviderService）+ 登录 / 账号绑定（ExternalAuthService）
 * 接口契约见 backend/core/api/system/v1/identity.proto
 */
import { request } from '@umijs/max';
import type { LoginResult } from './auth';
import { authRequest, ensureFreshToken } from './request';
import type {
  IdentityProvider,
  IdentityProviderConfig,
  IdentityProviderType,
  LoginProvider,
  MyIdentity,
} from './typings';

const PROVIDER_API = '/api/v1/system/identity-provider';

export interface UpdateIdentityProviderParams {
  name: string;
  sort: number;
  autoCreate: boolean;
  matchEmail: boolean;
  /** 整体覆盖 */
  config: IdentityProviderConfig;
  /** 密钥明文：只写不读；更新时不传 = 保持原值 */
  secret?: string;
}

export interface CreateIdentityProviderParams
  extends UpdateIdentityProviderParams {
  /** 2-32 位，小写字母开头；建后不可改 */
  code: string;
  /** 建后不可改 */
  type: IdentityProviderType;
  /** 是否启用；启用要求配置与密钥齐全 */
  enabled: boolean;
}

/** 跳转授权的地址与一次性 state（十分钟有效） */
export interface ExternalAuthorization {
  url: string;
  state: string;
}

interface AuthorizeParams {
  /** 身份源编码 */
  provider: string;
  /** 授权后回到的前端回调页地址，须与在身份源侧登记的一致 */
  redirectUri: string;
}

interface CallbackParams {
  state: string;
  code: string;
}

interface LdapParams {
  /** 身份源编码（类型须为 ldap） */
  provider: string;
  username: string;
  /** 经 encodeSensitive 编码 */
  password: string;
}

/** ListIdentityProviders 查询全部身份源（含停用的），按排序值、编码升序 */
export async function listIdentityProviders(): Promise<{
  items?: IdentityProvider[];
}> {
  return authRequest<{ items?: IdentityProvider[] }>(PROVIDER_API, {
    method: 'GET',
  });
}

/** CreateIdentityProvider 新建身份源（缺省停用） */
export async function createIdentityProvider(
  body: CreateIdentityProviderParams,
): Promise<void> {
  await authRequest<void>(PROVIDER_API, { method: 'POST', data: body });
}

/** UpdateIdentityProvider 更新身份源：编码与类型不可改；密钥留空保持原值 */
export async function updateIdentityProvider(
  id: string,
  body: UpdateIdentityProviderParams,
): Promise<void> {
  await authRequest<void>(`${PROVIDER_API}/${id}`, {
    method: 'PUT',
    data: body,
  });
}

/** SetIdentityProviderEnabled 启停身份源；启用前要求必填配置与密钥齐全 */
export async function setIdentityProviderEnabled(
  id: string,
  enabled: boolean,
): Promise<void> {
  await authRequest<void>(`${PROVIDER_API}/${id}/enabled`, {
    method: 'PUT',
    data: { enabled },
  });
}

/** DeleteIdentityProvider 删除身份源：其下的全部账号绑定一并解除 */
export async function deleteIdentityProvider(id: string): Promise<void> {
  await authRequest<void>(`${PROVIDER_API}/${id}`, { method: 'DELETE' });
}

// 以下四个是匿名接口：与 login 一样直接走 request + skipErrorHandler，
// 失败不刷新令牌、不跳登录页、不弹全局提示，由调用方自行处理

/** ListLoginProviders 登录页可用的身份源（只含启用的） */
export async function listLoginProviders(): Promise<{
  items?: LoginProvider[];
}> {
  return request<{ items?: LoginProvider[] }>('/api/v1/auth/providers', {
    method: 'GET',
    skipErrorHandler: true,
  });
}

/** StartExternalLogin 发起跳转授权 */
export async function startExternalLogin(
  body: AuthorizeParams,
): Promise<ExternalAuthorization> {
  return request<ExternalAuthorization>('/api/v1/auth/external/authorize', {
    method: 'POST',
    data: body,
    skipErrorHandler: true,
  });
}

/** CompleteExternalLogin 回调换取令牌（state 一次性） */
export async function completeExternalLogin(
  body: CallbackParams,
): Promise<LoginResult> {
  return request<LoginResult>('/api/v1/auth/external/callback', {
    method: 'POST',
    data: body,
    skipErrorHandler: true,
  });
}

/** LdapLogin LDAP 口令登录 */
export async function ldapLogin(body: LdapParams): Promise<LoginResult> {
  return request<LoginResult>('/api/v1/auth/ldap', {
    method: 'POST',
    data: body,
    skipErrorHandler: true,
  });
}

/** ListMyIdentities 当前登录用户在各启用身份源下的绑定情况 */
export async function listMyIdentities(): Promise<{ items?: MyIdentity[] }> {
  return authRequest<{ items?: MyIdentity[] }>('/api/v1/me/identities', {
    method: 'GET',
  });
}

/** StartIdentityBind 当前登录用户发起绑定的跳转授权 */
export async function startIdentityBind(
  body: AuthorizeParams,
): Promise<ExternalAuthorization> {
  return authRequest<ExternalAuthorization>('/api/v1/me/identities/authorize', {
    method: 'POST',
    data: body,
  });
}

/**
 * 这两个绑定接口的业务失败本身就是 401（EXTERNAL_AUTH_FAILED / INVALID_CREDENTIALS），不能走 authRequest：
 * 它会把 401 当成令牌过期——刷新后重发一次（state 已核销；LDAP 口令再错一次计入失败次数），最后把用户踢回登录页。
 * 这里先保证令牌未过期，再直接请求；失败一律交给调用方按 reason 提示。
 */
async function bindRequest(url: string, data: object): Promise<void> {
  await ensureFreshToken();
  await request<void>(url, { method: 'POST', data, skipErrorHandler: true });
}

/** CompleteIdentityBind 绑定回调（state 一次性） */
export async function completeIdentityBind(
  body: CallbackParams,
): Promise<void> {
  await bindRequest('/api/v1/me/identities/callback', body);
}

/** BindLdapIdentity 当前登录用户绑定 LDAP 账号：校验通过即绑定 */
export async function bindLdapIdentity(body: LdapParams): Promise<void> {
  await bindRequest('/api/v1/me/identities/ldap', body);
}

/** UnbindMyIdentity 解除当前登录用户在某身份源下的绑定 */
export async function unbindMyIdentity(provider: string): Promise<void> {
  await authRequest<void>(
    `/api/v1/me/identities/${encodeURIComponent(provider)}`,
    { method: 'DELETE' },
  );
}
