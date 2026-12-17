/**
 * 分摊规则表单抽屉（新建 / 编辑）：名称、优先级、分摊方式与目标部门、条件。「预览命中」不保存，
 * 只返回这组条件单独匹配到的资源数与示例（不考虑排在前面的规则）。
 *
 * 分摊方式：单一部门（命中的资源整体归到一个部门）、固定比例（按权重拆给几个部门）、按直接成本比例
 * （按这些部门在同一账号、同一账单月份里单一归属资源的费用比例拆）。
 */
import {
  DrawerForm,
  ProFormDigit,
  ProFormRadio,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import {
  Alert,
  App,
  Button,
  Col,
  Form,
  InputNumber,
  Space,
  Typography,
} from 'antd';
import type React from 'react';
import { useState } from 'react';
import { DeptSelect } from '@/components/DeptSelect';
import { FULL, HALF } from '@/constants/layout';
import {
  COST_ALLOC_SHARE_MODE_META,
  COST_ALLOC_SHARE_MODES,
  COST_LIMITS,
} from '@/features/cost/meta';
import {
  createCostAllocRule,
  previewCostAllocRule,
  updateCostAllocRule,
} from '@/services/cost/allocation';
import type {
  CostAllocCondition,
  CostAllocPreview,
  CostAllocRule,
  CostAllocRuleSpec,
  CostAllocShareMode,
} from '@/services/cost/typings';
import { formatNumber } from '@/utils/format';
import { useEnumText, useFormRules, useSubmitter, useT } from '@/utils/i18n';
import { useCostStyles } from '../style';
import {
  type ConditionDraft,
  ConditionsEditor,
  type ConditionsProblem,
  conditionsProblem,
  toConditions,
} from './ConditionsEditor';

interface ShareDraft {
  deptId?: string;
  weight?: number;
}

interface RuleFormValues {
  name: string;
  priority: number;
  enabled?: boolean;
  shareMode: CostAllocShareMode;
  deptId?: string;
  shares?: ShareDraft[];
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

type SharesProblem = 'count' | 'dept' | 'duplicate' | 'weight';

/** 共享部门列表的问题（没有问题返回 undefined） */
const sharesProblem = (
  mode: CostAllocShareMode,
  shares?: ShareDraft[],
): SharesProblem | undefined => {
  const list = shares ?? [];
  if (list.length < 2 || list.length > COST_LIMITS.shares) return 'count';
  const seen = new Set<string>();
  for (const share of list) {
    if (!share?.deptId) return 'dept';
    if (seen.has(share.deptId)) return 'duplicate';
    seen.add(share.deptId);
    if (
      mode === 1 &&
      (!share.weight ||
        share.weight < 1 ||
        share.weight > COST_LIMITS.shareWeightMax)
    ) {
      return 'weight';
    }
  }
  return undefined;
};

const SHARES_PROBLEM_TEXT: Record<SharesProblem, string> = {
  count: 'pages.cost.alloc.form.shares.count',
  dept: 'pages.cost.alloc.form.shares.dept',
  duplicate: 'pages.cost.alloc.form.shares.duplicate',
  weight: 'pages.cost.alloc.form.shares.weightRange',
};

const buildSpec = (values: RuleFormValues): CostAllocRuleSpec => {
  const shared = values.shareMode !== 0;
  return {
    name: values.name.trim(),
    priority: values.priority,
    enabled: values.enabled ?? false,
    conditions: toConditions(values.conditions ?? []),
    deptId: shared ? '' : (values.deptId ?? ''),
    shareMode: values.shareMode,
    shares: shared
      ? (values.shares ?? []).map((share) => ({
          deptId: share.deptId ?? '',
          weight: values.shareMode === 1 ? share.weight : 0,
        }))
      : [],
    description: values.description?.trim() ?? '',
  };
};

/** 固定比例：按权重算出各部门的百分比（给编辑时的即时反馈） */
const percentOf = (shares: ShareDraft[] | undefined, index: number) => {
  const list = shares ?? [];
  const total = list.reduce((sum, share) => sum + (share?.weight ?? 0), 0);
  const weight = list[index]?.weight ?? 0;
  if (total <= 0 || weight <= 0) return undefined;
  return (weight / total) * 100;
};

/** 共享部门编辑：每行一个部门，固定比例时还有权重 */
const SharesEditor: React.FC<{
  mode: CostAllocShareMode;
  knownDepts?: { id: string; name: string }[];
}> = ({ mode, knownDepts }) => {
  const t = useT();
  const form = Form.useFormInstance<RuleFormValues>();
  const shares = Form.useWatch('shares', form);
  return (
    <Form.List name="shares">
      {(fields, { add, remove }) => (
        <Space orientation="vertical" style={{ width: '100%' }}>
          {fields.map((field, index) => {
            const percent = mode === 1 ? percentOf(shares, index) : undefined;
            return (
              <Space key={field.key} align="start" wrap>
                <Form.Item name={[field.name, 'deptId']} noStyle>
                  <DeptSelect
                    allowClear={false}
                    knownDepts={knownDepts}
                    style={{ width: 280 }}
                    placeholder={t(
                      'pages.cost.alloc.form.shares.dept.placeholder',
                    )}
                  />
                </Form.Item>
                {mode === 1 && (
                  <Form.Item name={[field.name, 'weight']} noStyle>
                    <InputNumber
                      min={1}
                      max={COST_LIMITS.shareWeightMax}
                      precision={0}
                      style={{ width: 120 }}
                      placeholder={t('pages.cost.alloc.form.shares.weight')}
                    />
                  </Form.Item>
                )}
                {percent !== undefined && (
                  <Typography.Text type="secondary">
                    {t('pages.cost.alloc.form.shares.percent', {
                      percent: percent.toFixed(1),
                    })}
                  </Typography.Text>
                )}
                <Button
                  type="link"
                  disabled={fields.length <= 2}
                  onClick={() => remove(field.name)}
                >
                  {t('common.action.remove')}
                </Button>
              </Space>
            );
          })}
          <Button
            type="dashed"
            disabled={fields.length >= COST_LIMITS.shares}
            onClick={() => add({ weight: mode === 1 ? 1 : undefined })}
          >
            {t('pages.cost.alloc.form.shares.add')}
          </Button>
        </Space>
      )}
    </Form.List>
  );
};

const toDraftShares = (row: CostAllocRule | null): ShareDraft[] =>
  (row?.spec.shares ?? []).map((share) => ({
    deptId: share.deptId,
    weight: share.weight || undefined,
  }));

export const RuleDrawer: React.FC<{
  row: CostAllocRule | null;
  /** 新建时预填的条件（未分摊分析的「按此建规则」） */
  preset?: CostAllocCondition[];
  accountOptions: { value: string; label: string }[];
  onClose: () => void;
  onSaved: () => void;
}> = ({ row, preset, accountOptions, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const { styles } = useCostStyles();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const shareModeText = useEnumText(COST_ALLOC_SHARE_MODE_META);
  const [form] = Form.useForm<RuleFormValues>();
  const [preview, setPreview] = useState<CostAllocPreview>();
  const [previewing, setPreviewing] = useState(false);
  const shareMode = Form.useWatch('shareMode', form) ?? 0;

  // 编辑时回显已选部门的名称（部门列表不可用时不至于只显示 ID）
  const knownDepts = row
    ? [
        ...(row.deptName && row.spec.deptId
          ? [{ id: row.spec.deptId, name: row.deptName }]
          : []),
        ...(row.spec.shares ?? [])
          .filter((share) => share.deptName)
          .map((share) => ({ id: share.deptId, name: share.deptName ?? '' })),
      ]
    : undefined;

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
              shareMode: row.spec.shareMode ?? 0,
              deptId: row.spec.deptId || undefined,
              shares: toDraftShares(row),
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
              shareMode: 0,
              shares: [],
              conditions: preset?.length
                ? preset.map((cond) => ({
                    field: cond.field,
                    key: cond.key ?? '',
                    op: cond.op,
                    values: cond.values ?? [],
                  }))
                : [{ op: 'in', values: [] }],
            }
      }
      onValuesChange={(changed) => {
        // 条件变了，上一次的预览结果就不再对应
        if ('conditions' in changed) setPreview(undefined);
        // 切到共享方式时至少给两行；切换固定 / 按比例时权重跟着补上或清掉
        if ('shareMode' in changed) {
          const mode = changed.shareMode as CostAllocShareMode;
          const current: ShareDraft[] = form.getFieldValue('shares') ?? [];
          if (mode === 0) return;
          const next = current.length >= 2 ? [...current] : [{}, {}];
          form.setFieldValue(
            'shares',
            next.map((share) => ({
              deptId: share.deptId,
              weight: mode === 1 ? (share.weight ?? 1) : undefined,
            })),
          );
        }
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
      <ProFormRadio.Group
        name="shareMode"
        label={t('pages.cost.alloc.column.shareMode')}
        colProps={HALF}
        tooltip={t('pages.cost.alloc.form.shareMode.tooltip')}
        options={COST_ALLOC_SHARE_MODES.map((mode) => ({
          value: mode,
          label: shareModeText(mode),
        }))}
      />
      <ProFormSwitch
        name="enabled"
        label={t('common.column.enabled')}
        colProps={HALF}
      />
      {shareMode === 0 ? (
        <Col span={12}>
          <Form.Item
            name="deptId"
            label={t('pages.cost.alloc.column.dept')}
            tooltip={t('pages.cost.alloc.form.dept.tooltip')}
            rules={[rules.select(t('pages.cost.alloc.column.dept'))]}
          >
            <DeptSelect allowClear={false} knownDepts={knownDepts} />
          </Form.Item>
        </Col>
      ) : (
        <Col span={24}>
          <Form.Item
            name="shares"
            label={t('pages.cost.alloc.column.shares')}
            tooltip={t(
              shareMode === 1
                ? 'pages.cost.alloc.form.shares.fixed.tooltip'
                : 'pages.cost.alloc.form.shares.proportional.tooltip',
            )}
            required
            rules={[
              {
                validator: (_: unknown, value?: ShareDraft[]) => {
                  const problem = sharesProblem(shareMode, value);
                  return problem
                    ? Promise.reject(
                        new Error(
                          t(SHARES_PROBLEM_TEXT[problem], {
                            max: COST_LIMITS.shares,
                            weightMax: COST_LIMITS.shareWeightMax,
                          }),
                        ),
                      )
                    : Promise.resolve();
                },
              },
            ]}
          >
            <SharesEditor mode={shareMode} knownDepts={knownDepts} />
          </Form.Item>
        </Col>
      )}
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
