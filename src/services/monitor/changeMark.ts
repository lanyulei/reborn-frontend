/**
 * MonitorAlertViewService.ListMonitorChangeMarks：时间窗内的变更标注（发布 / 回滚等来自其他模块的
 * 变更事件），叠加在告警时间线上辅助定位原因。窗口最长 31 天；limit 0 = 100。
 */
import { monitorRequest } from './request';
import type { MonitorChangeMark } from './typings';

export async function listMonitorChangeMarks(
  params: { from: string; to: string; limit?: number },
  options?: { silent?: boolean },
): Promise<{ items?: MonitorChangeMark[] }> {
  return monitorRequest<{ items?: MonitorChangeMark[] }>(
    '/api/v1/monitor/change-mark',
    { method: 'GET', params, silent: options?.silent },
  );
}
