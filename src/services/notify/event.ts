/**
 * NotifyEventService 通知事件查询：只读运行表 notify_event（管道写 / core 读）。
 * 事件是 append-only 运行数据——先落库后应答，已有事件不可改；本服务提供控制台排障检索
 * （biz/事件类型/状态/时间四维过滤，event_type 为精确匹配）与事件级重发（新建一条事件再投递）。
 */
import { authRequest } from '@/services/system/request';
import type { PagedResult } from '@/services/system/typings';
import { notifyRequest } from './request';
import type { NotifyEvent, NotifyEventStatus, NotifyTimeRangeQuery } from './typings';

export interface ListEventsParams extends NotifyTimeRangeQuery {
  /** 页码，从 1 开始 */
  page?: number;
  /** 每页数量，1-100 */
  pageSize?: number;
  /** 业务租户标识过滤，精确匹配 */
  bizId?: string;
  /** 事件类型过滤，精确匹配 */
  eventType?: string;
  /** 路由状态过滤：1 received / 2 routed / 3 suppressed / 4 failed */
  status?: NotifyEventStatus;
}

/** ListEvents 分页查询事件，page_size 上限 100；按落库时间倒序 */
export async function listEvents(
  params: ListEventsParams,
): Promise<PagedResult<NotifyEvent>> {
  return authRequest<PagedResult<NotifyEvent>>('/api/v1/notify/event', {
    method: 'GET',
    params,
  });
}

/**
 * ReplayEvent 事件级重发：按原事件的类型 / 级别 / 标题 / 载荷 / 收件 / 分组键新建一条事件
 * （新 ID、来源为系统内部、不带去重指纹），重新走一遍路由 → 模板 → 发送，会真实再投递一次。
 * 同一事件（含由它重发出的事件）两次重发须间隔 NOTIFY_MANUAL_SEND_COOLDOWN_S 秒。
 */
export async function replayEvent(id: string): Promise<{ event: NotifyEvent }> {
  return notifyRequest<{ event: NotifyEvent }>(
    `/api/v1/notify/event/${id}:replay`,
    { method: 'POST', data: {} },
  );
}
