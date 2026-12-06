/** CicdRunService.ListCicdRunArtifacts：一次运行的制品元数据。 */
import { cicdRequest } from './request';
import type { CicdRunArtifact } from './typingsInsight';

export async function listCicdRunArtifacts(
  id: string,
  options?: { silent?: boolean },
): Promise<{ items?: CicdRunArtifact[] }> {
  return cicdRequest(`/api/v1/cicd/run/${id}/artifact`, {
    method: 'GET',
    silent: options?.silent,
  });
}
