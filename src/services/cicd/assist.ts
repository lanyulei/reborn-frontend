/**
 * CicdAssistService：AI 生成流水线、解释失败运行。受功能开关 ai 控制（403 CICD_FEATURE_DISABLED）；
 * AI 数据面未部署时 503 CICD_AI_UNAVAILABLE。两者都静默，由调用方在界面上提示。
 */
import { cicdRequest } from './request';
import type {
  ExplainCicdRunFailureResponse,
  GenerateCicdPipelineRequest,
  GenerateCicdPipelineResponse,
} from './typingsInsight';

export async function generateCicdPipeline(
  body: GenerateCicdPipelineRequest,
): Promise<GenerateCicdPipelineResponse> {
  return cicdRequest('/api/v1/cicd/assist:generate-pipeline', {
    method: 'POST',
    data: body,
    silent: true,
  });
}

export async function explainCicdRunFailure(
  id: string,
): Promise<ExplainCicdRunFailureResponse> {
  return cicdRequest(`/api/v1/cicd/run/${id}:explain`, {
    method: 'POST',
    data: {},
    silent: true,
  });
}
