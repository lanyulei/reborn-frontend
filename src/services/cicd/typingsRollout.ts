/**
 * 持续交付 P3 发布侧类型：渐进式发布（Argo Rollouts）、GitOps 部署、发布后自动回滚
 * （与 backend/core/api/cicd/v1/{release,application}.proto 对齐；protojson 省略零值）。
 */
import type { CicdDiffLine } from './typingsPolicy';

/** 渐进式发布策略：canary 灰度 / bluegreen 蓝绿 */
export type RolloutStrategy = 'canary' | 'bluegreen';
/** Rollout 阶段（后端可能给出其它取值，展示时原样兜底） */
export type RolloutPhase = 'progressing' | 'paused' | 'healthy' | 'degraded';

/** 灰度的一个步骤（集群里 Rollout 对象上的） */
export interface CicdRolloutStep {
  /** setWeight / pause / analysis / other */
  kind?: string;
  /** setWeight 步骤的灰度比例（0-100） */
  weight?: number;
  /** pause 步骤的时长（int64 字符串）；0 / 缺省 = 一直暂停到有人推进 */
  pauseSeconds?: string | number;
}

/** 一个部署目标上 Rollout 的进度 */
export interface CicdRolloutTarget {
  clusterId?: string;
  namespace?: string;
  name?: string;
  strategy?: RolloutStrategy | string;
  phase?: RolloutPhase | string;
  /** 当前所在的步骤（从 0 起；等于步骤数 = 已走完） */
  step?: number;
  steps?: CicdRolloutStep[];
  /** 新版本当前承接的比例（0-100） */
  weight?: number;
  message?: string;
  /** 正在等人推进 */
  paused?: boolean;
  ready?: number;
  desired?: number;
  stableImages?: string[];
  newImages?: string[];
}

/** 最近一次人工操作 */
export interface CicdRolloutAction {
  /** promote / promote-full / abort */
  action?: string;
  userId?: string;
  userName?: string;
  time?: string;
  /** 目标集群要求变更审批时生成的变更单：执行后才生效 */
  changeIds?: string[];
}

/** 渐进式发布的进度快照；列表接口只带 phase */
export interface CicdRollout {
  strategy?: RolloutStrategy | string;
  phase?: RolloutPhase | string;
  step?: number;
  steps?: CicdRolloutStep[];
  weight?: number;
  message?: string;
  updateTime?: string;
  targets?: CicdRolloutTarget[];
  lastAction?: CicdRolloutAction;
  /** 有目标在等人推进 */
  waiting?: boolean;
}

/** 配置仓库里的一个提交（部署方式 6） */
export interface CicdGitOpsCommit {
  repo?: string;
  sha?: string;
  /** 提交在代码平台上的页面；推不出时为空 */
  url?: string;
}

/** 发布预览里一个配置文件将发生的改动（部署方式 6）；lines 的 op 另有 "!"（截断说明） */
export interface CicdGitOpsFilePreview {
  repo?: string;
  branch?: string;
  path?: string;
  /** 为假 = 文件已是目标内容，发布时不会产生提交 */
  changed?: boolean;
  lines?: (Omit<CicdDiffLine, 'op'> & { op?: CicdDiffLine['op'] | '!' })[];
  added?: number;
  removed?: number;
  /** 读不到或改不了的原因（不阻止发起发布） */
  error?: string;
}

/** 灰度的一步：setWeight 与 pauseSeconds 恰好给出一个 */
export interface DeployStrategyStep {
  setWeight?: number;
  /** 0 = 一直暂停到有人推进（零值也要显式提交） */
  pauseSeconds?: number;
}

/** 表单清单方式的渐进式发布策略 */
export interface DeployStrategy {
  /** 空 = 滚动更新 */
  kind?: '' | RolloutStrategy;
  /** 灰度步骤，至多 20 步；空 = 后端缺省 */
  steps?: DeployStrategyStep[];
  autoPromotion?: boolean;
  previewService?: boolean;
}

export type GitOpsKind = 'kustomize' | 'yaml_path' | 'helm_value';

/** 部署方式 6：把镜像提交到配置仓库 */
export interface GitOpsDeploy {
  scmSourceId: string;
  repo: string;
  branch: string;
  path: string;
  kind: GitOpsKind;
  /** kustomize */
  imageName?: string;
  pin?: '' | 'digest' | 'tag';
  /** yaml_path */
  key?: string;
  valueFormat?: '' | 'image' | 'tag' | 'digest';
  doc?: number;
  /** helm_value：imageKey 与 tagKey 二选一 */
  imageKey?: string;
  tagKey?: string;
  commitMessage?: string;
  /** 提交后等工作负载（DeployConfig.workload）跑到新镜像且就绪 */
  waitSync?: boolean;
}
