/**
 * TelemetryMaskService 脱敏规则：一条规则是一个正则（Go RE2 语法）加替换方式，数据面在返回结果前对日志正文、
 * 字段值与 span 属性应用。至多 50 条；内置规则可以停用，不能删除。变更后至多 30 秒在数据面生效。
 */
import { telemetryRequest } from './request';
import type {
  MaskRule,
  MaskRuleSpec,
  TestMaskRuleParams,
  TestMaskRuleResult,
} from './typings';

const BASE = '/api/v1/telemetry/mask-rule';

/** ListMaskRules 查询全部脱敏规则（内置规则在前，其余按创建时间升序——也是应用顺序） */
export async function listMaskRules(): Promise<MaskRule[]> {
  const res = await telemetryRequest<{ items?: MaskRule[] }>(BASE, {
    method: 'GET',
  });
  return res.items ?? [];
}

/** CreateMaskRule 新建脱敏规则；正则不合法 400 TELEMETRY_INVALID_ARGUMENT，名称重复 409 TELEMETRY_NAME_EXISTS */
export async function createMaskRule(
  spec: MaskRuleSpec,
): Promise<{ rule: MaskRule }> {
  return telemetryRequest<{ rule: MaskRule }>(BASE, {
    method: 'POST',
    data: { spec },
  });
}

/** UpdateMaskRule 编辑脱敏规则（整体替换）；内置规则只有 enabled 生效 */
export async function updateMaskRule(
  id: string,
  spec: MaskRuleSpec,
  /** 读到的版本号；与当前不一致 409 TELEMETRY_VERSION_CONFLICT */
  version: number,
): Promise<{ rule: MaskRule }> {
  return telemetryRequest<{ rule: MaskRule }>(`${BASE}/${id}`, {
    method: 'PUT',
    data: { spec, version },
  });
}

/** DeleteMaskRule 删除脱敏规则；内置规则不可删除 */
export async function deleteMaskRule(id: string): Promise<void> {
  await telemetryRequest<void>(`${BASE}/${id}`, { method: 'DELETE' });
}

/** TestMaskRule 用一段样例文本试一条规则（不保存）：返回脱敏后的文本，与数据面的结果一致 */
export async function testMaskRule(
  body: TestMaskRuleParams,
): Promise<TestMaskRuleResult> {
  return telemetryRequest<TestMaskRuleResult>(`${BASE}:test`, {
    method: 'POST',
    data: body,
  });
}
