/**
 * OperationLogService 操作日志（接口写操作审计）：所有会改数据的接口调用——不论成功、被拒绝还是失败——
 * 都由服务端自动记一行，本服务仅供管理端检索（append-only，无写接口）。
 */
import { authRequest } from './request';
import type { PagedResult } from './typings';

/** OperationLog 操作日志实体 */
export interface OperationLog {
  /** 日志唯一标识；同时是那次请求的服务端请求 ID（资源变更历史、容器操作审计的 requestId 即它） */
  id: string;
  /** 操作者用户 ID；匿名入口为空 */
  userId?: string;
  /** 操作者登录名（当时的快照）；匿名为空 */
  username?: string;
  /** 接口的 proto full method，如 /system.v1.UserService/CreateUser */
  operation: string;
  /** 接口的稳定权限码 */
  code?: string;
  /** 接口的中文名（当时的快照） */
  title?: string;
  /** 操作对象标识（请求里的 id 字段），没有为空 */
  target?: string;
  /** 客户端 IP */
  ip?: string;
  /** 以助手委托令牌发起时所属的会话 ID */
  conversationId?: string;
  /** 结果：0 / 缺省 = 成功，否则为错误状态码（403 / 404 / 409 / 500 …） */
  status?: number;
  /** 失败时的业务错误码 */
  reason?: string;
  /** 处理耗时（毫秒） */
  latencyMs?: number;
  /** 请求参数的 JSON 文本（凭据字段已在服务端打码，超长截断） */
  request?: string;
  /** 操作时间 */
  createTime: string;
}

export interface ListOperationLogsParams {
  /** 页码，从 1 开始 */
  page?: number;
  /** 每页数量，1-100 */
  pageSize?: number;
  /** 日志 ID（= 服务端请求 ID），精确匹配；必须是 UUID */
  id?: string;
  /** 操作者登录名，模糊匹配 */
  username?: string;
  /** 接口 proto full method 前缀，如 /cmdb.v1. */
  operation?: string;
  /** 操作对象标识，精确匹配 */
  target?: string;
  /** true 只看失败，false 只看成功 */
  failed?: boolean;
  /** 起始时间（含），RFC3339 格式 */
  startTime?: string;
  /** 截止时间（含），RFC3339 格式 */
  endTime?: string;
}

/** ListOperationLogs 分页查询操作日志，page_size 上限 100 */
export async function listOperationLogs(
  params: ListOperationLogsParams,
): Promise<PagedResult<OperationLog>> {
  return authRequest<PagedResult<OperationLog>>(
    '/api/v1/system/operation-log',
    { method: 'GET', params },
  );
}

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** 是否像一个日志 ID（UUID）：各域变更记录里的 requestId 可能是客户端自带的任意串，不是 UUID 的对不上操作日志 */
export const isOperationLogId = (value: unknown): value is string =>
  typeof value === 'string' && UUID_PATTERN.test(value);

/** 操作日志页按日志 ID 定位的地址 */
export const operationLogPath = (id: string) =>
  `/audit/operation-log?id=${encodeURIComponent(id)}`;

/** 从操作日志跳到各域变更明细时带的地址参数：请求 ID + 那次调用的时间（明细页据此圈出一小段时间去查） */
export const REQUEST_ID_PARAM = 'requestId';
export const REQUEST_AT_PARAM = 'at';

/** 明细页按请求 ID 查询时圈的时间窗口：调用开始前 1 分钟到之后 10 分钟（变更在处理过程中写入） */
const WINDOW_BEFORE_MS = 60_000;
const WINDOW_AFTER_MS = 600_000;
const WINDOW_FORMAT_PAD = (n: number) => String(n).padStart(2, '0');
const formatLocal = (d: Date) =>
  `${d.getFullYear()}-${WINDOW_FORMAT_PAD(d.getMonth() + 1)}-${WINDOW_FORMAT_PAD(d.getDate())} ` +
  `${WINDOW_FORMAT_PAD(d.getHours())}:${WINDOW_FORMAT_PAD(d.getMinutes())}:${WINDOW_FORMAT_PAD(d.getSeconds())}`;

/**
 * 明细页读取地址上的请求 ID 与时间：返回搜索表单的初始值（请求 ID、时间范围）。
 * 没带、或时间不合法时返回空对象——页面与平时完全一样。
 */
export const requestLinkInitialValues = (
  searchParams: URLSearchParams,
): { requestId?: string; timeRange?: [string, string] } => {
  const requestId = searchParams.get(REQUEST_ID_PARAM)?.trim();
  const at = Date.parse(searchParams.get(REQUEST_AT_PARAM) ?? '');
  if (!requestId || Number.isNaN(at)) return {};
  return {
    requestId,
    timeRange: [
      formatLocal(new Date(at - WINDOW_BEFORE_MS)),
      formatLocal(new Date(at + WINDOW_AFTER_MS)),
    ],
  };
};

/** 接口前缀落在这些服务里的写操作会留变更记录（审计中心 → 变更记录），按请求 ID 就能对上 */
const EVENT_OPERATION_PREFIXES = [
  '/system.v1.UserService/',
  '/system.v1.RoleService/',
  '/plugin.v1.',
  '/oncall.v1.',
];

/** 一条操作日志对应的变更明细页（资源变更审计 / 容器操作审计 / 变更记录）；别的模块没有明细页，返回 undefined */
export const changeDetailTarget = (
  log: Pick<OperationLog, 'id' | 'operation' | 'createTime'>,
): { kind: 'cmdb' | 'k8s' | 'event'; path: string } | undefined => {
  const query = `${REQUEST_ID_PARAM}=${encodeURIComponent(log.id)}&${REQUEST_AT_PARAM}=${encodeURIComponent(log.createTime)}`;
  if (log.operation.startsWith('/cmdb.v1.')) {
    // 模型 / 字段 / 分组这些配置变更在「模型变更」页签，其余（实例、关系）在「实例变更」
    const tab = log.operation.startsWith('/cmdb.v1.CmdbModelService/')
      ? 'schema'
      : 'instances';
    return { kind: 'cmdb', path: `/audit/cmdb?tab=${tab}&${query}` };
  }
  if (log.operation.startsWith('/k8s.v1.')) {
    return { kind: 'k8s', path: `/audit/k8s?${query}` };
  }
  if (EVENT_OPERATION_PREFIXES.some((p) => log.operation.startsWith(p))) {
    return {
      kind: 'event',
      path: `/audit/event?${REQUEST_ID_PARAM}=${encodeURIComponent(log.id)}`,
    };
  }
  return undefined;
};
