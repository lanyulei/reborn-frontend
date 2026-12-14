/**
 * 预算表单抽屉（新建 / 编辑）。范围、币种与周期（按月 / 季度 / 年）创建后不可改；范围是账单账号时币种跟随账号。
 * 通知对象留空 = 交给通知路由「成本预算告警」决定。
 */
import {
  DrawerForm,
  ProFormDependency,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import { App, Col, Form } from 'antd';
import type React from 'react';
import { DeptSelect } from '@/components/DeptSelect';
import { type UserOption, UserSelect } from '@/components/UserSelect';
import { FULL, HALF } from '@/constants/layout';
import {
  COST_BUDGET_PERIOD_META,
  COST_BUDGET_PERIODS,
  COST_BUDGET_SCOPE_META,
  COST_BUDGET_SCOPES,
  COST_LIMITS,
} from '@/features/cost/meta';
import { createCostBudget, updateCostBudget } from '@/services/cost/budget';
import type {
  CostBudget,
  CostBudgetPeriod,
  CostBudgetScope,
  CostBudgetSpec,
} from '@/services/cost/typings';
import { useFormRules, useOptions, useSubmitter, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import {
  fetchCostUsers as fetchUsers,
  useCostAccounts,
} from '../components/hooks';

interface BudgetFormValues {
  name: string;
  scopeKind: CostBudgetScope;
  period: CostBudgetPeriod;
  accountId?: string;
  deptId?: string;
  currency: string;
  amount: string;
  thresholds?: string[];
  forecast?: boolean;
  notifyUserIds?: string[];
  enabled?: boolean;
  description?: string;
}

const AMOUNT_PATTERN = /^\d{1,12}(\.\d{1,6})?$/;
const CURRENCY_PATTERN = /^[A-Z]{3}$/;
const NO_USERS: UserOption[] = [];

const buildSpec = (values: BudgetFormValues): CostBudgetSpec => ({
  name: values.name.trim(),
  scopeKind: values.scopeKind,
  scopeId:
    values.scopeKind === 2
      ? values.accountId
      : values.scopeKind === 3
        ? values.deptId
        : '',
  period: values.period,
  currency: values.currency,
  amount: values.amount.trim(),
  thresholds: [...new Set((values.thresholds ?? []).map(Number))].sort(
    (a, b) => a - b,
  ),
  forecast: values.forecast ?? false,
  notifyUserIds: values.notifyUserIds ?? [],
  enabled: values.enabled ?? false,
  description: values.description?.trim() ?? '',
});

export const BudgetDrawer: React.FC<{
  row: CostBudget | null;
  onClose: () => void;
  onSaved: () => void;
}> = ({ row, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const [form] = Form.useForm<BudgetFormValues>();
  const scopeOptions = useOptions(COST_BUDGET_SCOPE_META, COST_BUDGET_SCOPES);
  const periodOptions = useOptions(
    COST_BUDGET_PERIOD_META,
    COST_BUDGET_PERIODS,
  );
  const accounts = useCostAccounts();
  // 接口只给通知对象的 ID：先取一批候选用来回显名字（不在这一批里的显示 ID）
  const { data: knownUsers = NO_USERS } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cost', 'budget-user-candidates'],
    queryFn: () => fetchUsers('').catch(() => NO_USERS),
    enabled: (row?.spec.notifyUserIds?.length ?? 0) > 0,
  });

  const accountOptions = accounts.map((account) => ({
    value: account.id,
    label: `${account.spec.name}（${account.spec.currency ?? ''}）`,
  }));
  // 已选但不在候选里的账号（已删除 / 列表不可用）补一项用于回显
  if (
    row?.spec.scopeKind === 2 &&
    row.spec.scopeId &&
    !accountOptions.some((option) => option.value === row.spec.scopeId)
  ) {
    accountOptions.push({
      value: row.spec.scopeId,
      label: row.scopeName || row.spec.scopeId,
    });
  }

  return (
    <DrawerForm<BudgetFormValues>
      title={t(
        row ? 'pages.cost.budget.edit.title' : 'pages.cost.budget.create.title',
      )}
      form={form}
      width={720}
      grid
      rowProps={{ gutter: 16 }}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      drawerProps={{ destroyOnHidden: true }}
      initialValues={
        row
          ? {
              name: row.spec.name,
              scopeKind: row.spec.scopeKind,
              period: row.spec.period ?? 1,
              accountId:
                row.spec.scopeKind === 2 ? row.spec.scopeId : undefined,
              deptId: row.spec.scopeKind === 3 ? row.spec.scopeId : undefined,
              currency: row.spec.currency || 'CNY',
              amount: row.spec.amount,
              thresholds: (row.spec.thresholds ?? []).map(String),
              forecast: row.spec.forecast ?? false,
              notifyUserIds: row.spec.notifyUserIds ?? [],
              enabled: row.spec.enabled ?? false,
              description: row.spec.description,
            }
          : {
              scopeKind: 1,
              period: 1,
              currency: 'CNY',
              thresholds: ['80', '100'],
              forecast: true,
              enabled: true,
            }
      }
      submitter={row ? submitter.save : submitter.create}
      onFinish={async (values) => {
        const spec = buildSpec(values);
        if (row) {
          await updateCostBudget(row.id, spec, row.version);
          message.success(t('common.msg.saved'));
        } else {
          await createCostBudget(spec);
          message.success(t('common.msg.created'));
        }
        onSaved();
        return true;
      }}
    >
      <ProFormText
        name="name"
        label={t('pages.cost.budget.column.name')}
        colProps={FULL}
        fieldProps={{ maxLength: COST_LIMITS.nameMax }}
        rules={[rules.required(t('pages.cost.budget.column.name'))]}
      />
      <ProFormSelect
        name="scopeKind"
        label={t('pages.cost.budget.column.scope')}
        colProps={HALF}
        allowClear={false}
        disabled={!!row}
        options={scopeOptions}
        tooltip={t('pages.cost.budget.form.scope.tooltip')}
      />
      <ProFormDependency name={['scopeKind']}>
        {({ scopeKind }: { scopeKind?: CostBudgetScope }) => {
          if (scopeKind === 2) {
            return (
              <ProFormSelect
                name="accountId"
                label={t('pages.cost.dim.account')}
                colProps={HALF}
                showSearch
                disabled={!!row}
                options={accountOptions}
                rules={[rules.select(t('pages.cost.dim.account'))]}
                fieldProps={{
                  // 只统计该币种的账单：币种跟随所选账号
                  onChange: (id: string) => {
                    const currency = accounts.find((item) => item.id === id)
                      ?.spec.currency;
                    if (currency) form.setFieldValue('currency', currency);
                  },
                }}
              />
            );
          }
          if (scopeKind === 3) {
            return (
              <Col span={12}>
                <Form.Item
                  name="deptId"
                  label={t('pages.cost.dim.dept')}
                  rules={[rules.select(t('pages.cost.dim.dept'))]}
                >
                  <DeptSelect
                    disabled={!!row}
                    allowClear={false}
                    knownDepts={
                      row?.spec.scopeKind === 3 && row.spec.scopeId
                        ? [
                            {
                              id: row.spec.scopeId,
                              name: row.scopeName || row.spec.scopeId,
                            },
                          ]
                        : undefined
                    }
                  />
                </Form.Item>
              </Col>
            );
          }
          return <Col span={12} />;
        }}
      </ProFormDependency>
      <ProFormDependency name={['scopeKind']}>
        {({ scopeKind }: { scopeKind?: CostBudgetScope }) => (
          <ProFormText
            name="currency"
            label={t('pages.cost.currency')}
            colProps={HALF}
            // 范围是账单账号时跟随账号，不单独填
            disabled={!!row || scopeKind === 2}
            tooltip={t('pages.cost.budget.form.currency.tooltip')}
            fieldProps={{ maxLength: 3 }}
            normalize={(value?: string) => (value ?? '').toUpperCase()}
            rules={[
              {
                required: true,
                pattern: CURRENCY_PATTERN,
                message: t('pages.cost.form.currency.rule'),
              },
            ]}
          />
        )}
      </ProFormDependency>
      <ProFormSelect
        name="period"
        label={t('pages.cost.budget.column.period')}
        colProps={HALF}
        allowClear={false}
        disabled={!!row}
        options={periodOptions}
        tooltip={t('pages.cost.budget.form.period.tooltip')}
      />
      <ProFormText
        name="amount"
        label={t('pages.cost.budget.form.amount')}
        colProps={HALF}
        rules={[
          {
            validator: (_: unknown, value?: string) => {
              const text = (value ?? '').trim();
              return AMOUNT_PATTERN.test(text) && Number(text) > 0
                ? Promise.resolve()
                : Promise.reject(
                    new Error(t('pages.cost.budget.form.amount.rule')),
                  );
            },
          },
        ]}
      />
      <ProFormSelect
        name="thresholds"
        label={t('pages.cost.budget.column.thresholds')}
        colProps={FULL}
        mode="tags"
        tooltip={t('pages.cost.budget.form.thresholds.tooltip')}
        placeholder={t('pages.cost.budget.form.thresholds.placeholder')}
        fieldProps={{
          open: false,
          suffix: null,
          tokenSeparators: [',', '，', ' '],
          maxCount: COST_LIMITS.budgetThresholds,
        }}
        rules={[
          {
            validator: (_: unknown, value?: string[]) => {
              const list = value ?? [];
              const valid =
                list.length <= COST_LIMITS.budgetThresholds &&
                list.every(
                  (item) =>
                    /^\d+$/.test(item) &&
                    Number(item) >= 1 &&
                    Number(item) <= COST_LIMITS.thresholdMax,
                );
              return valid
                ? Promise.resolve()
                : Promise.reject(
                    new Error(
                      t('pages.cost.budget.form.thresholds.rule', {
                        count: COST_LIMITS.budgetThresholds,
                        max: COST_LIMITS.thresholdMax,
                      }),
                    ),
                  );
            },
          },
        ]}
      />
      <ProFormSwitch
        name="forecast"
        label={t('pages.cost.budget.forecastAlert')}
        colProps={HALF}
        tooltip={t('pages.cost.budget.form.forecast.tooltip')}
      />
      <ProFormSwitch
        name="enabled"
        label={t('common.column.enabled')}
        colProps={HALF}
      />
      <Col span={24}>
        <Form.Item
          name="notifyUserIds"
          label={t('pages.cost.budget.form.notifyUsers')}
          tooltip={t('pages.cost.budget.form.notifyUsers.tooltip')}
        >
          <UserSelect
            // 候选回来后重建一次：已选项的名字才会从 ID 换成显示名
            key={knownUsers.length}
            multiple
            maxCount={COST_LIMITS.budgetNotifyUsers}
            fetchUsers={fetchUsers}
            knownUsers={knownUsers}
            placeholder={t('pages.cost.budget.form.notifyUsers.placeholder')}
          />
        </Form.Item>
      </Col>
      <ProFormTextArea
        name="description"
        label={t('pages.cost.description')}
        colProps={FULL}
        fieldProps={{
          rows: 2,
          maxLength: COST_LIMITS.descMax,
          showCount: true,
        }}
      />
    </DrawerForm>
  );
};

export default BudgetDrawer;
