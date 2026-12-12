/**
 * 服务色板：取自主题 token 的 6 个色相（深色主题下 token 自带对应的色阶）。红色留给错误，不进色板。
 * 这 6 个色相在正常色觉下两两可辨；色觉障碍下有的组合接近，所以每一行、每个图例都写着服务名，
 * 颜色只是辅助标识。服务多于 6 个时会有服务同色（分配规则见 ../lib/colors）。
 */
import { useTheme } from 'antd-style';
import { useCallback, useMemo } from 'react';
import { assignServiceColors } from '../lib/colors';

/** services：这条链路里出现的全部服务名 */
export const useServiceColor = (
  services: readonly string[],
): ((service?: string) => string) => {
  const token = useTheme();
  const palette = useMemo(
    () => [
      token.blue6,
      token.orange6,
      token.purple6,
      token.cyan7,
      token.magenta6,
      token.green7,
    ],
    [token],
  );
  const slots = useMemo(
    () => assignServiceColors(services, palette.length),
    [services, palette.length],
  );
  return useCallback(
    (service?: string) => palette[slots.get(service ?? '') ?? 0],
    [palette, slots],
  );
};
