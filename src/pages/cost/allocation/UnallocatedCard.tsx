/**
 * 未分摊分析：一段日期内没有归到任何部门的成本从哪些账单账号 / 产品 / 地域来、落在哪些资源上、这些资源带什么云标签键，
 * 用来决定该补哪条规则。只有持「查看全部成本」的人看得到（未分摊的部分不属于任何部门范围）；日期范围至多 92 天，缺省本月。
 * 有维护权限时每一行带「按此建规则」：把这个取值（账号 / 产品 / 地域 / 资源标识 / 标签键）作为条件打开新建规则的抽屉。
 */
import { DatePicker, Segmented, Table, Tag, Typography } from 'antd';
import dayjs, { type Dayjs } from 'dayjs';
import type React from 'react';
import { useState } from 'react';
import { StatBlock, useStatBlock } from '@/components/Stats/StatBlock';
import { amountNumber, formatAmount } from '@/features/cost/format';
import {
  COST_KEY_OTHER,
  COST_LIMITS,
  costKeyLabel,
} from '@/features/cost/meta';
import { queryCostUnallocated } from '@/services/cost/report';
import { getCostErrorMessage } from '@/services/cost/request';
import type {
  CostAllocCondition,
  CostBreakdownItem,
  CostResource,
  CostUnallocated,
} from '@/services/cost/typings';
import { formatNumber } from '@/utils/format';
import { useT } from '@/utils/i18n';
import { useCostStyles } from '../style';

const DAY = 'YYYY-MM-DD';
/** 每个拆分维度、资源列表与标签键各列这么多项 */
const LIMIT = 10;

/** 拆分维度：1 账单账号 / 2 产品 / 3 地域（与构成查询的维度编号一致） */
type UnallocatedDim = 1 | 2 | 3;

const DIM_TEXT: Record<UnallocatedDim, string> = {
  1: 'pages.cost.alloc.unallocated.by.account',
  2: 'pages.cost.alloc.unallocated.by.service',
  3: 'pages.cost.alloc.unallocated.by.region',
};

/** 维度取值 → 规则条件的属性 */
const DIM_FIELD: Record<UnallocatedDim, CostAllocCondition['field']> = {
  1: 'account',
  2: 'service',
  3: 'region',
};

const itemsOf = (
  data: CostUnallocated,
  dim: UnallocatedDim,
): CostBreakdownItem[] =>
  (dim === 1 ? data.byAccount : dim === 2 ? data.byService : data.byRegion) ??
  [];

export const UnallocatedCard: React.FC<{
  /** 有维护规则的权限：显示「按此建规则」 */
  canManage: boolean;
  /** 规则最近一次应用完成的时间：变了就重新取数（归属刚重算过） */
  appliedTime?: string;
  onCreateRule: (conditions: CostAllocCondition[]) => void;
}> = ({ canManage, appliedTime, onCreateRule }) => {
  const t = useT();
  const { styles } = useCostStyles();
  const [range, setRange] = useState<[Dayjs, Dayjs]>(() => [
    dayjs().startOf('month'),
    dayjs(),
  ]);
  const [dim, setDim] = useState<UnallocatedDim>(2);
  const start = range[0].format(DAY);
  const end = range[1].format(DAY);

  const state = useStatBlock(
    ['cost', 'unallocated', start, end, appliedTime],
    () => queryCostUnallocated({ start, end, limit: LIMIT }, { silent: true }),
    getCostErrorMessage,
  );

  const createLink = (conditions: CostAllocCondition[]) =>
    canManage ? (
      <a onClick={() => onCreateRule(conditions)}>
        {t('pages.cost.alloc.unallocated.createRule')}
      </a>
    ) : null;

  return (
    <StatBlock
      title={t('pages.cost.alloc.unallocated.title')}
      state={state}
      extra={
        <DatePicker.RangePicker
          allowClear={false}
          value={range}
          maxDate={dayjs()}
          disabledDate={(current, { from }) =>
            from
              ? Math.abs(current.diff(from, 'day')) >=
                COST_LIMITS.resourceRangeDays
              : false
          }
          onChange={(value) => {
            if (value?.[0] && value[1]) setRange([value[0], value[1]]);
          }}
        />
      }
    >
      {(data) => {
        const total = amountNumber(data.total);
        const all = amountNumber(data.allTotal);
        const items = itemsOf(data, dim);
        return (
          <>
            <div className={styles.hint} style={{ marginBottom: 12 }}>
              {total > 0
                ? t('pages.cost.alloc.unallocated.summary', {
                    start,
                    end,
                    total: `${formatAmount(data.total)} ${data.currency ?? ''}`,
                    share:
                      all > 0
                        ? `${((total / all) * 100).toFixed(1)}%`
                        : t('common.empty'),
                    resources: formatNumber(Number(data.resources ?? 0)),
                  })
                : t('pages.cost.alloc.unallocated.empty', { start, end })}
            </div>
            {total > 0 && (
              <>
                <Segmented
                  style={{ marginBottom: 8 }}
                  value={dim}
                  options={([1, 2, 3] as UnallocatedDim[]).map((value) => ({
                    value,
                    label: t(DIM_TEXT[value]),
                  }))}
                  onChange={(value) => setDim(value as UnallocatedDim)}
                />
                <Table<CostBreakdownItem>
                  size="small"
                  rowKey={(row) => row.key ?? ''}
                  pagination={false}
                  dataSource={items}
                  style={{ marginBottom: 16 }}
                  columns={[
                    {
                      title: t(DIM_TEXT[dim]),
                      render: (_, row) =>
                        costKeyLabel(t, dim, row.key, row.name),
                    },
                    {
                      title: t('pages.cost.alloc.unallocated.amount'),
                      align: 'right',
                      width: 180,
                      render: (_, row) => (
                        <span className={styles.amount}>
                          {formatAmount(row.amount)}
                        </span>
                      ),
                    },
                    {
                      title: t('pages.cost.alloc.unallocated.share'),
                      align: 'right',
                      width: 100,
                      render: (_, row) =>
                        `${((amountNumber(row.amount) / total) * 100).toFixed(1)}%`,
                    },
                    {
                      title: t('common.column.action'),
                      width: 120,
                      hidden: !canManage,
                      render: (_, row) =>
                        row.key === COST_KEY_OTHER || !row.key
                          ? null
                          : createLink([
                              {
                                field: DIM_FIELD[dim],
                                op: 'in',
                                values: [row.key],
                              },
                            ]),
                    },
                  ]}
                />
                <Typography.Text strong>
                  {t('pages.cost.alloc.unallocated.resources')}
                </Typography.Text>
                <Table<CostResource>
                  size="small"
                  rowKey="id"
                  pagination={false}
                  dataSource={data.topResources ?? []}
                  style={{ marginTop: 8, marginBottom: 16 }}
                  scroll={{ x: 'max-content' }}
                  columns={[
                    {
                      title: t('pages.cost.alloc.unallocated.column.resource'),
                      render: (_, row) => (
                        <div>
                          <span className={styles.code}>
                            {row.resourceId ||
                              t('pages.cost.alloc.unallocated.noResource')}
                          </span>
                          {row.resourceName && (
                            <div className={styles.sub}>{row.resourceName}</div>
                          )}
                        </div>
                      ),
                    },
                    {
                      title: t('pages.cost.alloc.unallocated.column.service'),
                      render: (_, row) => row.serviceName || row.serviceCode,
                    },
                    {
                      title: t('pages.cost.alloc.unallocated.column.region'),
                      dataIndex: 'region',
                    },
                    {
                      title: t('pages.cost.alloc.unallocated.column.account'),
                      dataIndex: 'accountName',
                    },
                    {
                      title: t('pages.cost.alloc.unallocated.amount'),
                      align: 'right',
                      width: 180,
                      render: (_, row) => (
                        <span className={styles.amount}>
                          {formatAmount(row.amount)}
                        </span>
                      ),
                    },
                    {
                      title: t('common.column.action'),
                      width: 120,
                      hidden: !canManage,
                      render: (_, row) =>
                        row.resourceId
                          ? createLink([
                              {
                                field: 'resource_id',
                                op: 'in',
                                values: [row.resourceId],
                              },
                            ])
                          : null,
                    },
                  ]}
                />
                {(data.tags ?? []).length > 0 && (
                  <div>
                    <Typography.Text strong>
                      {t('pages.cost.alloc.unallocated.tags')}
                    </Typography.Text>
                    <div
                      className={styles.hint}
                      style={{ margin: '4px 0 8px' }}
                    >
                      {t('pages.cost.alloc.unallocated.tags.hint')}
                    </div>
                    {(data.tags ?? []).map((tag) => (
                      <Tag
                        key={tag.key}
                        style={{ cursor: canManage ? 'pointer' : undefined }}
                        onClick={() =>
                          canManage &&
                          tag.key &&
                          onCreateRule([
                            { field: 'tag', key: tag.key, op: 'exists' },
                          ])
                        }
                      >
                        {tag.key} ({formatNumber(Number(tag.resources ?? 0))})
                      </Tag>
                    ))}
                  </div>
                )}
              </>
            )}
          </>
        );
      }}
    </StatBlock>
  );
};

export default UnallocatedCard;
