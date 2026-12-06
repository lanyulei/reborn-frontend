/**
 * 画布模型 → 流水线 YAML（后端 core/internal/biz/cicd/compile.go 的 yamlDoc 结构）。
 * 省略空值与缺省值；阶段模型隐含的 needs 不写出（编译器按上一阶段推导）。
 */
import { stringify } from 'yaml';
import type { EditorJob, EditorModel, EditorStep } from './model';
import {
  DEFAULT_JOB_TIMEOUT_S,
  DEFAULT_PIPELINE_TIMEOUT_S,
  formatCpu,
  formatDurationSpec,
  formatMemory,
} from './model';

type Doc = Record<string, unknown>;

const nonEmpty = <T>(list: T[] | undefined): T[] | undefined =>
  list && list.length > 0 ? list : undefined;

const nonEmptyRecord = (
  rec: Record<string, string> | undefined,
): Record<string, string> | undefined =>
  rec && Object.keys(rec).length > 0 ? rec : undefined;

/** 去掉 undefined / 空串 / false / 0 的键 */
const compact = (obj: Doc): Doc => {
  const out: Doc = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v === undefined || v === '' || v === false || v === 0) continue;
    out[k] = v;
  }
  return out;
};

const stepDoc = (step: EditorStep): Doc => {
  const tail = {
    env: nonEmptyRecord(step.env),
    if: step.if,
    timeout: formatDurationSpec(step.timeout_s),
    continue_on_error: step.continue_on_error,
  };
  if (step.uses) {
    return compact({
      name: step.name,
      uses: step.uses,
      with: nonEmptyRecord(step.with),
      ...tail,
    });
  }
  return compact({
    name: step.name,
    run: step.run,
    shell: step.shell,
    image: step.image,
    working_dir: step.working_dir,
    ...tail,
  });
};

const jobDoc = (job: EditorJob, stage: string): Doc => {
  const base: Doc = { stage, if: job.if };
  if (job.uses) {
    return compact({
      ...base,
      uses: job.uses,
      with: nonEmptyRecord(job.with),
      timeout: formatDurationSpec(job.timeout_s),
    });
  }
  const runsOn = compact({
    zone: job.runs_on?.zone,
    labels: nonEmpty(job.runs_on?.labels),
  });
  const resources = compact({
    cpu: formatCpu(job.cpu_millis),
    memory: formatMemory(job.memory_mib),
  });
  const services = Object.fromEntries(
    (job.services ?? []).map((svc) => {
      const env = nonEmptyRecord(svc.env);
      const command = nonEmpty(svc.command);
      return [
        svc.name,
        env || command
          ? compact({ image: svc.image, env, command })
          : svc.image,
      ];
    }),
  );
  return compact({
    ...base,
    runs_on: Object.keys(runsOn).length > 0 ? runsOn : undefined,
    image: job.image,
    resources: Object.keys(resources).length > 0 ? resources : undefined,
    services: Object.keys(services).length > 0 ? services : undefined,
    env: nonEmptyRecord(job.env),
    timeout:
      job.timeout_s && job.timeout_s !== DEFAULT_JOB_TIMEOUT_S
        ? formatDurationSpec(job.timeout_s)
        : undefined,
    steps: (job.steps ?? []).map(stepDoc),
  });
};

const triggersDoc = (model: EditorModel): Doc | undefined => {
  const on = model.on;
  if (!on) return undefined;
  const out: Doc = {};
  if (on.push)
    out.push = compact({
      branches: nonEmpty(on.push.branches),
      paths: nonEmpty(on.push.paths),
      ignore_paths: nonEmpty(on.push.ignore_paths),
    });
  if (on.tag) out.tag = compact({ tags: nonEmpty(on.tag.tags) });
  if (on.merge_request)
    out.merge_request = compact({
      branches: nonEmpty(on.merge_request.branches ?? on.merge_request.targets),
      draft: on.merge_request.draft,
    });
  if (on.schedule?.length)
    out.schedule = on.schedule.map((s) =>
      compact({ cron: s.cron, tz: s.tz, branch: s.branch }),
    );
  if (on.manual)
    out.manual = compact({
      inputs: nonEmpty(
        (on.manual.inputs ?? []).map((input) =>
          compact({
            code: input.code,
            name: input.name,
            type:
              input.type && input.type !== 'string' ? input.type : undefined,
            required: input.required,
            default: input.default,
            options: nonEmpty(input.options),
            description: input.description,
          }),
        ),
      ),
    });
  return Object.keys(out).length > 0 ? out : undefined;
};

/**
 * 序列化；includeEmptyStages=false 时略去没有作业的阶段（编译结果里不会有空阶段，
 * 用于与推导结果比较判断回声）。
 */
export const toYaml = (
  model: EditorModel,
  includeEmptyStages = true,
): string => {
  const stages = includeEmptyStages
    ? model.stages
    : model.stages.filter((s) => s.jobs.length > 0);
  const jobs: Doc = {};
  for (const stage of stages)
    for (const job of stage.jobs) jobs[job.name] = jobDoc(job, stage.name);
  const doc = compact({
    version: 1,
    name: model.name,
    on: triggersDoc(model),
    concurrency: model.concurrency?.group
      ? compact({
          group: model.concurrency.group,
          cancel_in_progress: model.concurrency.cancel_in_progress,
        })
      : undefined,
    variables: nonEmptyRecord(model.variables),
    timeout:
      model.timeout_s && model.timeout_s !== DEFAULT_PIPELINE_TIMEOUT_S
        ? formatDurationSpec(model.timeout_s)
        : undefined,
    stages: nonEmpty(stages.map((s) => s.name)),
  });
  doc.jobs = jobs;
  return stringify(doc, { lineWidth: 0 });
};
