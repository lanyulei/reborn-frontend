/**
 * 首页（个人工作台）的取数：全部是「我的」数据，复用各模块已有的查询接口，不新增接口、不新增权限。
 *
 * 与各模块自己的 service 的区别只有一点：一律静默（失败不弹全局错误）。首页是一组互不相干的卡片，
 * 某一块取不到（服务没部署、暂时故障）只让那一块显示为空，不该打断整个页面。
 * 每个函数对应的页面权限由调用方用路由级 access 把关（没有那一页的权限就不请求）。
 */
import type { CmdbOverview } from '@/services/cmdb/typings';
import type { Incident } from '@/services/incident/typings';
import type { OncallShift } from '@/services/oncall/typings';
import { authRequest } from '@/services/system/request';
import type { PagedResult } from '@/services/system/typings';
import { TICKET_BUSINESS_TYPE } from '@/services/ticket';
import type { Ticket, TicketStatus } from '@/services/ticket/typings';
import type { TaskItem } from '@/services/workflow/typings';

const get = <T>(url: string, params?: Record<string, unknown>) =>
  authRequest<T>(url, { method: 'GET', params, silent: true });

/** 待我处理的工单任务（与「工单列表 → 待我处理」同一个接口） */
export const listMyTodoTasks = (pageSize: number) =>
  get<PagedResult<TaskItem>>('/api/v1/workflow/task/todo', {
    page: 1,
    pageSize,
    businessType: TICKET_BUSINESS_TYPE,
  });

/** 我提交的工单，最近的在前；status 只数某个状态 */
export const listMySubmittedTickets = (
  pageSize: number,
  status?: TicketStatus,
) =>
  get<PagedResult<Ticket>>('/api/v1/ticket/my-order', {
    page: 1,
    pageSize,
    status,
  });

/** 我在一段时间内的值班班次，按开始时间排序 */
export const listMyShifts = (startTime: string, endTime: string) =>
  get<{ items?: OncallShift[] }>('/api/v1/oncall/shift', {
    startTime,
    endTime,
    mine: true,
  });

/** 我参与的、仍在处理中的故障 */
export const listMyActiveIncidents = (pageSize: number) =>
  get<PagedResult<Incident>>('/api/v1/incident', {
    page: 1,
    pageSize,
    mine: true,
    active: true,
  });

/** 资源概览：数量按我的数据范围统计 */
export const getMyResourceOverview = () =>
  get<CmdbOverview>('/api/v1/cmdb/overview', { days: 1 });
