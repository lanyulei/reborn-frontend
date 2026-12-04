/** 字段编辑器的上限常量、表单值与字段定义的互转、显示条件的修正与取值文字 */
import {
  DEFAULT_TYPES,
  type FieldWidth,
  fromEnumPairs,
  MULTIPLE_TYPES,
  NUMERIC_TYPES,
  PLACEHOLDER_TYPES,
  TEXTUAL_TYPES,
  toEnumPairs,
} from '@/components/SchemaForm';
import { REF_SCOPE_DEFAULT, REF_SCOPED_SOURCES } from '@/features/ticket/meta';
import type {
  TicketFieldType,
  TicketFormField,
  TicketRefScope,
  TicketRefSource,
} from '@/services/ticket/typings';

/** 与后端 proto 校验一致的上限 */
export const FIELD_MAX = 50;
export const CODE_PATTERN = /^[a-zA-Z][a-zA-Z0-9_]{0,31}$/;
export const CODE_MAX = 32;
/** 保留字段码：流程变量里表示工单优先级 */
export const RESERVED_CODE = 'priority';
export const NAME_MAX = 64;
export const DESCRIPTION_MAX = 255;
export const PATTERN_MAX = 255;
export const ENUM_MAX = 50;
const CONDITION_VALUES_MAX = 20;
export const GROUP_MAX = 32;
/** 字段多于这个数时显示搜索框 */
export const SEARCH_THRESHOLD = 8;
export const DATA_PATH = ['data'] as const;
/** 工单里可以多选的类型：公共的那些，加上平台数据 */
export const TICKET_MULTIPLE_TYPES: readonly TicketFieldType[] = [
  ...(MULTIPLE_TYPES as readonly TicketFieldType[]),
  'ref',
];
export const REF_SCOPES: readonly TicketRefScope[] = ['own', 'all'];
export const REF_SCOPE_META: Record<TicketRefScope, { textId: string }> = {
  own: { textId: 'pages.ticket.field.refScope.own' },
  all: { textId: 'pages.ticket.field.refScope.all' },
};

export interface FieldValues {
  name: string;
  code: string;
  type: TicketFieldType;
  required?: boolean;
  enumPairs?: { value: string; label?: string }[];
  min?: number;
  max?: number;
  /** 界面不提供编辑，仅原样带回（经接口配置的值不因编辑而丢失） */
  minLen?: number;
  maxLen?: number;
  pattern?: string;
  description?: string;
  multiple?: boolean;
  format?: string;
  unit?: string;
  precision?: number;
  placeholder?: string;
  width?: FieldWidth;
  /** 是否类型在表单里是 'true' / 'false' */
  defaultValue?: unknown;
  group?: string;
  showWhenField?: string;
  showWhenValues?: string[];
  /** 平台数据字段：数据来源、可选范围、限定的资源类型 */
  source?: TicketRefSource;
  refScope?: TicketRefScope;
  refModels?: string[];
  refItems?: string[];
}

export const toValues = (field: TicketFormField): FieldValues => ({
  name: field.name,
  code: field.code,
  type: field.type,
  required: field.required,
  enumPairs: toEnumPairs(field.enumValues, field.enumLabels),
  min: field.rule?.min,
  max: field.rule?.max,
  minLen: field.rule?.minLen,
  maxLen: field.rule?.maxLen,
  pattern: field.rule?.pattern,
  description: field.description,
  multiple: field.multiple,
  format: field.format || undefined,
  unit: field.unit,
  precision: field.precision,
  placeholder: field.placeholder,
  defaultValue:
    typeof field.defaultValue === 'boolean'
      ? String(field.defaultValue)
      : field.defaultValue,
  width: field.width || undefined,
  group: field.group,
  showWhenField: field.showWhen?.field,
  showWhenValues: field.showWhen?.values,
  source: field.source,
  refScope: field.refScope,
  refModels: field.refModels,
  refItems: field.refItems,
});

/** 初始值只保留与类型相符的（换过类型后表单里可能留着别的类型的值） */
const defaultOf = (
  type: TicketFieldType,
  value: unknown,
  enumValues: readonly string[],
  multiple: boolean,
): unknown => {
  if (!DEFAULT_TYPES.includes(type) || multiple) return undefined;
  if (type === 'bool') {
    return value === 'true' ? true : value === 'false' ? false : undefined;
  }
  if (NUMERIC_TYPES.includes(type)) {
    return typeof value === 'number' ? value : undefined;
  }
  if (typeof value !== 'string' || value.trim() === '') return undefined;
  if (type === 'enum') return enumValues.includes(value) ? value : undefined;
  return value;
};

/** 只保留与类型相符的配置 */
export const toField = (values: FieldValues): TicketFormField => {
  const { type } = values;
  const isEnum = type === 'enum';
  const numeric = NUMERIC_TYPES.includes(type);
  const { enumValues, enumLabels } = fromEnumPairs(values.enumPairs);
  const multiple = TICKET_MULTIPLE_TYPES.includes(type) && !!values.multiple;
  const showValues = values.showWhenValues ?? [];
  // 平台数据：可选范围只对能配置的来源保留；限定的资源类型只对资源来源保留
  const source = type === 'ref' ? values.source : undefined;
  const scoped = !!source && REF_SCOPED_SOURCES.includes(source);
  return {
    name: values.name.trim(),
    code: values.code,
    type,
    required: !!values.required,
    enumValues: isEnum ? enumValues : undefined,
    enumLabels: isEnum ? enumLabels : undefined,
    rule: {
      ...(numeric
        ? { min: values.min ?? undefined, max: values.max ?? undefined }
        : {}),
      ...(TEXTUAL_TYPES.includes(type)
        ? {
            minLen: values.minLen ?? undefined,
            maxLen: values.maxLen ?? undefined,
            // 文本框里可能带进换行：正则是单行的，保存时去掉
            pattern: values.pattern?.replace(/[\r\n]/g, '') || undefined,
          }
        : {}),
    },
    description: values.description ?? '',
    multiple: multiple || undefined,
    format: type === 'string' ? values.format || undefined : undefined,
    unit: numeric ? values.unit?.trim() || undefined : undefined,
    precision: type === 'float' ? (values.precision ?? undefined) : undefined,
    placeholder: PLACEHOLDER_TYPES.includes(type)
      ? values.placeholder?.trim() || undefined
      : undefined,
    defaultValue: defaultOf(type, values.defaultValue, enumValues, multiple),
    width: values.width || undefined,
    group: values.group?.trim() || undefined,
    showWhen:
      values.showWhenField && showValues.length > 0
        ? {
            field: values.showWhenField,
            values: showValues.slice(0, CONDITION_VALUES_MAX),
          }
        : undefined,
    source,
    refScope: source
      ? scoped
        ? (values.refScope ?? REF_SCOPE_DEFAULT[source])
        : REF_SCOPE_DEFAULT[source]
      : undefined,
    refModels:
      source === 'ci' && (values.refModels ?? []).length > 0
        ? values.refModels
        : undefined,
    refItems:
      source === 'role' && (values.refItems ?? []).length > 0
        ? values.refItems
        : undefined,
  };
};

/** 字段作为显示条件的控制字段时可取的值；不能做控制字段返回 undefined */
export const controlValues = (field: TicketFormField): string[] | undefined => {
  if (field.multiple) return undefined;
  if (field.type === 'enum') return field.enumValues ?? [];
  if (field.type === 'bool') return ['true', 'false'];
  return undefined;
};

/**
 * 修正显示条件：控制字段必须排在前面、是单选下拉或是否字段，取值须是它能取到的值。
 * 排序、改类型、删可选项之后不再成立的条件在这里去掉（否则保存时后端会拒绝）。
 */
export const sanitize = (
  fields: TicketFormField[],
): { fields: TicketFormField[]; dropped: number } => {
  let dropped = 0;
  const out = fields.map((field, index) => {
    const when = field.showWhen;
    if (!when) return field;
    const control = fields.slice(0, index).find((f) => f.code === when.field);
    const allowed = (control && controlValues(control)) ?? [];
    const values = when.values.filter((v) => allowed.includes(v));
    if (values.length === when.values.length) return field;
    dropped += 1;
    return {
      ...field,
      showWhen: values.length > 0 ? { field: when.field, values } : undefined,
    };
  });
  return { fields: out, dropped };
};

/** 字段某个取值的展示文字：是否 → 是 / 否，下拉 → 展示值 */
export const valueLabel = (
  field: TicketFormField | undefined,
  value: unknown,
  t: (id: string) => string,
): string => {
  const text = String(value);
  if (field?.type === 'bool') {
    return t(`component.schemaForm.field.bool.${text}`);
  }
  return field?.enumLabels?.[text] ?? text;
};
