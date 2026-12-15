/**
 * 账期：最近 24 个已结束的月份及其锁定状态。锁定一个月份后它的金额与部门归属定格——不再接受重拉与导入，
 * 之后规则或 CMDB 属性的变化也不改它；解锁后按当前规则重算。锁定前把该看的列出来：缺口天数、对账不一致的
 * 账号数、排队中的任务数、各币种金额与未分摊金额；规则还在重算或该月还有任务排队时不能锁定。
 */
import { LockOutlined, UnlockOutlined } from '@ant-design/icons';
import { ModalForm, ProFormTextArea } from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import {
  Alert,
  App,
  Badge,
  Card,
  Space,
  Table,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import type React from 'react';
import { useState } from 'react';
import { HintIcon } from '@/components/HintIcon';
import { formatAmount } from '@/features/cost/format';
import { COST_LIMITS } from '@/features/cost/meta';
import {
  listCostPeriods,
  lockCostPeriod,
  unlockCostPeriod,
} from '@/services/cost/allocation';
import type { CostPeriod, CostPeriodList } from '@/services/cost/typings';
import { usePermissions } from '@/services/system/permissions';
import { formatNumber, formatTime } from '@/utils/format';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';
import { useCostStyles } from '../style';

/** 规则正在应用时隔这么久刷新一次（毫秒） */
const APPLYING_POLL_MS = 5000;
const NO_PERIODS: CostPeriod[] = [];

export const PeriodsCard: React.FC<{
  /** 规则列表的刷新（锁定 / 解锁后规则页的「正在应用」要同步） */
  onChanged?: () => void;
}> = ({ onChanged }) => {
  const t = useT();
  const { message, modal } = App.useApp();
  const { styles } = useCostStyles();
  const has = usePermissions();
  const canLock = has('cost.allocation.lock');
  const canUnlock = has('cost.allocation.unlock');
  // null = 关闭；对象 = 正在锁定这个月
  const [locking, setLocking] = useState<CostPeriod | null>(null);

  const {
    data: loaded,
    isFetching,
    refetch,
  } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cost', 'periods'],
    queryFn: (): Promise<CostPeriodList> => listCostPeriods(),
    refetchInterval: (query) =>
      query.state.data?.applying ? APPLYING_POLL_MS : false,
  });
  const data = useLastDefined(loaded);
  const reload = () => {
    void refetch();
    onChanged?.();
  };

  const unlock = (period: CostPeriod) =>
    modal.confirm({
      title: t('pages.cost.period.unlock.title', { month: period.month }),
      content: t('pages.cost.period.unlock.description'),
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await unlockCostPeriod(period.month);
          message.success(
            t('pages.cost.period.unlocked', { month: period.month }),
          );
          reload();
        } catch {
          // 失败由请求层提示
        }
      },
    });

  // 锁定前的提醒：有缺口、对账不一致、还有任务排队
  const warnings = (period: CostPeriod): string[] => {
    const out: string[] = [];
    if ((period.missingDays ?? 0) > 0) {
      out.push(
        t('pages.cost.period.warn.missing', { count: period.missingDays }),
      );
    }
    if ((period.mismatchAccounts ?? 0) > 0) {
      out.push(
        t('pages.cost.period.warn.mismatch', {
          count: period.mismatchAccounts,
        }),
      );
    }
    if ((period.pendingTasks ?? 0) > 0) {
      out.push(
        t('pages.cost.period.warn.pending', { count: period.pendingTasks }),
      );
    }
    return out;
  };

  return (
    <Card
      title={
        <Space size={8}>
          {t('pages.cost.period.title')}
          <HintIcon>{t('pages.cost.period.intro')}</HintIcon>
        </Space>
      }
      extra={
        <Typography.Text type="secondary">
          {t('pages.cost.period.lockedCount', {
            count: data?.lockedCount ?? 0,
          })}
        </Typography.Text>
      }
    >
      <Table<CostPeriod>
        size="small"
        rowKey="month"
        loading={isFetching && !data}
        pagination={false}
        dataSource={data?.items ?? NO_PERIODS}
        locale={{ emptyText: t('pages.cost.period.empty') }}
        columns={[
          {
            title: t('pages.cost.period.column.month'),
            dataIndex: 'month',
            width: 110,
          },
          {
            title: t('common.column.status'),
            dataIndex: 'locked',
            width: 200,
            render: (_, row) =>
              row.locked ? (
                <div>
                  <Badge
                    status="processing"
                    text={t('pages.cost.period.status.locked')}
                  />
                  <div className={styles.sub} title={row.note}>
                    {formatTime(row.lockTime)}
                    {row.note ? ` · ${row.note}` : ''}
                  </div>
                </div>
              ) : (
                <Badge
                  status="default"
                  text={t('pages.cost.period.status.open')}
                />
              ),
          },
          {
            title: t('pages.cost.period.column.totals'),
            dataIndex: 'totals',
            render: (_, row) =>
              row.totals?.length
                ? row.totals.map((total) => (
                    <div key={total.currency} className={styles.amount}>
                      {total.currency} {formatAmount(total.billedCost)}
                      <span className={styles.hint}>
                        {' '}
                        · {t('pages.cost.key.unallocated')}{' '}
                        {formatAmount(total.unallocated)}
                      </span>
                    </div>
                  ))
                : t('pages.cost.period.noBills'),
          },
          {
            title: t('pages.cost.period.column.checks'),
            dataIndex: 'checks',
            width: 260,
            render: (_, row) => {
              const list = warnings(row);
              if (list.length === 0) {
                return (
                  <Tag color="success">{t('pages.cost.period.ready')}</Tag>
                );
              }
              return list.map((text) => (
                <Tag key={text} color="warning" style={{ marginBottom: 2 }}>
                  {text}
                </Tag>
              ));
            },
          },
          {
            title: t('common.column.action'),
            dataIndex: 'action',
            width: 100,
            hidden: !canLock && !canUnlock,
            render: (_, row) => {
              if (row.locked) {
                return (
                  canUnlock && (
                    <a onClick={() => unlock(row)}>
                      <UnlockOutlined /> {t('pages.cost.period.action.unlock')}
                    </a>
                  )
                );
              }
              if (!canLock) return null;
              const blocked = data?.applying || (row.pendingTasks ?? 0) > 0;
              const link = (
                <a
                  onClick={blocked ? undefined : () => setLocking(row)}
                  style={
                    blocked
                      ? { opacity: 0.45, cursor: 'not-allowed' }
                      : undefined
                  }
                >
                  <LockOutlined /> {t('pages.cost.period.action.lock')}
                </a>
              );
              return blocked ? (
                <Tooltip
                  title={
                    data?.applying
                      ? t('pages.cost.period.blocked.applying')
                      : t('pages.cost.period.blocked.pending')
                  }
                >
                  {link}
                </Tooltip>
              ) : (
                link
              );
            },
          },
        ]}
      />
      {locking && (
        <ModalForm<{ note?: string }>
          title={t('pages.cost.period.lock.title', { month: locking.month })}
          width={520}
          open
          onOpenChange={(open) => {
            if (!open) setLocking(null);
          }}
          modalProps={{
            destroyOnHidden: true,
            okButtonProps: { danger: warnings(locking).length > 0 },
          }}
          onFinish={async ({ note }) => {
            const result = await lockCostPeriod(locking.month, note?.trim());
            message.success(
              t('pages.cost.period.locked', {
                month: locking.month,
                resources: formatNumber(Number(result.resources ?? 0)),
              }),
            );
            reload();
            return true;
          }}
        >
          <Alert
            className={styles.notice}
            type={warnings(locking).length > 0 ? 'warning' : 'info'}
            showIcon
            title={t('pages.cost.period.lock.description')}
            description={
              warnings(locking).length > 0 && (
                <ul>
                  {warnings(locking).map((text) => (
                    <li key={text}>{text}</li>
                  ))}
                </ul>
              )
            }
          />
          <ProFormTextArea
            name="note"
            label={t('pages.cost.period.lock.note')}
            placeholder={t('pages.cost.period.lock.note.placeholder')}
            fieldProps={{
              maxLength: COST_LIMITS.periodNoteMax,
              showCount: true,
              rows: 2,
            }}
          />
        </ModalForm>
      )}
    </Card>
  );
};

export default PeriodsCard;
