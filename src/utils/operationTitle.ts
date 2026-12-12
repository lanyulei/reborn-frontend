/**
 * 后端接口操作的显示名：后端返回的 title 恒为中文（proto 的 system.v1.title），界面上按当前语言显示。
 * 文案键 operation.<Service>_<Method>（见 locales/<语言>/operations.ts）；没有对应文案的（MCP 外部工具、
 * 助手内置动作、已下线接口的历史记录）原样显示后端给的 title。
 */
import { getIntl } from '@umijs/max';

/** proto full method（/system.v1.UserService/CreateUser）或工具名（UserService_CreateUser）→ 文案键里的名字 */
const operationKey = (operation: string): string => {
  const slash = operation.lastIndexOf('/');
  if (slash <= 0) return operation;
  const service = operation.slice(1, slash);
  return `${service.slice(service.lastIndexOf('.') + 1)}_${operation.slice(slash + 1)}`;
};

/**
 * operation：proto full method 或助手工具名；fallback：后端给的 title。
 * 两者都没有可显示的内容时返回 operation 本身。
 */
export const operationTitle = (
  operation: string | undefined,
  fallback?: string,
): string => {
  if (!operation) return fallback ?? '';
  const id = `operation.${operationKey(operation)}`;
  const intl = getIntl();
  return intl.messages[id]
    ? (intl.formatMessage({ id }) as string)
    : fallback || operation;
};
