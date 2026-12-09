/** 配置面板：一条处理人规则的取值控件 */
import { Checkbox, Flex, InputNumber, Select, Tooltip, Typography } from 'antd';
import type React from 'react';
import { DeptSelect } from '@/components/DeptSelect';
import { UserSelect } from '@/components/UserSelect';
import { inputPlaceholder, useT } from '@/utils/i18n';
import {
  FieldInput,
  type FlowConfigDeps,
  MAX_DEPT_LEVEL,
  MAX_RULE_TARGETS,
} from './configShared';
import type { AssigneeRule } from './model';

/** 一条处理人规则的取值控件 */
export const RuleValue: React.FC<{
  rule: AssigneeRule;
  onChange: (rule: AssigneeRule) => void;
  deps: FlowConfigDeps;
}> = ({ rule, onChange, deps }) => {
  const t = useT();
  const fill = { flex: 1, minWidth: 0 } as const;
  // 部门成员规则共有的两个选项
  const memberOptions = (
    <Flex gap={16} wrap>
      <Tooltip title={t('component.flow.rule.member.includeSub.tooltip')}>
        <Checkbox
          checked={!!rule.includeSub}
          onChange={(e) =>
            onChange({ ...rule, includeSub: e.target.checked || undefined })
          }
        >
          {t('component.flow.rule.member.includeSub')}
        </Checkbox>
      </Tooltip>
      <Tooltip title={t('component.flow.rule.member.excludeInitiator.tooltip')}>
        <Checkbox
          checked={!!rule.excludeInitiator}
          onChange={(e) =>
            onChange({
              ...rule,
              excludeInitiator: e.target.checked || undefined,
            })
          }
        >
          {t('component.flow.rule.member.excludeInitiator')}
        </Checkbox>
      </Tooltip>
    </Flex>
  );
  switch (rule.kind) {
    case 'user':
      return (
        <UserSelect
          multiple
          maxCount={MAX_RULE_TARGETS}
          style={fill}
          fetchUsers={deps.fetchUsers}
          knownUsers={(rule.userIds ?? []).map((id) => ({
            id,
            label: rule.labels?.[id] ?? id,
          }))}
          value={rule.userIds ?? []}
          placeholder={t('component.flow.rule.user.placeholder')}
          onLabeledChange={(users) =>
            onChange({
              ...rule,
              userIds: users.map((u) => u.id),
              labels: Object.fromEntries(users.map((u) => [u.id, u.label])),
            })
          }
        />
      );
    case 'role':
      return (
        <Select
          mode="multiple"
          maxCount={MAX_RULE_TARGETS}
          style={fill}
          value={rule.roleCodes ?? []}
          placeholder={t('component.flow.rule.role.placeholder')}
          showSearch={{ optionFilterProp: 'label' }}
          options={deps.roles.map((r) => ({ value: r.code, label: r.name }))}
          onChange={(codes: string[]) =>
            onChange({
              ...rule,
              roleCodes: codes,
              labels: Object.fromEntries(
                codes.map((code) => [
                  code,
                  deps.roles.find((r) => r.code === code)?.name ??
                    rule.labels?.[code] ??
                    code,
                ]),
              ),
            })
          }
        />
      );
    case 'deptLeader':
      return (
        <Flex vertical gap={4} style={fill}>
          <InputNumber
            placeholder={inputPlaceholder()}
            style={{ width: '100%' }}
            min={1}
            max={MAX_DEPT_LEVEL}
            precision={0}
            value={rule.level ?? 1}
            prefix={t('component.flow.rule.deptLeader.prefix')}
            suffix={t('component.flow.rule.deptLeader.suffix')}
            onChange={(level) => onChange({ ...rule, level: level ?? 1 })}
          />
          <Typography.Text type="secondary">
            {t('component.flow.rule.deptLeader.hint')}
          </Typography.Text>
        </Flex>
      );
    case 'deptLeaderOf':
    case 'deptMember': {
      const dept = (
        <DeptSelect
          style={rule.kind === 'deptMember' ? undefined : fill}
          allowClear={false}
          value={rule.deptId}
          knownDepts={
            rule.deptId
              ? [
                  {
                    id: rule.deptId,
                    name: rule.labels?.[rule.deptId] ?? rule.deptId,
                  },
                ]
              : undefined
          }
          placeholder={t('component.flow.rule.deptLeaderOf.placeholder')}
          onLabeledChange={(picked) =>
            onChange({
              ...rule,
              deptId: picked?.id,
              labels: picked ? { [picked.id]: picked.name } : {},
            })
          }
        />
      );
      return rule.kind === 'deptMember' ? (
        <Flex vertical gap={4} style={fill}>
          {dept}
          {memberOptions}
        </Flex>
      ) : (
        dept
      );
    }
    case 'formDeptMember':
      return (
        <Flex vertical gap={4} style={fill}>
          <FieldInput
            value={rule.field}
            fields={deps.fields}
            placeholder={t('component.flow.rule.field.placeholder')}
            onChange={(field) => onChange({ ...rule, field })}
          />
          {memberOptions}
        </Flex>
      );
    case 'handlerDeptMember':
      return (
        <Flex vertical gap={4} style={fill}>
          <Typography.Text type="secondary">
            {t('component.flow.rule.handlerDeptMember.hint')}
          </Typography.Text>
          {memberOptions}
        </Flex>
      );
    case 'formUser':
    case 'formDeptLeader':
    case 'formOncall':
      return (
        <FieldInput
          style={fill}
          value={rule.field}
          fields={deps.fields}
          placeholder={t('component.flow.rule.field.placeholder')}
          onChange={(field) => onChange({ ...rule, field })}
        />
      );
    case 'oncall': {
      const groups = deps.oncallGroups ?? [];
      const group = groups.find((g) => g.id === rule.groupId);
      const schedule = group?.schedules.find((s) => s.id === rule.scheduleId);
      /** 候选里没有（无权查看 / 已删除）时，用随图保存的名称回显 */
      const known = (id?: string) => (id ? (rule.labels?.[id] ?? id) : '');
      return (
        <Flex gap={8} style={fill}>
          <Select
            style={{ flex: 1, minWidth: 0 }}
            value={rule.groupId}
            placeholder={t('component.flow.rule.oncall.group')}
            aria-label={t('component.flow.rule.oncall.group')}
            showSearch={{ optionFilterProp: 'label' }}
            labelRender={({ label, value }) => label ?? known(String(value))}
            options={groups.map((g) => ({ value: g.id, label: g.name }))}
            // 换了值班组：值班表清空重选
            onChange={(groupId: string) =>
              onChange({
                ...rule,
                groupId,
                scheduleId: undefined,
                labels: {
                  [groupId]: groups.find((g) => g.id === groupId)?.name ?? '',
                },
              })
            }
          />
          <Select
            style={{ flex: 1, minWidth: 0 }}
            value={rule.scheduleId}
            disabled={!rule.groupId}
            // 已选的值班表被停用后流程走到这里会没有处理人：标出来
            status={schedule && !schedule.enabled ? 'warning' : undefined}
            placeholder={t('component.flow.rule.oncall.schedule')}
            aria-label={t('component.flow.rule.oncall.schedule')}
            showSearch={{ optionFilterProp: 'label' }}
            labelRender={({ label, value }) => label ?? known(String(value))}
            options={(group?.schedules ?? []).map((s) => ({
              value: s.id,
              label: s.enabled
                ? s.name
                : t('component.flow.rule.oncall.disabled', { name: s.name }),
            }))}
            onChange={(scheduleId: string) =>
              onChange({
                ...rule,
                scheduleId,
                labels: {
                  ...(rule.groupId
                    ? { [rule.groupId]: known(rule.groupId) }
                    : {}),
                  [scheduleId]:
                    group?.schedules.find((s) => s.id === scheduleId)?.name ??
                    '',
                },
              })
            }
          />
        </Flex>
      );
    }
    case 'superAdmin':
      return (
        <Typography.Text type="secondary" style={fill}>
          {t('component.flow.rule.superAdmin.hint')}
        </Typography.Text>
      );
    case 'handlerDeptLeader':
      return (
        <Typography.Text type="secondary" style={fill}>
          {t('component.flow.rule.handlerDeptLeader.hint')}
        </Typography.Text>
      );
    default:
      return (
        <Typography.Text type="secondary" style={fill}>
          {t('component.flow.rule.initiator.hint')}
        </Typography.Text>
      );
  }
};
