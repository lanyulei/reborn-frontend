/**
 * P3 流水线侧的类型：来源证明（provenance.proto）、合并请求评论命令（run.proto）、DORA（dora.proto）。
 * 与后端 JSON（camelCase）一致。
 */
import type { EnvClass, ReleaseStatus, TriggerKind } from './typings';

// ---------------------------------------------------------------------------
// 来源证明
// ---------------------------------------------------------------------------

export interface CicdProvenanceVersion {
  id: string;
  appId?: string;
  appName?: string;
  name?: string;
  /** 1=镜像 2=通用制品（没有签名 / SBOM / statement） */
  kind?: 1 | 2;
  image?: string;
  digest?: string;
  /** 按摘要引用的镜像（仓库@sha256:…） */
  imageRef?: string;
  commitSha?: string;
  ref?: string;
  createTime?: string;
}

export interface CicdProvenanceBuild {
  runId?: string;
  runNumber?: string;
  pipelineId?: string;
  pipelineName?: string;
  trigger?: TriggerKind;
  actor?: string;
  actorName?: string;
  jobName?: string;
  runnerId?: string;
  runnerName?: string;
  startTime?: string;
  finishTime?: string;
}

export interface CicdProvenanceSource {
  repoUrl?: string;
  commitSha?: string;
  ref?: string;
  /** 构建引用是否受保护；无从判断时不返回 */
  protected?: boolean;
}

export interface CicdProvenanceSbom {
  format?: string;
  artifact?: string;
  runId?: string;
  sha256?: string;
  components?: number;
  attested?: boolean;
  /** 不返回 = 制品已被清理 */
  artifactExpireTime?: string;
}

export interface CicdProvenanceSignature {
  digest?: string;
  verifiedDigestMatch?: boolean;
  keyFingerprint?: string;
  credential?: string;
  provenance?: boolean;
  signedAt?: string;
}

export interface CicdProvenanceDeployment {
  releaseId: string;
  envId?: string;
  envName?: string;
  envClass?: EnvClass;
  kind?: number;
  status?: ReleaseStatus;
  actor?: string;
  actorName?: string;
  ticketId?: string;
  ticketNumber?: string;
  /** 该环境此刻跑的就是这次发布 */
  current?: boolean;
  createTime?: string;
  finishTime?: string;
}

export interface CicdVersionProvenance {
  version?: CicdProvenanceVersion;
  build?: CicdProvenanceBuild;
  source?: CicdProvenanceSource;
  sbom?: CicdProvenanceSbom;
  signature?: CicdProvenanceSignature;
  deployments?: CicdProvenanceDeployment[];
  /** in-toto statement（SLSA Provenance v1）；不带签名的可读副本 */
  statementJson?: string;
  verifyCommand?: string;
  verifyAttestationCommand?: string;
}

// ---------------------------------------------------------------------------
// 合并请求评论命令
// ---------------------------------------------------------------------------

export type MrCommandResult = 'accepted' | 'rejected' | 'ignored';

export interface CicdMrCommand {
  id: string;
  sourceId?: string;
  sourceName?: string;
  repo?: string;
  mrIid?: string;
  noteId?: string;
  /** retest / cancel / deploy / help */
  command?: string;
  args?: string;
  /** 评论人在代码平台的登录名；userName 映射到的平台用户（未绑定为空） */
  author?: string;
  userId?: string;
  userName?: string;
  result?: MrCommandResult;
  message?: string;
  runId?: string;
  releaseId?: string;
  createTime?: string;
}

// ---------------------------------------------------------------------------
// DORA
// ---------------------------------------------------------------------------

export type DoraTier = 'elite' | 'high' | 'medium' | 'low' | '';

export interface CicdDoraTiers {
  deploymentFrequency?: DoraTier;
  leadTime?: DoraTier;
  changeFailureRate?: DoraTier;
  timeToRestore?: DoraTier;
}

export interface CicdDoraSummary {
  deploymentCount?: number;
  deploymentsPerDay?: number;
  leadTimeP50S?: number;
  leadTimeP90S?: number;
  leadTimeApproxCount?: number;
  /** 0-1 */
  changeFailureRate?: number;
  failedCount?: number;
  rolledBackCount?: number;
  restoreP50S?: number;
  unrestoredCount?: number;
  tiers?: CicdDoraTiers;
}

export interface CicdDoraTrendPoint {
  /** YYYY-MM-DD（周桶为周一） */
  bucketStart: string;
  deployments?: number;
  failures?: number;
  leadTimeP50S?: number;
  restoreP50S?: number;
}

export interface CicdDoraApp {
  appId: string;
  appName?: string;
  projectName?: string;
  deployments?: number;
  changeFailureRate?: number;
  leadTimeP50S?: number;
}

export interface CicdDora {
  summary?: CicdDoraSummary;
  previous?: CicdDoraSummary;
  trend?: CicdDoraTrendPoint[];
  byApp?: CicdDoraApp[];
  envClass?: EnvClass;
  days?: number;
  bucket?: 'day' | 'week';
  timezone?: string;
}
