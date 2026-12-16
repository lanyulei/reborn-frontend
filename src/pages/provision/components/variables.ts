/**
 * 模板变量的取值在表单与接口之间的转换。接口里每个取值是一段 JSON 字面量（"abc" / 3 / true / [..] / {..}），
 * 表单里按类型用对应的控件：文本、数字、开关；列表与映射直接写 JSON；有候选项的用下拉（选项值就是字面量）。
 */
import type {
  ProvisionRevision,
  ProvisionVariable,
} from '@/services/provision/typings';
import { PLATFORM_VARIABLES } from './meta';

export type VarValues = Record<string, unknown>;

/** 出现在表单里的变量：平台注入的两个不让填 */
export const formVariables = (
  variables?: ProvisionVariable[],
): ProvisionVariable[] =>
  (variables ?? []).filter(
    (v) => !(PLATFORM_VARIABLES as readonly string[]).includes(v.name),
  );

const hasOptions = (variable: ProvisionVariable) =>
  (variable.options?.length ?? 0) > 0;

/** 列表 / 映射的 JSON 文本是否合法 */
export const isValidJsonOf = (
  type: ProvisionVariable['type'],
  text: string,
): boolean => {
  try {
    const value: unknown = JSON.parse(text);
    if (type === 'list') return Array.isArray(value);
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  } catch {
    return false;
  }
};

/** 表单值 → JSON 字面量；没填返回 undefined */
export const encodeVar = (
  variable: ProvisionVariable,
  value: unknown,
): string | undefined => {
  if (value === undefined || value === null || value === '') return undefined;
  if (hasOptions(variable)) return String(value);
  switch (variable.type) {
    case 'string':
      return JSON.stringify(String(value));
    case 'number':
      return String(value);
    case 'bool':
      return value ? 'true' : 'false';
    default:
      return JSON.stringify(JSON.parse(String(value)));
  }
};

/** JSON 字面量 → 表单值；解析不了的按没填处理 */
export const decodeVar = (
  variable: ProvisionVariable,
  literal?: string,
): unknown => {
  if (literal === undefined || literal === '') return undefined;
  if (hasOptions(variable)) return literal;
  try {
    const value: unknown = JSON.parse(literal);
    if (variable.type === 'list' || variable.type === 'map') {
      return JSON.stringify(value, null, 2);
    }
    return value;
  } catch {
    return undefined;
  }
};

/**
 * 表单的初始取值：有修订取修订里的（敏感变量不回显），没有就取模板的缺省值。
 * 开关类型没有取值时给 false，免得「没填」与「关」分不清。
 */
export const initialVarValues = (
  variables: ProvisionVariable[],
  revision?: ProvisionRevision,
): VarValues => {
  const values: VarValues = {};
  for (const variable of formVariables(variables)) {
    if (variable.sensitive) continue;
    const literal = revision
      ? revision.variables?.[variable.name]
      : variable.defaultValue;
    const value = decodeVar(variable, literal);
    if (value !== undefined) values[variable.name] = value;
    else if (variable.type === 'bool' && !hasOptions(variable)) {
      values[variable.name] = false;
    }
  }
  return values;
};

/** 表单值 → 接口的两组取值（非敏感 / 敏感） */
export const buildVariables = (
  variables: ProvisionVariable[],
  values: VarValues | undefined,
): { plain: Record<string, string>; secret: Record<string, string> } => {
  const plain: Record<string, string> = {};
  const secret: Record<string, string> = {};
  for (const variable of formVariables(variables)) {
    const literal = encodeVar(variable, values?.[variable.name]);
    if (literal === undefined) continue;
    (variable.sensitive ? secret : plain)[variable.name] = literal;
  }
  return { plain, secret };
};

/** 字面量的展示文本：字符串去掉引号，其余原样 */
export const literalText = (literal?: string): string => {
  if (!literal) return '';
  try {
    const value: unknown = JSON.parse(literal);
    return typeof value === 'string' ? value : literal;
  } catch {
    return literal;
  }
};
