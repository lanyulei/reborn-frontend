/**
 * 分摊规则表单抽屉（新建 / 编辑）：名称、优先级、目标部门、条件。「预览命中」不保存，
 * 只返回这组条件单独匹配到的资源数与示例（不考虑排在前面的规则）。
 */
import {
  DrawerForm,
  ProFormDigit,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { Alert, App, Button, Col, Form } from 'antd';
import type React from 'react';
import { useState } from 'react';
import { DeptSelect } from '@/components/DeptSelect';
import { FULL, HALF } from '@/constants/layout';
import { COST_LIMITS } from '@/features/cost/meta';
import {
  createCostAllocRule,
  previewCostAllocRule,
  updateCostAllocRule,
} from '@/services/cost/allocation';
import type {
  CostAllocPreview,
  CostAllocRule,
  CostAllocRuleSpec,
} from '@/services/cost/typings';
import { formatNumber } from '@/utils/format';
import { useFormRules, useSubmitter, useT } from '@/utils/i18n';
import { useCostStyles } from '../style';
import {
  type ConditionDraft,
  ConditionsEditor,
  type ConditionsProblem,
  conditionsProblem,
  toConditions,
} from './ConditionsEditor';

interface RuleFormValues {
  name: string;
  priority: number;
  enabled?: boolean;
  deptId: string;
  conditions?: ConditionDraft[];
  description?: string;
}

const PROBLEM_TEXT: Record<ConditionsProblem, string> = {
  none: 'pages.cost.alloc.form.rule.none',
  field: 'pages.cost.alloc.form.rule.field',
  key: 'pages.cost.alloc.form.rule.key',
  empty: 'pages.cost.alloc.form.rule.empty',
  tooMany: 'pages.cost.alloc.form.rule.tooMany',
  tooLong: 'pages.cost.alloc.form.rule.tooLong',
};

const buildSpec = (values: RuleFormValues): CostAllocRuleSpec => ({
  name: values.name.trim(),
  priority: values.priority,
  enabled: values.enabled ?? false,
  conditions: toConditions(values.conditions ?? []),
  deptId: values.deptId,
  description: values.description?.trim() ?? '',
});

export const RuleDrawer: React.FC<{
  row: CostAllocRule | null;
  accountOptions: { value: string; label: string }[];
  onClose: () => void;
  onSaved: () => void;
}> = ({ row, accountOptions, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const { styles } = useCostStyles();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const [form] = Form.useForm<RuleFormValues>();
  const [preview, setPreview] = useState<CostAllocPreview>();
  const [previewing, setPreviewing] = useState(false);

  const runPreview = async () => {
    try {
      await form.validateFields(['conditions']);
    } catch {
      return;
    }
    setPreviewing(true);
    try {
      setPreview(
        await previewCostAllocRule(
          toConditions(form.getFieldValue('conditions') ?? []),
        ),
      );
    } catch {
      // 失败由请求层提示
    } finally {
      setPreviewing(false);
    }
  };

  return (
    <DrawerForm<RuleFormValues>
      title={t(
        row ? 'pages.cost.alloc.edit.title' : 'pages.cost.alloc.create.title',
      )}
      form={form}
      width={820}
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
              priority: row.spec.priority,
              enabled: row.spec.enabled ?? false,
              deptId: row.spec.deptId,
              conditions: (row.spec.conditions ?? []).map((cond) => ({
                field: cond.field,
                key: cond.key ?? '',
                op: cond.op,
                values: cond.values ?? [],
              })),
              description: row.spec.description,
            }
          : {
              priority: 100,
              enabled: true,
              conditions: [{ op: 'in', values: [] }],
            }
      }
      // 条件变了，上一次的预览结果就不再对应
      onValuesChange={(changed) => {
        if ('conditions' in changed) setPreview(undefined);
      }}
      submitter={row ? submitter.save : submitter.create}
      onFinish={async (values) => {
        const spec = buildSpec(values);
        if (row) {
          await updateCostAllocRule(row.id, spec, row.version);
          message.success(t('common.msg.saved'));
        } else {
          await createCostAllocRule(spec);
          message.success(t('common.msg.created'));
        }
        onSaved();
        return true;
      }}
    >
      <ProFormText
        name="name"
        label={t('pages.cost.alloc.column.name')}
        colProps={HALF}
        fieldProps={{ maxLength: COST_LIMITS.nameMax }}
        rules={[rules.required(t('pages.cost.alloc.column.name'))]}
      />
      <ProFormDigit
        name="priority"
        label={t('pages.cost.alloc.column.priority')}
        colProps={HALF}
        tooltip={t('pages.cost.alloc.form.priority.tooltip')}
        min={1}
        max={COST_LIMITS.priorityMax}
        fieldProps={{ precision: 0 }}
        rules={[rules.required(t('pages.cost.alloc.column.priority'))]}
      />
      <Col span={12}>
        <Form.Item
          name="deptId"
          label={t('pages.cost.alloc.column.dept')}
          tooltip={t('pages.cost.alloc.form.dept.tooltip')}
          rules={[rules.select(t('pages.cost.alloc.column.dept'))]}
        >
          <DeptSelect
            allowClear={false}
            knownDepts={
              row?.deptName
                ? [{ id: row.spec.deptId, name: row.deptName }]
                : undefined
            }
          />
        </Form.Item>
      </Col>
      <ProFormSwitch
        name="enabled"
        label={t('common.column.enabled')}
        colProps={HALF}
      />
      <Col span={24}>
        <Form.Item
          name="conditions"
          label={t('pages.cost.alloc.column.conditions')}
          tooltip={t('pages.cost.alloc.form.conditions.tooltip')}
          required
          rules={[
            {
              validator: (_: unknown, value?: ConditionDraft[]) => {
                const problem = conditionsProblem(value);
                return problem
                  ? Promise.reject(
                      new Error(
                        t(PROBLEM_TEXT[problem], {
                          max: COST_LIMITS.conditionValues,
                          len: COST_LIMITS.conditionValueLen,
                        }),
                      ),
                    )
                  : Promise.resolve();
              },
            },
          ]}
        >
          <ConditionsEditor accountOptions={accountOptions} />
        </Form.Item>
      </Col>
      <Col span={24} style={{ marginBottom: 16 }}>
        <Button loading={previewing} onClick={() => void runPreview()}>
          {t('pages.cost.alloc.preview')}
        </Button>
        {preview && (
          <Alert
            style={{ marginTop: 12 }}
            type={preview.truncated ? 'warning' : 'info'}
            showIcon
            title={t('pages.cost.alloc.preview.result', {
              resources: formatNumber(preview.resources ?? 0),
              scanned: formatNumber(preview.scanned ?? 0),
            })}
            description={
              <>
                {preview.truncated && (
                  <div>{t('pages.cost.alloc.preview.truncated')}</div>
                )}
                {(preview.samples ?? []).length > 0 && (
                  <>
                    <div>{t('pages.cost.alloc.preview.samples')}</div>
                    <ul className={styles.code}>
                      {(preview.samples ?? []).map((sample) => (
                        <li key={sample}>{sample}</li>
                      ))}
                    </ul>
                  </>
                )}
                <div className={styles.hint}>
                  {t('pages.cost.alloc.preview.note')}
                </div>
              </>
            }
          />
        )}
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

export default RuleDrawer;
