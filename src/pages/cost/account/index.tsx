/**
 * 账单账号：云账号的计费凭据（只读计费权限）与账单的拉取、导入、对账。
 * 阿里云 / 腾讯云按接口拉取（后台每 6 小时重拉最近 3 天，月初对上月整月重拉一次）；
 * 其它云与线下账单用「文件导入」账号导入 FOCUS 列名的 CSV。密钥只写不读。
 */
import { DownOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { App, Badge, Dropdown, type MenuProps, Tag, Tooltip } from 'antd';
import dayjs from 'dayjs';
import type React from 'react';
import { useRef, useState } from 'react';
import { CreateButton } from '@/components/TableActions';
import { ENABLED_META } from '@/constants';
import {
  COST_LIMITS,
  COST_PROVIDER_META,
  COST_PROVIDERS,
  COST_SYNC_STATUS_META,
} from '@/features/cost/meta';
import {
  deleteCostAccount,
  listCostAccounts,
  testCostAccount,
  updateCostAccount,
} from '@/services/cost/account';
import type { CostAccount, CostProvider } from '@/services/cost/typings';
import { usePermissions } from '@/services/system/permissions';
import { formatNumber } from '@/utils/format';
import { useEnumText, useOptions, useT, useValueEnum } from '@/utils/i18n';
import { toTableResult } from '@/utils/table';
import { useCostStyles } from '../style';
import { AccountDrawer } from './AccountDrawer';
import { ChecksDrawer } from './ChecksDrawer';
import { ImportModal } from './ImportModal';
import { SyncModal } from './SyncModal';
import { TasksDrawer } from './TasksDrawer';

const DAY = 'YYYY-MM-DD';

const BADGE = {
  Success: 'success',
  Error: 'error',
  Default: 'default',
  Processing: 'processing',
  Warning: 'warning',
} as const;

type Dialog = 'sync' | 'import' | 'tasks' | 'checks';

/** 一次手动重拉至多的天数（后端上限）：补拉缺口时范围按它截断 */
const MAX_SYNC_DAYS = COST_LIMITS.rangeDays;

const CostAccountPage: React.FC = () => {
  const actionRef = useRef<ActionType>(null);
  const { message, modal } = App.useApp();
  const { styles } = useCostStyles();
  const has = usePermissions();
  const t = useT();
  const enabledEnum = useValueEnum(ENABLED_META);
  const providerText = useEnumText(COST_PROVIDER_META);
  const providerOptions = useOptions(COST_PROVIDER_META, COST_PROVIDERS);

  // undefined = 抽屉关闭；null = 新建；对象 = 编辑
  const [formRow, setFormRow] = useState<CostAccount | null | undefined>(
    undefined,
  );
  const [dialog, setDialog] = useState<{
    kind: Dialog;
    row: CostAccount;
    /** 重拉弹窗的初始范围（补拉缺口时带入） */
    range?: [string, string];
  }>();
  const reload = () => actionRef.current?.reload();
  const closeDialog = () => setDialog(undefined);

  const test = async (record: CostAccount) => {
    const hide = message.loading(t('pages.cost.account.test.running'), 0);
    try {
      const result = await testCostAccount(record.id);
      if (result.ok) {
        message.success(t('pages.cost.account.test.ok'));
      } else {
        modal.error({
          title: t('pages.cost.account.test.failed'),
          content: result.message,
        });
      }
    } catch {
      // 失败由请求层提示
    } finally {
      hide();
    }
  };

  const toggle = async (record: CostAccount, enabled: boolean) => {
    await updateCostAccount(
      record.id,
      { ...record.spec, enabled },
      record.version,
    );
    message.success(t('common.msg.updated'));
    reload();
  };

  const confirmDisable = (record: CostAccount) =>
    modal.confirm({
      title: t('pages.cost.account.disable.title', { name: record.spec.name }),
      content: t('pages.cost.account.disable.description'),
      okButtonProps: { danger: true },
      onOk: () => toggle(record, false).catch(() => undefined),
    });

  const confirmDelete = (record: CostAccount) =>
    modal.confirm({
      title: t('pages.cost.account.delete.title', { name: record.spec.name }),
      content: t('pages.cost.account.delete.description'),
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await deleteCostAccount(record.id);
          message.success(t('common.msg.deleted'));
          reload();
        } catch {
          // 失败由请求层提示
        }
      },
    });

  const columns: ProColumns<CostAccount>[] = [
    {
      title: t('pages.cost.account.column.name'),
      dataIndex: 'keyword',
      fieldProps: { placeholder: t('pages.cost.account.keyword') },
      render: (_, record) => (
        <div>
          {record.spec.name}
          {record.spec.accessKeyId && (
            <div className={styles.sub} title={record.spec.accessKeyId}>
              {record.spec.accessKeyId}
              {record.hasSecret && ` · ${t('pages.cost.account.secretSaved')}`}
            </div>
          )}
        </div>
      ),
    },
    {
      title: t('pages.cost.account.column.provider'),
      dataIndex: 'provider',
      valueType: 'select',
      fieldProps: { options: providerOptions },
      render: (_, record) => <Tag>{providerText(record.spec.provider)}</Tag>,
    },
    {
      title: t('pages.cost.currency'),
      dataIndex: ['spec', 'currency'],
      search: false,
      width: 80,
    },
    {
      title: t('common.column.status'),
      dataIndex: 'enabled',
      valueEnum: enabledEnum,
      search: false,
      width: 90,
      renderText: (_, record) => String(record.spec.enabled ?? false),
    },
    {
      title: t('pages.cost.account.column.lastStatus'),
      dataIndex: 'lastStatus',
      search: false,
      render: (_, record) => {
        // 文件导入账号不拉取
        if (record.spec.provider === 'file') return t('common.empty');
        const meta = COST_SYNC_STATUS_META[record.lastStatus ?? 0];
        const badge = (
          <Badge
            status={BADGE[meta?.status ?? 'Default']}
            text={meta ? t(meta.textId) : record.lastStatus}
          />
        );
        return record.lastStatus === 2 && record.lastError ? (
          <div>
            {badge}
            <Tooltip title={record.lastError}>
              <div className={styles.sub}>{record.lastError}</div>
            </Tooltip>
          </div>
        ) : (
          badge
        );
      },
    },
    {
      title: t('pages.cost.account.column.lastSyncTime'),
      dataIndex: 'lastSyncTime',
      valueType: 'dateTime',
      search: false,
      width: 170,
    },
    {
      title: t('pages.cost.account.column.lastBillDay'),
      dataIndex: 'lastBillDay',
      search: false,
      width: 120,
      tooltip: t('pages.cost.account.column.lastBillDay.tooltip'),
    },
    {
      title: t('pages.cost.account.column.pendingTasks'),
      dataIndex: 'pendingTasks',
      search: false,
      align: 'right',
      width: 110,
      renderText: (_, record) => formatNumber(record.pendingTasks ?? 0),
    },
    {
      title: t('pages.cost.account.column.missingDays'),
      dataIndex: 'missingDays',
      search: false,
      align: 'right',
      width: 110,
      tooltip: t('pages.cost.account.column.missingDays.tooltip'),
      render: (_, record) => {
        if (record.spec.provider === 'file' || !record.spec.enabled) {
          return t('common.empty');
        }
        const days = record.missingDays ?? 0;
        if (days === 0) return formatNumber(0);
        return (
          <Tooltip
            title={t('pages.cost.account.missing.range', {
              first: record.missingFirst ?? '',
              last: record.missingLast ?? '',
            })}
          >
            <Tag color="warning" style={{ marginInlineEnd: 0 }}>
              {formatNumber(days)}
            </Tag>
          </Tooltip>
        );
      },
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 260,
      render: (_, record) => {
        const isFile = record.spec.provider === 'file';
        const links: React.ReactNode[] = [];
        if (has('cost.account.update')) {
          links.push(
            <a key="edit" onClick={() => setFormRow(record)}>
              {t('common.action.edit')}
            </a>,
          );
        }
        if (isFile && has('cost.account.import')) {
          links.push(
            <a
              key="import"
              onClick={() => setDialog({ kind: 'import', row: record })}
            >
              {t('pages.cost.account.action.import')}
            </a>,
          );
        }
        if (!isFile && has('cost.account.sync')) {
          links.push(
            <a
              key="sync"
              onClick={() => setDialog({ kind: 'sync', row: record })}
            >
              {t('pages.cost.account.action.sync')}
            </a>,
          );
          // 有缺口时给一个带好范围的入口：从最早的缺口起、至多一次重拉的上限
          if (
            (record.missingDays ?? 0) > 0 &&
            record.missingFirst &&
            record.missingLast
          ) {
            const first = dayjs(record.missingFirst);
            const last = dayjs(record.missingLast);
            const end =
              last.diff(first, 'day') + 1 > MAX_SYNC_DAYS
                ? first.add(MAX_SYNC_DAYS - 1, 'day')
                : last;
            links.push(
              <a
                key="fill"
                onClick={() =>
                  setDialog({
                    kind: 'sync',
                    row: record,
                    range: [first.format(DAY), end.format(DAY)],
                  })
                }
              >
                {t('pages.cost.account.action.fillGaps')}
              </a>,
            );
          }
        }
        const items: NonNullable<MenuProps['items']> = [];
        if (!isFile && has('cost.account.test')) {
          items.push({
            key: 'test',
            label: t('pages.cost.account.action.test'),
            onClick: () => void test(record),
          });
        }
        if (!isFile) {
          items.push(
            {
              key: 'tasks',
              label: t('pages.cost.account.action.tasks'),
              onClick: () => setDialog({ kind: 'tasks', row: record }),
            },
            {
              key: 'checks',
              label: t('pages.cost.account.action.checks'),
              onClick: () => setDialog({ kind: 'checks', row: record }),
            },
          );
        }
        if (has('cost.account.update')) {
          items.push(
            record.spec.enabled
              ? {
                  key: 'disable',
                  danger: true,
                  label: t('pages.cost.action.disable'),
                  onClick: () => confirmDisable(record),
                }
              : {
                  key: 'enable',
                  label: t('pages.cost.action.enable'),
                  onClick: () =>
                    void toggle(record, true).catch(() => undefined),
                },
          );
        }
        if (has('cost.account.delete')) {
          items.push(
            { type: 'divider' },
            {
              key: 'delete',
              danger: true,
              label: t('common.action.delete'),
              onClick: () => confirmDelete(record),
            },
          );
        }
        if (items.length > 0) {
          links.push(
            <Dropdown key="more" menu={{ items }}>
              <a>
                {t('common.action.more')} <DownOutlined />
              </a>
            </Dropdown>,
          );
        }
        return links;
      },
    },
  ];

  return (
    <PageContainer title={false}>
      <ProTable<CostAccount>
        cardBordered
        headerTitle={
          has('cost.account.create') && (
            <CreateButton onClick={() => setFormRow(null)}>
              {t('pages.cost.account.create.title')}
            </CreateButton>
          )
        }
        rowKey="id"
        actionRef={actionRef}
        search={{ labelWidth: 'auto' }}
        columns={columns}
        columnEmptyText={t('common.empty')}
        scroll={{ x: 'max-content' }}
        request={async (params) =>
          toTableResult(
            await listCostAccounts({
              page: params.current,
              pageSize: params.pageSize,
              keyword: params.keyword?.trim() || undefined,
              provider: (params.provider as CostProvider) || undefined,
            }),
          )
        }
      />
      {formRow !== undefined && (
        <AccountDrawer
          key={formRow?.id ?? 'create'}
          row={formRow}
          onClose={() => setFormRow(undefined)}
          onSaved={reload}
        />
      )}
      {dialog?.kind === 'sync' && (
        <SyncModal
          account={dialog.row}
          initialRange={dialog.range}
          onClose={closeDialog}
          onDone={reload}
        />
      )}
      {dialog?.kind === 'import' && (
        <ImportModal
          account={dialog.row}
          onClose={closeDialog}
          onDone={reload}
        />
      )}
      {dialog?.kind === 'tasks' && (
        <TasksDrawer account={dialog.row} onClose={closeDialog} />
      )}
      {dialog?.kind === 'checks' && (
        <ChecksDrawer account={dialog.row} onClose={closeDialog} />
      )}
    </PageContainer>
  );
};

export default CostAccountPage;
