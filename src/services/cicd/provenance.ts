/** CicdProvenanceService：版本的来源证明。 */
import { cicdRequest } from './request';
import type { CicdVersionProvenance } from './typingsP3Pipeline';

export async function getCicdVersionProvenance(
  versionId: string,
  options?: { silent?: boolean },
): Promise<CicdVersionProvenance> {
  return cicdRequest(`/api/v1/cicd/version/${versionId}/provenance`, {
    method: 'GET',
    silent: options?.silent,
  });
}
