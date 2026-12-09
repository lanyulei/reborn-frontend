/** 配置面板：人工节点（审批 / 抄送等）的配置表单，含表单权限与处理时限 */
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import {
  Button,
  Checkbox,
  Flex,
  Form,
  Input,
  InputNumber,
  Radio,
  Select,
  Switch,
} from 'antd';
import type React from 'react';
import { useMemo } from 'react';
import { inputPlaceholder, selectPlaceholder, useT } from '@/utils/i18n';
import {
  DurationInput,
  type FieldGroup,
  type FlowConfigDeps,
  MAX_RULES,
  NAME_MAX,
  RULE_KINDS,
} from './configShared';
import {
  type AssigneeRule,
  type AssigneeRuleKind,
  defaultOnEmpty,
  FIELD_PERMISSION_MAX,
  FIELD_PERMISSIONS,
  type FieldPermission,
  type FieldPermissionRow,
  type Flow,
  invalidPermissionRows,
  listTasks,
  parallelPathOf,
  type StepNode,
  TIMEOUT_ACTIONS,
  type TimeoutAction,
} from './model';
import { RuleValue } from './RuleValue';

/** 表单权限里「所有表单」这一项的取值（行上的 form 留空） */
const ALL_FORMS = '';

/**
 * 表单字段权限：流程走到这个节点时，处理人对各表单字段能做什么。每条权限属于一张使用该流程
 * 的表单（如工单模板），或对所有表单生效；同一字段在某张表单上有专属配置时以专属为准。
 * 没列出的字段只读可见。
 */
const PermissionsField: React.FC<{
  node: StepNode;
  update: (fn: (node: StepNode) => void) => void;
  groups?: readonly FieldGroup[];
}> = ({ node, update, groups = [] }) => {
  const t = useT();
  const rows = node.formPermissions ?? [];
  const bad = invalidPermissionRows(rows);
  const setRow = (index: number, patch: Partial<FieldPermissionRow>) =>
    update((n) => {
      n.formPermissions = rows.map((row, i) =>
        i === index ? { ...row, ...patch } : row,
      );
    });
  // 「所有表单」可选的字段：各表单字段的并集（按字段码去重）
  const allFields = [
    ...new Map(
      groups.flatMap((g) => g.fields).map((f) => [f.code, f] as const),
    ).values(),
  ];
  const fieldsOf = (form?: string) =>
    form ? (groups.find((g) => g.key === form)?.fields ?? []) : allFields;
  return (
    <Form.Item
      label={t('component.flow.field.permissions')}
      tooltip={t('component.flow.field.permissions.tooltip')}
      validateStatus={bad.size ? 'error' : undefined}
      help={
        bad.size ? t('component.flow.field.permissions.invalid') : undefined
      }
    >
      <Flex vertical gap={8}>
        {rows.map((row, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: 行没有稳定标识，且只在末尾增删
          <Flex key={index} gap={8} align="center">
            {groups.length > 0 ? (
              <>
                {/* 这条权限属于哪张表单；换表单后原来选的字段不一定还在，清空重选 */}
                <Select
                  placeholder={selectPlaceholder()}
                  style={{ width: 170, flex: 'none' }}
                  value={row.form ?? ALL_FORMS}
                  aria-label={t('component.flow.field.permissions.template')}
                  showSearch={{ optionFilterProp: 'label' }}
                  options={[
                    {
                      value: ALL_FORMS,
                      label: t('component.flow.field.permissions.allForms'),
                    },
                    ...groups.map((g) => ({ value: g.key, label: g.name })),
                  ]}
                  onChange={(value: string) =>
                    setRow(index, {
                      form: value === ALL_FORMS ? undefined : value,
                      field: '',
                    })
                  }
                />
                <Select
                  style={{ flex: 1, minWidth: 0 }}
                  value={row.field || undefined}
                  status={bad.has(index) ? 'error' : undefined}
                  placeholder={t('component.flow.field.permissions.select')}
                  aria-label={t('component.flow.field.permissions.code')}
                  showSearch={{ optionFilterProp: 'label' }}
                  options={fieldsOf(row.form).map((f) => ({
                    value: f.code,
                    label: `${f.name}（${f.code}）`,
                  }))}
                  onChange={(field: string) => setRow(index, { field })}
                />
              </>
            ) : (
              // 没有可选的表单（没有模板绑定这个流程，或无权查看模板）：手工填写字段码
              <Input
                style={{ flex: 1 }}
                value={row.field}
                maxLength={32}
                status={bad.has(index) ? 'error' : undefined}
                placeholder={t('component.flow.field.permissions.code')}
                aria-label={t('component.flow.field.permissions.code')}
                onChange={(e) =>
                  setRow(index, { field: e.target.value.trim() })
                }
              />
            )}
            <Select
              placeholder={selectPlaceholder()}
              style={{ width: 110, flex: 'none' }}
              value={row.perm}
              aria-label={t('component.flow.field.permissions')}
              options={FIELD_PERMISSIONS.map((perm) => ({
                value: perm,
                label: t(`component.flow.permission.${perm}`),
              }))}
              onChange={(perm: FieldPermission) => setRow(index, { perm })}
            />
            <Button
              type="text"
              icon={<DeleteOutlined />}
              aria-label={t('common.action.delete')}
              onClick={() =>
                update((n) => {
                  const next = rows.filter((_r, i) => i !== index);
                  n.formPermissions = next.length ? next : undefined;
                })
              }
            />
          </Flex>
        ))}
        <Button
          type="dashed"
          icon={<PlusOutlined />}
          disabled={rows.length >= FIELD_PERMISSION_MAX}
          onClick={() =>
            update((n) => {
              // 新的一行沿用上一行的表单；第一行缺省为第一张表单
              const form = rows.length
                ? rows[rows.length - 1].form
                : groups[0]?.key;
              n.formPermissions = [
                ...rows,
                { form, field: '', perm: 'editable' },
              ];
            })
          }
        >
          {t('component.flow.field.permissions.add')}
        </Button>
      </Flex>
    </Form.Item>
  );
};

/** 人工任务的处理时限：多久算超时、超时后做什么、是否提前提醒 */
const TimeoutField: React.FC<{
  node: StepNode;
  update: (fn: (node: StepNode) => void) => void;
}> = ({ node, update }) => {
  const t = useT();
  const timeout = node.timeout;
  return (
    <Form.Item
      label={t('component.flow.field.timeout')}
      tooltip={t('component.flow.field.timeout.tooltip')}
    >
      <Flex vertical gap={12}>
        <Switch
          style={{ alignSelf: 'flex-start' }}
          checked={!!timeout}
          aria-label={t('component.flow.field.timeout')}
          onChange={(on) =>
            update((n) => {
              n.timeout = on
                ? { value: 1, unit: 'day', workTime: true, action: 'remind' }
                : undefined;
            })
          }
        />
        {timeout && (
          <>
            <DurationInput
              value={timeout}
              onChange={(d) =>
                update((n) => {
                  // 提前量须小于时限：时限改小后不再成立的提前量清掉
                  n.timeout = {
                    ...timeout,
                    ...d,
                    remind:
                      timeout.remind && timeout.remind < d.value
                        ? timeout.remind
                        : undefined,
                  };
                })
              }
            />
            <Select
              placeholder={selectPlaceholder()}
              value={timeout.action}
              aria-label={t('component.flow.field.timeout.action')}
              options={TIMEOUT_ACTIONS.map((action) => ({
                value: action,
                label: t(`component.flow.timeout.${action}`),
              }))}
              onChange={(action: TimeoutAction) =>
                update((n) => {
                  n.timeout = { ...timeout, action };
                })
              }
            />
            <Flex gap={8} align="center" wrap>
              <Checkbox
                checked={!!timeout.remind}
                // 时限只有 1 个单位时没有「提前」的余地
                disabled={timeout.value <= 1}
                onChange={(e) =>
                  update((n) => {
                    n.timeout = {
                      ...timeout,
                      remind: e.target.checked ? 1 : undefined,
                    };
                  })
                }
              >
                {t('component.flow.field.timeout.remind')}
              </Checkbox>
              {!!timeout.remind && (
                <InputNumber
                  placeholder={inputPlaceholder()}
                  style={{ width: 140 }}
                  min={1}
                  max={timeout.value - 1}
                  precision={0}
                  value={timeout.remind}
                  suffix={t(`component.flow.unit.${timeout.unit}`)}
                  onChange={(v) =>
                    update((n) => {
                      n.timeout = { ...timeout, remind: v ?? 1 };
                    })
                  }
                />
              )}
            </Flex>
          </>
        )}
      </Flex>
    </Form.Item>
  );
};

/** 节点配置：名称、处理人规则、多人模式、处理人为空策略、拒绝去向、处理时限 */
export const StepForm: React.FC<{
  flow: Flow;
  node: StepNode;
  deps: FlowConfigDeps;
  update: (fn: (node: StepNode) => void) => void;
}> = ({ flow, node, deps, update }) => {
  const t = useT();
  // 拒绝去向只能是同一并行分支内的其他人工任务；按流程 / 节点缓存，不随每次按键重走整棵树
  const rejectTargets = useMemo(() => {
    const path = parallelPathOf(flow, node.id);
    return listTasks(flow).filter(
      (n) => n.id !== node.id && parallelPathOf(flow, n.id) === path,
    );
  }, [flow, node.id]);
  const setRule = (index: number, rule: AssigneeRule) =>
    update((n) => {
      n.assignee.rules[index] = rule;
    });
  return (
    <Form layout="vertical">
      <Form.Item label={t('component.flow.field.name')} required>
        <Input
          placeholder={inputPlaceholder()}
          value={node.name}
          maxLength={NAME_MAX}
          showCount
          onChange={(e) =>
            update((n) => {
              n.name = e.target.value;
            })
          }
        />
      </Form.Item>
      <Form.Item
        label={t(`component.flow.field.assignee.${node.kind}`)}
        required
        tooltip={t('component.flow.field.assignee.tooltip')}
      >
        <Flex vertical gap={8}>
          {node.assignee.rules.map((rule, index) => (
            // 规则没有稳定标识，顺序即身份
            // biome-ignore lint/suspicious/noArrayIndexKey: 规则列表按位置编辑
            <Flex gap={8} align="center" key={index}>
              <Select
                placeholder={selectPlaceholder()}
                style={{ width: 132 }}
                value={rule.kind}
                options={RULE_KINDS.map((kind) => ({
                  value: kind,
                  label: t(`component.flow.rule.${kind}`),
                }))}
                onChange={(kind: AssigneeRuleKind) =>
                  // 一次更新里改完：连续两次 update 都基于同一份旧状态，后一次会盖掉前一次
                  update((n) => {
                    n.assignee.rules[index] = {
                      kind,
                      level: kind === 'deptLeader' ? 1 : undefined,
                    };
                    if (kind === 'oncall') {
                      // 值班人取主、备两人：缺省或签（谁处理都行）；排班有空档时不要悄悄
                      // 跳过审批，缺省转交流程管理员。两项之后都可以再改
                      if (n.kind === 'task') n.assignee.mode = 'any';
                      n.assignee.onEmpty = 'admin';
                    }
                  })
                }
              />
              <RuleValue
                rule={rule}
                deps={deps}
                onChange={(next) => setRule(index, next)}
              />
              <Button
                type="text"
                icon={<DeleteOutlined />}
                aria-label={t('common.action.delete')}
                onClick={() =>
                  update((n) => {
                    n.assignee.rules.splice(index, 1);
                  })
                }
              />
            </Flex>
          ))}
          <Button
            type="dashed"
            icon={<PlusOutlined />}
            disabled={node.assignee.rules.length >= MAX_RULES}
            onClick={() =>
              update((n) => {
                n.assignee.rules.push({ kind: 'user', userIds: [] });
              })
            }
          >
            {t('component.flow.rule.add')}
          </Button>
        </Flex>
      </Form.Item>
      {node.kind === 'task' && (
        <Form.Item
          label={t('component.flow.field.mode')}
          tooltip={t('component.flow.field.mode.tooltip')}
        >
          <Radio.Group
            value={node.assignee.mode ?? 'any'}
            options={(['any', 'all', 'sequential'] as const).map((mode) => ({
              value: mode,
              label: t(`component.flow.mode.${mode}`),
            }))}
            onChange={(e) =>
              update((n) => {
                n.assignee.mode = e.target.value;
              })
            }
          />
        </Form.Item>
      )}
      <Form.Item
        label={t('component.flow.field.onEmpty')}
        tooltip={t('component.flow.field.onEmpty.tooltip')}
        extra={
          // 值班表有空档、被停用或值班人就是发起人时会没有处理人：选了自动跳过的提醒一句
          node.assignee.rules.some((r) => r.kind === 'oncall') &&
          (node.assignee.onEmpty ?? defaultOnEmpty(node.kind)) === 'skip'
            ? t('component.flow.rule.oncall.skipHint')
            : undefined
        }
      >
        <Radio.Group
          value={node.assignee.onEmpty ?? defaultOnEmpty(node.kind)}
          // 只有审批节点能选「拦住」：抄送节点没有收件人时无事可做，后端一律跳过
          options={(node.kind === 'task'
            ? (['block', 'admin', 'skip'] as const)
            : (['skip', 'admin'] as const)
          ).map((v) => ({
            value: v,
            label: t(`component.flow.onEmpty.${v}`),
          }))}
          onChange={(e) =>
            update((n) => {
              n.assignee.onEmpty = e.target.value;
            })
          }
        />
      </Form.Item>
      {node.kind === 'task' && (
        <Form.Item
          label={t('component.flow.field.rejectTo')}
          tooltip={t('component.flow.field.rejectTo.tooltip')}
        >
          <Select
            allowClear
            value={node.rejectTo}
            placeholder={t('component.flow.field.rejectTo.placeholder')}
            options={rejectTargets.map((n) => ({
              value: n.id,
              label: n.name,
            }))}
            onChange={(to?: string) =>
              update((n) => {
                n.rejectTo = to || undefined;
              })
            }
          />
        </Form.Item>
      )}
      {node.kind === 'task' && <TimeoutField node={node} update={update} />}
      <PermissionsField node={node} update={update} groups={deps.fieldGroups} />
    </Form>
  );
};
