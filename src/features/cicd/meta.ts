/**
 * 持续交付域的枚举元数据与表单上限：只保存结构与 i18n 键（文案在 locales/<lang>/cicd.ts）。
 */
import type {
  AppKind,
  CredentialKind,
  DeliveryResult,
  DeployMethod,
  EnvClass,
  ExecutorKind,
  FailureClass,
  JobStatus,
  PipelineSource,
  RegistryKind,
  ReleaseKind,
  ReleaseStatus,
  RunStatus,
  ScmKind,
  ScopeLevel,
  StepStatus,
  TriggerKind,
  WebhookState,
} from '@/services/cicd/typings';
import type { TrainStatus } from '@/services/cicd/typingsTrain';
import type { EnumMeta } from '@/utils/i18n';

/** 表单上限（与后端 proto 校验一致） */
export const CICD_LIMITS = {
  nameMax: 64,
  descMax: 255,
  keywordMax: 64,
  yamlMax: 262_144,
  variablesMax: 100,
  tagsMax: 10,
  labelsMax: 20,
  targetsMax: 10,
} as const;

/** 标识 / 名称格式 */
export const PROJECT_CODE_REGEX = /^[a-z][a-z0-9-]{1,31}$/;
export const ENV_NAME_REGEX = /^[a-z][a-z0-9-]{0,31}$/;
export const APP_NAME_REGEX = /^[a-z][a-z0-9-]{0,63}$/;
export const VAR_NAME_REGEX = /^[A-Za-z_][A-Za-z0-9_]{0,63}$/;
export const ZONE_REGEX = /^([A-Za-z0-9][A-Za-z0-9._-]{0,63})?$/;

export const ENV_CLASS_META: Record<
  EnvClass,
  { textId: string; color: string }
> = {
  dev: { textId: 'enum.cicd.envClass.dev', color: 'blue' },
  test: { textId: 'enum.cicd.envClass.test', color: 'cyan' },
  staging: { textId: 'enum.cicd.envClass.staging', color: 'gold' },
  prod: { textId: 'enum.cicd.envClass.prod', color: 'red' },
};
export const ENV_CLASS_ORDER: readonly EnvClass[] = [
  'dev',
  'test',
  'staging',
  'prod',
];

export const SCOPE_LEVEL_META: EnumMeta<ScopeLevel> = {
  1: { textId: 'enum.cicd.level.1' },
  2: { textId: 'enum.cicd.level.2' },
  3: { textId: 'enum.cicd.level.3' },
  4: { textId: 'enum.cicd.level.4' },
};
export const SCOPE_LEVEL_ORDER: readonly ScopeLevel[] = [1, 2, 3, 4];

export const APP_KIND_META: EnumMeta<AppKind> = {
  1: { textId: 'enum.cicd.appKind.1' },
  2: { textId: 'enum.cicd.appKind.2' },
  3: { textId: 'enum.cicd.appKind.3' },
  4: { textId: 'enum.cicd.appKind.4' },
};
export const APP_KIND_ORDER: readonly AppKind[] = [1, 2, 3, 4];

export const SCM_KIND_META: EnumMeta<ScmKind> = {
  1: { textId: 'enum.cicd.scmKind.1' },
  2: { textId: 'enum.cicd.scmKind.2' },
  3: { textId: 'enum.cicd.scmKind.3' },
  4: { textId: 'enum.cicd.scmKind.4' },
};
export const SCM_KIND_ORDER: readonly ScmKind[] = [1, 2, 3, 4];

export const REGISTRY_KIND_META: EnumMeta<RegistryKind> = {
  1: { textId: 'enum.cicd.registryKind.1' },
  2: { textId: 'enum.cicd.registryKind.2' },
};
export const REGISTRY_KIND_ORDER: readonly RegistryKind[] = [1, 2];

export const CREDENTIAL_KIND_META: EnumMeta<CredentialKind> = {
  1: { textId: 'enum.cicd.credentialKind.1' },
  2: { textId: 'enum.cicd.credentialKind.2' },
};
export const CREDENTIAL_KIND_ORDER: readonly CredentialKind[] = [1, 2];

export const EXECUTOR_META: EnumMeta<ExecutorKind> = {
  1: { textId: 'enum.cicd.executor.1' },
  2: { textId: 'enum.cicd.executor.2' },
};

export const PIPELINE_SOURCE_META: EnumMeta<PipelineSource> = {
  1: { textId: 'enum.cicd.pipelineSource.1' },
  2: { textId: 'enum.cicd.pipelineSource.2' },
};
export const PIPELINE_SOURCE_ORDER: readonly PipelineSource[] = [1, 2];

export const DEPLOY_METHOD_META: EnumMeta<DeployMethod> = {
  1: { textId: 'enum.cicd.deployMethod.1' },
  2: { textId: 'enum.cicd.deployMethod.2' },
  3: { textId: 'enum.cicd.deployMethod.3' },
  4: { textId: 'enum.cicd.deployMethod.4' },
  5: { textId: 'enum.cicd.deployMethod.5' },
  6: { textId: 'enum.cicd.deployMethod.6' },
};
export const DEPLOY_METHOD_ORDER: readonly DeployMethod[] = [1, 2, 3, 4, 5, 6];

export const TRIGGER_META: Record<
  TriggerKind,
  { textId: string; color: string }
> = {
  1: { textId: 'enum.cicd.trigger.1', color: 'default' },
  2: { textId: 'enum.cicd.trigger.2', color: 'blue' },
  3: { textId: 'enum.cicd.trigger.3', color: 'purple' },
  4: { textId: 'enum.cicd.trigger.4', color: 'geekblue' },
  5: { textId: 'enum.cicd.trigger.5', color: 'cyan' },
  6: { textId: 'enum.cicd.trigger.6', color: 'orange' },
  7: { textId: 'enum.cicd.trigger.7', color: 'lime' },
  8: { textId: 'enum.cicd.trigger.8', color: 'magenta' },
};
export const TRIGGER_ORDER: readonly TriggerKind[] = [1, 2, 3, 4, 5, 6, 7, 8];

export const RUN_STATUS_META: Record<
  RunStatus,
  { textId: string; color: string; status: EnumMeta[PropertyKey]['status'] }
> = {
  1: { textId: 'enum.cicd.runStatus.1', color: 'default', status: 'Default' },
  2: { textId: 'enum.cicd.runStatus.2', color: 'default', status: 'Default' },
  3: {
    textId: 'enum.cicd.runStatus.3',
    color: 'processing',
    status: 'Processing',
  },
  4: { textId: 'enum.cicd.runStatus.4', color: 'success', status: 'Success' },
  5: { textId: 'enum.cicd.runStatus.5', color: 'error', status: 'Error' },
  6: { textId: 'enum.cicd.runStatus.6', color: 'default', status: 'Default' },
  7: { textId: 'enum.cicd.runStatus.7', color: 'warning', status: 'Warning' },
};
export const RUN_STATUS_ORDER: readonly RunStatus[] = [1, 2, 3, 4, 5, 6, 7];

export const JOB_STATUS_META: Record<
  JobStatus,
  { textId: string; color: string }
> = {
  1: { textId: 'enum.cicd.jobStatus.1', color: 'default' },
  2: { textId: 'enum.cicd.jobStatus.2', color: 'default' },
  3: { textId: 'enum.cicd.jobStatus.3', color: 'processing' },
  4: { textId: 'enum.cicd.jobStatus.4', color: 'gold' },
  5: { textId: 'enum.cicd.jobStatus.5', color: 'success' },
  6: { textId: 'enum.cicd.jobStatus.6', color: 'error' },
  7: { textId: 'enum.cicd.jobStatus.7', color: 'default' },
  8: { textId: 'enum.cicd.jobStatus.8', color: 'default' },
  9: { textId: 'enum.cicd.jobStatus.9', color: 'warning' },
};

export const STEP_STATUS_META: EnumMeta<StepStatus> = {
  0: { textId: 'enum.cicd.stepStatus.0' },
  1: { textId: 'enum.cicd.stepStatus.1' },
  2: { textId: 'enum.cicd.stepStatus.2' },
  3: { textId: 'enum.cicd.stepStatus.3' },
  4: { textId: 'enum.cicd.stepStatus.4' },
  5: { textId: 'enum.cicd.stepStatus.5' },
};

export const FAILURE_CLASS_META: Record<
  Exclude<FailureClass, ''>,
  { textId: string; color: string }
> = {
  user: { textId: 'enum.cicd.failureClass.user', color: 'orange' },
  config: { textId: 'enum.cicd.failureClass.config', color: 'gold' },
  policy: { textId: 'enum.cicd.failureClass.policy', color: 'purple' },
  infra: { textId: 'enum.cicd.failureClass.infra', color: 'red' },
};

export const RELEASE_KIND_META: EnumMeta<ReleaseKind> = {
  1: { textId: 'enum.cicd.releaseKind.1' },
  2: { textId: 'enum.cicd.releaseKind.2' },
  3: { textId: 'enum.cicd.releaseKind.3' },
};

export const RELEASE_STATUS_META: Record<
  ReleaseStatus,
  { textId: string; color: string; status: EnumMeta[PropertyKey]['status'] }
> = {
  1: {
    textId: 'enum.cicd.releaseStatus.1',
    color: 'warning',
    status: 'Warning',
  },
  2: {
    textId: 'enum.cicd.releaseStatus.2',
    color: 'default',
    status: 'Default',
  },
  3: {
    textId: 'enum.cicd.releaseStatus.3',
    color: 'processing',
    status: 'Processing',
  },
  4: {
    textId: 'enum.cicd.releaseStatus.4',
    color: 'success',
    status: 'Success',
  },
  5: { textId: 'enum.cicd.releaseStatus.5', color: 'error', status: 'Error' },
  6: { textId: 'enum.cicd.releaseStatus.6', color: 'error', status: 'Error' },
  7: {
    textId: 'enum.cicd.releaseStatus.7',
    color: 'default',
    status: 'Default',
  },
};
export const RELEASE_STATUS_ORDER: readonly ReleaseStatus[] = [
  1, 2, 3, 4, 5, 6, 7,
];

export const DELIVERY_RESULT_META: Record<
  DeliveryResult,
  { textId: string; color: string }
> = {
  1: { textId: 'enum.cicd.deliveryResult.1', color: 'success' },
  2: { textId: 'enum.cicd.deliveryResult.2', color: 'default' },
  3: { textId: 'enum.cicd.deliveryResult.3', color: 'error' },
};
export const DELIVERY_RESULT_ORDER: readonly DeliveryResult[] = [1, 2, 3];

export const WEBHOOK_STATE_META: Record<
  WebhookState,
  { textId: string; color: string }
> = {
  pending: { textId: 'enum.cicd.webhookState.pending', color: 'default' },
  ok: { textId: 'enum.cicd.webhookState.ok', color: 'success' },
  manual: { textId: 'enum.cicd.webhookState.manual', color: 'warning' },
  failed: { textId: 'enum.cicd.webhookState.failed', color: 'error' },
};

/** 运行是否未结束 */
export const isActiveRun = (status?: RunStatus): boolean =>
  status === 1 || status === 2 || status === 3;
/** 作业是否未结束 */
export const isActiveJob = (status?: JobStatus): boolean =>
  status !== undefined && status < 5;
/** 发布是否未结束 */
export const isActiveRelease = (status?: ReleaseStatus): boolean =>
  status === 1 || status === 2 || status === 3;

/** 发布单状态：1 草稿 2 待审批 3 执行中 4 批间暂停 5 成功 6 失败 7 已取消 8 审批未通过 */
export const TRAIN_STATUS_META: Record<
  TrainStatus,
  { textId: string; color: string; status: EnumMeta[PropertyKey]['status'] }
> = {
  1: { textId: 'enum.cicd.trainStatus.1', color: 'default', status: 'Default' },
  2: { textId: 'enum.cicd.trainStatus.2', color: 'gold', status: 'Warning' },
  3: {
    textId: 'enum.cicd.trainStatus.3',
    color: 'processing',
    status: 'Processing',
  },
  4: { textId: 'enum.cicd.trainStatus.4', color: 'warning', status: 'Warning' },
  5: { textId: 'enum.cicd.trainStatus.5', color: 'success', status: 'Success' },
  6: { textId: 'enum.cicd.trainStatus.6', color: 'error', status: 'Error' },
  7: { textId: 'enum.cicd.trainStatus.7', color: 'default', status: 'Default' },
  8: { textId: 'enum.cicd.trainStatus.8', color: 'error', status: 'Error' },
};
export const TRAIN_STATUS_ORDER: readonly TrainStatus[] = [
  1, 2, 3, 4, 5, 6, 7, 8,
];
/** 发布单是否未结束（草稿不算进行中） */
export const isActiveTrain = (status?: TrainStatus): boolean =>
  status === 2 || status === 3 || status === 4;

/** 工作负载类型选项 */
export const WORKLOAD_KINDS = [
  'Deployment',
  'StatefulSet',
  'DaemonSet',
  'CronJob',
  'Rollout',
] as const;
