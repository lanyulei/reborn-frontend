/**
 * AuditEventService 变更记录：各模块配置变更的统一留痕（谁、什么时候、对哪个对象、做了什么、前后内容）。
 * 记录由各模块在写入成功时落到同一张表，本服务仅供审计中心检索（append-only，无写接口）。
 */
import { authRequest } from '@/services/system/request';
import type { PagedResult } from '@/services/system/typings';

/** AuditEvent 一条变更记录 */
export interface AuditEvent {
  id: string;
  /** 模块编码（system / cmdb / plugin / oncall / cicd …），名称见 listAuditModules */
  module: string;
  /** 对象类型编码（模块内唯一） */
  objectType: string;
  /** 对象标识（ID 或编码） */
  objectId?: string;
  /** 对象名称（当时的快照） */
  objectName?: string;
  /** 归属范围：对象所属的上级（如字段所属的模型编码、班表所属的值班组 ID），没有为空 */
  scope?: string;
  /** 动作编码（模块内唯一） */
  action: string;
  /** 一句话说明 */
  summary?: string;
  /** 变更明细（前后内容等，凭据字段已在服务端打码；过大时只剩 _truncated / _size） */
  detail?: Record<string, unknown>;
  /** 操作者用户 ID；后台任务产生的记录为空 */
  operatorId?: string;
  /** 操作者登录名（当时的快照） */
  operatorName?: string;
  /** 客户端 IP */
  clientIp?: string;
  /** 那次调用的请求 ID（= 操作日志的日志 ID）；后台任务产生的记录为空 */
  requestId?: string;
  /** 记录时间 */
  createTime: string;
}

export interface ListAuditEventsParams {
  /** 页码，从 1 开始 */
  page?: number;
  /** 每页数量，1-100 */
  pageSize?: number;
  module?: string;
  objectType?: string;
  /** 对象标识，精确匹配 */
  objectId?: string;
  /** 归属范围，精确匹配 */
  scope?: string;
  action?: string;
  /** 操作者登录名，模糊匹配 */
  operator?: string;
  /** 对象名称 / 说明，模糊匹配 */
  keyword?: string;
  /** 起始 / 截止时间，RFC3339 */
  startTime?: string;
  endTime?: string;
  /** 请求 ID，精确匹配 */
  requestId?: string;
}

/** ListEvents 分页查询变更记录，page_size 上限 100 */
export async function listAuditEvents(
  params: ListAuditEventsParams,
): Promise<PagedResult<AuditEvent>> {
  return authRequest<PagedResult<AuditEvent>>('/api/v1/audit/event', {
    method: 'GET',
    params,
  });
}

/** AuditModule 接入变更记录的模块及它声明的对象类型、动作（编码 → 名称） */
export interface AuditModule {
  code: string;
  name: string;
  objects?: { type: string; name: string }[];
  actions?: { code: string; name: string }[];
}

/** ListModules 接入变更记录的模块清单（筛选项与编码的名称都取自这里，新模块接入后页面不用改） */
export async function listAuditModules(): Promise<{ items?: AuditModule[] }> {
  return authRequest<{ items?: AuditModule[] }>('/api/v1/audit/module', {
    method: 'GET',
  });
}
