/**
 * 服务配色：从一组有限的色板里按服务名分配。每个服务先按名字的散列取一个偏好的色位（同一个服务名在
 * 不同链路里尽量同色）；一条链路里偏好撞了的，按服务名的字典序依次让到下一个空位，色板用完后再落到
 * 用得最少的色位。分配只取决于这条链路里有哪些服务，折叠、筛选、选中都不会改色。
 * 服务多于色板时必然有服务同色——行里始终写着服务名，颜色只是辅助。
 */

/** FNV-1a 32 位散列 */
export const hashString = (text: string): number => {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
};

/** 服务名 → 色板下标（0 ≤ 下标 < size） */
export const assignServiceColors = (
  services: readonly string[],
  size: number,
): Map<string, number> => {
  const out = new Map<string, number>();
  if (size <= 0) return out;
  const used = new Array<number>(size).fill(0);
  for (const service of [...new Set(services)].sort()) {
    const preferred = hashString(service) % size;
    // 从偏好的色位起找用得最少的（并列时取离偏好最近的）
    let slot = preferred;
    for (let step = 1; step < size; step++) {
      const candidate = (preferred + step) % size;
      if (used[candidate] < used[slot]) slot = candidate;
    }
    used[slot]++;
    out.set(service, slot);
  }
  return out;
};
