/**
 * 查询失败的归类：把后端的状态码 / 错误原因换成页面上的几种呈现（见 ../QueryError）。
 * 只看状态码与 reason，不解析后端的英文 message。
 */
export type QueryErrorKind =
  /** Jaeger 类数据源没有选择服务 */
  | 'needService'
  /** 没有数据范围、没有权限（403） */
  | 'forbidden'
  /** 链路不存在或没有范围内的 span、数据源不存在（404） */
  | 'notFound'
  /** 查询条件不合法、时间跨度过大（400） */
  | 'invalid'
  /** 查询超时（504） */
  | 'timeout'
  /** 并发超限（429） */
  | 'busy'
  /** 数据源无法访问（502） */
  | 'unreachable'
  /** 日志链路服务未部署或不可用（503） */
  | 'unavailable'
  /** 显示原文的查询审计没能落库（503），查询没有执行 */
  | 'audit'
  | 'other';

const BY_STATUS: Record<number, QueryErrorKind> = {
  400: 'invalid',
  403: 'forbidden',
  404: 'notFound',
  429: 'busy',
  502: 'unreachable',
  503: 'unavailable',
  504: 'timeout',
};

export const classifyQueryError = (
  status: number | undefined,
  reason: string | undefined,
  /** 这次查询是在 Jaeger 类数据源上、且没有选择服务 */
  jaegerWithoutService = false,
): QueryErrorKind => {
  if (jaegerWithoutService && reason === 'TELEMETRY_QUERY_INVALID')
    return 'needService';
  if (reason === 'TELEMETRY_AUDIT_UNAVAILABLE') return 'audit';
  return (status !== undefined && BY_STATUS[status]) || 'other';
};
