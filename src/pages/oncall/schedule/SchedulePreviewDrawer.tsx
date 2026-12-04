/**
 * 排班预览抽屉（值班表列表操作列打开）：按值班表当前配置计算未来的排班与异常，不写库。
 * 结果只反映轮转规则本身，不含已有的替班。
 */
import { useQuery } from '@umijs/max';
import { Alert, Drawer, Empty, Segmented, Spin, Table } from 'antd';
import type React from 'react';
import { useMemo, useState } from 'react';
import { useIssueText } from '@/features/oncall/hooks';
import { useOncallStyles } from '@/features/oncall/styles';
import { browserTimezone, formatRange } from '@/features/oncall/time';
import {
  type PreviewScheduleResult,
  previewSchedule,
} from '@/services/oncall/schedule';
import type { OncallSchedule, OncallShift } from '@/services/oncall/typings';
import { getErrorMessage } from '@/services/system/request';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

interface PreviewRow {
  key: string;
  startTime: string;
  endTime: string;
  primary?: OncallShift;
  backup?: OncallShift;
}

const PREVIEW_DAY_OPTIONS = [30, 60, 90];

/** 一次预览计算的结果：失败时预览为空并带错误说明 */
interface PreviewState {
  preview: PreviewScheduleResult | null;
  error?: string;
}

const NO_PREVIEW: PreviewState = { preview: null };

const loadPreview = (
  schedule: OncallSchedule,
  days: number,
): Promise<PreviewState> =>
  previewSchedule({
    groupId: schedule.groupId,
    scheduleId: schedule.id,
    config: schedule.config,
    days,
  }).then(
    (preview) => ({ preview }),
    (err) => ({ preview: null, error: getErrorMessage(err) }),
  );

interface SchedulePreviewDrawerProps {
  /** 要预览的值班表；不传即关闭 */
  schedule?: OncallSchedule;
  onClose: () => void;
}

export const SchedulePreviewDrawer: React.FC<SchedulePreviewDrawerProps> = ({
  schedule,
  onClose,
}) => {
  const t = useT();
  const { styles } = useOncallStyles();
  const issueText = useIssueText();
  const [days, setDays] = useState(PREVIEW_DAY_OPTIONS[0]);
  // 换值班表 / 天数重新计算期间，上一份结果留在原处（盖着加载态）。
  // 失败也作为一份结果记下（预览清空 + 错误说明），这样下一次计算期间留在原处的是空表，
  // 而不是更早一次成功的结果
  const { data, isFetching: loading } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: [
      'oncall',
      'schedule',
      'preview',
      schedule?.groupId,
      schedule?.id,
      schedule?.config,
      days,
    ],
    queryFn: () => (schedule ? loadPreview(schedule, days) : NO_PREVIEW),
    enabled: !!schedule,
    placeholderData: (previous) => previous,
  });
  const preview = data?.preview ?? null;
  // 重新计算一开始就收起上一次的错误说明
  const error = loading ? undefined : data?.error;

  const rows = useMemo<PreviewRow[]>(() => {
    const map = new Map<string, PreviewRow>();
    for (const item of preview?.items ?? []) {
      const key = `${item.startTime}|${item.endTime}`;
      const row = map.get(key) ?? {
        key,
        startTime: item.startTime,
        endTime: item.endTime,
      };
      if (item.role === 1) row.primary = item;
      else row.backup = item;
      map.set(key, row);
    }
    return [...map.values()].sort((a, b) =>
      a.startTime.localeCompare(b.startTime),
    );
  }, [preview]);

  const issues = preview?.issues ?? [];
  const userOf = (shift?: OncallShift) => shift?.userName || t('common.empty');

  return (
    <Drawer
      open={!!schedule}
      onClose={onClose}
      size={640}
      destroyOnHidden
      title={`${t('pages.oncall.schedule.preview.title')} - ${schedule?.config.name ?? ''}`}
      extra={
        <Segmented<number>
          value={days}
          onChange={setDays}
          options={PREVIEW_DAY_OPTIONS.map((value) => ({
            value,
            label: t('pages.oncall.schedule.preview.days', { days: value }),
          }))}
        />
      }
    >
      {error ? (
        <Alert
          type="error"
          showIcon
          title={t('pages.oncall.schedule.preview.failed')}
          description={error}
        />
      ) : (
        <Spin spinning={loading}>
          {issues.length > 0 && (
            <Alert
              type="warning"
              showIcon
              style={{ marginBottom: 16 }}
              title={t('pages.oncall.issue.summary', { count: issues.length })}
              description={
                <ul className={styles.issueList} style={{ maxWidth: 'none' }}>
                  {issues.map((issue) => (
                    <li
                      key={`${issue.type}${issue.userId}${issue.startTime}${issue.otherScheduleName}`}
                    >
                      {issueText(issue)}
                    </li>
                  ))}
                </ul>
              }
            />
          )}
          {preview && issues.length === 0 && rows.length > 0 && (
            <Alert
              type="success"
              showIcon
              style={{ marginBottom: 16 }}
              title={t('pages.oncall.schedule.preview.noIssue')}
            />
          )}
          <Table<PreviewRow>
            size="small"
            rowKey="key"
            dataSource={rows}
            pagination={{ defaultPageSize: 15, hideOnSinglePage: true }}
            locale={{
              emptyText: (
                <Empty
                  image={Empty.PRESENTED_IMAGE_SIMPLE}
                  description={t('pages.oncall.schedule.preview.empty')}
                />
              ),
            }}
            columns={[
              {
                title: t('pages.oncall.shift.column.time'),
                dataIndex: 'startTime',
                render: (_, row) => formatRange(row.startTime, row.endTime),
              },
              {
                title: t('enum.oncall.shiftRole.1'),
                dataIndex: 'primary',
                render: (_, row) => userOf(row.primary),
              },
              ...(schedule?.config.backupEnabled
                ? [
                    {
                      title: t('enum.oncall.shiftRole.2'),
                      dataIndex: 'backup',
                      render: (_: unknown, row: PreviewRow) =>
                        userOf(row.backup),
                    },
                  ]
                : []),
            ]}
          />
          <span className={styles.dutyMeta}>
            {t('pages.oncall.schedule.preview.hint', {
              timezone: browserTimezone(),
            })}
          </span>
        </Spin>
      )}
    </Drawer>
  );
};
