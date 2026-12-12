/**
 * TelemetryLinkService 关联规则与跳转解析：其它模块的页面带着上下文（cluster / namespace / pod / host /
 * service 等键值）跳到日志或链路检索时，由关联规则决定落到哪个数据源、上下文的键对应数据源的哪个字段。
 * 规则按优先级从大到小匹配，第一条命中的生效；匹配条件为空的规则是兜底规则。
 */
import { telemetryRequest } from './request';
import type {
  LinkRule,
  LinkRuleSpec,
  ResolveTelemetryLinkParams,
  ResolveTelemetryLinkResult,
  TelemetryQuerySignal,
} from './typings';

const BASE = '/api/v1/telemetry/link-rule';

/** ListLinkRules 查询全部关联规则（按优先级降序、创建时间升序） */
export async function listLinkRules(
  signal?: TelemetryQuerySignal,
): Promise<LinkRule[]> {
  const res = await telemetryRequest<{ items?: LinkRule[] }>(BASE, {
    method: 'GET',
    params: { signal },
  });
  return res.items ?? [];
}

/** CreateLinkRule 新建关联规则；名称重复 409 TELEMETRY_NAME_EXISTS */
export async function createLinkRule(
  spec: LinkRuleSpec,
): Promise<{ rule: LinkRule }> {
  return telemetryRequest<{ rule: LinkRule }>(BASE, {
    method: 'POST',
    data: { spec },
  });
}

/** UpdateLinkRule 编辑关联规则（整体替换） */
export async function updateLinkRule(
  id: string,
  spec: LinkRuleSpec,
  /** 读到的版本号；与当前不一致 409 TELEMETRY_VERSION_CONFLICT */
  version: number,
): Promise<{ rule: LinkRule }> {
  return telemetryRequest<{ rule: LinkRule }>(`${BASE}/${id}`, {
    method: 'PUT',
    data: { spec, version },
  });
}

/** DeleteLinkRule 删除关联规则 */
export async function deleteLinkRule(id: string): Promise<void> {
  await telemetryRequest<void>(`${BASE}/${id}`, { method: 'DELETE' });
}

/**
 * ResolveTelemetryLink 按上下文解析跳转目标：命中的数据源、换算好的过滤条件；外链型数据源返回渲染好的地址。
 * 没有规则命中、数据源已停用、或调用者在命中的数据源上没有数据范围时 matched=false（不区分原因）
 */
export async function resolveTelemetryLink(
  body: ResolveTelemetryLinkParams,
  options?: { signal?: AbortSignal; silent?: boolean },
): Promise<ResolveTelemetryLinkResult> {
  return telemetryRequest<ResolveTelemetryLinkResult>(
    '/api/v1/telemetry/link:resolve',
    { method: 'POST', data: body, ...options },
  );
}
