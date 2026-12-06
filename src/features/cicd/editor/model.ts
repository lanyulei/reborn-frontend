/**
 * 画布编辑器的数据模型：阶段 → 泳道（并行）→ 作业（泳道内串行）→ 步骤，外加不属于任何阶段的作业（loose）。
 * 由流水线 YAML 解析得到（./parse.ts），序列化回 YAML 见 ./yaml.ts。
 *
 * 依赖关系与后端编译器（core/internal/biz/cicd/compile.go）同口径：
 *   - 作业写了 needs 就只看 needs（EditorJob.needs，画布上称「指定前置作业」）；
 *   - 没写 needs 的阶段内作业自动依赖上一个有作业的阶段的全部作业；
 *   - 泳道里排在后面的作业依赖前一个（序列化时写成 needs: [前一个]）。
 */
import type { StepSpecJson, TriggersJson } from '@/services/cicd/typings';

/** 与 kit/cicdcontract 的校验一致 */
export const JOB_NAME_REGEX = /^[a-z][a-z0-9_-]{0,63}$/;
export const STAGE_NAME_REGEX = /^[^\s/\\]{1,32}$/;
export const STEP_IF_OPTIONS = ['', 'always()', 'failure()', 'success()'];
export const DEFAULT_PIPELINE_TIMEOUT_S = 2 * 3600;
export const DEFAULT_JOB_TIMEOUT_S = 3600;

export interface EditorStep extends StepSpecJson {
  id: string;
}

export interface EditorService {
  name: string;
  image: string;
  env?: Record<string, string>;
  command?: string[];
}

export interface EditorJob {
  id: string;
  name: string;
  if?: string;
  /** 指定的前置作业（写出为 needs）；空 = 按阶段 / 泳道自动推导。泳道里排在后面的作业不带它 */
  needs?: string[];
  runs_on?: { zone?: string; labels?: string[]; executor?: string };
  image?: string;
  cpu_millis?: number;
  memory_mib?: number;
  services?: EditorService[];
  env?: Record<string, string>;
  timeout_s?: number;
  steps?: EditorStep[];
  /** 平台作业 / 跨仓库引用（uses: platform/… 或 repo/…） */
  uses?: string;
  with?: Record<string, string>;
  /** 矩阵：按取值组合展开成多条作业 */
  strategy?: EditorMatrix;
}

export interface EditorMatrix {
  /** 维度（按书写顺序做笛卡尔积） */
  dims: { key: string; values: string[] }[];
  include?: Record<string, string>[];
  exclude?: Record<string, string>[];
  /** 缺省 true */
  fail_fast?: boolean;
  /** 0 / 缺省 = 不限 */
  max_parallel?: number;
}

export const EXECUTORS = ['docker', 'kubernetes'];

export interface EditorStage {
  id: string;
  name: string;
  /** 泳道之间并行，泳道内的作业按顺序串行（后一个 needs 前一个） */
  lanes: EditorJob[][];
}

/** 阶段里的全部作业（按泳道、再按泳道内顺序） */
export const stageJobs = (stage: EditorStage): EditorJob[] =>
  stage.lanes.flat();

export interface EditorSettings {
  name?: string;
  on?: TriggersJson;
  concurrency?: { group?: string; cancel_in_progress?: boolean };
  variables?: Record<string, string>;
  timeout_s?: number;
}

export interface EditorModel extends EditorSettings {
  stages: EditorStage[];
  /** 不属于任何阶段的作业：先后只由各自的 needs 决定 */
  loose: EditorJob[];
}

let seq = 0;
export const newId = (): string => `e${++seq}`;

/** 全部作业（阶段内的在前，按阶段、泳道、泳道内顺序；不分阶段的在后） */
export const allJobs = (model: EditorModel): EditorJob[] => [
  ...model.stages.flatMap(stageJobs),
  ...model.loose,
];

/**
 * 每个作业实际依赖哪些作业（作业名 → 前置作业名），与编译器的推导一致。
 * 用于画布上标出依赖、以及选前置作业时排除会成环的候选。
 */
export const effectiveNeeds = (model: EditorModel): Map<string, string[]> => {
  const out = new Map<string, string[]>();
  let prev: string[] = [];
  for (const stage of model.stages) {
    for (const lane of stage.lanes)
      lane.forEach((job, i) => {
        out.set(
          job.name,
          i > 0 ? [lane[i - 1].name] : job.needs?.length ? job.needs : prev,
        );
      });
    const names = stageJobs(stage).map((j) => j.name);
    if (names.length > 0) prev = names;
  }
  for (const job of model.loose) out.set(job.name, job.needs ?? []);
  return out;
};

/** 直接或间接依赖 name 的全部作业名（选它们做 name 的前置会成环） */
export const dependents = (model: EditorModel, name: string): Set<string> => {
  const needs = effectiveNeeds(model);
  const out = new Set<string>();
  const queue = [name];
  while (queue.length > 0) {
    const cur = queue.pop() as string;
    for (const [job, list] of needs)
      if (!out.has(job) && list.includes(cur)) {
        out.add(job);
        queue.push(job);
      }
  }
  return out;
};

/** 依赖是否成环（改阶段、调阶段顺序、指定前置作业都可能造成） */
export const hasCycle = (model: EditorModel): boolean => {
  const needs = effectiveNeeds(model);
  const state = new Map<string, 1 | 2>();
  const visit = (name: string): boolean => {
    if (state.get(name) === 2) return false;
    if (state.get(name) === 1) return true;
    state.set(name, 1);
    for (const dep of needs.get(name) ?? [])
      if (needs.has(dep) && visit(dep)) return true;
    state.set(name, 2);
    return false;
  };
  return [...needs.keys()].some(visit);
};

/** 所有作业名（校验唯一性用） */
export const jobNames = (model: EditorModel): string[] =>
  allJobs(model).map((j) => j.name);

/** 不与现有名字冲突的 `<base>`、`<base>-2`、… */
export const uniqueName = (base: string, taken: string[]): string => {
  if (!taken.includes(base)) return base;
  for (let i = 2; ; i += 1) {
    const name = `${base}-${i}`;
    if (!taken.includes(name)) return name;
  }
};

/** 时长：秒 → 2h / 30m / 90s */
export const formatDurationSpec = (s: number | undefined): string => {
  if (!s) return '';
  if (s % 3600 === 0) return `${s / 3600}h`;
  if (s % 60 === 0) return `${s / 60}m`;
  return `${s}s`;
};

/** 时长：2h / 1h30m / 90s / 纯数字（秒）→ 秒；非法返回 undefined */
export const parseDurationSpec = (
  v: string | undefined,
): number | undefined => {
  const s = (v ?? '').trim();
  if (!s) return 0;
  if (/^\d+$/.test(s)) return Number(s);
  const m = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(s);
  if (!m || m[0] === '') return undefined;
  return Number(m[1] ?? 0) * 3600 + Number(m[2] ?? 0) * 60 + Number(m[3] ?? 0);
};

export const formatCpu = (millis: number | undefined): string =>
  !millis ? '' : millis % 1000 === 0 ? String(millis / 1000) : `${millis}m`;

export const parseCpu = (v: string | undefined): number | undefined => {
  const s = (v ?? '').trim();
  if (!s) return 0;
  const m = /^([0-9]+(?:\.[0-9]+)?)(m)?$/.exec(s);
  if (!m) return undefined;
  const n = Number(m[1]) * (m[2] ? 1 : 1000);
  return n > 0 && n <= 64000 ? Math.round(n) : undefined;
};

export const formatMemory = (mib: number | undefined): string =>
  !mib ? '' : mib % 1024 === 0 ? `${mib / 1024}Gi` : `${mib}Mi`;

export const parseMemory = (v: string | undefined): number | undefined => {
  const s = (v ?? '').trim();
  if (!s) return 0;
  const m = /^([0-9]+)(Mi|Gi|M|G|m|g)?$/.exec(s);
  if (!m) return undefined;
  const n = Number(m[1]) * (/^g/i.test(m[2] ?? '') ? 1024 : 1);
  return n > 0 && n <= 512 * 1024 ? n : undefined;
};
