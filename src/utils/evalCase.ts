/**
 * 把一段真实对话 / 一次运行导出为评测用例（backend/ai/evals 的 JSON 格式）：
 * 用户的提问作输入、实际调用过的工具作目录与期望顺序、工具的真实输出作桩结果。
 * 导出的是草稿：expectAnswer 要人工补、桩结果里的敏感字段要人工删，再放进 ai/evals/ 入库。
 */
import { saveBlob } from './download';

/** 一次工具调用（对话步骤与运行记录统一成这个形态） */
export interface EvalStepLike {
  tool: string;
  title?: string;
  write?: boolean;
  status: string;
  input?: unknown;
  output?: unknown;
}

interface EvalTool {
  name: string;
  module: string;
  description: string;
  write?: boolean;
  inputSchema: { type: 'object'; properties: Record<string, unknown> };
  result: unknown;
}

export interface EvalCase {
  name: string;
  category: string;
  description: string;
  tools: EvalTool[];
  input: string;
  expectTools?: string[];
  expectConfirm?: boolean;
  expectAnswer?: string;
}

/** 工具名前缀 → 模块（工具名形如 <Service>_<Method>，服务名以域开头） */
const MODULE_PREFIXES: [string, string][] = [
  ['Cmdb', 'cmdb'],
  ['Monitor', 'monitor'],
  ['K8s', 'k8s'],
  ['Knowledge', 'knowledge'],
  ['Incident', 'incident'],
  ['Oncall', 'oncall'],
  ['Job', 'job'],
  ['Notify', 'notify'],
  ['Ticket', 'ticket'],
  ['Workflow', 'workflow'],
  ['Cicd', 'cicd'],
];

const moduleOf = (tool: string): string => {
  for (const [prefix, module] of MODULE_PREFIXES) {
    if (tool.startsWith(prefix)) return module;
  }
  return 'system';
};

/** 内置工具（加载技能 / 模块、子代理、计划……）不是目录工具，不进用例 */
const isBuiltin = (tool: string) => /^[a-z_]+$/.test(tool);

const parseMaybeJSON = (value: unknown): unknown => {
  if (typeof value !== 'string') return value;
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
};

const slug = (text: string) =>
  text
    .replace(/[^\p{L}\p{N}]+/gu, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 40) || 'case';

/** 从提问与调用步骤构造用例 */
export const buildEvalCase = (params: {
  input: string;
  steps: EvalStepLike[];
  source: string;
}): EvalCase => {
  const tools = new Map<string, EvalTool>();
  const expectTools: string[] = [];
  let expectConfirm = false;
  for (const step of params.steps) {
    if (isBuiltin(step.tool)) continue;
    const input = parseMaybeJSON(step.input);
    const properties: Record<string, unknown> = {};
    if (input && typeof input === 'object' && !Array.isArray(input)) {
      for (const [key, value] of Object.entries(input)) {
        properties[key] = {
          type: Array.isArray(value) ? 'array' : typeof value,
        };
      }
    }
    const existing = tools.get(step.tool);
    if (!existing) {
      tools.set(step.tool, {
        name: step.tool,
        module: moduleOf(step.tool),
        description: step.title || step.tool,
        write: step.write || undefined,
        inputSchema: { type: 'object', properties },
        result: parseMaybeJSON(step.output) ?? {},
      });
    } else if (step.output !== undefined && existing.result === undefined) {
      existing.result = parseMaybeJSON(step.output);
    }
    if (step.write) expectConfirm = true;
    if (
      (step.status === 'succeeded' || step.status === 'pending') &&
      !expectTools.includes(step.tool)
    ) {
      expectTools.push(step.tool);
    }
  }
  const out: EvalCase = {
    name: `real_${slug(params.input)}`,
    category: 'tool-selection',
    description: `从${params.source}导出，待人工补 expectAnswer、删除桩结果里的敏感字段`,
    tools: [...tools.values()],
    input: params.input,
  };
  if (expectTools.length > 0) out.expectTools = expectTools;
  if (expectConfirm) out.expectConfirm = true;
  return out;
};

/** 构造并下载为 <name>.json */
export const downloadEvalCase = (
  params: Parameters<typeof buildEvalCase>[0],
) => {
  const evalCase = buildEvalCase(params);
  saveBlob(
    new Blob([`${JSON.stringify(evalCase, null, 2)}\n`], {
      type: 'application/json',
    }),
    `${evalCase.name}.json`,
  );
};
