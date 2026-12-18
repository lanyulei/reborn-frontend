/**
 * 模板变量的取值在表单与接口之间的转换。接口里每个取值是一段 JSON 字面量（"abc" / 3 / true / [..] / {..}），
 * 表单里按类型用对应的控件：文本、数字、开关；列表与映射直接写 JSON；有候选项的用下拉（选项值就是字面量）；
 * 有实时候选项的文本是可手工输入的下拉，列表是多选（表单值是字符串数组）。
 * 显隐联动与取值规则的判定与后端同一口径（kit/provisioncontract/form.go 的 VisibleVariables / CheckVarRule）。
 */
import type {
  ProvisionRevision,
  ProvisionVariable,
} from '@/services/provision/typings';
import type { Translate } from '@/utils/i18n';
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

/** 有实时候选项的列表变量：表单值是字符串数组（多选，可手工输入） */
export const isLiveList = (variable: ProvisionVariable): boolean =>
  variable.type === 'list' &&
  Boolean(variable.optionsSource?.query) &&
  !variable.sensitive &&
  !hasOptions(variable);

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
  if (isLiveList(variable)) {
    return Array.isArray(value) && value.length > 0
      ? JSON.stringify(value.map(String))
      : undefined;
  }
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
    if (isLiveList(variable)) {
      return Array.isArray(value) ? value.map(String) : undefined;
    }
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

/** 表单值 → JSON 字面量；没填或写得不合法（列表 / 映射的 JSON 文本）返回 undefined */
export const encodeVarSafe = (
  variable: ProvisionVariable,
  value: unknown,
): string | undefined => {
  try {
    return encodeVar(variable, value);
  } catch {
    return undefined;
  }
};

const canonical = (literal: string): string | undefined => {
  try {
    return JSON.stringify(JSON.parse(literal));
  } catch {
    return undefined;
  }
};

/**
 * 在给定的表单取值下各变量是否显示：没有联动条件的恒显示；有的要看被引用的变量此刻是否显示、且它的取值在条件里。
 * 被引用的变量不存在、自己不显示、没有取值，或者是敏感变量（后端只按非敏感取值判定），都按不满足处理。
 */
export const visibleVariables = (
  variables: ProvisionVariable[],
  values: VarValues | undefined,
): Record<string, boolean> => {
  const byName = new Map(variables.map((v) => [v.name, v]));
  const shown: Record<string, boolean> = {};
  const holds = (variable: ProvisionVariable): boolean => {
    const dep = byName.get(variable.showIf?.variable ?? '');
    if (!dep || dep.sensitive) return false;
    const literal = encodeVarSafe(dep, values?.[dep.name]);
    const want = literal === undefined ? undefined : canonical(literal);
    if (want === undefined) return false;
    return (variable.showIf?.values ?? []).some((v) => canonical(v) === want);
  };
  const visible = (name: string, path: Set<string>): boolean => {
    if (name in shown) return shown[name];
    const variable = byName.get(name);
    // 没有这个变量，或联动成了环（后端登记时已拦）
    if (!variable || path.has(name)) return false;
    path.add(name);
    const ok =
      !variable.showIf?.variable ||
      (visible(variable.showIf.variable, path) && holds(variable));
    path.delete(name);
    shown[name] = ok;
    return ok;
  };
  for (const variable of variables) visible(variable.name, new Set());
  return shown;
};

/** 按分组排列：不分组的在前，其余按分组名第一次出现的先后 */
export const groupVariables = (
  variables: ProvisionVariable[],
): { group: string; items: ProvisionVariable[] }[] => {
  const groups = new Map<string, ProvisionVariable[]>([['', []]]);
  for (const variable of variables) {
    const group = variable.group?.trim() ?? '';
    const items = groups.get(group);
    if (items) items.push(variable);
    else groups.set(group, [variable]);
  }
  return [...groups]
    .filter(([, items]) => items.length > 0)
    .map(([group, items]) => ({ group, items }));
};

const R = 'pages.provision.varRule';

/** 取值规则的文字说明（按变量类型只取适用的几项）；没有规则返回空表 */
export const ruleTexts = (
  variable: ProvisionVariable,
  t: Translate,
): string[] => {
  const rule = variable.rule;
  if (!rule || variable.sensitive) return [];
  const texts: string[] = [];
  if (variable.type === 'string') {
    const min = rule.minLen ?? 0;
    const max = rule.maxLen ?? 0;
    if (max > 0) texts.push(t(`${R}.len.between`, { min, max }));
    else if (min > 0) texts.push(t(`${R}.len.min`, { min }));
    if (rule.pattern) texts.push(t(`${R}.pattern`, { pattern: rule.pattern }));
  } else if (variable.type === 'number') {
    const { min, max } = rule;
    if (min != null && max != null) {
      texts.push(t(`${R}.range.between`, { min, max }));
    } else if (min != null) texts.push(t(`${R}.range.min`, { min }));
    else if (max != null) texts.push(t(`${R}.range.max`, { max }));
  } else if (variable.type === 'list' || variable.type === 'map') {
    const min = rule.minItems ?? 0;
    const max = rule.maxItems ?? 0;
    if (max > 0) texts.push(t(`${R}.items.between`, { min, max }));
    else if (min > 0) texts.push(t(`${R}.items.min`, { min }));
  }
  return texts;
};

/** 两边的正则引擎对这些字符的处理不同（JS 的 \s 与 . 比 Go 多认 / 少认一批）：含有它们时前端不下结论 */
const ENGINE_DEPENDENT =
  /[\r\v\u0085\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000\ufeff]/;

/**
 * 整串匹配（规则里写不写 ^ $ 结果相同）。规则按 Go 的语法写；JS 编译不了的写法（(?i)、\pL、[[:alpha:]] 等）
 * 返回 undefined，交给后端校验。
 */
const matchesPattern = (pattern: string, text: string): boolean | undefined => {
  let re: RegExp;
  try {
    re = new RegExp(`^(?:${pattern})$`, 'u');
  } catch {
    return undefined;
  }
  if (re.test(text)) return true;
  return ENGINE_DEPENDENT.test(text) ? undefined : false;
};

/**
 * 按取值规则校验一个表单取值，与后端同口径：长度按字符数（不是字节数）、正则整串匹配、数值范围、条数。
 * 合规则、没有规则或没填返回 undefined，否则返回写明规则内容的提示。
 */
export const checkVarRule = (
  variable: ProvisionVariable,
  value: unknown,
  t: Translate,
): string | undefined => {
  const rule = variable.rule;
  if (!rule || variable.sensitive) return undefined;
  const literal = encodeVarSafe(variable, value);
  if (literal === undefined) return undefined;
  let parsed: unknown;
  try {
    parsed = JSON.parse(literal);
  } catch {
    return undefined;
  }
  if (typeof parsed === 'string') {
    const n = [...parsed].length;
    const min = rule.minLen ?? 0;
    const max = rule.maxLen ?? 0;
    if (max > 0 && (n < min || n > max)) {
      return t(`${R}.len.between`, { min, max });
    }
    if (n < min) return t(`${R}.len.min`, { min });
    if (rule.pattern && matchesPattern(rule.pattern, parsed) === false) {
      return t(`${R}.pattern`, { pattern: rule.pattern });
    }
    return undefined;
  }
  if (typeof parsed === 'number') {
    const { min, max } = rule;
    if ((min != null && parsed < min) || (max != null && parsed > max)) {
      return ruleTexts({ ...variable, type: 'number' }, t)[0];
    }
    return undefined;
  }
  if (parsed !== null && typeof parsed === 'object') {
    const n = Array.isArray(parsed)
      ? parsed.length
      : Object.keys(parsed).length;
    const min = rule.minItems ?? 0;
    const max = rule.maxItems ?? 0;
    if (n < min || (max > 0 && n > max)) {
      return max > 0
        ? t(`${R}.items.between`, { min, max })
        : t(`${R}.items.min`, { min });
    }
  }
  return undefined;
};

/**
 * 表单值 → 接口的两组取值（非敏感 / 敏感）。被显隐联动藏起来的变量不提交（后端对藏起来的变量不要求必填），
 * 免得把申请人看不见的旧值带上去；例外是不可变的变量：栈有了资源之后后端要求它与上一个修订一致，
 * 所以藏起来时照上一个修订（previous）原样带上。
 */
export const buildVariables = (
  variables: ProvisionVariable[],
  values: VarValues | undefined,
  previous?: Record<string, string>,
): { plain: Record<string, string>; secret: Record<string, string> } => {
  const plain: Record<string, string> = {};
  const secret: Record<string, string> = {};
  const list = formVariables(variables);
  const shown = visibleVariables(list, values);
  for (const variable of list) {
    if (!shown[variable.name]) {
      const kept =
        variable.immutable && !variable.sensitive
          ? previous?.[variable.name]
          : undefined;
      if (kept !== undefined) plain[variable.name] = kept;
      continue;
    }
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
