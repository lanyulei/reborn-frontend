import type { CmdbCI } from '@/services/cmdb/typings';

/**
 * 陈旧原因的文案键：按采集源的状态判断（与同步服务 cmdb.ci.stale 事件的 reason 同一口径）。
 * 采集源已删除 > 已停用 > 最近同步失败 > 连续几个周期没同步到。
 */
export function staleReasonKey(
  ci: Pick<CmdbCI, 'sourceDeleted' | 'sourceEnabled' | 'sourceLastStatus'>,
): string {
  if (ci.sourceDeleted) return 'pages.cmdb.ci.stale.reason.deleted';
  if (ci.sourceEnabled === false) return 'pages.cmdb.ci.stale.reason.disabled';
  if (ci.sourceLastStatus === 'failed')
    return 'pages.cmdb.ci.stale.reason.failed';
  return 'pages.cmdb.ci.stale.reason.missed';
}
