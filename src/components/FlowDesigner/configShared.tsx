/** 配置面板各表单共用的部分：选项与上限常量、使用方注入的数据类型、字段输入与时长输入 */
import { Checkbox, Flex, Input, InputNumber, Select } from 'antd';
import type React from 'react';
import type { UserOption } from '@/components/UserSelect';
import { inputPlaceholder, selectPlaceholder, useT } from '@/utils/i18n';
import {
  type AssigneeRuleKind,
  DURATION_UNITS,
  type DurationUnit,
  type FlowDuration,
} from './model';

export const RULE_KINDS: readonly AssigneeRuleKind[] = [
  'user',
  'role',
  'initiator',
  'superAdmin',
  'deptLeader',
  'deptLeaderOf',
  'handlerDeptLeader',
  'deptMember',
  'handlerDeptMember',
  'formUser',
  'formDeptLeader',
  'formDeptMember',
  'formOncall',
  'oncall',
];

export const CONDITION_OPS = [
  '==',
  '!=',
  '>',
  '>=',
  '<',
  '<=',
  'contains',
] as const;
/** 条件值的类型；auto = 按值的样子推断 */
export const VALUE_TYPES = ['auto', 'string', 'number', 'bool'] as const;

/** 处理人规则 / 流程管理员数量上限（与后端校验一致） */
export const MAX_RULES = 10;
export const MAX_RULE_TARGETS = 50;
export const MAX_DEPT_LEVEL = 10;
export const NAME_MAX = 32;
export const CONDITION_MAX = 1024;
/** 时长上限（与后端校验一致：折合不超过一年） */
const DURATION_MAX: Record<DurationUnit, number> = {
  minute: 366 * 24 * 60,
  hour: 366 * 24,
  day: 366,
};

export interface FlowConfigDeps {
  /** 用户候选（按关键字） */
  fetchUsers: (keyword: string) => Promise<UserOption[]>;
  /** 可选角色 */
  roles: readonly { code: string; name: string }[];
  /** 表单字段（条件 / 表单人员规则的候选）；不传则手工填写字段码 */
  fields?: readonly { code: string; name: string }[];
  /** 自动任务可调用的 Webhook 端点 */
  webhooks?: readonly { id: string; name: string; enabled: boolean }[];
  /** 可作为子流程发起的流程（不含当前流程自身） */
  definitions?: readonly { key: string; name: string }[];
  /**
   * 值班组及其下的值班表（值班人规则的候选）；不传或为空时只能看到已配置的名称、改不了选择
   */
  oncallGroups?: readonly OncallGroupOption[];
  /**
   * 使用该流程的表单（如绑定了它的工单模板）及各自的字段：配置表单权限时先选表单、
   * 再从它的字段里选；不传或为空则手工填写字段码
   */
  fieldGroups?: readonly FieldGroup[];
}

/** 一个值班组及其下的值班表 */
export interface OncallGroupOption {
  id: string;
  name: string;
  schedules: readonly { id: string; name: string; enabled: boolean }[];
}

/** 一张使用该流程的表单及其字段 */
export interface FieldGroup {
  key: string;
  name: string;
  fields: readonly { code: string; name: string }[];
}

/** 字段输入：有候选字段时为下拉，否则手工填写字段码 */
export const FieldInput: React.FC<{
  value?: string;
  onChange: (value: string) => void;
  fields?: FlowConfigDeps['fields'];
  placeholder: string;
  style?: React.CSSProperties;
}> = ({ value, onChange, fields, placeholder, style }) =>
  fields?.length ? (
    <Select
      style={style}
      value={value || undefined}
      placeholder={placeholder}
      showSearch={{ optionFilterProp: 'label' }}
      options={fields.map((f) => ({ value: f.code, label: f.name }))}
      onChange={(v) => onChange(v ?? '')}
    />
  ) : (
    <Input
      style={style}
      value={value}
      maxLength={64}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
    />
  );

/** 时长输入：数值 + 单位（+ 是否按工作时间） */
export const DurationInput: React.FC<{
  value: FlowDuration;
  onChange: (value: FlowDuration) => void;
  /** 单位与日历由外部决定时锁定（超时提醒的提前量跟随时限） */
  lockUnit?: boolean;
  max?: number;
}> = ({ value, onChange, lockUnit, max }) => {
  const t = useT();
  return (
    <Flex gap={8} align="center" wrap>
      <InputNumber
        placeholder={inputPlaceholder()}
        style={{ width: 120 }}
        min={1}
        max={max ?? DURATION_MAX[value.unit]}
        precision={0}
        value={value.value}
        onChange={(v) => onChange({ ...value, value: v ?? 1 })}
      />
      <Select
        placeholder={selectPlaceholder()}
        style={{ width: 96 }}
        disabled={lockUnit}
        value={value.unit}
        options={DURATION_UNITS.map((unit) => ({
          value: unit,
          label: t(`component.flow.unit.${unit}`),
        }))}
        onChange={(unit: DurationUnit) =>
          onChange({
            ...value,
            unit,
            value: Math.min(value.value, DURATION_MAX[unit]),
          })
        }
      />
      {!lockUnit && (
        <Checkbox
          checked={!!value.workTime}
          onChange={(e) =>
            onChange({ ...value, workTime: e.target.checked || undefined })
          }
        >
          {t('component.flow.duration.workTime')}
        </Checkbox>
      )}
    </Flex>
  );
};
