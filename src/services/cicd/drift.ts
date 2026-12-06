/** CicdDriftService：立即对一个应用的全部已发布环境做漂移检测。 */
import { cicdRequest } from './request';
import type { CicdAppEnvDrift } from './typingsInsight';

export async function checkCicdAppDrift(
  id: string,
): Promise<{ items?: CicdAppEnvDrift[] }> {
  return cicdRequest(`/api/v1/cicd/app/${id}:check-drift`, {
    method: 'POST',
    data: {},
  });
}
