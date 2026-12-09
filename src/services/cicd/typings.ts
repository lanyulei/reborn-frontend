/**
 * 持续交付域接口类型（与 backend/core/api/cicd/v1/*.proto 对齐；protojson 省略零值，可选字段按 ? 标注）。
 */
import type { CicdDrift, CicdProbeStatus } from './typingsInsight';
import type {
  CicdGitOpsCommit,
  CicdGitOpsFilePreview,
  CicdRollout,
  CicdRolloutTarget,
  DeployStrategy,
  GitOpsDeploy,
} from './typingsRollout';

// ---------------------------------------------------------------------------
// 枚举（取值与后端 kit/cicdcontract 一致）
// ---------------------------------------------------------------------------

/** 环境类别 */
export type EnvClass = 'dev' | 'test' | 'staging' | 'prod';
/** 数据范围档位：1 查看 2 开发 3 发布 4 项目管理 */
export type ScopeLevel = 1 | 2 | 3 | 4;
/** 应用类型：1 容器服务 2 静态站点 3 主机应用 4 纯制品 */
export type AppKind = 1 | 2 | 3 | 4;
/** 代码源类型：1 GitLab 2 GitHub 3 Gitea 4 Gitee */
export type ScmKind = 1 | 2 | 3 | 4;
/** 镜像仓库类型：1 通用 Registry v2 2 Harbor */
export type RegistryKind = 1 | 2;
/** 凭据类型：1 单个密文 2 用户名 + 口令 */
export type CredentialKind = 1 | 2;
/** 执行器：1 docker 2 kubernetes */
export type ExecutorKind = 1 | 2;
/** 流水线定义来源：1 平台编辑 2 仓库文件 */
export type PipelineSource = 1 | 2;
/** 部署方式：1 更新镜像 2 清单目录 3 Helm 4 表单生成清单 5 主机（作业模板） 6 GitOps（提交到配置仓库） */
export type DeployMethod = 1 | 2 | 3 | 4 | 5 | 6;
/** 触发来源：1 手动 2 推送 3 标签 4 合并请求 5 定时 6 API 7 上游 8 发布 */
export type TriggerKind = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
/** 运行状态：1 待处理 2 排队 3 执行中 4 成功 5 失败 6 已取消 7 结果未知 */
export type RunStatus = 1 | 2 | 3 | 4 | 5 | 6 | 7;
/** 作业状态：1 等待前置 2 排队 3 执行中 4 等待外部 5 成功 6 失败 7 已取消 8 跳过 9 结果未知 */
export type JobStatus = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
/** 作业类型：1 执行节点 2 平台动作 */
export type JobKind = 1 | 2;
/** 步骤状态：0 未开始 1 执行中 2 成功 3 失败 4 跳过 5 已取消 */
export type StepStatus = 0 | 1 | 2 | 3 | 4 | 5;
/** 失败分类 */
export type FailureClass = 'user' | 'config' | 'policy' | 'infra' | '';
/** 发布类型：1 发布 2 回滚 3 只应用配置 */
export type ReleaseKind = 1 | 2 | 3;
/** 发布状态：1 待审批 2 排队 3 执行中 4 成功 5 失败 6 审批未通过 7 已取消 */
export type ReleaseStatus = 1 | 2 | 3 | 4 | 5 | 6 | 7;
/** webhook 投递结果：1 已触发 2 已跳过 3 失败 */
export type DeliveryResult = 1 | 2 | 3;
/** webhook 状态 */
export type WebhookState = 'pending' | 'ok' | 'manual' | 'failed';

// ---------------------------------------------------------------------------
// 项目 / 环境 / 数据范围
// ---------------------------------------------------------------------------

export interface CicdProjectSpec {
  name: string;
  code: string;
  description?: string;
  maxConcurrent?: number;
  retentionDays?: number;
  /** 构建缓存配额（MiB）；0 = 关闭缓存 */
  cacheQuotaMib?: number;
  /** 合并请求触发的运行保留天数；0 = 缺省 30 */
  retentionDaysMr?: number;
}

export interface CicdProject {
  id: string;
  spec: CicdProjectSpec;
  level?: ScopeLevel;
  appCount?: number;
  pipelineCount?: number;
  version: number;
  createTime?: string;
  updateTime?: string;
  updateUserId?: string;
  updateUserName?: string;
}

export interface CicdProjectOption {
  id: string;
  name: string;
  code: string;
  level?: ScopeLevel;
}

export interface DeployTarget {
  /** 目标类型：k8s 集群 / host 主机（作业模板） */
  kind: 'k8s' | 'host';
  /** kind=k8s 必填 */
  clusterId?: string;
  namespace?: string;
  clusterName?: string;
  /** kind=host 必填：job 域作业模板 ID */
  jobTemplateId?: string;
  /** kind=host：模板参数映射（值可含 ${IMAGE} ${VERSION} ${APP} ${ENV} ${PROJECT} ${ARTIFACT} ${ARTIFACT_SHA256}） */
  params?: Record<string, string>;
}

export interface CicdEnvironmentSpec {
  name: string;
  class: EnvClass;
  position?: number;
  approvalRequired?: boolean;
  approvalTemplateId?: string;
  targets: DeployTarget[];
  variables?: Record<string, string>;
  /** 多目标分批：每批目标数，0-10；0 = 全部一批 */
  batchSize?: number;
  /** 批间暂停：每批完成后等待人工确认（ResumeCicdRelease）再继续 */
  batchPause?: boolean;
  /** 发布后自动回滚：0 关闭 1 发布失败时 2 发布失败或观察窗内有严重告警时 */
  autoRollback?: 0 | 1 | 2;
  /** 告警观察窗（秒），60-7200；0 = 缺省 600。只在 autoRollback = 2 时生效 */
  autoRollbackWindowS?: number;
}

export interface CicdEnvironment {
  id: string;
  projectId: string;
  spec: CicdEnvironmentSpec;
  approvalTemplateName?: string;
  locked?: boolean;
  lockUserId?: string;
  lockUserName?: string;
  lockReason?: string;
  lockTime?: string;
  version: number;
  createTime?: string;
  updateTime?: string;
}

export interface CicdRoleScopeItem {
  projectId: string;
  projectName?: string;
  level: ScopeLevel;
}

// ---------------------------------------------------------------------------
// 集成：凭据 / 代码源 / 镜像仓库 / 执行节点
// ---------------------------------------------------------------------------

export interface CicdCredentialSpec {
  projectId?: string;
  name: string;
  kind: CredentialKind;
  username?: string;
  secret?: string;
  protected?: boolean;
  description?: string;
}

export interface CicdCredential {
  id: string;
  spec: CicdCredentialSpec;
  projectName?: string;
  version: number;
  createTime?: string;
  updateTime?: string;
  updateUserId?: string;
  updateUserName?: string;
}

export interface CicdScmSourceSpec {
  name: string;
  kind: ScmKind;
  baseUrl: string;
  token?: string;
  webhookSecret?: string;
  caCert?: string;
  enabled?: boolean;
  description?: string;
  /** 账号绑定验证用的 OAuth 应用 ID；留空 = 用户只能手填登录名（标为未验证） */
  oauthClientId?: string;
  /** OAuth 应用密钥，只写不读；编辑时不传 = 保留原值 */
  oauthClientSecret?: string;
}

export interface CicdScmSource {
  id: string;
  spec: CicdScmSourceSpec;
  hasToken?: boolean;
  hasOauthSecret?: boolean;
  /** 在代码平台登记 OAuth 应用时填的回调地址；站点地址未配置时为空 */
  identityCallbackUrl?: string;
  webhookUrl?: string;
  appCount?: number;
  version: number;
  createTime?: string;
  updateTime?: string;
  updateUserId?: string;
  updateUserName?: string;
}

export interface CicdRepo {
  path: string;
  name?: string;
  url?: string;
  defaultBranch?: string;
  description?: string;
}

export interface CicdRegistrySpec {
  name: string;
  kind: RegistryKind;
  server: string;
  prefix?: string;
  username?: string;
  secret?: string;
  insecure?: boolean;
  enabled?: boolean;
  description?: string;
}

export interface CicdRegistry {
  id: string;
  spec: CicdRegistrySpec;
  hasSecret?: boolean;
  appCount?: number;
  version: number;
  createTime?: string;
  updateTime?: string;
  updateUserId?: string;
  updateUserName?: string;
}

export interface CicdRunnerSpec {
  name: string;
  zone?: string;
  labels?: string[];
  projectId?: string;
  enabled?: boolean;
  maintenance?: boolean;
  description?: string;
}

export interface CicdRunner {
  id: string;
  spec: CicdRunnerSpec;
  projectName?: string;
  executor?: ExecutorKind;
  online?: boolean;
  lastSeen?: string;
  agentVersion?: string;
  hostname?: string;
  capacity?: number;
  running?: number;
  version: number;
  createTime?: string;
  updateTime?: string;
}

// ---------------------------------------------------------------------------
// 应用 / 环境绑定 / 版本
// ---------------------------------------------------------------------------

export interface CicdApplicationSpec {
  projectId: string;
  name: string;
  kind: AppKind;
  scmSourceId: string;
  repo: string;
  defaultBranch: string;
  subdir?: string;
  ownerId?: string;
  registryId?: string;
  imageRepo?: string;
  cmdbCiId?: string;
  variables?: Record<string, string>;
  enabled?: boolean;
  description?: string;
}

export interface CicdRunBrief {
  id: string;
  number?: string;
  status?: RunStatus;
  branch?: string;
  sha?: string;
  createTime?: string;
  finishTime?: string;
}

export interface CicdApplication {
  id: string;
  spec: CicdApplicationSpec;
  projectName?: string;
  projectCode?: string;
  scmSourceName?: string;
  repoUrl?: string;
  ownerName?: string;
  registryName?: string;
  webhookState?: WebhookState;
  mainPipelineId?: string;
  lastRun?: CicdRunBrief;
  version: number;
  createTime?: string;
  updateTime?: string;
}

export interface WorkloadRef {
  kind: 'Deployment' | 'StatefulSet' | 'DaemonSet' | 'CronJob' | 'Rollout';
  name?: string;
  container?: string;
}

export interface HelmDeploy {
  chartPath?: string;
  repoId?: string;
  chart?: string;
  chartVersion?: string;
  releaseName?: string;
  values?: string;
  imageKey?: string;
}

/** 部署方式 4：表单生成 Deployment + Service 标准清单 */
export interface FormDeploy {
  replicas?: number;
  port?: number;
  /** 容器端口；0 = 同 port */
  targetPort?: number;
  env?: Record<string, string>;
  cpu?: string;
  memory?: string;
  /** 就绪 / 存活探针 HTTP 路径；空 = 不加探针 */
  healthPath?: string;
  serviceType?: '' | 'ClusterIP' | 'NodePort';
  /** 渐进式发布策略：kind 非空时生成 Argo Rollouts 的 Rollout 而不是 Deployment */
  strategy?: DeployStrategy;
}

export interface DeployConfig {
  workload?: WorkloadRef;
  manifestPath?: string;
  helm?: HelmDeploy;
  form?: FormDeploy;
  /** 部署方式 6；waitSync 时另用 workload 指明要观察的工作负载 */
  gitops?: GitOpsDeploy;
}

export interface CicdAppEnvSpec {
  method: DeployMethod;
  config?: DeployConfig;
  variables?: Record<string, string>;
}

export interface CicdReleaseBrief {
  id: string;
  status?: ReleaseStatus;
  kind?: ReleaseKind;
  versionId?: string;
  versionName?: string;
  image?: string;
  actorId?: string;
  actorName?: string;
  createTime?: string;
  finishTime?: string;
}

export interface DeployTargetBrief {
  clusterId: string;
  clusterName?: string;
  namespace?: string;
}

export interface CicdAppEnv {
  envId: string;
  envName: string;
  envClass: EnvClass;
  position?: number;
  bound?: boolean;
  spec?: CicdAppEnvSpec;
  pendingConfig?: boolean;
  current?: CicdReleaseBrief;
  active?: CicdReleaseBrief;
  locked?: boolean;
  lockUserName?: string;
  lockReason?: string;
  approvalRequired?: boolean;
  targets?: DeployTargetBrief[];
  /** 最近一次漂移检测结果（后台每 10 分钟扫一轮） */
  drift?: CicdDrift;
}

export interface CicdVersion {
  id: string;
  appId: string;
  name: string;
  kind?: 1 | 2;
  image?: string;
  digest?: string;
  commitSha?: string;
  ref?: string;
  runId?: string;
  runNumber?: string;
  envs?: string[];
  testsTotal?: number;
  testsFailed?: number;
  coveragePercent?: number;
  vulnsCritical?: number;
  vulnsHigh?: number;
  /** 镜像已签名（签名的摘要与版本摘要一致）；signKeyFingerprint 签名公钥指纹（sha256 十六进制） */
  signed?: boolean;
  signKeyFingerprint?: string;
  /** 已生成 SBOM；sbomComponents 组件数 */
  hasSbom?: boolean;
  sbomComponents?: number;
  createTime?: string;
}

export interface AppEnvBinding {
  envId: string;
  spec: CicdAppEnvSpec;
}

export interface CreateApplicationBody {
  spec: CicdApplicationSpec;
  template?: string;
  templateParams?: Record<string, string>;
  pipelineYaml?: string;
  repoPipelinePath?: string;
  envs?: AppEnvBinding[];
  runNow?: boolean;
}

export interface CicdDetection {
  language?: string;
  hasDockerfile?: boolean;
  template?: string;
  pipelinePath?: string;
  defaultBranch?: string;
  files?: string[];
}

// ---------------------------------------------------------------------------
// 流水线 / 模板
// ---------------------------------------------------------------------------

export interface CicdPipelineSpec {
  projectId: string;
  appId?: string;
  name: string;
  source: PipelineSource;
  yaml?: string;
  repoPath?: string;
  variables?: Record<string, string>;
  groupName?: string;
  tags?: string[];
  ownerId?: string;
  enabled?: boolean;
  isMain?: boolean;
  description?: string;
  /** 公开状态徽章（SVG） */
  badge?: boolean;
  /** 定义来自的模板引用 <key>@<version>（内置为 <key>@0）；空 = 手写 */
  templateRef?: string;
  /** 渲染模板时用的参数（升级模板版本时沿用） */
  templateParams?: Record<string, string>;
}

/** 编译后的步骤规格（kit/cicdcontract.StepSpec 的 JSON） */
export interface StepSpecJson {
  name?: string;
  run?: string;
  shell?: string;
  uses?: string;
  image?: string;
  with?: Record<string, string>;
  env?: Record<string, string>;
  if?: string;
  working_dir?: string;
  timeout_s?: number;
  continue_on_error?: boolean;
}

/** 编译后的作业规格（kit/cicdcontract.JobSpec 的 JSON，只列前端用到的字段） */
export interface JobSpecJson {
  name: string;
  stage?: string;
  needs?: string[];
  kind?: JobKind;
  if?: string;
  run_on?: string;
  runs_on?: { zone?: string; labels?: string[] };
  image?: string;
  resources?: { cpu_millis?: number; memory_mib?: number };
  services?: {
    name: string;
    image: string;
    env?: Record<string, string>;
    command?: string[];
  }[];
  steps?: StepSpecJson[];
  env?: Record<string, string>;
  timeout_s?: number;
  uses?: string;
  with?: Record<string, string>;
  /** 矩阵作业（strategy.matrix）展开出的作业：原作业名、本条组合的取值、fail_fast */
  matrix_of?: string;
  matrix?: Record<string, string>;
  matrix_fail_fast?: boolean;
}

export interface ManualInputJson {
  code: string;
  name?: string;
  type?: string;
  required?: boolean;
  default?: string;
  options?: string[];
  description?: string;
}

/** 编译后的触发规则（kit/cicdcontract.Triggers 的 JSON） */
export interface TriggersJson {
  push?: { branches?: string[]; paths?: string[]; ignore_paths?: string[] };
  tag?: { tags?: string[] };
  merge_request?: { branches?: string[]; targets?: string[]; draft?: boolean };
  schedule?: { cron: string; tz?: string; branch?: string }[];
  manual?: { inputs?: ManualInputJson[] };
}

/** 编译后的流水线规格（kit/cicdcontract.Spec 的 JSON） */
export interface PipelineSpecJson {
  version?: number;
  name?: string;
  on?: TriggersJson;
  concurrency?: { group?: string; cancel_in_progress?: boolean };
  variables?: Record<string, string>;
  timeout_s?: number;
  jobs?: JobSpecJson[];
}

export interface CicdPipeline {
  id: string;
  spec: CicdPipelineSpec;
  projectName?: string;
  appName?: string;
  ownerName?: string;
  specJson?: PipelineSpecJson;
  lintError?: string;
  recent?: CicdRunBrief[];
  favorite?: boolean;
  hasToken?: boolean;
  isRelease?: boolean;
  nextTime?: string;
  /** 启用徽章后的公开 SVG 地址 */
  badgeUrl?: string;
  version: number;
  createTime?: string;
  updateTime?: string;
  /** 模板有更新的 released 版本，可升级 */
  templateUpgradeAvailable?: boolean;
}

/** 定义版本（每次保存 YAML 记一条） */
export interface CicdPipelineRevision {
  id: string;
  version: number;
  yaml?: string;
  actorId?: string;
  actorName?: string;
  createTime?: string;
}

export interface CicdPipelineStats {
  total?: string;
  succeeded?: string;
  failed?: string;
  p50Seconds?: string;
  p95Seconds?: string;
  avgQueueSeconds?: string;
}

export interface LintIssue {
  line?: number;
  message: string;
}

export interface CicdTemplateParam {
  code: string;
  name: string;
  type: 'string' | 'text' | 'int' | 'bool' | 'enum';
  required?: boolean;
  default?: string;
  options?: string[];
  description?: string;
}

export interface CicdTemplate {
  key: string;
  name: string;
  description?: string;
  languages?: string[];
  params?: CicdTemplateParam[];
  release?: boolean;
  /** 版本号（0 = 内置） */
  version?: number;
  /** 渲染 / 保存时用的引用 <key>@<version> */
  ref?: string;
  /** released / canary；内置为 builtin */
  status?: 'builtin' | 'released' | 'canary' | string;
}

// ---------------------------------------------------------------------------
// 运行 / 作业 / 日志
// ---------------------------------------------------------------------------

export interface CicdRunEvent {
  ref?: string;
  branch?: string;
  tag?: string;
  sha?: string;
  message?: string;
  author?: string;
  authorUserId?: string;
  authorUserName?: string;
  url?: string;
  mrIid?: string;
  mrTitle?: string;
  mrSource?: string;
  mrTarget?: string;
}

export interface CicdStepState {
  no: number;
  name?: string;
  status?: StepStatus;
  exitCode?: number;
  startTime?: string;
  finishTime?: string;
}

export interface CicdJob {
  id: string;
  name: string;
  stage?: string;
  position?: number;
  kind?: JobKind;
  needs?: string[];
  status?: JobStatus;
  failureClass?: FailureClass;
  error?: string;
  attempt?: number;
  runnerId?: string;
  runnerName?: string;
  steps?: CicdStepState[];
  outputs?: Record<string, string>;
  externalRef?: string;
  uses?: string;
  logSeq?: string;
  logTruncated?: boolean;
  createTime?: string;
  startTime?: string;
  finishTime?: string;
  /** 工作区保留到期时间（RFC3339）；仅失败作业且执行节点保留了工作区时有值，期间可开调试终端 */
  debugUntil?: string;
  /** 矩阵作业展开出的作业：原作业名；普通作业为空 */
  matrixOf?: string;
  /** 本条组合的取值（键 → 值） */
  matrix?: Record<string, string>;
}

/** 调试会话状态：1 待接入 / 2 节点已接入 / 3 进行中 / 4 已结束 */
export type DebugSessionStatus = 1 | 2 | 3 | 4;

export interface CicdDebugSession {
  id: string;
  jobId: string;
  jobName?: string;
  userId?: string;
  username?: string;
  clientIp?: string;
  status?: DebugSessionStatus;
  engineAddr?: string;
  createTime?: string;
  startTime?: string;
  endTime?: string;
  endReason?: string;
  /** int64 字符串（protojson） */
  bytesIn?: string | number;
  bytesOut?: string | number;
  recorded?: boolean;
  recordTruncated?: boolean;
}

export interface CicdRun {
  id: string;
  projectId: string;
  projectName?: string;
  pipelineId: string;
  pipelineName?: string;
  appId?: string;
  appName?: string;
  number?: string;
  trigger?: TriggerKind;
  triggerRef?: string;
  actorId?: string;
  actorName?: string;
  event?: CicdRunEvent;
  inputs?: Record<string, unknown>;
  status?: RunStatus;
  failureClass?: FailureClass;
  error?: string;
  cancelRequested?: boolean;
  releaseId?: string;
  versionId?: string;
  versionName?: string;
  jobTotal?: number;
  jobDone?: number;
  createTime?: string;
  startTime?: string;
  finishTime?: string;
}

export interface CicdLogChunk {
  seq?: string;
  step?: number;
  content?: string;
}

export interface CicdJobLogPage {
  chunks?: CicdLogChunk[];
  lastSeq?: string;
  more?: boolean;
  status?: JobStatus;
  truncated?: boolean;
  archived?: boolean;
}

export interface CicdWebhookDelivery {
  id: string;
  sourceId: string;
  sourceName?: string;
  deliveryId?: string;
  event?: string;
  repo?: string;
  ref?: string;
  result?: DeliveryResult;
  reason?: string;
  runIds?: string[];
  createTime?: string;
}

// ---------------------------------------------------------------------------
// 发布
// ---------------------------------------------------------------------------

export interface CicdRelease {
  id: string;
  projectId: string;
  appId: string;
  appName?: string;
  envId: string;
  envName?: string;
  envClass?: EnvClass;
  versionId?: string;
  versionName?: string;
  image?: string;
  kind?: ReleaseKind;
  trigger?: TriggerKind;
  actorId?: string;
  actorName?: string;
  status?: ReleaseStatus;
  error?: string;
  ticketId?: string;
  ticketNumber?: string;
  changeIds?: string[];
  runId?: string;
  previousReleaseId?: string;
  previousVersionName?: string;
  createTime?: string;
  startTime?: string;
  finishTime?: string;
  /** 所属发布单及批号（发布单内的发布不单独审批）；非发布单发布为空 / 0 */
  trainId?: string;
  batch?: number;
  /** 分批发布的部署作业正在等待人工确认继续（ResumeCicdRelease） */
  batchWaiting?: boolean;
  /** 本次发布是对哪次发布的自动回滚 / 本次发布被哪次自动回滚发布回滚 */
  autoRollbackOf?: string;
  rolledBackBy?: string;
  /** 发布成功后的告警观察窗截止时刻；到期或已处理后为空 */
  watchUntil?: string;
  /** 自动回滚的处理说明（已发起 / 为什么没有回滚） */
  autoRollbackNote?: string;
  /** 渐进式发布的进度；列表里只有 phase */
  rollout?: CicdRollout;
  /** 部署方式 6：本次发布在配置仓库产生的提交 */
  gitopsCommits?: CicdGitOpsCommit[];
}

export interface CicdReleaseTargetPreview {
  clusterId?: string;
  clusterName?: string;
  namespace?: string;
  workload?: string;
  currentImage?: string;
  image?: string;
  beforeYaml?: string;
  afterYaml?: string;
  approvalRequired?: boolean;
  error?: string;
  /** 工作负载是 Rollout 时的策略、步骤与当前进度 */
  rollout?: CicdRolloutTarget;
}

export interface CicdReleasePreview {
  version?: CicdVersion;
  targets?: CicdReleaseTargetPreview[];
  approvalRequired?: boolean;
  approvalTemplateName?: string;
  promotionOk?: boolean;
  promotionHint?: string;
  canSkipPromotion?: boolean;
  locked?: boolean;
  lockHint?: string;
  configChanged?: boolean;
  /** 部署方式 6：每个不同的配置文件一项 */
  gitopsFiles?: CicdGitOpsFilePreview[];
}

export interface ReleaseRequestBody {
  appId: string;
  envId: string;
  versionId?: string;
  kind: ReleaseKind;
  releaseId?: string;
  skipPromotion?: boolean;
  requestId?: string;
}

// ---------------------------------------------------------------------------
// 统计 / 总览 / 工作台 / 账号映射
// ---------------------------------------------------------------------------

export interface CicdTrendPoint {
  day: string;
  total?: string;
  succeeded?: string;
  failed?: string;
  avgSeconds?: string;
}

export interface CicdNamedCount {
  key: string;
  name?: string;
  count?: string;
}

export interface CicdStats {
  total?: string;
  succeeded?: string;
  failed?: string;
  cancelled?: string;
  p50Seconds?: string;
  p95Seconds?: string;
  avgQueueSeconds?: string;
  trend?: CicdTrendPoint[];
  byFailureClass?: CicdNamedCount[];
  topFailedJobs?: CicdNamedCount[];
  byTrigger?: CicdNamedCount[];
  releasesTotal?: string;
  releasesSucceeded?: string;
  timezone?: string;
}

export interface CicdOverview {
  queuedJobs?: string;
  oldestQueuedSeconds?: string;
  runningJobs?: string;
  runnersOnline?: number;
  runnersTotal?: number;
  capacityTotal?: number;
  infraFailures24h?: string;
  runs24h?: string;
  releases24h?: string;
  releasesFailed24h?: string;
  maintenance?: boolean;
  maintenanceReason?: string;
  unknownJobs?: string;
  /** 近 1 小时开始执行的作业的平均 / P95 排队等待秒数 */
  avgQueueWaitSeconds1h?: number;
  queueWaitP95Seconds1h?: number;
  /** 近 24 小时结束的作业里基础设施类失败的占比（0-1） */
  infraFailureRate24h?: number;
  /** 近 7 天已结束发布的成功率（0-1） */
  releaseSuccessRate7d?: number;
  /** 正在执行的作业数（与 capacityTotal 对照） */
  capacityUsed?: number;
  /** 近 24 小时策略拦截次数（int64 字符串） */
  policyBlocks24h?: string;
  probe?: CicdProbeStatus;
}

export interface CicdWorkbenchApp {
  app: CicdApplication;
  prodVersion?: string;
  pendingConfig?: boolean;
}

export interface CicdPendingItem {
  kind: 'approval' | 'failed_run' | 'batch_waiting' | 'fork_pending';
  title?: string;
  subtitle?: string;
  url?: string;
  time?: string;
}

export interface CicdWorkbench {
  apps?: CicdWorkbenchApp[];
  favoritePipelineIds?: string[];
  pending?: CicdPendingItem[];
  recentReleases?: CicdRelease[];
  maintenance?: boolean;
  maintenanceReason?: string;
  /** 功能开关的生效状态（全部键），据此隐藏入口 */
  features?: Record<string, boolean>;
}

export interface CicdIdentity {
  sourceId: string;
  sourceName?: string;
  login?: string;
  email?: string;
  manual?: boolean;
  /** 经代码平台授权登录验证过归属 */
  verified?: boolean;
  /** 所属代码源配置了 OAuth 应用：绑定须走授权验证，评论命令只认已验证的绑定 */
  oauth?: boolean;
  /** 绑定的平台用户（管理端列表返回） */
  userId?: string;
  userName?: string;
  updateTime?: string;
}
