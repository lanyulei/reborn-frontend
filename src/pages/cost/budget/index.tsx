/**
 * 成本预算：给全部成本、一个账单账号或一个部门（含下级）按月 / 季度 / 年设额度，列表附本期的已发生金额与期末预测。
 * 预算是全局的管理视图：进度不按查看者的部门范围裁剪。至多 200 个，不分页。
 */
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { App, Progress, Tag, Typography } from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import { CreateButton, DeleteConfirmLink } from '@/components/TableActions';
import { ENABLED_META } from '@/constants';
import { amountNumber, formatAmount } from '@/features/cost/format';
import {
  COST_BUDGET_PERIOD_META,
  COST_BUDGET_SCOPE_META,
} from '@/features/cost/meta';
import {
  deleteCostBudget,
  listCostBudgets,
  updateCostBudget,
} from '@/services/cost/budget';
import type { CostBudget } from '@/services/cost/typings';
import { usePermissions } from '@/services/system/permissions';
import { useEnumText, useT, useValueEnum } from '@/utils/i18n';
import { ToggleLink } from '../components/ToggleLink';
import { useCostStyles } from '../style';
import { BudgetDrawer } from './BudgetDrawer';

const CostBudgetPage: React.FC = () => {
  const actionRef = useRef<ActionType>(null);
  const { message } = App.useApp();
  const { styles } = useCostStyles();
  const has = usePermissions();
  const t = useT();
  const enabledEnum = useValueEnum(ENABLED_META);
  const scopeText = useEnumText(COST_BUDGET_SCOPE_META);
  const periodText = useEnumText(COST_BUDGET_PERIOD_META);
  const canManage = has('cost.budget.manage');

  // undefined = 抽屉关闭；null = 新建；对象 = 编辑
  const [formRow, setFormRow] = useState<CostBudget | null | undefined>(
    undefined,
  );
  const reload = () => actionRef.current?.reload();

  const toggle = async (record: CostBudget, enabled: boolean) => {
    await updateCostBudget(
      record.id,
      { ...record.spec, enabled },
      record.version,
    );
    message.success(t('common.msg.updated'));
    reload();
  };

  const remove = async (record: CostBudget) => {
    await deleteCostBudget(record.id);
    message.success(t('common.msg.deleted'));
    reload();
  };

  const columns: ProColumns<CostBudget>[] = [
    {
      title: t('pages.cost.budget.column.name'),
      dataIndex: ['spec', 'name'],
      render: (_, record) => (
        <div>
          {record.spec.name}
          {record.spec.description && (
            <div className={styles.sub} title={record.spec.description}>
              {record.spec.description}
            </div>
          )}
        </div>
      ),
    },
    {
      title: t('pages.cost.budget.column.scope'),
      dataIndex: ['spec', 'scopeKind'],
      render: (_, record) => {
        if (record.spec.scopeKind === 1) return scopeText(1);
        return (
          <>
            {scopeText(record.spec.scopeKind)}
            {' · '}
            {record.scopeName || (
              <Typography.Text type="secondary">
                {t('pages.cost.budget.scopeDeleted')}
              </Typography.Text>
            )}
          </>
        );
      },
    },
    {
      title: t('pages.cost.budget.column.period'),
      dataIndex: ['spec', 'period'],
      width: 90,
      render: (_, record) => periodText(record.spec.period ?? 1),
    },
    {
      title: t('pages.cost.budget.column.amount'),
      dataIndex: ['spec', 'amount'],
      align: 'right',
      render: (_, record) => (
        <span className={styles.amount}>
          {record.spec.currency} {formatAmount(record.spec.amount)}
        </span>
      ),
    },
    {
      title: t('pages.cost.budget.column.spent'),
      dataIndex: 'spent',
      width: 240,
      tooltip: t('pages.cost.budget.column.spent.tooltip'),
      render: (_, record) => {
        const budget = amountNumber(record.spec.amount);
        const percent =
          budget > 0 ? (amountNumber(record.spent) / budget) * 100 : 0;
        return (
          <div>
            <span className={styles.amount}>{formatAmount(record.spent)}</span>
            {record.periodStart && (
              <span className={styles.hint} style={{ marginLeft: 8 }}>
                {record.periodStart} ~ {record.periodEnd}
              </span>
            )}
            <Progress
              size="small"
              percent={Math.min(100, Math.round(percent))}
              status={percent >= 100 ? 'exception' : 'normal'}
              format={() => `${Math.round(percent)}%`}
            />
          </div>
        );
      },
    },
    {
      title: t('pages.cost.budget.column.forecast'),
      dataIndex: 'forecast',
      align: 'right',
      tooltip: t('pages.cost.budget.column.forecast.tooltip'),
      render: (_, record) => {
        const over =
          amountNumber(record.forecast) > amountNumber(record.spec.amount);
        return (
          <Typography.Text
            className={styles.amount}
            type={over ? 'danger' : undefined}
          >
            {formatAmount(record.forecast)}
          </Typography.Text>
        );
      },
    },
    {
      title: t('pages.cost.budget.column.thresholds'),
      dataIndex: ['spec', 'thresholds'],
      render: (_, record) => (
        <>
          {(record.spec.thresholds ?? []).map((value) => (
            <Tag key={value}>{value}%</Tag>
          ))}
          {record.spec.forecast && (
            <Tag>{t('pages.cost.budget.forecastAlert')}</Tag>
          )}
        </>
      ),
    },
    {
      title: t('common.column.status'),
      dataIndex: 'enabled',
      valueEnum: enabledEnum,
      width: 90,
      renderText: (_, record) => String(record.spec.enabled ?? false),
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 160,
      hideInTable: !canManage,
      render: (_, record) => [
        <a key="edit" onClick={() => setFormRow(record)}>
          {t('common.action.edit')}
        </a>,
        <ToggleLink
          key="toggle"
          enabled={record.spec.enabled ?? false}
          disableTitle={t('pages.cost.budget.disable.title')}
          disableDescription={t('pages.cost.budget.disable.description')}
          onToggle={(enabled) => toggle(record, enabled)}
        />,
        <DeleteConfirmLink
          key="delete"
          title={t('pages.cost.budget.delete.title')}
          description={t('pages.cost.budget.delete.description')}
          onConfirm={() => remove(record)}
        />,
      ],
    },
  ];

  return (
    <PageContainer title={false}>
      <ProTable<CostBudget>
        cardBordered
        headerTitle={
          canManage && (
            <CreateButton onClick={() => setFormRow(null)}>
              {t('pages.cost.budget.create.title')}
            </CreateButton>
          )
        }
        rowKey="id"
        actionRef={actionRef}
        search={false}
        pagination={{ defaultPageSize: 20 }}
        columns={columns}
        columnEmptyText={t('common.empty')}
        scroll={{ x: 'max-content' }}
        request={async () => {
          const result = await listCostBudgets();
          return { data: result.items ?? [], success: true };
        }}
      />
      {formRow !== undefined && (
        <BudgetDrawer
          key={formRow?.id ?? 'create'}
          row={formRow}
          onClose={() => setFormRow(undefined)}
          onSaved={reload}
        />
      )}
    </PageContainer>
  );
};

export default CostBudgetPage;
