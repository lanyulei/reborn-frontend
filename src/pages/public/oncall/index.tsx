/**
 * 公共值班日历（免登录、只读、无主布局）：凭地址里的令牌读取月视图。
 * 无效、过期、作废的地址统一提示不可用。
 * 分组范围的地址一次只看一张值班表：页头只写分组，值班表在月历左上角选择（必选，默认第一张），
 * 选择记在地址栏参数里（?schedule=值班表名，同一分组内表名唯一）。
 * 匿名页面：不依赖登录态，请求不走 authRequest（不触发刷新令牌 / 跳转登录）。
 */
import { CalendarOutlined } from '@ant-design/icons';
import { Helmet, useParams, useQuery, useSearchParams } from '@umijs/max';
import { Button, Result, Select, Tag } from 'antd';
import dayjs, { type Dayjs } from 'dayjs';
import type React from 'react';
import { useEffect, useMemo, useState } from 'react';
import { MonthCalendar } from '@/features/oncall/MonthCalendar';
import { ONCALL_SCOPE_TYPE_META } from '@/features/oncall/meta';
import { useOncallStyles } from '@/features/oncall/styles';
import {
  browserTimezone,
  monthQueryRange,
} from '@/features/oncall/time';
import { getPublicCalendar } from '@/services/oncall/share';
import type { OncallPublicShift } from '@/services/oncall/typings';
import { isClientRejection } from '@/services/system/request';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';

const PublicOncallCalendar: React.FC = () => {
  const { token = '' } = useParams<{ token: string }>();
  const t = useT();
  const { styles } = useOncallStyles();
  const [month, setMonth] = useState<Dayjs>(() => dayjs());
  const [searchParams, setSearchParams] = useSearchParams();
  // 见过的值班表名（翻到没有某张表排班的月份时，下拉里仍保留它）
  const [scheduleNames, setScheduleNames] = useState<string[]>([]);

  const monthKey = month.format('YYYY-MM');
  const {
    data,
    error,
    isError,
    isFetching: loading,
    refetch,
  } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['public', 'oncall-calendar', token, monthKey],
    queryFn: () => getPublicCalendar(token, monthQueryRange(month)),
  });
  // 页面上展示最近一次成功取到的月历：翻月期间、翻月失败时都沿用它
  const calendar = useLastDefined(data);
  useEffect(() => {
    if (data?.scopeType !== 1) return;
    setScheduleNames((prev) => {
      const names = new Set(prev);
      for (const item of data.items ?? []) {
        if (item.scheduleName) names.add(item.scheduleName);
      }
      return names.size === prev.length ? prev : [...names].sort();
    });
  }, [data]);
  const status = (error as { response?: { status?: number } } | null)?.response
    ?.status;
  // 4xx：地址无效 / 过期 / 作废（后端统一 404，令牌格式不对为 400）；限流 429 / 超时 408 按可重试处理
  // 最近一次请求的结局，加载期间不变：失败后点重试仍停在失败页，直到取到数据
  const settled = useLastDefined(
    isError
      ? isClientRejection(status)
        ? 'invalid'
        : 'error'
      : data
        ? 'ok'
        : undefined,
  );
  const invalid = settled === 'invalid';
  const failed = settled === 'error';

  // 分组范围：一次只展示一张值班表（只有一张时也显示选择框，标明是哪张表）
  const picking = calendar?.scopeType === 1 && scheduleNames.length > 0;
  const wanted = searchParams.get('schedule');
  const schedule = picking
    ? wanted && scheduleNames.includes(wanted)
      ? wanted
      : scheduleNames[0]
    : undefined;
  const selectSchedule = (name: string) => {
    const next = new URLSearchParams(searchParams);
    next.set('schedule', name);
    setSearchParams(next, { replace: true });
  };
  // 默认选中的值班表也写进地址栏，分享出去的链接能定位到同一张表
  useEffect(() => {
    if (schedule && schedule !== wanted) selectSchedule(schedule);
  }, [schedule, wanted]);
  const shifts = useMemo(
    () =>
      (calendar?.items ?? []).filter(
        (item) => !schedule || item.scheduleName === schedule,
      ),
    [calendar, schedule],
  );

  const title = calendar?.title || t('pages.oncall.public.title');

  if (invalid) {
    return (
      <div className={styles.publicPage}>
        <Helmet>
          <title>{t('pages.oncall.public.title')}</title>
        </Helmet>
        <Result
          status="404"
          title={t('pages.oncall.public.invalid.title')}
          subTitle={t('pages.oncall.public.invalid.description')}
        />
      </div>
    );
  }

  if (failed && !calendar) {
    return (
      <div className={styles.publicPage}>
        <Helmet>
          <title>{t('pages.oncall.public.title')}</title>
        </Helmet>
        <Result
          status="warning"
          title={t('pages.oncall.public.error.title')}
          extra={
            <Button type="primary" onClick={() => void refetch()}>
              {t('pages.oncall.public.error.retry')}
            </Button>
          }
        />
      </div>
    );
  }


  return (
    <div className={styles.publicPage}>
      <Helmet>
        <title>{title}</title>
      </Helmet>
      <div className={styles.publicInner}>
        <div className={styles.card}>
          <div className={styles.publicHeader}>
            <span className={styles.publicIcon}>
              <CalendarOutlined />
            </span>
            <div className={styles.publicHeading}>
              <div className={styles.publicTitleRow}>
                <span className={styles.publicTitle}>{title}</span>
                {calendar?.scopeType && (
                  <Tag>
                    {t(ONCALL_SCOPE_TYPE_META[calendar.scopeType].textId)}
                  </Tag>
                )}
                <Tag>{t('pages.oncall.public.readonly')}</Tag>
              </div>
              <div className={styles.publicDesc}>
                {calendar?.description || t('pages.oncall.public.noDescription')}
              </div>
            </div>
            <span className={styles.publicHint}>
              {t('pages.oncall.public.timezone', {
                timezone: browserTimezone(),
              })}
            </span>
          </div>
        </div>
        <MonthCalendar<OncallPublicShift>
          month={month}
          onMonthChange={setMonth}
          shifts={shifts}
          loading={loading}
          showSchedule={calendar?.scopeType !== 2}
          // 值班表选择放在最左侧，写法同其他页面的搜索项（标签：选择框）
          leading={
            picking && (
              <span className={styles.fieldInline}>
                <span>{t('pages.oncall.shift.column.schedule')}：</span>
                <Select
                  showSearch
                  style={{ width: 200 }}
                  placeholder={t('pages.oncall.filter.schedule')}
                  value={schedule}
                  options={scheduleNames.map((name) => ({
                    value: name,
                    label: name,
                  }))}
                  onChange={selectSchedule}
                />
              </span>
            )
          }
        />
      </div>
    </div>
  );
};

export default PublicOncallCalendar;
