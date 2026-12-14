/**
 * 金额展示。后端的金额是十进制文本（不经浮点），这里只做字符串上的千分位与小数位整理，不转成数字，
 * 所以不会丢精度；比例类的派生值（环比、占比、进度）才允许按数值算。
 */

/** 十进制文本 → 带千分位的金额：小数至少两位，多出的末尾 0 去掉；空值（零值被省略）按 0 */
export const formatAmount = (text?: string): string => {
  const match = /^(-?)(\d+)(?:\.(\d+))?$/.exec((text ?? '').trim());
  if (!match) return text?.trim() || '0.00';
  const fraction = (match[3] ?? '').replace(/0+$/, '').padEnd(2, '0');
  const integer = match[2].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${match[1]}${integer}.${fraction}`;
};

/** 金额的数值（只用于画图与算比例，不用于展示金额本身） */
export const amountNumber = (text?: string): number => {
  const value = Number(text ?? 0);
  return Number.isFinite(value) ? value : 0;
};

/** 相对上一周期的变化比例（0.12 = 多了 12%）；上一周期没有费用时无法比较，返回 undefined */
export const changeRatio = (
  current?: string,
  previous?: string,
): number | undefined => {
  const prev = amountNumber(previous);
  if (prev <= 0) return undefined;
  return (amountNumber(current) - prev) / prev;
};

/** 比例 → 带正负号的百分数（+12.3% / -4.0%） */
export const formatChange = (ratio: number): string =>
  `${ratio > 0 ? '+' : ''}${(ratio * 100).toFixed(1)}%`;
