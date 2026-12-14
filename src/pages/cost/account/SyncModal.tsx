/**
 * 重拉账单：把一段日期的账单重新从云厂商拉一遍（整天替换，不会重复计费）。
 * 范围不早于账号的起始日、不晚于昨天，至多 366 天；已在排队的日子不重复登记；已锁定月份的日子会被拒绝（409）。
 */
import { ModalForm, ProFormDateRangePicker } from '@ant-design/pro-components';
import { App } from 'antd';
import dayjs, { type Dayjs } from 'dayjs';
import type React from 'react';
import { COST_LIMITS } from '@/features/cost/meta';
import { syncCostAccount } from '@/services/cost/account';
import type { CostAccount } from '@/services/cost/typings';
import { useT } from '@/utils/i18n';

const DAY = 'YYYY-MM-DD';

export const SyncModal: React.FC<{
  account: CostAccount;
  /** 初始的日期范围（补拉缺口时带入）；缺省最近 7 天 */
  initialRange?: [string, string];
  onClose: () => void;
  onDone: () => void;
}> = ({ account, initialRange, onClose, onDone }) => {
  const t = useT();
  const { message } = App.useApp();
  const yesterday = dayjs().subtract(1, 'day');
  const earliest = account.spec.syncFrom
    ? dayjs(account.spec.syncFrom)
    : undefined;

  return (
    <ModalForm<{ range: [string | Dayjs, string | Dayjs] }>
      title={t('pages.cost.account.sync.title', { name: account.spec.name })}
      width={480}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      modalProps={{ destroyOnHidden: true }}
      initialValues={{
        range: initialRange
          ? [dayjs(initialRange[0]), dayjs(initialRange[1])]
          : [yesterday.subtract(6, 'day'), yesterday],
      }}
      onFinish={async ({ range }) => {
        const result = await syncCostAccount(
          account.id,
          dayjs(range[0]).format(DAY),
          dayjs(range[1]).format(DAY),
        );
        message.success(
          t('pages.cost.account.sync.done', {
            count: Number(result.enqueued ?? 0),
          }),
        );
        onDone();
        return true;
      }}
    >
      <ProFormDateRangePicker
        name="range"
        label={t('pages.cost.account.sync.range')}
        extra={t('pages.cost.account.sync.hint', {
          from: account.spec.syncFrom ?? '',
          days: COST_LIMITS.rangeDays,
        })}
        fieldProps={{
          allowClear: false,
          style: { width: '100%' },
          disabledDate: (date: Dayjs) =>
            date.isAfter(yesterday, 'day') ||
            (!!earliest && date.isBefore(earliest, 'day')),
        }}
        rules={[
          {
            validator: (
              _: unknown,
              value?: [string | Dayjs, string | Dayjs],
            ) => {
              if (!value?.[0] || !value?.[1]) {
                return Promise.reject(
                  new Error(t('pages.cost.account.sync.range.required')),
                );
              }
              const days = dayjs(value[1]).diff(dayjs(value[0]), 'day') + 1;
              return days > COST_LIMITS.rangeDays
                ? Promise.reject(
                    new Error(
                      t('pages.cost.rangeTooLong', {
                        days: COST_LIMITS.rangeDays,
                      }),
                    ),
                  )
                : Promise.resolve();
            },
          },
        ]}
      />
    </ModalForm>
  );
};

export default SyncModal;
