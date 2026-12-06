/** CicdRunService：运行、作业日志、取消、重跑、webhook 投递。 */
import type { PagedResult, PageQuery } from '@/services/system/typings';
import { cicdRequest } from './request';
import type {
  CicdJob,
  CicdJobLogPage,
  CicdRun,
  CicdWebhookDelivery,
  DeliveryResult,
  PipelineSpecJson,
  RunStatus,
  TriggerKind,
} from './typings';

type Opts = { silent?: boolean };

export interface ListCicdRunsParams extends PageQuery {
  projectId?: string;
  pipelineId?: string;
  appId?: string;
  statuses?: RunStatus[];
  triggers?: TriggerKind[];
  branch?: string;
  actorId?: string;
  mine?: boolean;
  startTime?: string;
  endTime?: string;
}

export async function listCicdRuns(
  params: ListCicdRunsParams,
  options?: Opts,
): Promise<PagedResult<CicdRun>> {
  return cicdRequest<PagedResult<CicdRun>>('/api/v1/cicd/run', {
    method: 'GET',
    params,
    silent: options?.silent,
  });
}

export async function getCicdRun(
  id: string,
  options?: Opts,
): Promise<{ run: CicdRun; jobs?: CicdJob[]; specJson?: PipelineSpecJson }> {
  return cicdRequest(`/api/v1/cicd/run/${id}`, {
    method: 'GET',
    silent: options?.silent,
  });
}

export async function getCicdJobLog(
  runId: string,
  jobId: string,
  params: { afterSeq?: number; download?: boolean },
  options?: Opts,
): Promise<CicdJobLogPage> {
  return cicdRequest(`/api/v1/cicd/run/${runId}/job/${jobId}/log`, {
    method: 'GET',
    params,
    silent: options?.silent,
  });
}

export async function cancelCicdRun(id: string): Promise<void> {
  await cicdRequest(`/api/v1/cicd/run/${id}:cancel`, {
    method: 'POST',
    data: {},
  });
}

export async function rerunCicdRun(
  id: string,
  failedOnly: boolean,
): Promise<{ runId: string; number?: string }> {
  return cicdRequest(`/api/v1/cicd/run/${id}:rerun`, {
    method: 'POST',
    data: { failedOnly },
  });
}

export async function listCicdWebhookDeliveries(
  params: PageQuery & { sourceId?: string; repo?: string; result?: DeliveryResult },
  options?: Opts,
): Promise<PagedResult<CicdWebhookDelivery>> {
  return cicdRequest<PagedResult<CicdWebhookDelivery>>(
    '/api/v1/cicd/webhook-delivery',
    { method: 'GET', params, silent: options?.silent },
  );
}

export async function replayCicdWebhookDelivery(
  id: string,
): Promise<{ delivery: CicdWebhookDelivery }> {
  return cicdRequest(`/api/v1/cicd/webhook-delivery/${id}:replay`, {
    method: 'POST',
    data: {},
  });
}
