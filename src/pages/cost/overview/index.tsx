/**
 * 成本概览（只读）：某个月的指标卡、走势（按天 / 按月，可按一个维度拆分）、构成（附上一个等长周期的对比）
 * 与期间对比（按变化大小排序，可选对比期）。四块各自加载、各自展示失败与重试。构成与对比里的行可以点进资源成本看明细。数据范围由后端判定：没有「查看全部成本」的人只看到本人所在或负责的
 * 部门（含下级）名下的成本，看不到未分摊的部分，也不能按账号拆分或筛选（restricted）。
 */
import { PageContainer } from '@ant-design/pro-components';
import { Link, useAccess } from '@umijs/max';
import {
  Alert,
  Col,
  DatePicker,
  Row,
  Segmented,
  Select,
  Table,
  Tag,
  theme,
} from 'antd';
import dayjs, { type Dayjs } from 'dayjs';
import type React from 'react';
import { useMemo, useState } from 'react';
import {
  StatBlock,
  StatFailures,
  useStatBlock,
} from '@/components/Stats/StatBlock';
import { StatTile } from '@/components/Stats/StatTile';
import { useStatsStyles } from '@/components/Stats/styles';
import { TrendChart, type TrendSeries } from '@/components/Stats/TrendChart';
import {
  amountNumber,
  changeRatio,
  formatAmount,
  formatChange,
} from '@/features/cost/format';
import {
  COST_COMPARE_MODE_META,
  COST_COMPARE_MODES,
  COST_GROUP_BY_META,
  COST_GROUP_BY_ORDER,
  COST_KEY_OTHER,
  COST_KEY_UNALLOCATED,
  costKeyLabel,
} from '@/features/cost/meta';
import {
  getCostOverview,
  queryCostBreakdown,
  queryCostCompare,
  queryCostTrend,
} from '@/services/cost/report';
import { getCostErrorMessage } from '@/services/cost/request';
import type {
  CostBreakdownItem,
  CostCompareItem,
  CostCompareMode,
  CostFilter,
  CostGranularity,
  CostGroupBy,
  CostMetric,
} from '@/services/cost/typings';
import { useT } from '@/utils/i18n';
import { type CostFilterValue, FilterBar } from '../components/FilterBar';
import { useCostFilterOptions } from '../components/hooks';
import { useCostStyles } from '../style';

const DAY = 'YYYY-MM-DD';
/** 按月走势往前看这么多个月（含所选月份；后端上限 36） */
const TREND_MONTHS = 12;
/** 构成至多列出这么多项 */
const BREAKDOWN_LIMIT = 50;
/** 期间对比至多列出变化最大的这么多项 */
const COMPARE_LIMIT = 20;

/** 维度取值 → 资源成本页的筛选参数名；费用类别、计费方式在资源成本页没有对应筛选，不能下钻 */
const DRILL_PARAM: Partial<Record<CostGroupBy, string>> = {
  1: 'accountIds',
  2: 'serviceCodes',
  3: 'regions',
  4: 'projects',
  5: 'deptIds',
};

/** 下钻到资源成本页的地址：按这段日期、这个维度取值与当前筛选条件列出资源；合并项「其它」不能下钻 */
const drillPath = (
  range: { start: string; end: string },
  filter: CostFilter,
  groupBy: CostGroupBy,
  key?: string,
): string | undefined => {
  const param = DRILL_PARAM[groupBy];
  if (!param || key === COST_KEY_OTHER) return undefined;
  const params = new URLSearchParams({ start: range.start, end: range.end });
  if (filter.currency) params.set('currency', filter.currency);
  if (filter.metric) params.set('metric', String(filter.metric));
  for (const name of [
    'accountIds',
    'serviceCodes',
    'regions',
    'projects',
    'deptIds',
  ] as const) {
    if (filter[name]?.length) params.set(name, filter[name].join(','));
  }
  if (filter.unallocated) params.set('unallocated', 'true');
  if (groupBy === 5 && key === COST_KEY_UNALLOCATED) {
    params.delete('deptIds');
    params.set('unallocated', 'true');
  } else {
    // 点中的取值覆盖同一维度上的筛选；地域 / 项目可能是空串（未指定），也照样传
    params.set(param, key ?? '');
    if (param === 'deptIds') params.delete('unallocated');
  }
  return `/cost/resource?${params.toString()}`;
};

/** 所选月份的计费日范围：月初到月末，当前月到今天为止（与上一个等长周期比较才公平） */
const monthRange = (month: string): { start: string; end: string } => {
  const first = dayjs(`${month}-01`);
  const last = first.endOf('month');
  const today = dayjs();
  return {
    start: first.format(DAY),
    end: (last.isAfter(today) ? today : last).format(DAY),
  };
};

const CostOverviewPage: React.FC = () => {
  const t = useT();
  const access = useAccess();
  const { token } = theme.useToken();
  const { styles: stats } = useStatsStyles();
  const { styles, cx } = useCostStyles();

  const [month, setMonth] = useState(() => dayjs().format('YYYY-MM'));
  // 不选 = 后端取金额最大的那个币种
  const [currency, setCurrency] = useState<string>();
  const [metric, setMetric] = useState<CostMetric>(1);
  const [filterValue, setFilterValue] = useState<CostFilterValue>({});
  const [granularity, setGranularity] = useState<CostGranularity>(1);
  const [trendBy, setTrendBy] = useState<0 | CostGroupBy>(0);
  const [breakdownBy, setBreakdownBy] = useState<CostGroupBy>(2);
  const [compareBy, setCompareBy] = useState<CostGroupBy>(2);
  const [compareMode, setCompareMode] = useState<CostCompareMode>(1);

  const options = useCostFilterOptions();
  const overview = useStatBlock(
    ['cost', 'overview', month, currency],
    () => getCostOverview({ month, currency }, { silent: true }),
    getCostErrorMessage,
  );
  const restricted = overview.data?.restricted ?? options.restricted ?? false;
  const shownCurrency = currency ?? overview.data?.currency ?? '';
  const currencies = overview.data?.currencies ?? options.currencies ?? [];

  const filter = useMemo<CostFilter>(
    () => ({ currency, metric, ...filterValue }),
    [currency, metric, filterValue],
  );
  const range = useMemo(() => monthRange(month), [month]);
  const trendRange = useMemo(
    () =>
      granularity === 1
        ? range
        : {
            start: dayjs(`${month}-01`)
              .subtract(TREND_MONTHS - 1, 'month')
              .format(DAY),
            end: range.end,
          },
    [granularity, month, range],
  );

  const trend = useStatBlock(
    ['cost', 'trend', trendRange, granularity, trendBy, filter],
    () =>
      queryCostTrend(
        { ...trendRange, granularity, groupBy: trendBy, filter },
        { silent: true },
      ),
    getCostErrorMessage,
  );
  const breakdown = useStatBlock(
    ['cost', 'breakdown', range, breakdownBy, filter],
    () =>
      queryCostBreakdown(
        { ...range, groupBy: breakdownBy, limit: BREAKDOWN_LIMIT, filter },
        { silent: true },
      ),
    getCostErrorMessage,
  );

  const compare = useStatBlock(
    ['cost', 'compare', range, compareBy, compareMode, filter],
    () =>
      queryCostCompare(
        {
          ...range,
          groupBy: compareBy,
          compare: compareMode,
          limit: COMPARE_LIMIT,
          filter,
        },
        { silent: true },
      ),
    getCostErrorMessage,
  );

  // 账号维度只给能看全部成本的人
  const groupByOptions = useMemo(
    () =>
      COST_GROUP_BY_ORDER.filter((value) => !restricted || value !== 1).map(
        (value) => ({ value, label: t(COST_GROUP_BY_META[value].textId) }),
      ),
    [restricted, t],
  );

  const palette = useMemo(
    () => [
      token.blue,
      token.green,
      token.gold,
      token.purple,
      token.cyan,
      token.magenta,
      token.volcano,
      token.geekblue,
      token.lime,
      token.orange,
    ],
    [token],
  );

  // 走势图只用来看形状：金额转成数值画柱子，负数（退款多于费用的一天）不画
  const chart = useMemo(() => {
    const list = trend.data?.series ?? [];
    const periods = (list[0]?.points ?? []).map((point) => point.period);
    let next = 0;
    const series: TrendSeries[] = list.map((item, index) => ({
      key: item.key || `series-${index}`,
      name: costKeyLabel(t, trendBy, item.key, item.name),
      color:
        trendBy === 0
          ? token.colorPrimary
          : item.key === COST_KEY_OTHER
            ? token.colorTextQuaternary
            : palette[next++ % palette.length],
      counts: (item.points ?? []).map((point) => amountNumber(point.amount)),
      total: amountNumber(item.total),
    }));
    const totals = periods.map((_, i) =>
      series.reduce((sum, item) => sum + Math.max(0, item.counts[i] ?? 0), 0),
    );
    return { periods, series, totals };
  }, [trend.data, trendBy, palette, token, t]);

  const change = (current?: string, previous?: string) => {
    const ratio = changeRatio(current, previous);
    if (ratio === undefined) return t('common.empty');
    return (
      <span className={cx(ratio > 0 && styles.up, ratio < 0 && styles.down)}>
        {formatChange(ratio)}
      </span>
    );
  };

  const breakdownTotal = amountNumber(breakdown.data?.total);

  /** 构成 / 对比里一行的名称：能下钻的是链接 */
  const keyCell = (groupBy: CostGroupBy, key?: string, name?: string) => {
    const label = costKeyLabel(t, groupBy, key, name);
    const path = access.canCostResource
      ? drillPath(range, filter, groupBy, key)
      : undefined;
    return path ? (
      <Link to={path} title={t('pages.cost.overview.drill')}>
        {label}
      </Link>
    ) : (
      label
    );
  };

  return (
    <PageContainer title={false}>
      {restricted && (
        <Alert
          className={styles.notice}
          type="info"
          showIcon
          title={t('pages.cost.overview.restricted')}
        />
      )}
      {(overview.data?.failedAccounts ?? 0) > 0 && (
        <Alert
          className={styles.notice}
          type="warning"
          showIcon
          title={t('pages.cost.overview.failedAccounts', {
            count: overview.data?.failedAccounts ?? 0,
          })}
          action={
            access.canCostAccount && (
              <Link to="/cost/account">
                {t('pages.cost.overview.failedAccounts.link')}
              </Link>
            )
          }
        />
      )}
      {(overview.data?.missingDays ?? 0) > 0 && (
        <Alert
          className={styles.notice}
          type="warning"
          showIcon
          title={t('pages.cost.overview.missingDays', {
            count: overview.data?.missingDays ?? 0,
          })}
          description={t('pages.cost.overview.missingDays.description')}
          action={
            access.canCostAccount && (
              <Link to="/cost/account">
                {t('pages.cost.overview.failedAccounts.link')}
              </Link>
            )
          }
        />
      )}
      {(overview.data?.anomalies ?? 0) > 0 && (
        <Alert
          className={styles.notice}
          type="warning"
          showIcon
          title={t('pages.cost.overview.anomalies', {
            count: overview.data?.anomalies ?? 0,
          })}
          action={
            access.canCostAnomaly && (
              <Link to="/cost/anomaly">
                {t('pages.cost.overview.anomalies.link')}
              </Link>
            )
          }
        />
      )}
      <div className={styles.toolbar}>
        <DatePicker
          picker="month"
          allowClear={false}
          value={dayjs(`${month}-01`)}
          disabledDate={(date: Dayjs) => date.isAfter(dayjs(), 'month')}
          onChange={(value) => value && setMonth(value.format('YYYY-MM'))}
        />
        {currencies.length > 1 && (
          <Select
            style={{ width: 100 }}
            value={shownCurrency || undefined}
            options={currencies.map((value) => ({ value, label: value }))}
            onChange={(value: string) => setCurrency(value)}
          />
        )}
        <span className={styles.hint}>
          {overview.data?.dataDay
            ? t('pages.cost.overview.dataDay', { day: overview.data.dataDay })
            : t('pages.cost.overview.noData')}
          {shownCurrency &&
            ` · ${t('pages.cost.currencyUnit', { currency: shownCurrency })}`}
        </span>
        {overview.data?.locked && (
          <Tag
            color="processing"
            title={t('pages.cost.overview.locked.tooltip')}
          >
            {t('pages.cost.overview.locked')}
          </Tag>
        )}
      </div>

      <StatFailures
        className={styles.notice}
        states={[overview, trend, breakdown, compare]}
      />
      <StatBlock bare quiet state={overview}>
        {(data) => (
          <div className={stats.tileGrid}>
            <StatTile
              label={t('pages.cost.overview.monthToDate')}
              value={formatAmount(data.monthToDate)}
            />
            <StatTile
              label={t('pages.cost.overview.prevSamePeriod')}
              tooltip={t('pages.cost.overview.prevSamePeriod.tooltip')}
              value={formatAmount(data.prevSamePeriod)}
            >
              {t('pages.cost.overview.change')}{' '}
              {change(data.monthToDate, data.prevSamePeriod)}
            </StatTile>
            <StatTile
              label={t('pages.cost.overview.prevMonthTotal')}
              value={formatAmount(data.prevMonthTotal)}
            />
            <StatTile
              label={t('pages.cost.overview.forecast')}
              tooltip={t('pages.cost.overview.forecast.tooltip')}
              value={formatAmount(data.forecast)}
            >
              {t('pages.cost.overview.vsPrevMonth')}{' '}
              {change(data.forecast, data.prevMonthTotal)}
            </StatTile>
            {!data.restricted && (
              <StatTile
                label={t('pages.cost.overview.unallocated')}
                tooltip={t('pages.cost.overview.unallocated.tooltip')}
                value={formatAmount(data.unallocated)}
              >
                {access.canCostAllocation && (
                  <Link to="/cost/allocation">
                    {t('pages.cost.overview.unallocated.link')}
                  </Link>
                )}
              </StatTile>
            )}
          </div>
        )}
      </StatBlock>

      <div className={styles.toolbar} style={{ marginTop: 16 }}>
        <FilterBar
          value={filterValue}
          onChange={setFilterValue}
          options={options}
          restricted={restricted}
        />
        <Select
          style={{ width: 150 }}
          value={metric}
          options={[
            { value: 1, label: t('pages.cost.metric.billed') },
            { value: 2, label: t('pages.cost.metric.list') },
          ]}
          onChange={(value: CostMetric) => setMetric(value)}
        />
      </div>

      <Row gutter={[16, 16]}>
        <Col span={24}>
          <StatBlock
            quiet
            title={t('pages.cost.overview.trend')}
            state={trend}
            extra={
              <div className="flex items-center gap-2">
                <Select
                  style={{ width: 150 }}
                  value={trendBy}
                  options={[
                    { value: 0, label: t('pages.cost.overview.trend.noSplit') },
                    ...groupByOptions,
                  ]}
                  onChange={(value: 0 | CostGroupBy) => setTrendBy(value)}
                />
                <Segmented
                  value={granularity}
                  options={[
                    { value: 1, label: t('pages.cost.overview.trend.daily') },
                    { value: 2, label: t('pages.cost.overview.trend.monthly') },
                  ]}
                  onChange={(value) => setGranularity(value as CostGranularity)}
                />
              </div>
            }
          >
            {() => (
              <TrendChart
                days={chart.periods}
                series={chart.series}
                totals={chart.totals}
                title={t('pages.cost.overview.trend')}
              />
            )}
          </StatBlock>
        </Col>
        <Col span={24}>
          <StatBlock
            quiet
            title={t('pages.cost.overview.breakdown')}
            state={breakdown}
            extra={
              <Select
                style={{ width: 150 }}
                value={breakdownBy}
                options={groupByOptions}
                onChange={(value: CostGroupBy) => setBreakdownBy(value)}
              />
            }
          >
            {(data) => (
              <>
                <div className={styles.hint} style={{ marginBottom: 12 }}>
                  {t('pages.cost.overview.breakdown.summary', {
                    start: range.start,
                    end: range.end,
                    total: formatAmount(data.total),
                    prevTotal: formatAmount(data.prevTotal),
                  })}
                </div>
                <Table<CostBreakdownItem>
                  size="small"
                  rowKey={(row) => row.key ?? ''}
                  pagination={false}
                  dataSource={data.items ?? []}
                  columns={[
                    {
                      title: t(COST_GROUP_BY_META[breakdownBy].textId),
                      render: (_, row) =>
                        keyCell(breakdownBy, row.key, row.name),
                    },
                    {
                      title: t('pages.cost.overview.breakdown.amount'),
                      align: 'right',
                      width: 180,
                      render: (_, row) => (
                        <span className={styles.amount}>
                          {formatAmount(row.amount)}
                        </span>
                      ),
                    },
                    {
                      title: t('pages.cost.overview.breakdown.share'),
                      align: 'right',
                      width: 100,
                      render: (_, row) =>
                        breakdownTotal > 0
                          ? `${((amountNumber(row.amount) / breakdownTotal) * 100).toFixed(1)}%`
                          : t('common.empty'),
                    },
                    {
                      title: t('pages.cost.overview.breakdown.prevAmount'),
                      align: 'right',
                      width: 180,
                      render: (_, row) => (
                        <span className={styles.amount}>
                          {formatAmount(row.prevAmount)}
                        </span>
                      ),
                    },
                    {
                      title: t('pages.cost.overview.change'),
                      align: 'right',
                      width: 110,
                      render: (_, row) => change(row.amount, row.prevAmount),
                    },
                  ]}
                />
              </>
            )}
          </StatBlock>
        </Col>
        <Col span={24}>
          <StatBlock
            quiet
            title={t('pages.cost.overview.compare')}
            state={compare}
            extra={
              <div className="flex items-center gap-2">
                <Select
                  style={{ width: 150 }}
                  value={compareBy}
                  options={groupByOptions}
                  onChange={(value: CostGroupBy) => setCompareBy(value)}
                />
                <Segmented
                  value={compareMode}
                  options={COST_COMPARE_MODES.map((value) => ({
                    value,
                    label: t(COST_COMPARE_MODE_META[value].textId),
                  }))}
                  onChange={(value) => setCompareMode(value as CostCompareMode)}
                />
              </div>
            }
          >
            {(data) => (
              <>
                <div className={styles.hint} style={{ marginBottom: 12 }}>
                  {t('pages.cost.overview.compare.summary', {
                    start: range.start,
                    end: range.end,
                    total: formatAmount(data.total),
                    baseStart: data.baseStart ?? '',
                    baseEnd: data.baseEnd ?? '',
                    baseTotal: formatAmount(data.baseTotal),
                  })}{' '}
                  {change(data.total, data.baseTotal)}
                </div>
                <Table<CostCompareItem>
                  size="small"
                  rowKey={(row) => row.key ?? ''}
                  pagination={false}
                  dataSource={data.items ?? []}
                  columns={[
                    {
                      title: t(COST_GROUP_BY_META[compareBy].textId),
                      render: (_, row) => keyCell(compareBy, row.key, row.name),
                    },
                    {
                      title: t('pages.cost.overview.breakdown.amount'),
                      align: 'right',
                      width: 180,
                      render: (_, row) => (
                        <span className={styles.amount}>
                          {formatAmount(row.amount)}
                        </span>
                      ),
                    },
                    {
                      title: t('pages.cost.overview.compare.baseAmount'),
                      align: 'right',
                      width: 180,
                      render: (_, row) => (
                        <span className={styles.amount}>
                          {formatAmount(row.baseAmount)}
                        </span>
                      ),
                    },
                    {
                      title: t('pages.cost.overview.compare.delta'),
                      align: 'right',
                      width: 180,
                      render: (_, row) => {
                        const delta = amountNumber(row.delta);
                        return (
                          <span
                            className={cx(
                              styles.amount,
                              delta > 0 && styles.up,
                              delta < 0 && styles.down,
                            )}
                          >
                            {delta > 0 ? '+' : ''}
                            {formatAmount(row.delta)}
                          </span>
                        );
                      },
                    },
                    {
                      title: t('pages.cost.overview.change'),
                      align: 'right',
                      width: 110,
                      render: (_, row) => change(row.amount, row.baseAmount),
                    },
                  ]}
                />
              </>
            )}
          </StatBlock>
        </Col>
      </Row>
    </PageContainer>
  );
};

export default CostOverviewPage;
