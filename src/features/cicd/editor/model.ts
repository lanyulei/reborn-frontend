/**
 * 画布编辑器的数据模型：阶段 → 作业 → 步骤。由编译后的规格（PipelineSpecJson）推导，序列化回 YAML
 * 见 ./yaml.ts。只有「阶段模型」能表达的定义才能推导成功（isStageModel）：每个作业都有阶段，依赖要么为空、
 * 要么恰为上一个阶段的全部作业，步骤条件只用 always() / failure() / success()。
 */
import type {
  JobSpecJson,
  PipelineSpecJson,
  StepSpecJson,
  TriggersJson,
} from '@/services/cicd/typings';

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
  runs_on?: { zone?: string; labels?: string[] };
  image?: string;
  cpu_millis?: number;
  memory_mib?: number;
  services?: EditorService[];
  env?: Record<string, string>;
  timeout_s?: number;
  steps?: EditorStep[];
  /** 平台作业 */
  uses?: string;
  with?: Record<string, string>;
}

export interface EditorStage {
  id: string;
  name: string;
  jobs: EditorJob[];
}

export interface EditorSettings {
  name?: string;
  on?: TriggersJson;
  concurrency?: { group?: string; cancel_in_progress?: boolean };
  variables?: Record<string, string>;
  timeout_s?: number;
}

export interface EditorModel extends EditorSettings {
  stages: EditorStage[];
}

let seq = 0;
export const newId = (): string => `e${++seq}`;

const sameSet = (a: string[], b: string[]): boolean => {
  if (a.length !== b.length) return false;
  const set = new Set(a);
  return b.every((x) => set.has(x));
};

const toJob = (j: JobSpecJson): EditorJob => ({
  id: newId(),
  name: j.name,
  if: j.if,
  runs_on: j.runs_on,
  image: j.image,
  cpu_millis: j.resources?.cpu_millis,
  memory_mib: j.resources?.memory_mib,
  services: j.services,
  env: j.env,
  timeout_s: j.timeout_s,
  steps: j.steps?.map((s) => ({ ...s, id: newId() })),
  uses: j.uses,
  with: j.with,
});

/**
 * 从编译后的规格推导模型；表达不了即返回 undefined。
 * 阶段顺序不在编译结果里（stages 列表只在 YAML），按「依赖链」还原：首阶段的作业没有依赖，
 * 其后每个阶段的作业都恰好依赖上一阶段的全部作业。
 */
export const fromSpec = (
  spec: PipelineSpecJson | undefined,
): EditorModel | undefined => {
  if (!spec) return undefined;
  const jobs = spec.jobs ?? [];
  const byStage = new Map<string, JobSpecJson[]>();
  for (const job of jobs) {
    if (!job.stage) return undefined;
    for (const step of job.steps ?? []) {
      if (!STEP_IF_OPTIONS.includes((step.if ?? '').replace(/\s/g, '')))
        return undefined;
    }
    const list = byStage.get(job.stage) ?? [];
    list.push(job);
    byStage.set(job.stage, list);
  }
  const stageOf = new Map(jobs.map((j) => [j.name, j.stage as string]));
  // 每个阶段依赖的上一阶段（必须唯一，且依赖集合恰为该阶段全部作业）
  const prev = new Map<string, string | undefined>();
  for (const [stage, list] of byStage) {
    let p: string | undefined;
    for (const job of list) {
      const needs = job.needs ?? [];
      if (needs.length === 0) continue;
      const target = stageOf.get(needs[0]);
      if (!target || target === stage) return undefined;
      if (p !== undefined && p !== target) return undefined;
      const targetJobs = (byStage.get(target) ?? []).map((j) => j.name);
      if (!sameSet(needs, targetJobs)) return undefined;
      p = target;
    }
    prev.set(stage, p);
  }
  // 依赖链 → 阶段顺序：恰好一个起点，每个阶段至多一个后继，覆盖全部阶段
  const next = new Map<string, string>();
  const roots: string[] = [];
  for (const [stage, p] of prev) {
    if (p === undefined) roots.push(stage);
    else if (next.has(p)) return undefined;
    else next.set(p, stage);
  }
  const order: string[] = [];
  if (byStage.size > 0) {
    if (roots.length !== 1) return undefined;
    for (let s: string | undefined = roots[0]; s; s = next.get(s))
      order.push(s);
    if (order.length !== byStage.size) return undefined;
  }
  return {
    name: spec.name,
    on: spec.on,
    concurrency: spec.concurrency,
    variables: spec.variables,
    timeout_s: spec.timeout_s,
    stages: order.map((name) => ({
      id: newId(),
      name,
      jobs: (byStage.get(name) ?? []).map(toJob),
    })),
  };
};

export const isStageModel = (spec: PipelineSpecJson | undefined): boolean =>
  fromSpec(spec) !== undefined;

/** 所有作业名（校验唯一性用） */
export const jobNames = (model: EditorModel): string[] =>
  model.stages.flatMap((s) => s.jobs.map((j) => j.name));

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
