/**
 * 作业的调试会话列表（ListCicdDebugSessions 按运行返回，这里只留所选作业的）：用户 / 开始 / 时长 / 结束原因 / 流量。
 * 只在失败的运行上渲染；refreshKey 变化（调试抽屉关闭）时重新取一次。
 */
import { useQuery } from '@umijs/max';
import { Table, Tooltip } from 'antd';
import type React from 'react';
import { SectionTitle } from '@/components/SectionTitle';
import { endReasonTextId } from '@/components/Terminal';
import {
  formatDuration,
  formatTime,
  secondsBetween,
} from '@/features/cicd/format';
import { useCicdStyles } from '@/features/cicd/styles';
import { listCicdDebugSessions } from '@/services/cicd/debug';
import type { CicdDebugSession } from '@/services/cicd/typings';
import { formatBytes } from '@/utils/format';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

export const DebugSessions: React.FC<{
  runId: string;
  jobId: string;
  /** 有调试权限时即使没有会话也显示（空表）；否则仅在有会话时显示 */
  canDebug: boolean;
  refreshKey: number;
}> = ({ runId, jobId, canDebug, refreshKey }) => {
  const t = useT();
  const { styles } = useCicdStyles();
  const { data } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'run', runId, 'debug', refreshKey],
    queryFn: async () => {
      try {
        return (
          (await listCicdDebugSessions(runId, { silent: true })).items ?? []
        );
      } catch {
        return [];
      }
    },
    placeholderData: (previous) => previous,
  });
  const items = (data ?? []).filter((s) => s.jobId === jobId);
  if (!canDebug && items.length === 0) return null;
  const now = Date.now();
  const bytes = (value?: string | number) => formatBytes(value) || '0 B';
  return (
    <>
      <SectionTitle>{t('pages.cicd.debug.sessions')}</SectionTitle>
      <Table<CicdDebugSession>
        rowKey="id"
        size="small"
        pagination={false}
        locale={{ emptyText: t('pages.cicd.debug.sessions.empty') }}
        dataSource={items}
        columns={[
          {
            title: t('pages.cicd.debug.column.user'),
            dataIndex: 'username',
            render: (_, s) => (
              <>
                {s.username || s.userId || t('common.empty')}
                {s.clientIp && (
                  <span className={styles.cellSub}> {s.clientIp}</span>
                )}
              </>
            ),
          },
          {
            title: t('pages.cicd.debug.column.startTime'),
            dataIndex: 'startTime',
            width: 180,
            render: (_, s) =>
              formatTime(s.startTime ?? s.createTime) || t('common.empty'),
          },
          {
            title: t('pages.cicd.debug.column.duration'),
            dataIndex: 'endTime',
            width: 140,
            render: (_, s) => {
              const seconds = secondsBetween(s.startTime, s.endTime, now);
              return seconds === undefined ? (
                t('common.empty')
              ) : (
                <span className={styles.tabular}>
                  {formatDuration(seconds, t)}
                </span>
              );
            },
          },
          {
            title: t('pages.cicd.debug.column.endReason'),
            dataIndex: 'endReason',
            width: 200,
            render: (_, s) => {
              // 未结束的会话显示其状态；已结束的显示结束原因
              if (s.status !== 4)
                return t(`pages.cicd.debug.status.${s.status ?? 1}`);
              const id = endReasonTextId(s.endReason);
              return id ? t(id) : s.endReason || t('common.empty');
            },
          },
          {
            title: t('pages.cicd.debug.column.traffic'),
            dataIndex: 'bytesIn',
            width: 200,
            render: (_, s) => (
              <span className={styles.tabular}>
                {t('pages.cicd.debug.traffic', {
                  up: bytes(s.bytesIn),
                  down: bytes(s.bytesOut),
                })}
                {s.recordTruncated && (
                  <Tooltip title={t('pages.cicd.debug.recordTruncated')}>
                    <span className={styles.cellSub}> *</span>
                  </Tooltip>
                )}
              </span>
            ),
          },
        ]}
      />
    </>
  );
};
