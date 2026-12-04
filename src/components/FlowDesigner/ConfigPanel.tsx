/**
 * 节点 / 分支的配置面板（右侧抽屉的内容）：编辑选中的元素并即时回写到流程结构。
 * 选人、选角色的数据来源由使用方注入，面板不依赖任何业务接口。
 */
import type React from 'react';
import { BranchForm } from './BranchForm';
import type { FlowConfigDeps } from './configShared';
import {
  type Branch,
  type Flow,
  type FlowNode,
  type GroupMode,
  hasAssignee,
  type StepNode,
} from './model';
import { StepForm } from './StepForm';
import { WaitForm } from './WaitForm';

export type {
  FieldGroup,
  FlowConfigDeps,
  OncallGroupOption,
} from './configShared';

/**
 * 定位节点或分支并修改，返回新的流程：只复制被改的节点 / 分支及其所在路径上的容器
 * （结构共享），其余子树沿用原引用——每次按键都深拷贝整张流程在大流程上会卡顿。
 */
const patchFlow = (
  flow: Flow,
  id: string,
  fn: (target: { node?: StepNode; branch?: Branch }) => void,
): Flow => {
  const visit = (nodes: FlowNode[]): FlowNode[] | undefined => {
    for (let i = 0; i < nodes.length; i += 1) {
      const node = nodes[i];
      if (node.kind !== 'branch') {
        if (node.id !== id) continue;
        const copy = structuredClone(node);
        fn({ node: copy });
        const next = [...nodes];
        next[i] = copy;
        return next;
      }
      for (let j = 0; j < node.branches.length; j += 1) {
        const branch = node.branches[j];
        let replaced: Branch | undefined;
        if (branch.id === id) {
          replaced = structuredClone(branch);
          fn({ branch: replaced });
        } else {
          const inner = visit(branch.nodes);
          if (inner) replaced = { ...branch, nodes: inner };
        }
        if (!replaced) continue;
        const branches = [...node.branches];
        branches[j] = replaced;
        const next = [...nodes];
        next[i] = { ...node, branches };
        return next;
      }
    }
    return undefined;
  };
  const nodes = visit(flow.nodes);
  return nodes ? { ...flow, nodes } : flow;
};

interface Target {
  node?: StepNode;
  branch?: Branch;
  /** 分支所在分支组的类型 */
  mode?: GroupMode;
}

/** 查找选中的元素（节点或分支，及分支所在分支组的类型） */
export const findTarget = (flow: Flow, id?: string): Target => {
  if (!id) return {};
  const visit = (nodes: readonly FlowNode[]): Target | undefined => {
    for (const node of nodes) {
      if (node.kind !== 'branch') {
        if (node.id === id) return { node };
        continue;
      }
      for (const branch of node.branches) {
        if (branch.id === id) {
          return { branch, mode: node.mode };
        }
        const found = visit(branch.nodes);
        if (found) return found;
      }
    }
    return undefined;
  };
  return visit(flow.nodes) ?? {};
};

/** 配置面板：按选中的元素渲染节点表单或分支表单 */
export const ConfigPanel: React.FC<{
  flow: Flow;
  selectedId?: string;
  onChange: (flow: Flow) => void;
  deps: FlowConfigDeps;
}> = ({ flow, selectedId, onChange, deps }) => {
  const target = findTarget(flow, selectedId);
  if (!selectedId) return null;
  if (target.node) {
    const update = (fn: (node: StepNode) => void) =>
      onChange(patchFlow(flow, selectedId, ({ node }) => node && fn(node)));
    return hasAssignee(target.node) ? (
      <StepForm flow={flow} node={target.node} deps={deps} update={update} />
    ) : (
      <WaitForm node={target.node} deps={deps} update={update} />
    );
  }
  if (target.branch) {
    return (
      <BranchForm
        flow={flow}
        branch={target.branch}
        mode={target.mode ?? 'exclusive'}
        deps={deps}
        update={(fn) =>
          onChange(
            patchFlow(flow, selectedId, ({ branch }) => branch && fn(branch)),
          )
        }
      />
    );
  }
  return null;
};

export default ConfigPanel;
