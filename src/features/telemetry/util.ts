/** 日志检索与链路检索两个页面共用的小工具：地址参数解析、长度计算、外链校验、缺省值。 */

/** 设置取不到时的缺省时间范围（分钟），与后端设置的缺省值一致 */
export const FALLBACK_RANGE_MINUTES = 15;

export const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** 地址参数里的正整数（Unix 毫秒、分钟数；至多 16 位数字）；不是正整数时为 undefined */
export const parsePositiveInt = (value: string | null): number | undefined => {
  if (!value || !/^\d{1,16}$/.test(value)) return undefined;
  const parsed = Number(value);
  return parsed > 0 ? parsed : undefined;
};

/** UTF-8 字节数 */
export const utf8Bytes = (text: string): number =>
  new TextEncoder().encode(text).length;

/** 只接受 http(s) 的绝对地址；其余（javascript:、data:、相对路径等）返回 undefined */
export const safeExternalUrl = (url?: string | null): string | undefined => {
  if (!url) return undefined;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:'
      ? parsed.toString()
      : undefined;
  } catch {
    return undefined;
  }
};
