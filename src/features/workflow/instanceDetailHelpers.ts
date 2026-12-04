/** 流程实例详情页的上限常量、动作 / 流程图节点类型、状态色与画布节点状态推导 */
import type { NodeState } from '@/components/FlowDesigner';
import type { InstanceDetail as InstanceDetailData } from '@/services/workflow/typings';
import { DATE_TIME_SECONDS_FORMAT } from '@/utils/format';

export const COMMENT_MAX = 1000;
export const REASSIGN_MAX = 20;
/** 一次加签的人数上限（与后端校验一致） */
export const ADD_SIGN_MAX = 10;
export const TIME_FORMAT = DATE_TIME_SECONDS_FORMAT;

/** 需要填写说明的动作 */
export type ActionKind =
  | 'approve'
  | 'reject'
  | 'return'
  | 'transfer'
  | 'addSign'
  | 'delegate'
  | 'cancel'
  | 'terminate'
  | 'reassign'
  | 'skip'
  | 'signal';

export interface ActionValues {
  comment?: string;
  toNodeId?: string;
  toUserId?: string;
  userIds?: string[];
  position?: 'before' | 'after';
  signal?: string;
}

/** 流程图里的节点（只取详情页用到的字段；结构化与接口创建的图都适用） */
export interface RawGraphNode {
  id: string;
  type?: string;
  name?: string;
  timer?: { mode?: string; signal?: string };
}

/** 实例状态 → 标签色（已撤回为中性色） */
export const STATUS_TAG_COLOR: Record<number, string | undefined> = {
  1: 'processing',
  2: 'success',
  3: 'error',
  5: 'warning',
};

/** 流转记录里表示「非人工节点已走过」的动作（定时 / 自动任务 / 子流程 / 跳过 / 抄送） */
const PASSED_ACTIONS: ReadonlySet<string> = new Set([
  'timer',
  'service',
  'subProcess',
  'skip',
  'cc',
]);
/** 占着节点的等待类型（其余类型是引擎内部作业的死信，节点状态由任务决定） */
const WAITING_KINDS: ReadonlySet<string> = new Set([
  'timer',
  'service',
  'signal',
]);

/**
 * 推导画布上各节点的状态。
 * - 非人工节点（定时 / 自动任务 / 子流程 / 被跳过的节点）没有任务：按流转记录标为已走过；
 * - 人工节点由最近一次到达的任务决定；已取消（撤回 / 终止 / 被退回波及）与已退回的任务
 *   没有「走完」，节点回到未到达的样子；
 * - 正在等待的定时 / 自动任务 / 信号节点、子流程仍在进行的节点是当前节点。
 */
export const nodeStatesOf = (
  detail: InstanceDetailData | undefined,
): Record<string, NodeState> => {
  const states: Record<string, NodeState> = {};
  if (!detail) return states;
  for (const h of detail.histories ?? []) {
    if (h.nodeId && PASSED_ACTIONS.has(h.action)) states[h.nodeId] = 'done';
  }
  for (const task of detail.tasks ?? []) {
    if (task.status === 1) states[task.nodeId] = 'active';
    else if (task.status === 3) states[task.nodeId] = 'rejected';
    else if (task.status === 4 || task.status === 5) delete states[task.nodeId];
    else states[task.nodeId] = 'done';
  }
  // 实例已结束时不再有「当前节点」
  if (detail.instance?.status !== 1) return states;
  for (const wait of detail.waits ?? []) {
    if (WAITING_KINDS.has(wait.kind)) states[wait.nodeId] = 'active';
  }
  for (const child of detail.children ?? []) {
    if (child.status === 1) states[child.nodeId] = 'active';
  }
  return states;
};
