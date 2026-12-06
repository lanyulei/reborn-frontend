/**
 * 画布模型 → 流水线 YAML（后端 core/internal/biz/cicd/compile.go 的 yamlDoc 结构）。
 * 省略空值与缺省值。needs：泳道内串行的作业写 [前一个]，指定了前置作业的照写，其余不写（编译器按上一阶段推导）。
 */
import { stringify } from 'yaml';
import type { EditorJob, EditorMatrix, EditorModel, EditorStep } from './model';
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

const strategyDoc = (m: EditorMatrix | undefined): Doc | undefined => {
  if (!m) return undefined;
  const matrix: Doc = {};
  for (const d of m.dims) matrix[d.key] = d.values;
  if (m.exclude?.length) matrix.exclude = m.exclude;
  if (m.include?.length) matrix.include = m.include;
  if (Object.keys(matrix).length === 0) return undefined;
  const out: Doc = { matrix };
  // fail_fast 缺省为 true：只有显式关掉才写
  if (m.fail_fast === false) out.fail_fast = false;
  if (m.max_parallel) out.max_parallel = m.max_parallel;
  return out;
};

const jobDoc = (job: EditorJob, stage: string, after?: EditorJob): Doc => {
  const base: Doc = {
    stage,
    needs: after ? [after.name] : nonEmpty(job.needs),
    if: job.if,
    strategy: strategyDoc(job.strategy),
  };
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
    executor: job.runs_on?.executor,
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

/** 序列化。没有作业的阶段也写进 stages 列表（编译器允许，重新打开时还在）。 */
export const toYaml = (model: EditorModel): string => {
  const stages = model.stages;
  const jobs: Doc = {};
  for (const stage of stages)
    for (const lane of stage.lanes)
      lane.forEach((job, i) => {
        jobs[job.name] = jobDoc(job, stage.name, lane[i - 1]);
      });
  for (const job of model.loose) jobs[job.name] = jobDoc(job, '');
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
