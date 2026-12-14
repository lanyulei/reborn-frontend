/**
 * 报告计划表单抽屉（新建 / 编辑）。改了周期后从下一个周期重新算起（已发过的周期不会重发）。
 * 收件人留空 = 交给通知路由「定期成本报告」决定。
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
  COST_LIMITS,
  COST_REPORT_PERIOD_META,
  COST_REPORT_PERIODS,
  COST_REPORT_SCOPE_META,
  COST_REPORT_SCOPES,
} from '@/features/cost/meta';
import {
  createCostReportPlan,
  updateCostReportPlan,
} from '@/services/cost/digest';
import type {
  CostReportPeriod,
  CostReportPlan,
  CostReportPlanSpec,
  CostReportScope,
} from '@/services/cost/typings';
import { useFormRules, useOptions, useSubmitter, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { fetchCostUsers as fetchUsers } from '../components/hooks';

interface PlanFormValues {
  name: string;
  period: CostReportPeriod;
  scopeKind: CostReportScope;
  deptId?: string;
  currency: string;
  recipientIds?: string[];
  enabled?: boolean;
  description?: string;
}

const CURRENCY_PATTERN = /^[A-Z]{3}$/;
const NO_USERS: UserOption[] = [];

const buildSpec = (values: PlanFormValues): CostReportPlanSpec => ({
  name: values.name.trim(),
  period: values.period,
  scopeKind: values.scopeKind,
  scopeId: values.scopeKind === 2 ? values.deptId : '',
  currency: values.currency,
  recipientIds: values.recipientIds ?? [],
  enabled: values.enabled ?? false,
  description: values.description?.trim() ?? '',
});

export const PlanDrawer: React.FC<{
  row: CostReportPlan | null;
  onClose: () => void;
  onSaved: () => void;
}> = ({ row, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const periodOptions = useOptions(
    COST_REPORT_PERIOD_META,
    COST_REPORT_PERIODS,
  );
  const scopeOptions = useOptions(COST_REPORT_SCOPE_META, COST_REPORT_SCOPES);
  // 接口只给收件人的 ID：先取一批候选用来回显名字（不在这一批里的显示 ID）
  const { data: knownUsers = NO_USERS } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cost', 'digest-user-candidates'],
    queryFn: () => fetchUsers('').catch(() => NO_USERS),
    enabled: (row?.spec.recipientIds?.length ?? 0) > 0,
  });

  return (
    <DrawerForm<PlanFormValues>
      title={t(
        row ? 'pages.cost.digest.edit.title' : 'pages.cost.digest.create.title',
      )}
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
              period: row.spec.period,
              scopeKind: row.spec.scopeKind,
              deptId: row.spec.scopeKind === 2 ? row.spec.scopeId : undefined,
              currency: row.spec.currency || 'CNY',
              recipientIds: row.spec.recipientIds ?? [],
              enabled: row.spec.enabled ?? false,
              description: row.spec.description,
            }
          : {
              period: 1,
              scopeKind: 1,
              currency: 'CNY',
              enabled: true,
            }
      }
      submitter={row ? submitter.save : submitter.create}
      onFinish={async (values) => {
        const spec = buildSpec(values);
        if (row) {
          await updateCostReportPlan(row.id, spec, row.version);
          message.success(t('common.msg.saved'));
        } else {
          await createCostReportPlan(spec);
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
        name="period"
        label={t('pages.cost.digest.column.period')}
        colProps={HALF}
        allowClear={false}
        options={periodOptions}
        tooltip={t('pages.cost.digest.form.period.tooltip')}
      />
      <ProFormText
        name="currency"
        label={t('pages.cost.currency')}
        colProps={HALF}
        tooltip={t('pages.cost.digest.form.currency.tooltip')}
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
      <ProFormSelect
        name="scopeKind"
        label={t('pages.cost.budget.column.scope')}
        colProps={HALF}
        allowClear={false}
        options={scopeOptions}
        tooltip={t('pages.cost.digest.form.scope.tooltip')}
      />
      <ProFormDependency name={['scopeKind']}>
        {({ scopeKind }: { scopeKind?: CostReportScope }) =>
          scopeKind === 2 ? (
            <Col span={12}>
              <Form.Item
                name="deptId"
                label={t('pages.cost.dim.dept')}
                rules={[rules.select(t('pages.cost.dim.dept'))]}
              >
                <DeptSelect
                  allowClear={false}
                  knownDepts={
                    row?.spec.scopeKind === 2 && row.spec.scopeId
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
          ) : (
            <Col span={12} />
          )
        }
      </ProFormDependency>
      <Col span={24}>
        <Form.Item
          name="recipientIds"
          label={t('pages.cost.digest.column.recipients')}
          tooltip={t('pages.cost.digest.form.recipients.tooltip')}
        >
          <UserSelect
            // 候选回来后重建一次：已选项的名字才会从 ID 换成显示名
            key={knownUsers.length}
            multiple
            maxCount={COST_LIMITS.reportRecipients}
            fetchUsers={fetchUsers}
            knownUsers={knownUsers}
            placeholder={t('pages.cost.budget.form.notifyUsers.placeholder')}
          />
        </Form.Item>
      </Col>
      <ProFormSwitch
        name="enabled"
        label={t('common.column.enabled')}
        colProps={HALF}
      />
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

export default PlanDrawer;
