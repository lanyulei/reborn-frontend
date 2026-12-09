/** 配置面板：分支的配置表单，含条件编辑 */
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import {
  Button,
  Flex,
  Form,
  Input,
  Radio,
  Segmented,
  Select,
  Typography,
} from 'antd';
import type React from 'react';
import { useMemo } from 'react';
import { inputPlaceholder, selectPlaceholder, useT } from '@/utils/i18n';
import {
  CONDITION_MAX,
  CONDITION_OPS,
  FieldInput,
  type FlowConfigDeps,
  NAME_MAX,
  VALUE_TYPES,
} from './configShared';
import {
  type Branch,
  type BranchCondition,
  type BranchEnd,
  type ConditionValueType,
  conditionIncomplete,
  conditionToExpr,
  emptyCondition,
  type Flow,
  type GroupMode,
  isConditional,
  jumpTargetsOf,
  listTasks,
  mustJoin,
  parallelPathOf,
} from './model';

/** 分支条件编辑：可视化行（且 / 或）或手写表达式 */
const ConditionEditor: React.FC<{
  value: BranchCondition;
  onChange: (value: BranchCondition) => void;
  fields?: FlowConfigDeps['fields'];
}> = ({ value, onChange, fields }) => {
  const t = useT();
  const setRow = (
    index: number,
    patch: Partial<BranchCondition['rows'][number]>,
  ) =>
    onChange({
      ...value,
      rows: value.rows.map((row, i) =>
        i === index ? { ...row, ...patch } : row,
      ),
    });
  return (
    <Flex vertical gap={8}>
      <Segmented
        block
        value={value.mode}
        options={[
          { value: 'builder', label: t('component.flow.condition.builder') },
          { value: 'expr', label: t('component.flow.condition.expr') },
        ]}
        onChange={(mode) =>
          onChange({
            ...value,
            mode: mode as BranchCondition['mode'],
            // 切到手写表达式时，把已经搭好的条件带过去作为起点（已有手写内容则保留）
            expr:
              mode === 'expr' && value.expr.trim() === ''
                ? conditionToExpr({ ...value, mode: 'builder' })
                : value.expr,
          })
        }
      />
      {value.mode === 'expr' ? (
        <>
          <Input.TextArea
            value={value.expr}
            maxLength={CONDITION_MAX}
            autoSize={{ minRows: 3, maxRows: 8 }}
            placeholder="form.amount >= 10000 && form.type == 'purchase'"
            onChange={(e) => onChange({ ...value, expr: e.target.value })}
          />
          <Typography.Text type="secondary">
            {t('component.flow.condition.expr.hint')}
          </Typography.Text>
        </>
      ) : (
        <>
          {value.rows.length > 1 && (
            <Radio.Group
              value={value.join}
              options={[
                { value: '&&', label: t('component.flow.condition.and') },
                { value: '||', label: t('component.flow.condition.or') },
              ]}
              onChange={(e) => onChange({ ...value, join: e.target.value })}
            />
          )}
          {value.rows.map((row, index) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: 条件行按位置编辑
            <Flex gap={8} align="center" key={index}>
              <FieldInput
                style={{ flex: 1, minWidth: 0 }}
                value={row.field}
                fields={fields}
                placeholder={t('component.flow.condition.field')}
                onChange={(field) => setRow(index, { field })}
              />
              <Select
                placeholder={selectPlaceholder()}
                style={{ width: 116 }}
                value={row.op}
                options={CONDITION_OPS.map((op) => ({
                  value: op,
                  label: t(`component.flow.condition.op.${op}`),
                }))}
                onChange={(op) => setRow(index, { op })}
              />
              {row.op !== 'contains' && (
                <Select
                  placeholder={selectPlaceholder()}
                  style={{ width: 84 }}
                  value={row.valueType ?? 'auto'}
                  aria-label={t('component.flow.condition.type')}
                  options={VALUE_TYPES.map((type) => ({
                    value: type,
                    label: t(`component.flow.condition.type.${type}`),
                  }))}
                  onChange={(type: (typeof VALUE_TYPES)[number]) =>
                    setRow(index, {
                      valueType:
                        type === 'auto'
                          ? undefined
                          : (type as ConditionValueType),
                    })
                  }
                />
              )}
              <Input
                style={{ flex: 1, minWidth: 0 }}
                value={row.value}
                maxLength={128}
                placeholder={t('component.flow.condition.value')}
                onChange={(e) => setRow(index, { value: e.target.value })}
              />
              <Button
                type="text"
                icon={<DeleteOutlined />}
                aria-label={t('common.action.delete')}
                disabled={value.rows.length <= 1}
                onClick={() =>
                  onChange({
                    ...value,
                    rows: value.rows.filter((_, i) => i !== index),
                  })
                }
              />
            </Flex>
          ))}
          {conditionIncomplete(value) && (
            <Typography.Text type="warning">
              {t('component.flow.condition.incomplete')}
            </Typography.Text>
          )}
          <Button
            type="dashed"
            icon={<PlusOutlined />}
            disabled={value.rows.length >= 10}
            onClick={() =>
              onChange({
                ...value,
                rows: [...value.rows, { field: '', op: '==', value: '' }],
              })
            }
          >
            {t('component.flow.condition.add')}
          </Button>
        </>
      )}
    </Flex>
  );
};

/** 分支配置：名称、条件、末尾去向 */
export const BranchForm: React.FC<{
  flow: Flow;
  branch: Branch;
  mode: GroupMode;
  deps: FlowConfigDeps;
  update: (fn: (branch: Branch) => void) => void;
}> = ({ flow, branch, mode, deps, update }) => {
  const t = useT();
  const conditional = isConditional(mode);
  // 并行分支内部不能直接结束流程：其他并行分支还在进行，汇聚永远等不齐。
  // 候选去向要把流程当作图算一遍：按流程 / 分支缓存，不随每次按键重算
  const { insideParallel, jumpTargets, tasks } = useMemo(
    () => ({
      insideParallel: !!parallelPathOf(flow, branch.id),
      jumpTargets: jumpTargetsOf(flow, branch.id),
      tasks: listTasks(flow),
    }),
    [flow, branch.id],
  );
  const endOptions = [
    { value: 'join', label: t('component.flow.end.join') },
    ...(insideParallel && branch.end.type !== 'end'
      ? []
      : [{ value: 'end', label: t('component.flow.end.finish') }]),
    ...jumpTargets.map((n) => ({
      value: `jump:${n.id}`,
      label: t('component.flow.end.jump', { name: n.name }),
    })),
  ];
  // 已保存的去向如今不再合法（流程后来改了）：仍列出来以便看清并改掉，由后端校验报问题
  if (
    branch.end.type === 'jump' &&
    !jumpTargets.some(
      (n) => branch.end.type === 'jump' && n.id === branch.end.to,
    )
  ) {
    const to = branch.end.to;
    endOptions.push({
      value: `jump:${to}`,
      label: t('component.flow.end.jump', {
        name: tasks.find((n) => n.id === to)?.name ?? to,
      }),
    });
  }
  const endValue =
    branch.end.type === 'jump' ? `jump:${branch.end.to}` : branch.end.type;
  return (
    <Form layout="vertical">
      <Form.Item label={t('component.flow.field.branchName')} required>
        <Input
          placeholder={inputPlaceholder()}
          value={branch.name}
          maxLength={NAME_MAX}
          showCount
          onChange={(e) =>
            update((b) => {
              b.name = e.target.value;
            })
          }
        />
      </Form.Item>
      {conditional && !branch.isDefault && (
        <Form.Item
          label={t('component.flow.field.condition')}
          required
          tooltip={t('component.flow.field.condition.tooltip')}
        >
          <ConditionEditor
            value={branch.condition ?? emptyCondition()}
            fields={deps.fields}
            onChange={(condition) =>
              update((b) => {
                b.condition = condition;
              })
            }
          />
        </Form.Item>
      )}
      {conditional && branch.isDefault && (
        <Typography.Paragraph type="secondary">
          {t(
            mode === 'inclusive'
              ? 'component.flow.branch.default.desc.inclusive'
              : 'component.flow.branch.default.desc',
          )}
        </Typography.Paragraph>
      )}
      {mustJoin(mode) ? (
        <Typography.Paragraph type="secondary">
          {t(`component.flow.branch.${mode}.desc`)}
        </Typography.Paragraph>
      ) : (
        <Form.Item
          label={t('component.flow.field.end')}
          tooltip={t('component.flow.field.end.tooltip')}
        >
          <Select
            placeholder={selectPlaceholder()}
            value={endValue}
            options={endOptions}
            onChange={(v: string) =>
              update((b) => {
                const end: BranchEnd = v.startsWith('jump:')
                  ? { type: 'jump', to: v.slice('jump:'.length) }
                  : { type: v as 'join' | 'end' };
                b.end = end;
              })
            }
          />
        </Form.Item>
      )}
    </Form>
  );
};
