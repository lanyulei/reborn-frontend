/**
 * WebAuthn（通行密钥 / 安全密钥）的浏览器侧：把后端给的选项（JSON 文本，二进制字段是 base64url）转成
 * navigator.credentials 要的形态，再把浏览器返回的凭据转回 JSON 文本交给后端。
 * 不依赖 PublicKeyCredential.parseCreationOptionsFromJSON / toJSON：这些接口较新，旧一些的浏览器没有。
 */

type Json = Record<string, unknown>;

/** 浏览器是否支持 WebAuthn（须是安全上下文：https 或 localhost） */
export const webauthnSupported = (): boolean =>
  typeof window !== 'undefined' &&
  window.isSecureContext &&
  typeof window.PublicKeyCredential === 'function' &&
  !!navigator.credentials;

const fromBase64Url = (value: string): ArrayBuffer => {
  const base64 = value.replace(/-/g, '+').replace(/_/g, '/');
  const binary = atob(base64.padEnd(Math.ceil(base64.length / 4) * 4, '='));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
};

const toBase64Url = (buffer: ArrayBuffer): string => {
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
};

/** 凭据描述列表（allowCredentials / excludeCredentials）：id 转成二进制 */
const decodeDescriptors = (list: unknown): PublicKeyCredentialDescriptor[] =>
  (Array.isArray(list) ? list : []).map((item: Json) => ({
    ...(item as unknown as PublicKeyCredentialDescriptor),
    id: fromBase64Url(String(item.id)),
  }));

/** 后端的选项文本形如 {"publicKey": {...}}；兼容直接给出内层对象 */
const parseOptions = (options: string): Json => {
  const parsed = JSON.parse(options) as Json;
  return (parsed.publicKey as Json | undefined) ?? parsed;
};

const common = (credential: PublicKeyCredential): Json => ({
  id: credential.id,
  rawId: toBase64Url(credential.rawId),
  type: credential.type,
  authenticatorAttachment: credential.authenticatorAttachment ?? undefined,
  clientExtensionResults: credential.getClientExtensionResults(),
});

/**
 * 登记通行密钥：调起浏览器 / 系统的创建流程，返回要提交给后端的凭据（JSON 文本）。
 * 用户取消、超时或设备不可用时浏览器抛 DOMException，由调用方提示。
 */
export async function createPasskey(options: string): Promise<string> {
  const publicKey = parseOptions(options);
  const user = publicKey.user as Json;
  const credential = (await navigator.credentials.create({
    publicKey: {
      ...(publicKey as unknown as PublicKeyCredentialCreationOptions),
      challenge: fromBase64Url(String(publicKey.challenge)),
      user: {
        ...(user as unknown as PublicKeyCredentialUserEntity),
        id: fromBase64Url(String(user.id)),
      },
      excludeCredentials: decodeDescriptors(publicKey.excludeCredentials),
    },
  })) as PublicKeyCredential | null;
  if (!credential) throw new Error('no credential returned');
  const response = credential.response as AuthenticatorAttestationResponse;
  return JSON.stringify({
    ...common(credential),
    response: {
      clientDataJSON: toBase64Url(response.clientDataJSON),
      attestationObject: toBase64Url(response.attestationObject),
      transports: response.getTransports?.() ?? [],
    },
  });
}

/** 用通行密钥验证：调起浏览器 / 系统的验证流程，返回要提交给后端的断言（JSON 文本） */
export async function getPasskeyAssertion(options: string): Promise<string> {
  const publicKey = parseOptions(options);
  const credential = (await navigator.credentials.get({
    publicKey: {
      ...(publicKey as unknown as PublicKeyCredentialRequestOptions),
      challenge: fromBase64Url(String(publicKey.challenge)),
      allowCredentials: decodeDescriptors(publicKey.allowCredentials),
    },
  })) as PublicKeyCredential | null;
  if (!credential) throw new Error('no credential returned');
  const response = credential.response as AuthenticatorAssertionResponse;
  return JSON.stringify({
    ...common(credential),
    response: {
      clientDataJSON: toBase64Url(response.clientDataJSON),
      authenticatorData: toBase64Url(response.authenticatorData),
      signature: toBase64Url(response.signature),
      userHandle: response.userHandle
        ? toBase64Url(response.userHandle)
        : undefined,
    },
  });
}

/**
 * 浏览器侧的失败是不是「用户取消 / 超时」：这两种都是 NotAllowedError，不算故障，提示语气要轻。
 * 后端拒绝（带 response）不在此列。
 */
export const isPasskeyCancelled = (error: unknown): boolean =>
  error instanceof DOMException &&
  (error.name === 'NotAllowedError' || error.name === 'AbortError');

/** 这把密钥已经登记过（创建时命中 excludeCredentials） */
export const isPasskeyDuplicate = (error: unknown): boolean =>
  error instanceof DOMException && error.name === 'InvalidStateError';
