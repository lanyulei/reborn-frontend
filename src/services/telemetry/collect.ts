/**
 * TelemetryCollectService 采集接入：按参数生成接入清单（纯生成，不访问集群），以及各服务有无日志 / 链路的覆盖情况。
 */
import { telemetryRequest } from './request';
import type {
  ListCollectCoverageParams,
  ListCollectCoverageResult,
  RenderCollectManifestParams,
  RenderCollectManifestResult,
} from './typings';

/** RenderCollectManifest 生成采集接入清单：files 按应用顺序排列，notes 是提示的文案键 */
export async function renderCollectManifest(
  body: RenderCollectManifestParams,
): Promise<RenderCollectManifestResult> {
  return telemetryRequest<RenderCollectManifestResult>(
    '/api/v1/telemetry/collect:render',
    { method: 'POST', data: body },
  );
}

/**
 * ListCollectCoverage 分别取两个数据源里时间范围内有数据的服务，合并成各服务有无日志 / 链路（至多 500 个，
 * 受数据范围约束）。静默：失败由调用方展示
 */
export async function listCollectCoverage(
  params: ListCollectCoverageParams,
): Promise<ListCollectCoverageResult> {
  return telemetryRequest<ListCollectCoverageResult>(
    '/api/v1/telemetry/collect/coverage',
    { method: 'GET', params, silent: true },
  );
}
