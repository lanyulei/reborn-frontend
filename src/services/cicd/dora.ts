/** CicdDoraService：DORA 四项指标；CicdRunService.ListCicdMrCommands：合并请求评论命令记录。 */
import type { PagedResult, PageQuery } from '@/services/system/typings';
import { cicdRequest } from './request';
import type { EnvClass } from './typings';
import type {
  CicdDora,
  CicdMrCommand,
  MrCommandResult,
} from './typingsP3Pipeline';

type Opts = { silent?: boolean };

export async function getCicdDora(
  params: {
    projectId?: string;
    appId?: string;
    envClass?: EnvClass;
    days?: number;
    bucket?: 'day' | 'week';
  },
  options?: Opts,
): Promise<CicdDora> {
  return cicdRequest('/api/v1/cicd/dora', {
    method: 'GET',
    params,
    silent: options?.silent,
  });
}

export async function listCicdMrCommands(
  params: PageQuery & { repo?: string; result?: MrCommandResult },
  options?: Opts,
): Promise<PagedResult<CicdMrCommand>> {
  return cicdRequest<PagedResult<CicdMrCommand>>('/api/v1/cicd/mr-command', {
    method: 'GET',
    params,
    silent: options?.silent,
  });
}
