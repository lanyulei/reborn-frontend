/**
 * TelemetryDatasourceService 日志 / 链路数据源：登记 Elasticsearch（含 OpenSearch）、Loki、ClickHouse、
 * Jaeger、Tempo 的查询地址，或只做跳转的外链型数据源。凭据只写不读；健康状态由数据面每 60 秒探活一次。
 */
import type { PagedResult, PageQuery } from '@/services/system/typings';
import { telemetryRequest } from './request';
import type {
  TelemetryDatasource,
  TelemetryDatasourceName,
  TelemetryDatasourceOption,
  TelemetryDatasourceSpec,
  TelemetryDatasourceTestResult,
  TelemetryKind,
  TelemetrySignal,
} from './typings';

const BASE = '/api/v1/telemetry/datasource';

/**
 * 请求头值的掩码：响应里请求头的值一律是它（键名原样）。编辑或带 id 测试时把它原样传回
 * 表示沿用该键已保存的值；传别的值即改值，去掉键即删除。
 */
export const HEADER_VALUE_MASK = '******';

export interface ListTelemetryDatasourcesParams extends PageQuery {
  signal?: TelemetrySignal;
  kind?: TelemetryKind;
  enabled?: boolean;
}

/** ListTelemetryDatasources 分页查询数据源（keyword 匹配名称 / 地址） */
export async function listTelemetryDatasources(
  params: ListTelemetryDatasourcesParams,
  options?: { silent?: boolean },
): Promise<PagedResult<TelemetryDatasource>> {
  return telemetryRequest<PagedResult<TelemetryDatasource>>(BASE, {
    method: 'GET',
    params,
    silent: options?.silent,
  });
}

/** GetTelemetryDatasource 查询数据源详情 */
export async function getTelemetryDatasource(
  id: string,
): Promise<{ datasource: TelemetryDatasource }> {
  return telemetryRequest<{ datasource: TelemetryDatasource }>(
    `${BASE}/${id}`,
    { method: 'GET' },
  );
}

/** CreateTelemetryDatasource 新建数据源；名称重复 409 TELEMETRY_DATASOURCE_NAME_EXISTS */
export async function createTelemetryDatasource(
  spec: TelemetryDatasourceSpec,
): Promise<{ datasource: TelemetryDatasource }> {
  return telemetryRequest<{ datasource: TelemetryDatasource }>(BASE, {
    method: 'POST',
    data: { spec },
  });
}

/**
 * UpdateTelemetryDatasource 编辑数据源（整体替换；凭据不传、请求头值传掩码则保留原值）；version 不一致 409。
 * 地址的协议 / 主机 / 端口变了就不能沿用，须重新填写（400 TELEMETRY_SECRET_REQUIRED）
 */
export async function updateTelemetryDatasource(
  id: string,
  body: { spec: TelemetryDatasourceSpec; version: number },
): Promise<{ datasource: TelemetryDatasource }> {
  return telemetryRequest<{ datasource: TelemetryDatasource }>(
    `${BASE}/${id}`,
    { method: 'PUT', data: body },
  );
}

/**
 * DeleteTelemetryDatasource 删除数据源；仍被范围规则 / 关联规则 / 保存的查询引用时
 * 409 TELEMETRY_DATASOURCE_IN_USE（调用方自行展示原因）
 */
export async function deleteTelemetryDatasource(id: string): Promise<void> {
  await telemetryRequest<void>(`${BASE}/${id}`, {
    method: 'DELETE',
    silent: true,
  });
}

/**
 * TestTelemetryDatasourceConfig 测试尚未保存的配置；连接失败不报错，结果在 ok / error 里。
 * 外链型数据源不需要测试（400 TELEMETRY_UNSUPPORTED）
 */
export async function testTelemetryDatasourceConfig(body: {
  spec: TelemetryDatasourceSpec;
  /** 正在编辑的数据源；给出时未传的 secret、传掩码的请求头值沿用已保存的 */
  id?: string;
}): Promise<TelemetryDatasourceTestResult> {
  return telemetryRequest<TelemetryDatasourceTestResult>(`${BASE}:test`, {
    method: 'POST',
    data: body,
  });
}

/** TestTelemetryDatasource 测试已保存的数据源（数据面随后把结果写入健康状态） */
export async function testTelemetryDatasource(
  id: string,
): Promise<TelemetryDatasourceTestResult> {
  return telemetryRequest<TelemetryDatasourceTestResult>(
    `${BASE}/${id}:test`,
    { method: 'POST', data: {} },
  );
}

/**
 * ListTelemetryDatasourceOptions 数据源下拉选项：只返回已启用、且调用者在其上有数据范围的数据源
 * （按名称排序），附类型能力、健康状态、生效限额与已映射的标准字段。静默：失败由调用方按空列表处理
 */
export async function listTelemetryDatasourceOptions(
  signal?: TelemetrySignal,
): Promise<{ items?: TelemetryDatasourceOption[] }> {
  return telemetryRequest<{ items?: TelemetryDatasourceOption[] }>(
    '/api/v1/telemetry/datasource-option',
    { method: 'GET', params: { signal }, silent: true },
  );
}

/**
 * ListTelemetryDatasourceNames 数据源名称清单：全部未删除的数据源（含停用的，不受调用者数据范围限制），
 * 只有 id、名称、信号、类型与启用状态（按名称排序，至多 1000 个）。给访问范围、关联规则、脱敏规则与
 * 查询审计页面的数据源下拉用。静默：失败由调用方按空列表处理
 */
export async function listTelemetryDatasourceNames(
  signal?: TelemetrySignal,
): Promise<{ items?: TelemetryDatasourceName[] }> {
  return telemetryRequest<{ items?: TelemetryDatasourceName[] }>(
    '/api/v1/telemetry/datasource-name',
    { method: 'GET', params: { signal }, silent: true },
  );
}
