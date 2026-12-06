/**
 * 持续交付 P2 接口类型：策略 / 豁免 / 命中 / 派生放行 / 模板版本（与 backend/core/api/cicd/v1/*.proto 对齐）。
 * protojson 省略零值，所有非标识字段都可缺失。
 */
import type { CicdTemplateParam, EnvClass, RunStatus } from './typings';

// ---------------------------------------------------------------------------
// 策略
// ---------------------------------------------------------------------------

export type PolicyKind =
  | 'required_step'
  | 'quality_gate'
  | 'image_allowlist'
  | 'source_restriction'
  | 'release_window'
  | 'auto_deploy_scope'
  | 'rollback_approval'
  | 'require_signature'
  | 'require_sbom';

export type PolicyScope = 'global' | 'project' | 'env_class';

export type PolicyMode = 'enforce' | 'audit';

/** 命中结果：拦截 / 试运行命中 / 命中但有豁免 */
export type PolicyHitResult = 'blocked' | 'audited' | 'exempted';

/** 规则参数（google.protobuf.Struct，结构按 kind 见 policy.proto 服务说明） */
export type PolicyParams = Record<string, unknown>;

export interface ReleaseWindowItem {
  /** 0-6（周日 = 0） */
  days?: number[];
  /** HH:mm */
  start?: string;
  end?: string;
}

export interface ReleaseFreezeItem {
  /** RFC3339 */
  from?: string;
  to?: string;
  reason?: string;
}

export interface CicdPolicySpec {
  name: string;
  kind: PolicyKind;
  scope: PolicyScope;
  projectId?: string;
  envClass?: EnvClass;
  params?: PolicyParams;
  mode: PolicyMode;
  enabled?: boolean;
  description?: string;
}

export interface CicdPolicy {
  id: string;
  spec: CicdPolicySpec;
  projectName?: string;
  blocked30d?: string;
  audited30d?: string;
  exempted30d?: string;
  activeExemptions?: number;
  version: number;
  createTime?: string;
  updateTime?: string;
  updateUserId?: string;
  updateUserName?: string;
}

export interface CicdPolicyHit {
  id: string;
  policyId?: string;
  policyName?: string;
  projectId?: string;
  projectName?: string;
  appId?: string;
  appName?: string;
  pipelineId?: string;
  pipelineName?: string;
  runId?: string;
  releaseId?: string;
  result?: PolicyHitResult;
  message?: string;
  actorId?: string;
  actorName?: string;
  createTime?: string;
}

// ---------------------------------------------------------------------------
// 豁免
// ---------------------------------------------------------------------------

export interface CicdPolicyExemptionSpec {
  policyId: string;
  projectId?: string;
  appId?: string;
  pipelineId?: string;
  reason: string;
  /** RFC3339；须在未来且不超过 90 天 */
  expireTime: string;
}

export interface CicdPolicyExemption {
  id: string;
  spec: CicdPolicyExemptionSpec;
  policyName?: string;
  policyKind?: PolicyKind;
  projectName?: string;
  appName?: string;
  pipelineName?: string;
  revoked?: boolean;
  active?: boolean;
  createUserId?: string;
  createUserName?: string;
  createTime?: string;
  revokeUserId?: string;
  revokeUserName?: string;
  revokeTime?: string;
}

// ---------------------------------------------------------------------------
// 统计
// ---------------------------------------------------------------------------

export interface CicdPolicyCount {
  policyId?: string;
  policyName?: string;
  kind?: PolicyKind;
  mode?: PolicyMode;
  blocked?: string;
  audited?: string;
  exempted?: string;
}

export interface CicdPolicyTrendPoint {
  day: string;
  blocked?: string;
  audited?: string;
  exempted?: string;
}

export interface CicdPolicyStats {
  policies?: CicdPolicyCount[];
  trend?: CicdPolicyTrendPoint[];
  blocked?: string;
  audited?: string;
  exempted?: string;
  activeExemptions?: number;
  /** 策略功能开关；关闭时策略不生效 */
  featureEnabled?: boolean;
}

// ---------------------------------------------------------------------------
// 派生合并请求放行
// ---------------------------------------------------------------------------

/** 1 待放行 / 2 已放行 / 3 已拒绝 */
export type ForkRequestStatus = 1 | 2 | 3;

export interface CicdForkRequest {
  id: string;
  projectId?: string;
  projectName?: string;
  appId?: string;
  appName?: string;
  deliveryId?: string;
  mrIid?: string;
  mrTitle?: string;
  sourceBranch?: string;
  targetBranch?: string;
  author?: string;
  sha?: string;
  url?: string;
  status?: ForkRequestStatus;
  decidedById?: string;
  decidedByName?: string;
  decidedTime?: string;
  runIds?: string[];
  createTime?: string;
}

// ---------------------------------------------------------------------------
// 模板版本
// ---------------------------------------------------------------------------

export type TemplateVersionStatus = 'draft' | 'canary' | 'released' | 'withdrawn';

export interface CicdTemplateVersion {
  id: string;
  key: string;
  version?: number;
  name?: string;
  description?: string;
  languages?: string[];
  params?: CicdTemplateParam[];
  /** 列表接口不带 */
  yaml?: string;
  status?: TemplateVersionStatus;
  canaryProjectIds?: string[];
  selfTestRunId?: string;
  /** 0 = 未自测；其余同运行状态 */
  selfTestStatus?: RunStatus;
  note?: string;
  release?: boolean;
  usageCount?: string;
  createUserId?: string;
  createUserName?: string;
  updateUserId?: string;
  updateUserName?: string;
  createTime?: string;
  updateTime?: string;
}

export interface CreateTemplateVersionBody {
  key?: string;
  fromVersionId?: string;
  fromPipelineId?: string;
  name?: string;
  description?: string;
  note?: string;
}

export interface UpdateTemplateVersionBody {
  name: string;
  description?: string;
  languages?: string[];
  params?: CicdTemplateParam[];
  yaml: string;
  note?: string;
}

/** 一行差异：op 为 " "（相同）/ "+"（新增）/ "-"（删除） */
export interface CicdDiffLine {
  op?: ' ' | '+' | '-';
  text?: string;
}

export interface TemplateVersionDiff {
  againstLabel?: string;
  lines?: CicdDiffLine[];
  added?: number;
  removed?: number;
}
