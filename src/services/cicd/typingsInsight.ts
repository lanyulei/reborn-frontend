/**
 * 持续交付 P2 接口类型：总览扩展 / 探针 / 功能开关 / 漂移 / AI / 制品 / 变更标注（与 backend/core/api/cicd/v1/*.proto 对齐）。
 */
// P2:typingsInsight
import type { LintIssue, RunStatus } from './typings';

// ---------------------------------------------------------------------------
// 探针 / 功能开关（stats.proto）
// ---------------------------------------------------------------------------

/** 探针配置与最近结果 */
export interface CicdProbeStatus {
  enabled?: boolean;
  pipelineId?: string;
  pipelineName?: string;
  intervalMinutes?: number;
  lastRunId?: string;
  lastStatus?: RunStatus;
  lastTime?: string;
  /** 近 24 小时探针运行成功率（0-1） */
  successRate24h?: number;
}

/** 功能开关键（SetCicdFeatures 只改给出的键） */
export type CicdFeatureKey =
  | 'kubernetes_executor'
  | 'policy'
  | 'debug_terminal'
  | 'form_manifest'
  | 'release_train'
  | 'ai'
  | 'probe'
  | 'matrix'
  | 'supply_chain'
  | 'progressive_delivery'
  | 'gitops'
  | 'auto_rollback'
  | 'mr_command'
  | 'dora';

export const CICD_FEATURE_KEYS: readonly CicdFeatureKey[] = [
  'kubernetes_executor',
  'policy',
  'debug_terminal',
  'form_manifest',
  'release_train',
  'ai',
  'probe',
  'matrix',
  'supply_chain',
  'progressive_delivery',
  'gitops',
  'auto_rollback',
  'mr_command',
  'dora',
];

/** 有一句话说明（pages.cicd.features.desc.<key>，悬停显示）的开关：P3 的七个 */
export const CICD_FEATURE_DESCRIBED: ReadonlySet<CicdFeatureKey> = new Set([
  'matrix',
  'supply_chain',
  'progressive_delivery',
  'gitops',
  'auto_rollback',
  'mr_command',
  'dora',
]);

/** 开关键 → 是否开启（未设置 = 开启） */
export type CicdFeatures = Partial<Record<CicdFeatureKey, boolean>>;

// ---------------------------------------------------------------------------
// 漂移（drift.proto）
// ---------------------------------------------------------------------------

/** 一次漂移检测的结果 */
export interface CicdDrift {
  checkedTime?: string;
  /** 集群实际镜像与当前发布镜像不一致（或工作负载不存在） */
  drifted?: boolean;
  expectedImage?: string;
  /** 多个目标以分号分隔；unknown = 该部署方式无法取到镜像 */
  actualImage?: string;
  message?: string;
}

export interface CicdAppEnvDrift {
  envId: string;
  envName?: string;
  drift?: CicdDrift;
}

// ---------------------------------------------------------------------------
// AI 辅助（assist.proto）
// ---------------------------------------------------------------------------

export interface GenerateCicdPipelineRequest {
  projectId: string;
  appId?: string;
  description: string;
  language?: string;
  deployEnv?: string;
}

export interface GenerateCicdPipelineResponse {
  yaml?: string;
  /** 模型给的说明（要改哪些地方才能真正跑起来） */
  notes?: string;
  lintOk?: boolean;
  issues?: LintIssue[];
}

/** 失败分类：user 代码 / 测试；config 定义 / 参数 / 凭据；policy 策略拦截；infra 平台；waiting 等待中 */
export type CicdAssistCategory =
  | 'user'
  | 'config'
  | 'policy'
  | 'infra'
  | 'waiting';

export interface CicdAssistLink {
  title?: string;
  /** 前端路由 */
  url?: string;
}

export interface ExplainCicdRunFailureResponse {
  conclusion?: string;
  category?: CicdAssistCategory | string;
  causes?: string[];
  fixes?: string[];
  links?: CicdAssistLink[];
}

// ---------------------------------------------------------------------------
// 运行制品（run.proto）
// ---------------------------------------------------------------------------

/** 运行制品（只读元数据；归档本体由引擎保管，不提供下载） */
export interface CicdRunArtifact {
  name: string;
  jobId?: string;
  jobName?: string;
  /** int64 字符串 */
  bytes?: string;
  entries?: number;
  sha256?: string;
  createTime?: string;
  expireTime?: string;
}
