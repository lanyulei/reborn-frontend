/**
 * 持续交付 P2 接口类型：发布单 / 分批 / 主机部署 / 表单清单（与 backend/core/api/cicd/v1/train.proto 对齐；
 * protojson 省略零值，可选字段按 ? 标注）。
 */
import type { CicdReleasePreview, EnvClass, ReleaseStatus } from './typings';

/** 发布单状态：1 草稿 2 待审批 3 执行中 4 批间暂停 5 成功 6 失败 7 已取消 8 审批未通过 */
export type TrainStatus = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

/** 发布单条目状态：0 待执行，其余同发布状态 */
export type TrainItemStatus = 0 | ReleaseStatus;

/** 发布单条目：应用 × 版本 × 批号（从 1 起；0 = 第 1 批） */
export interface CicdReleaseTrainItemSpec {
  appId: string;
  versionId: string;
  batch?: number;
}

export interface CicdReleaseTrainSpec {
  envId: string;
  title: string;
  description?: string;
  /** 每批完成后暂停、等人确认再继续下一批 */
  pauseBetween?: boolean;
  items: CicdReleaseTrainItemSpec[];
}

export interface CicdReleaseTrainItem {
  appId: string;
  appName?: string;
  versionId?: string;
  versionName?: string;
  batch?: number;
  /** 该条目实际创建的发布（未开始为空） */
  releaseId?: string;
  status?: TrainItemStatus;
  error?: string;
}

export interface CicdReleaseTrain {
  id: string;
  projectId: string;
  projectName?: string;
  spec: CicdReleaseTrainSpec;
  envName?: string;
  envClass?: EnvClass;
  status?: TrainStatus;
  error?: string;
  actorId?: string;
  actorName?: string;
  ticketId?: string;
  ticketNumber?: string;
  /** 正在执行 / 等待确认的批号（0 = 未开始）；batchTotal 批数 */
  currentBatch?: number;
  batchTotal?: number;
  /** 条目（详情返回；列表为空） */
  items?: CicdReleaseTrainItem[];
  createTime?: string;
  startTime?: string;
  finishTime?: string;
  updateTime?: string;
}

export interface CicdReleaseTrainItemPreview {
  item: CicdReleaseTrainItem;
  /** 该条目的发布预览（无法预览时为空，原因在 error） */
  preview?: CicdReleasePreview;
  error?: string;
}

export interface CicdReleaseTrainPreview {
  items?: CicdReleaseTrainItemPreview[];
  approvalRequired?: boolean;
  approvalTemplateName?: string;
  locked?: boolean;
  lockHint?: string;
  batchTotal?: number;
}

export interface CicdReleaseTrainRollbackItem {
  appId: string;
  appName?: string;
  /** 创建的回滚发布；失败时为空，原因在 error */
  releaseId?: string;
  error?: string;
}
