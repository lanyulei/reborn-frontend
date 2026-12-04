/** 流程画布编辑用的结构查找与清理：按容器 / ID 找节点、清除失效的去向 */
import type { Flow, FlowNode } from './model';

/** 在克隆出的流程里按容器 ID 找到节点序列（root = 顶层，其余为分支 ID） */
export const findList = (
  flow: Flow,
  containerId: string,
): FlowNode[] | undefined => {
  if (containerId === 'root') return flow.nodes;
  const visit = (nodes: FlowNode[]): FlowNode[] | undefined => {
    for (const node of nodes) {
      if (node.kind !== 'branch') continue;
      for (const branch of node.branches) {
        if (branch.id === containerId) return branch.nodes;
        const found = visit(branch.nodes);
        if (found) return found;
      }
    }
    return undefined;
  };
  return visit(flow.nodes);
};

/** 按 ID 找节点（含分支内） */
export const findCopy = (flow: Flow, id: string): FlowNode | undefined => {
  const visit = (nodes: readonly FlowNode[]): FlowNode | undefined => {
    for (const node of nodes) {
      if (node.id === id) return node;
      if (node.kind !== 'branch') continue;
      for (const branch of node.branches) {
        const found = visit(branch.nodes);
        if (found) return found;
      }
    }
    return undefined;
  };
  return visit(flow.nodes);
};

/** 清除指向已删除节点的拒绝去向与跳转 */
export const pruneReferences = (flow: Flow) => {
  const alive = new Set<string>();
  const collect = (nodes: FlowNode[]) => {
    for (const node of nodes) {
      alive.add(node.id);
      if (node.kind === 'branch') {
        for (const b of node.branches) collect(b.nodes);
      }
    }
  };
  collect(flow.nodes);
  const fix = (nodes: FlowNode[]) => {
    for (const node of nodes) {
      if (node.kind === 'branch') {
        for (const b of node.branches) {
          if (b.end.type === 'jump' && !alive.has(b.end.to)) {
            b.end = { type: 'join' };
          }
          fix(b.nodes);
        }
      } else if (node.rejectTo && !alive.has(node.rejectTo)) {
        node.rejectTo = undefined;
      }
    }
  };
  fix(flow.nodes);
};
