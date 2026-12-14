/**
 * 查询失败的归类（纯函数）：按后端的 TELEMETRY_* reason 与 HTTP 状态码归成几种，界面按种类给出
 * 标题与处理建议；实时追踪按种类决定是继续轮询还是停下。
 */
import {
  getErrorReason,
  getErrorStatus,
} from '@/services/system/domainRequest';

export type LogErrorKind =
  /** 日志链路服务未部署 / 不可用（503） */
  | 'unavailable'
  /** 在这个数据源上没有数据范围（403） */
  | 'scope'
  /** 数据范围过于复杂（400） */
  | 'scopeComplex'
  /** 缺少原生查询 / 导出 / 显示原文的权限（403） */
  | 'forbidden'
  /** 查询语法或条件不合法（400） */
  | 'invalid'
  /** 时间跨度超限（400） */
  | 'range'
  /** 查询超时（504） */
  | 'timeout'
  /** 同时进行的查询太多（429） */
  | 'busy'
  /** 数据源无法访问（502） */
  | 'unreachable'
  /** 数据源已停用或已删除 */
  | 'datasource'
  /** 导出 / 显示原文的查询审计没能落库（503）：查询没有执行 */
  | 'audit'
  /** 网络错误（没有收到响应） */
  | 'network'
  | 'unknown';

const KIND_BY_REASON: Record<string, LogErrorKind> = {
  TELEMETRY_PLANE_UNAVAILABLE: 'unavailable',
  TELEMETRY_SCOPE_DENIED: 'scope',
  TELEMETRY_SCOPE_TOO_COMPLEX: 'scopeComplex',
  TELEMETRY_FORBIDDEN: 'forbidden',
  TELEMETRY_QUERY_INVALID: 'invalid',
  TELEMETRY_INVALID_ARGUMENT: 'invalid',
  TELEMETRY_UNSUPPORTED: 'invalid',
  TELEMETRY_RANGE_TOO_LARGE: 'range',
  TELEMETRY_QUERY_TIMEOUT: 'timeout',
  TELEMETRY_BUSY: 'busy',
  TELEMETRY_DATASOURCE_UNREACHABLE: 'unreachable',
  TELEMETRY_DATASOURCE_DISABLED: 'datasource',
  TELEMETRY_DATASOURCE_NOT_FOUND: 'datasource',
  TELEMETRY_AUDIT_UNAVAILABLE: 'audit',
};

const KIND_BY_STATUS: Record<number, LogErrorKind> = {
  400: 'invalid',
  403: 'forbidden',
  429: 'busy',
  502: 'unreachable',
  503: 'unavailable',
  504: 'timeout',
};

/** reason 优先；没有认识的 reason 时按状态码；没有响应算网络错误 */
export const logErrorKindOf = (
  reason: string | undefined,
  status: number | undefined,
): LogErrorKind => {
  const byReason = reason ? KIND_BY_REASON[reason] : undefined;
  if (byReason) return byReason;
  if (status === undefined) return 'network';
  return KIND_BY_STATUS[status] ?? 'unknown';
};

export const logErrorKind = (error: unknown): LogErrorKind =>
  logErrorKindOf(getErrorReason(error), getErrorStatus(error));

/** 稍后重试可能就好的错误：实时追踪遇到它们继续轮询，其余的停下来 */
export const isTransientKind = (kind: LogErrorKind): boolean =>
  kind === 'busy' ||
  kind === 'timeout' ||
  kind === 'unreachable' ||
  kind === 'network';
