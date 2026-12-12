/**
 * AuthService 认证服务：登录 / 登出 / 当前登录者 / 刷新令牌
 * 接口契约见 backend/core/api/openapi.swagger.json
 */
import { request } from '@umijs/max';
import type { SystemRole, SystemUser } from './typings';
import { authRequest } from './request';

export interface LoginParams {
  username: string;
  password: string;
}

export interface TokenPair {
  accessToken: string;
  /** 秒，int64 字符串 */
  expiresIn: string;
  refreshToken: string;
}

/**
 * 登录应答（口令 / LDAP / 三方登录同口径）。账号开启了二次验证时 mfaRequired 为真：这次没有签发令牌
 * （accessToken / refreshToken / user 为空），须凭 mfaToken 走第二步（services/system/mfa.ts 的 completeMfaLogin）。
 */
export interface LoginResult extends TokenPair {
  user: SystemUser;
  mfaRequired?: boolean;
  /** 第二步用的一次性票据（五分钟有效、至多试五次） */
  mfaToken?: string;
  /** 该账号可用的验证方式 */
  mfaMethods?: MfaMethod[];
  /** 部署要求开启二次验证而该账号还没有开启：令牌照常签发，开启之前其它接口一律 403 MFA_ENROLLMENT_REQUIRED */
  mfaEnrollmentRequired?: boolean;
}

/** 二次验证方式：动态口令 / 通行密钥 / 恢复码 */
export type MfaMethod = 'totp' | 'passkey' | 'recovery_code';

export interface LoginProfile {
  user: SystemUser;
  roles: SystemRole[];
  /** 有效接口操作 code 并集（稳定权限码）；isAdmin 用户由前端直接放行，可为空 */
  permissions?: string[];
  /** 有效菜单（页面）码并集（仅启用角色），菜单可见性判定用 */
  menus?: string[];
  /** 有效页面元素码并集（仅启用角色），页面内按钮/操作显隐用 */
  elements?: string[];
  /** 可管理的通知 biz 并集（字典序）；bizUnrestricted=true 时为空 */
  bizScope?: string[];
  /** 通知 biz 不受限（超管或任一启用角色 scope 为空）；受限用户列表查询须带 biz 过滤 */
  bizUnrestricted?: boolean;
  /** 当前用户是否已开启二次验证 */
  mfaEnabled?: boolean;
  /** 同 LoginResult.mfaEnrollmentRequired */
  mfaEnrollmentRequired?: boolean;
}

/** Login 登录：校验用户名密码，签发 access + refresh 双令牌 */
export async function login(body: LoginParams): Promise<LoginResult> {
  return request<LoginResult>('/api/v1/login', {
    method: 'POST',
    data: body,
    skipErrorHandler: true,
  });
}

/** Logout 登出：吊销当前用户全部刷新令牌（身份取自 Bearer token） */
export async function logout(): Promise<void> {
  // 走 authRequest：access token 已过期时先刷新再吊销，否则 401 被吞掉、服务端的刷新令牌还留着。
  // 失败不提示也不跳转，调用方随后自己清令牌回登录页
  await authRequest<void>('/api/v1/logout', {
    method: 'POST',
    silent: true,
    redirectOnInvalid: false,
  });
}

/** GetLoginProfile 查询当前登录用户信息与角色 */
export async function getLoginProfile(options?: {
  /** silent：启动时由 getInitialState 自行处理失败（跳登录 / 重试页），不弹提示 */
  silent?: boolean;
}): Promise<LoginProfile> {
  return authRequest<LoginProfile>('/api/v1/me', {
    method: 'GET',
    silent: options?.silent,
  });
}

/**
 * ChangeMyPassword 当前登录用户自助修改密码：需校验当前密码；
 * 两个口令均先经 encodeSensitive 编码。错误码 USER_PASSWORD_INVALID（当前密码错误）由调用方按需本地化，故默认静默。
 */
export async function changeMyPassword(
  oldPassword: string,
  newPassword: string,
  options?: { silent?: boolean },
): Promise<void> {
  await authRequest<void>('/api/v1/me/password', {
    method: 'POST',
    data: { oldPassword, newPassword },
    silent: options?.silent,
  });
}

/**
 * UploadMyAvatar 上传当前登录用户头像（自助接口）；文件转 base64 走 protojson
 * bytes 契约，返回带内容指纹的访问地址（已写入用户 avatar 字段）。
 */
export async function uploadMyAvatar(file: File): Promise<{ url: string }> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
  const mime = dataUrl.slice(5, dataUrl.indexOf(';'));
  const b64 = dataUrl.slice(dataUrl.indexOf(',') + 1);
  return authRequest<{ url: string }>('/api/v1/me/avatar', {
    method: 'POST',
    data: { data: b64, mime },
  });
}
