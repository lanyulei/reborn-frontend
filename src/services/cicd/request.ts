/**
 * 持续交付域请求包装（公共内核见 @/services/system/domainRequest）：
 * 查询串里的数组按「重复键」序列化；常见业务错误码提示本地化文案，其余错误沿用后端文案。
 */
import {
  createDomainRequest,
  type DomainRequestOptions,
} from '@/services/system/domainRequest';

/** 持续交付域错误码（后端 cicd.v1.ErrorReason，仅列出前端需要分支处理的） */
export type CicdErrorReason =
  | 'CICD_VERSION_CONFLICT'
  | 'CICD_SECRET_UNAVAILABLE'
  | 'CICD_FORBIDDEN'
  | 'CICD_MAINTENANCE'
  | 'CICD_PROJECT_EXISTS'
  | 'CICD_PROJECT_IN_USE'
  | 'CICD_ENV_EXISTS'
  | 'CICD_ENV_IN_USE'
  | 'CICD_ENV_LOCKED'
  | 'CICD_CREDENTIAL_EXISTS'
  | 'CICD_SCM_EXISTS'
  | 'CICD_SCM_IN_USE'
  | 'CICD_SCM_UNREACHABLE'
  | 'CICD_REGISTRY_EXISTS'
  | 'CICD_REGISTRY_IN_USE'
  | 'CICD_RUNNER_EXISTS'
  | 'CICD_APP_EXISTS'
  | 'CICD_PIPELINE_EXISTS'
  | 'CICD_PIPELINE_INVALID'
  | 'CICD_PIPELINE_DISABLED'
  | 'CICD_INPUTS_INVALID'
  | 'CICD_RUN_FINISHED'
  | 'CICD_RUN_ACTIVE'
  | 'CICD_QUOTA_EXCEEDED'
  | 'CICD_RELEASE_CONFLICT'
  | 'CICD_RELEASE_INVALID'
  | 'CICD_RELEASE_FINISHED'
  | 'CICD_ROLLOUT_STATE'
  | 'CICD_ROLLOUTS_NOT_INSTALLED'
  | 'CICD_GITOPS_FORBIDDEN'
  | 'CICD_APPROVAL_UNAVAILABLE'
  | 'CICD_FEATURE_DISABLED'
  | 'CICD_AI_UNAVAILABLE'
  | 'CICD_DEBUG_UNAVAILABLE'
  | 'CICD_IDENTITY_TAKEN'
  | 'CICD_IDENTITY_VERIFY_REQUIRED'
  | 'CICD_IDENTITY_AUTH_FAILED'
  | 'CICD_IDENTITY_NOT_FOUND';

/** 有固定本地化文案的错误码 → i18n 键 */
const REASON_TEXT_ID: Partial<Record<CicdErrorReason, string>> = {
  CICD_VERSION_CONFLICT: 'pages.cicd.error.conflict',
  CICD_SECRET_UNAVAILABLE: 'pages.cicd.error.secretUnavailable',
  CICD_FORBIDDEN: 'pages.cicd.error.forbidden',
  CICD_MAINTENANCE: 'pages.cicd.error.maintenance',
  CICD_PROJECT_EXISTS: 'pages.cicd.error.projectExists',
  CICD_PROJECT_IN_USE: 'pages.cicd.error.projectInUse',
  CICD_ENV_EXISTS: 'pages.cicd.error.envExists',
  CICD_ENV_IN_USE: 'pages.cicd.error.envInUse',
  CICD_ENV_LOCKED: 'pages.cicd.error.envLocked',
  CICD_CREDENTIAL_EXISTS: 'pages.cicd.error.credentialExists',
  CICD_SCM_EXISTS: 'pages.cicd.error.scmExists',
  CICD_SCM_IN_USE: 'pages.cicd.error.scmInUse',
  CICD_SCM_UNREACHABLE: 'pages.cicd.error.scmUnreachable',
  CICD_REGISTRY_EXISTS: 'pages.cicd.error.registryExists',
  CICD_REGISTRY_IN_USE: 'pages.cicd.error.registryInUse',
  CICD_RUNNER_EXISTS: 'pages.cicd.error.runnerExists',
  CICD_APP_EXISTS: 'pages.cicd.error.appExists',
  CICD_PIPELINE_EXISTS: 'pages.cicd.error.pipelineExists',
  CICD_PIPELINE_INVALID: 'pages.cicd.error.pipelineInvalid',
  CICD_PIPELINE_DISABLED: 'pages.cicd.error.pipelineDisabled',
  CICD_INPUTS_INVALID: 'pages.cicd.error.inputsInvalid',
  CICD_RUN_FINISHED: 'pages.cicd.error.runFinished',
  CICD_RUN_ACTIVE: 'pages.cicd.error.runActive',
  CICD_QUOTA_EXCEEDED: 'pages.cicd.error.quotaExceeded',
  CICD_RELEASE_CONFLICT: 'pages.cicd.error.releaseConflict',
  CICD_RELEASE_INVALID: 'pages.cicd.error.releaseInvalid',
  CICD_RELEASE_FINISHED: 'pages.cicd.error.releaseFinished',
  CICD_ROLLOUT_STATE: 'pages.cicd.error.rolloutState',
  CICD_ROLLOUTS_NOT_INSTALLED: 'pages.cicd.error.rolloutsNotInstalled',
  CICD_GITOPS_FORBIDDEN: 'pages.cicd.error.gitopsForbidden',
  CICD_APPROVAL_UNAVAILABLE: 'pages.cicd.error.approvalUnavailable',
  CICD_FEATURE_DISABLED: 'pages.cicd.error.featureDisabled',
  CICD_AI_UNAVAILABLE: 'pages.cicd.error.aiUnavailable',
  CICD_DEBUG_UNAVAILABLE: 'pages.cicd.error.debugUnavailable',
  CICD_IDENTITY_TAKEN: 'pages.cicd.error.identityTaken',
  CICD_IDENTITY_VERIFY_REQUIRED: 'pages.cicd.error.identityVerifyRequired',
  CICD_IDENTITY_AUTH_FAILED: 'pages.cicd.error.identityAuthFailed',
  CICD_IDENTITY_NOT_FOUND: 'pages.cicd.error.identityNotFound',
};

/** 文案之后附后端 message 的错误码：具体原因只有后端知道（定义哪一行不合法、锁定人与原因等） */
const REASONS_WITH_DETAIL: ReadonlySet<CicdErrorReason> = new Set([
  'CICD_PIPELINE_INVALID',
  'CICD_INPUTS_INVALID',
  'CICD_RELEASE_INVALID',
  'CICD_ROLLOUT_STATE',
  'CICD_ENV_LOCKED',
  'CICD_SCM_UNREACHABLE',
  'CICD_MAINTENANCE',
  'CICD_APPROVAL_UNAVAILABLE',
  'CICD_FORBIDDEN',
  'CICD_AI_UNAVAILABLE',
  'CICD_DEBUG_UNAVAILABLE',
]);

const domain = createDomainRequest({
  reasonPrefix: 'pages.cicd.error',
  reasonsWithDetail: Object.fromEntries(
    Object.keys(REASON_TEXT_ID).map((reason) => [
      reason,
      REASONS_WITH_DETAIL.has(reason as CicdErrorReason),
    ]),
  ),
  textIds: REASON_TEXT_ID,
});

export {
  getErrorReason,
  getErrorStatus,
} from '@/services/system/domainRequest';

/** 错误 → 展示文案 */
export const getCicdErrorMessage = domain.getErrorMessage;

export type CicdRequestOptions = DomainRequestOptions;

export const cicdRequest = domain.request;
