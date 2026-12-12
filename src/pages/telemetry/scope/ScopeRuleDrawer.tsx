/**
 * 范围规则表单抽屉（新建 / 编辑）：角色 + 数据源（留空 = 全部）+ 条件。一条规则里的条件要同时满足；
 * 不加条件表示该角色在所选数据源上不受限。
 */
import {
  DrawerForm,
  ProFormDependency,
  ProFormSelect,
  ProFormSwitch,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { Alert, App, Col, Form } from 'antd';
import type React from 'react';
import { FULL, HALF } from '@/constants/layout';
import {
  SCOPE_FIELDS,
  STD_FIELD_META,
  TELEMETRY_LIMITS,
} from '@/features/telemetry/meta';
import { createScopeRule, updateScopeRule } from '@/services/telemetry/scope';
import type {
  ScopeRule,
  ScopeRuleSpec,
  TelemetryScopeField,
} from '@/services/telemetry/typings';
import { useFormRules, useSubmitter, useT } from '@/utils/i18n';
import {
  type Condition,
  ConditionsEditor,
  conditionsProblem,
} from '../components/ConditionsEditor';

interface ScopeRuleFormValues {
  roleId: string;
  datasourceId?: string;
  conditions?: Condition[];
  description?: string;
  enabled?: boolean;
}

type Option = { value: string; label: string };

const PROBLEM_TEXT: Record<
  NonNullable<ReturnType<typeof conditionsProblem>>,
  string
> = {
  key: 'pages.telemetry.scope.form.conditions.rule.key',
  duplicate: 'pages.telemetry.scope.form.conditions.rule.duplicate',
  empty: 'pages.telemetry.scope.form.conditions.rule.empty',
  tooMany: 'pages.telemetry.scope.form.conditions.rule.tooMany',
  tooLong: 'pages.telemetry.scope.form.conditions.rule.tooLong',
};

const buildSpec = (values: ScopeRuleFormValues): ScopeRuleSpec => ({
  roleId: values.roleId,
  // 不传 = 全部数据源
  ...(values.datasourceId ? { datasourceId: values.datasourceId } : {}),
  conditions: (values.conditions ?? []).map((row) => ({
    field: row.key as TelemetryScopeField,
    values: row.values,
  })),
  description: values.description?.trim() ?? '',
  enabled: values.enabled ?? false,
});

/** 已选但不在候选里的（角色 / 数据源已删除）补一项用于回显，否则下拉里只显示裸 ID */
const withSelected = (options: Option[], id?: string, name?: string) =>
  id && !options.some((option) => option.value === id)
    ? [...options, { value: id, label: name || id }]
    : options;

export const ScopeRuleDrawer: React.FC<{
  row: ScopeRule | null;
  roleOptions: Option[];
  datasourceOptions: Option[];
  onClose: () => void;
  onSaved: () => void;
}> = ({ row, roleOptions, datasourceOptions, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const fieldOptions = SCOPE_FIELDS.map((field) => ({
    value: field,
    label: t('pages.telemetry.nameWithDetail', {
      name: t(STD_FIELD_META[field].textId),
      detail: field,
    }),
  }));

  return (
    <DrawerForm<ScopeRuleFormValues>
      title={t(
        row
          ? 'pages.telemetry.scope.edit.title'
          : 'pages.telemetry.scope.create.title',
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
              roleId: row.spec.roleId,
              datasourceId: row.spec.datasourceId,
              conditions: (row.spec.conditions ?? []).map((cond) => ({
                key: cond.field,
                values: cond.values ?? [],
              })),
              description: row.spec.description,
              enabled: row.spec.enabled ?? false,
            }
          : { enabled: true, conditions: [] }
      }
      submitter={row ? submitter.save : submitter.create}
      onFinish={async (values) => {
        const spec = buildSpec(values);
        if (row) {
          await updateScopeRule(row.id, spec, row.version);
          message.success(t('common.msg.saved'));
        } else {
          await createScopeRule(spec);
          message.success(t('common.msg.created'));
        }
        onSaved();
        return true;
      }}
    >
      <ProFormSelect
        name="roleId"
        label={t('pages.telemetry.scope.column.role')}
        colProps={HALF}
        showSearch
        options={withSelected(roleOptions, row?.spec.roleId, row?.roleName)}
        rules={[rules.select(t('pages.telemetry.scope.column.role'))]}
      />
      <ProFormSelect
        name="datasourceId"
        label={t('pages.telemetry.scope.column.datasource')}
        colProps={HALF}
        showSearch
        placeholder={t('pages.telemetry.scope.allDatasources')}
        tooltip={t('pages.telemetry.scope.form.datasource.tooltip')}
        options={withSelected(
          datasourceOptions,
          row?.spec.datasourceId,
          row?.datasourceName,
        )}
      />
      <Col span={24}>
        <Form.Item
          name="conditions"
          label={t('pages.telemetry.scope.column.conditions')}
          tooltip={t('pages.telemetry.scope.form.conditions.tooltip')}
          rules={[
            {
              validator: (_: unknown, value?: Condition[]) => {
                const problem = conditionsProblem(value, {
                  valueMax: TELEMETRY_LIMITS.scopeValueMax,
                  valueLen: TELEMETRY_LIMITS.scopeValueLen,
                });
                return problem
                  ? Promise.reject(new Error(t(PROBLEM_TEXT[problem])))
                  : Promise.resolve();
              },
            },
          ]}
        >
          <ConditionsEditor
            max={TELEMETRY_LIMITS.scopeCondMax}
            keyOptions={fieldOptions}
            keyPlaceholder={t('pages.telemetry.scope.form.conditions.field')}
            valuesPlaceholder={t(
              'pages.telemetry.scope.form.conditions.values',
            )}
            addText={t('pages.telemetry.scope.form.conditions.add')}
          />
        </Form.Item>
      </Col>
      <ProFormDependency name={['conditions']}>
        {({ conditions }: { conditions?: Condition[] }) =>
          conditions?.length ? null : (
            <Col span={24}>
              <Alert
                type="warning"
                showIcon
                style={{ marginBottom: 16 }}
                title={t('pages.telemetry.scope.form.conditions.unrestricted')}
              />
            </Col>
          )
        }
      </ProFormDependency>
      <ProFormTextArea
        name="description"
        label={t('pages.telemetry.common.description')}
        colProps={FULL}
        fieldProps={{
          rows: 2,
          maxLength: TELEMETRY_LIMITS.descMax,
          showCount: true,
        }}
      />
      <ProFormSwitch
        name="enabled"
        label={t('common.column.enabled')}
        colProps={FULL}
      />
    </DrawerForm>
  );
};

export default ScopeRuleDrawer;
