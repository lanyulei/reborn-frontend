/**
 * MfaService 登录二次验证：动态口令（TOTP）、通行密钥（WebAuthn）与恢复码。
 * 接口契约见 backend/core/api/system/v1/mfa.proto
 *
 * 本人自助接口一律静默（silent），由调用方用 getErrorMessage 给出本地化提示：错误码都有专门文案
 * （app.reason.MFA_*），且 MFA_VERIFICATION_REQUIRED 要由页面接住后重新弹出验证，不能先弹一条通用错误。
 */
import { request } from '@umijs/max';
import type { LoginResult } from './auth';
import { authRequest } from './request';

const ME_API = '/api/v1/me/mfa';

/** 一个已登记的通行密钥 / 安全密钥 */
export interface Passkey {
  id: string;
  /** 登记时起的名字 */
  name: string;
  createTime?: string;
  /** 最近一次用它通过验证的时间；从未用过为空 */
  lastUsedTime?: string;
}

/** 本人二次验证状态 */
export interface MyMfa {
  /** 是否已开启二次验证（至少有一种已生效的验证方式） */
  enabled?: boolean;
  totpEnabled?: boolean;
  totpTime?: string;
  passkeys?: Passkey[];
  /** 剩余可用的恢复码数 */
  recoveryCodesLeft?: number;
  /** 部署是否要求本账号开启二次验证 */
  required?: boolean;
  /** 服务端是否可以绑定动态口令（配置了凭据加密主密钥） */
  totpAvailable?: boolean;
  /** 服务端是否配置了 WebAuthn；浏览器是否支持由前端自行判断 */
  passkeyAvailable?: boolean;
}

/** 登录第二步的结果：与登录应答同口径，另带剩余恢复码数（用恢复码登录时 ≥ 0，其它方式为 -1） */
export interface MfaLoginResult extends LoginResult {
  recoveryCodesLeft?: number;
}

/** 一种验证方式：动态口令 / 恢复码，或通行密钥断言（JSON 文本） */
export interface MfaFactor {
  code?: string;
  credential?: string;
}

/** StartMfaLoginPasskey 登录第二步用通行密钥：取 WebAuthn 断言选项（JSON 文本） */
export async function startMfaLoginPasskey(
  mfaToken: string,
): Promise<{ options: string }> {
  return request<{ options: string }>('/api/v1/login/mfa/passkey', {
    method: 'POST',
    data: { mfaToken },
    skipErrorHandler: true,
  });
}

/** CompleteMfaLogin 登录第二步：凭 mfaToken 与一种验证方式换取双令牌 */
export async function completeMfaLogin(
  mfaToken: string,
  factor: MfaFactor,
): Promise<MfaLoginResult> {
  return request<MfaLoginResult>('/api/v1/login/mfa', {
    method: 'POST',
    data: { mfaToken, ...factor },
    skipErrorHandler: true,
  });
}

/** GetMyMfa 当前登录用户的二次验证状态 */
export async function getMyMfa(): Promise<MyMfa> {
  return authRequest<MyMfa>(ME_API, { method: 'GET', silent: true });
}

/** StartMfaVerification 用通行密钥做管理前的验证：取断言选项与一次性 challenge */
export async function startMfaVerification(): Promise<{
  challenge: string;
  options: string;
}> {
  return authRequest(`${ME_API}/verify/passkey`, {
    method: 'POST',
    data: {},
    silent: true,
  });
}

/** VerifyMyMfa 管理前的验证：换取十分钟有效的 ticket */
export async function verifyMyMfa(
  body: MfaFactor & { challenge?: string },
): Promise<{ ticket: string; expiresIn?: string }> {
  return authRequest(`${ME_API}/verify`, {
    method: 'POST',
    data: body,
    silent: true,
  });
}

/** StartTotpEnrollment 开始绑定动态口令：返回待确认的密钥与 otpauth 地址；账号已有验证方式时须带 ticket */
export async function startTotpEnrollment(
  ticket?: string,
): Promise<{ secret: string; uri: string }> {
  return authRequest(`${ME_API}/totp`, {
    method: 'POST',
    data: { ticket },
    silent: true,
  });
}

/** ConfirmTotpEnrollment 确认绑定动态口令；是第一种验证方式时返回恢复码（只出现这一次） */
export async function confirmTotpEnrollment(
  code: string,
): Promise<{ recoveryCodes?: string[] }> {
  return authRequest(`${ME_API}/totp/confirm`, {
    method: 'POST',
    data: { code },
    silent: true,
  });
}

/** RemoveTotp 移除动态口令（须带 ticket） */
export async function removeTotp(ticket: string): Promise<void> {
  await authRequest<void>(`${ME_API}/totp/remove`, {
    method: 'POST',
    data: { ticket },
    silent: true,
  });
}

/** StartPasskeyRegistration 开始登记通行密钥：返回 WebAuthn 创建选项与一次性 challenge */
export async function startPasskeyRegistration(
  ticket?: string,
): Promise<{ challenge: string; options: string }> {
  return authRequest(`${ME_API}/passkey`, {
    method: 'POST',
    data: { ticket },
    silent: true,
  });
}

/** ConfirmPasskeyRegistration 完成登记通行密钥；是第一种验证方式时返回恢复码（只出现这一次） */
export async function confirmPasskeyRegistration(body: {
  challenge: string;
  /** 浏览器返回的凭据（JSON 文本） */
  credential: string;
  /** 1-64 个字符 */
  name: string;
}): Promise<{ passkey?: Passkey; recoveryCodes?: string[] }> {
  return authRequest(`${ME_API}/passkey/confirm`, {
    method: 'POST',
    data: body,
    silent: true,
  });
}

/** RemovePasskey 移除一个通行密钥（须带 ticket）；不存在时同样成功 */
export async function removePasskey(id: string, ticket: string): Promise<void> {
  await authRequest<void>(`${ME_API}/passkey/${id}/remove`, {
    method: 'POST',
    data: { ticket },
    silent: true,
  });
}

/** RegenerateRecoveryCodes 重新生成恢复码（须带 ticket）：旧的全部作废 */
export async function regenerateRecoveryCodes(
  ticket: string,
): Promise<{ recoveryCodes?: string[] }> {
  return authRequest(`${ME_API}/recovery-codes`, {
    method: 'POST',
    data: { ticket },
    silent: true,
  });
}
