/** CicdStatsService P2 部分：功能开关、探针（管理端）。 */
import { cicdRequest } from './request';
import type { CicdFeatures, CicdProbeStatus } from './typingsInsight';

type Opts = { silent?: boolean };

export async function getCicdFeatures(
  options?: Opts,
): Promise<{ features?: CicdFeatures }> {
  return cicdRequest('/api/v1/cicd/features', {
    method: 'GET',
    silent: options?.silent,
  });
}

/** 只改给出的键 */
export async function setCicdFeatures(
  features: CicdFeatures,
): Promise<{ features?: CicdFeatures }> {
  return cicdRequest('/api/v1/cicd/features', {
    method: 'PUT',
    data: { features },
  });
}

export async function getCicdProbe(
  options?: Opts,
): Promise<{ probe?: CicdProbeStatus }> {
  return cicdRequest('/api/v1/cicd/probe', {
    method: 'GET',
    silent: options?.silent,
  });
}

export async function setCicdProbe(body: {
  enabled: boolean;
  pipelineId?: string;
  intervalMinutes?: number;
}): Promise<{ probe?: CicdProbeStatus }> {
  return cicdRequest('/api/v1/cicd/probe', {
    method: 'PUT',
    data: body,
  });
}
