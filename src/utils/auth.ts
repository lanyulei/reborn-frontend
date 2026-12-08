/**
 * 双令牌存取（localStorage）
 * access token 短效走 Authorization 头；refresh token 仅用于 /api/v1/token/refresh。
 *
 * 键名以项目名为前缀（reborn:*）。此前沿用脚手架的 monitor_* 键：读取时若新键为空则读旧键并迁到新键（迁移后删除旧键），
 * 已登录的用户升级后不用重新登录；过渡期后可以去掉旧键的回退。
 */

const ACCESS_TOKEN_KEY = 'reborn:access_token';
const REFRESH_TOKEN_KEY = 'reborn:refresh_token';
const EXPIRES_AT_KEY = 'reborn:token_expires_at';

/** 旧键（2026-12 之前的版本写入），只在迁移时读。 */
const LEGACY_KEYS: Record<string, string> = {
  [ACCESS_TOKEN_KEY]: 'monitor_access_token',
  [REFRESH_TOKEN_KEY]: 'monitor_refresh_token',
  [EXPIRES_AT_KEY]: 'monitor_token_expires_at',
};

/** 读新键；新键为空时把旧键的值搬到新键再返回（三个键一起搬，避免半新半旧）。 */
function readItem(key: string): string | null {
  const value = localStorage.getItem(key);
  if (value !== null) return value;
  migrateLegacyKeys();
  return localStorage.getItem(key);
}

function migrateLegacyKeys(): void {
  for (const [key, legacy] of Object.entries(LEGACY_KEYS)) {
    const value = localStorage.getItem(legacy);
    if (value === null) continue;
    if (localStorage.getItem(key) === null) localStorage.setItem(key, value);
    localStorage.removeItem(legacy);
  }
}

export function getAccessToken(): string | null {
  return readItem(ACCESS_TOKEN_KEY);
}

export function getRefreshToken(): string | null {
  return readItem(REFRESH_TOKEN_KEY);
}

/** access token 过期时间戳（毫秒）；未知返回 null */
export function getTokenExpiresAt(): number | null {
  const raw = readItem(EXPIRES_AT_KEY);
  if (!raw) return null;
  const value = Number(raw);
  return Number.isFinite(value) ? value : null;
}

export function setTokens(
  accessToken: string,
  refreshToken: string,
  expiresIn: string | number,
): void {
  localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
  localStorage.setItem(
    EXPIRES_AT_KEY,
    String(Date.now() + Number(expiresIn) * 1000),
  );
  for (const legacy of Object.values(LEGACY_KEYS))
    localStorage.removeItem(legacy);
}

export function clearTokens(): void {
  for (const key of Object.keys(LEGACY_KEYS)) localStorage.removeItem(key);
  for (const legacy of Object.values(LEGACY_KEYS))
    localStorage.removeItem(legacy);
}

/** access token（JWT）里的用户 ID（sub）；为空或解析不了返回 null */
function tokenSubject(token: string | null): string | null {
  try {
    const payload = token?.split('.')[1];
    if (!payload) return null;
    const json = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    const sub = (JSON.parse(json) as { sub?: unknown }).sub;
    return typeof sub === 'string' && sub ? sub : null;
  } catch {
    return null;
  }
}

/**
 * 监听别的标签页改写令牌：本标签页原先登录的账号在别处登出或换成了另一个账号时回调。
 * 同一账号的令牌轮换（刷新）不算。storage 事件只在「别的」标签页触发，本页自己的登录 / 登出不会进来。
 */
export function watchAccountSwitch(onSwitch: () => void): void {
  window.addEventListener('storage', (event) => {
    if (event.storageArea !== localStorage || event.key !== ACCESS_TOKEN_KEY) {
      return;
    }
    const before = tokenSubject(event.oldValue);
    if (before !== null && before !== tokenSubject(event.newValue)) onSwitch();
  });
}
