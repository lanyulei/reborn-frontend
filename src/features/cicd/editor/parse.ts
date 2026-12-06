/**
 * 流水线 YAML → 画布模型。按后端 core/internal/biz/cicd/compile.go 的 yamlDoc 结构逐键读取，
 * 接受它支持的简写（列表写成单个字符串、runs_on / 服务直接写名字、tag 直接写列表）。
 *
 * 画布每次改动都会整份重新生成 YAML，所以这里宁可拒绝也不能看漏：遇到不认识的键、看不懂的取值，
 * 一律返回原因（画布不可用，回到 YAML 编辑），不会出现「画布打开了、保存时悄悄丢掉一段」。
 * 丢的只有排版与注释（hasComments 让界面提示一句）。
 */
import { isAlias, isMap, isScalar, isSeq, parseDocument, visit } from 'yaml';
import type { ManualInputJson, TriggersJson } from '@/services/cicd/typings';
import {
  type EditorJob,
  type EditorMatrix,
  type EditorModel,
  type EditorService,
  type EditorStage,
  type EditorStep,
  newId,
  parseCpu,
  parseDurationSpec,
  parseMemory,
} from './model';

/** 标量一律按原文取字符串（与后端 yamlAny 同口径），空 / null / ~ 为 null */
type Raw = null | string | Raw[] | { [key: string]: Raw };

export type ParseReason = 'syntax' | 'shape' | 'unknownKey' | 'value' | 'cycle';

export interface ParseResult {
  model?: EditorModel;
  /** 画布不可用的原因；detail 是出问题的位置（如 jobs.build.timeout） */
  reason?: ParseReason;
  detail?: string;
  /** YAML 里有注释（经画布改动后不会保留） */
  hasComments: boolean;
}

class Unsupported extends Error {
  constructor(
    readonly reason: ParseReason,
    readonly detail: string,
  ) {
    super(`${reason}: ${detail}`);
  }
}

const NULLS = new Set(['', '~', 'null', 'Null', 'NULL']);
const TRUE = new Set(['true', 'True', 'TRUE', 'yes', 'Yes', 'on', 'On', 'y']);
const FALSE = new Set([
  'false',
  'False',
  'FALSE',
  'no',
  'No',
  'off',
  'Off',
  'n',
]);

const toRaw = (
  node: unknown,
  doc: ReturnType<typeof parseDocument>,
  path: string,
): Raw => {
  if (node === null || node === undefined) return null;
  if (isAlias(node)) return toRaw(node.resolve(doc), doc, path);
  if (isScalar(node)) {
    const text = String(node.value ?? '');
    return node.type === 'PLAIN' && NULLS.has(text) ? null : text;
  }
  if (isSeq(node))
    return node.items.map((item, i) => toRaw(item, doc, `${path}[${i}]`));
  if (isMap(node)) {
    const out: { [key: string]: Raw } = {};
    for (const pair of node.items) {
      const key = toRaw(pair.key, doc, path);
      if (typeof key !== 'string') throw new Unsupported('shape', path);
      out[key] = toRaw(pair.value, doc, path ? `${path}.${key}` : key);
    }
    return out;
  }
  throw new Unsupported('shape', path);
};

type RawMap = { [key: string]: Raw };

const asMap = (v: Raw, path: string, keys: string[]): RawMap | undefined => {
  if (v === null) return undefined;
  if (typeof v !== 'object' || Array.isArray(v))
    throw new Unsupported('shape', path);
  for (const key of Object.keys(v))
    if (!keys.includes(key))
      throw new Unsupported('unknownKey', path ? `${path}.${key}` : key);
  return v;
};

const asStr = (v: Raw, path: string): string | undefined => {
  if (v === null) return undefined;
  if (typeof v !== 'string') throw new Unsupported('shape', path);
  return v;
};

/** 字符串列表，也接受单个字符串 */
const asList = (v: Raw, path: string): string[] | undefined => {
  if (v === null) return undefined;
  if (typeof v === 'string') return [v];
  if (!Array.isArray(v)) throw new Unsupported('shape', path);
  return v.map((item, i) => {
    if (typeof item !== 'string')
      throw new Unsupported('shape', `${path}[${i}]`);
    return item;
  });
};

const asBool = (v: Raw, path: string): boolean | undefined => {
  if (v === null) return undefined;
  if (typeof v === 'string') {
    if (TRUE.has(v)) return true;
    if (FALSE.has(v)) return false;
  }
  throw new Unsupported('value', path);
};

const asInt = (v: Raw, path: string): number | undefined => {
  if (v === null) return undefined;
  if (typeof v === 'string' && /^\d+$/.test(v)) return Number(v);
  throw new Unsupported('value', path);
};

/** 键 → 标量文本（env / variables / with） */
const asRecord = (v: Raw, path: string): Record<string, string> | undefined => {
  if (v === null) return undefined;
  if (typeof v !== 'object' || Array.isArray(v))
    throw new Unsupported('shape', path);
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(v)) {
    if (value !== null && typeof value !== 'string')
      throw new Unsupported('shape', `${path}.${key}`);
    out[key] = value ?? '';
  }
  return Object.keys(out).length > 0 ? out : undefined;
};

/** 时长 → 秒；0 / 缺省为 undefined。画布只认 2h / 1h30m / 90s / 纯数字 */
const asDuration = (v: Raw, path: string): number | undefined => {
  const text = asStr(v, path);
  if (text === undefined) return undefined;
  const seconds = parseDurationSpec(text);
  if (seconds === undefined) throw new Unsupported('value', path);
  return seconds || undefined;
};

const parseStep = (v: Raw, path: string): EditorStep => {
  const m = asMap(v, path, [
    'name',
    'run',
    'shell',
    'image',
    'uses',
    'with',
    'env',
    'if',
    'working_dir',
    'timeout',
    'continue_on_error',
  ]);
  if (!m) throw new Unsupported('shape', path);
  return {
    id: newId(),
    name: asStr(m.name ?? null, `${path}.name`),
    run: asStr(m.run ?? null, `${path}.run`),
    shell: asStr(m.shell ?? null, `${path}.shell`),
    image: asStr(m.image ?? null, `${path}.image`),
    uses: asStr(m.uses ?? null, `${path}.uses`),
    with: asRecord(m.with ?? null, `${path}.with`),
    env: asRecord(m.env ?? null, `${path}.env`),
    if: asStr(m.if ?? null, `${path}.if`)?.replace(/\s/g, '') || undefined,
    working_dir: asStr(m.working_dir ?? null, `${path}.working_dir`),
    timeout_s: asDuration(m.timeout ?? null, `${path}.timeout`),
    continue_on_error:
      asBool(m.continue_on_error ?? null, `${path}.continue_on_error`) ||
      undefined,
  };
};

const parseServices = (v: Raw, path: string): EditorService[] | undefined => {
  if (v === null) return undefined;
  if (typeof v !== 'object' || Array.isArray(v))
    throw new Unsupported('shape', path);
  const out = Object.entries(v).map(([name, raw]): EditorService => {
    const at = `${path}.${name}`;
    if (typeof raw === 'string') return { name, image: raw };
    const m = asMap(raw, at, ['image', 'env', 'command']);
    if (!m) throw new Unsupported('shape', at);
    return {
      name,
      image: asStr(m.image ?? null, `${at}.image`) ?? '',
      env: asRecord(m.env ?? null, `${at}.env`),
      command: asList(m.command ?? null, `${at}.command`),
    };
  });
  return out.length > 0 ? out : undefined;
};

const parseCombos = (
  v: Raw,
  path: string,
): Record<string, string>[] | undefined => {
  if (v === null) return undefined;
  if (!Array.isArray(v)) throw new Unsupported('shape', path);
  const out = v.map((item, i) => {
    const rec = asRecord(item, `${path}[${i}]`);
    if (!rec) throw new Unsupported('shape', `${path}[${i}]`);
    return rec;
  });
  return out.length > 0 ? out : undefined;
};

const parseStrategy = (v: Raw, path: string): EditorMatrix | undefined => {
  const m = asMap(v, path, ['matrix', 'fail_fast', 'max_parallel']);
  if (!m) return undefined;
  const matrix = m.matrix ?? null;
  if (matrix === null || typeof matrix !== 'object' || Array.isArray(matrix))
    throw new Unsupported('shape', `${path}.matrix`);
  const dims: EditorMatrix['dims'] = [];
  for (const [key, value] of Object.entries(matrix)) {
    if (key === 'include' || key === 'exclude') continue;
    // 维度必须是标量列表（后端不接受单个标量）
    if (!Array.isArray(value))
      throw new Unsupported('shape', `${path}.matrix.${key}`);
    dims.push({
      key,
      values: asList(value, `${path}.matrix.${key}`) ?? [],
    });
  }
  return {
    dims,
    include: parseCombos(matrix.include ?? null, `${path}.matrix.include`),
    exclude: parseCombos(matrix.exclude ?? null, `${path}.matrix.exclude`),
    fail_fast:
      asBool(m.fail_fast ?? null, `${path}.fail_fast`) === false
        ? false
        : undefined,
    max_parallel:
      asInt(m.max_parallel ?? null, `${path}.max_parallel`) || undefined,
  };
};

interface ParsedJob {
  job: EditorJob;
  stage: string;
  needs: string[];
}

const parseJob = (name: string, v: Raw, path: string): ParsedJob => {
  const m = asMap(v, path, [
    'stage',
    'needs',
    'if',
    'runs_on',
    'image',
    'resources',
    'services',
    'steps',
    'env',
    'uses',
    'with',
    'timeout',
    'strategy',
  ]);
  if (!m) throw new Unsupported('shape', path);
  const runsOnRaw = m.runs_on ?? null;
  const runsOnMap =
    typeof runsOnRaw === 'string'
      ? { zone: runsOnRaw }
      : asMap(runsOnRaw, `${path}.runs_on`, ['zone', 'labels', 'executor']);
  const zone = asStr(runsOnMap?.zone ?? null, `${path}.runs_on.zone`)?.trim();
  const labels = asList(runsOnMap?.labels ?? null, `${path}.runs_on.labels`);
  const executor = asStr(
    runsOnMap?.executor ?? null,
    `${path}.runs_on.executor`,
  )?.trim();
  const resources = asMap(m.resources ?? null, `${path}.resources`, [
    'cpu',
    'memory',
  ]);
  const cpu = parseCpu(asStr(resources?.cpu ?? null, `${path}.resources.cpu`));
  const memory = parseMemory(
    asStr(resources?.memory ?? null, `${path}.resources.memory`),
  );
  if (cpu === undefined)
    throw new Unsupported('value', `${path}.resources.cpu`);
  if (memory === undefined)
    throw new Unsupported('value', `${path}.resources.memory`);
  const stepsRaw = m.steps ?? null;
  if (stepsRaw !== null && !Array.isArray(stepsRaw))
    throw new Unsupported('shape', `${path}.steps`);
  const uses = asStr(m.uses ?? null, `${path}.uses`)?.trim() || undefined;
  return {
    stage: asStr(m.stage ?? null, `${path}.stage`)?.trim() ?? '',
    needs: asList(m.needs ?? null, `${path}.needs`) ?? [],
    job: {
      id: newId(),
      name,
      if: asStr(m.if ?? null, `${path}.if`)?.trim() || undefined,
      runs_on:
        zone || labels?.length || executor
          ? {
              zone: zone || undefined,
              labels: labels?.length ? labels : undefined,
              executor: executor || undefined,
            }
          : undefined,
      image: asStr(m.image ?? null, `${path}.image`)?.trim() || undefined,
      cpu_millis: cpu || undefined,
      memory_mib: memory || undefined,
      services: parseServices(m.services ?? null, `${path}.services`),
      env: asRecord(m.env ?? null, `${path}.env`),
      timeout_s: asDuration(m.timeout ?? null, `${path}.timeout`),
      steps: uses
        ? undefined
        : (stepsRaw ?? []).map((step, i) =>
            parseStep(step, `${path}.steps[${i}]`),
          ),
      uses,
      with: asRecord(m.with ?? null, `${path}.with`),
      strategy: parseStrategy(m.strategy ?? null, `${path}.strategy`),
    },
  };
};

const parseTriggers = (v: Raw): TriggersJson | undefined => {
  const on = asMap(v, 'on', [
    'push',
    'tag',
    'merge_request',
    'schedule',
    'manual',
  ]);
  if (!on) return undefined;
  const out: TriggersJson = {};
  // 与后端一致：键写了且不是空值（push: {} 也算）即开启；push: 后面什么都不写等于没开
  if (on.push !== undefined && on.push !== null) {
    const m = asMap(on.push, 'on.push', ['branches', 'paths', 'ignore_paths']);
    out.push = {
      branches: asList(m?.branches ?? null, 'on.push.branches'),
      paths: asList(m?.paths ?? null, 'on.push.paths'),
      ignore_paths: asList(m?.ignore_paths ?? null, 'on.push.ignore_paths'),
    };
  }
  if (on.tag !== undefined && on.tag !== null) {
    const tag = on.tag;
    out.tag = {
      tags: Array.isArray(tag)
        ? asList(tag, 'on.tag')
        : asList(asMap(tag, 'on.tag', ['tags'])?.tags ?? null, 'on.tag.tags'),
    };
  }
  if (on.merge_request !== undefined && on.merge_request !== null) {
    const m = asMap(on.merge_request, 'on.merge_request', [
      'branches',
      'draft',
    ]);
    out.merge_request = {
      branches: asList(m?.branches ?? null, 'on.merge_request.branches'),
      draft: asBool(m?.draft ?? null, 'on.merge_request.draft') || undefined,
    };
  }
  const schedule = on.schedule ?? null;
  if (schedule !== null) {
    if (!Array.isArray(schedule)) throw new Unsupported('shape', 'on.schedule');
    out.schedule = schedule.map((item, i) => {
      const at = `on.schedule[${i}]`;
      const m = asMap(item, at, ['cron', 'tz', 'branch']);
      if (!m) throw new Unsupported('shape', at);
      return {
        cron: asStr(m.cron ?? null, `${at}.cron`) ?? '',
        tz: asStr(m.tz ?? null, `${at}.tz`),
        branch: asStr(m.branch ?? null, `${at}.branch`),
      };
    });
  }
  if (on.manual !== undefined && on.manual !== null) {
    const m = asMap(on.manual, 'on.manual', ['inputs']);
    const inputs = m?.inputs ?? null;
    if (inputs !== null && !Array.isArray(inputs))
      throw new Unsupported('shape', 'on.manual.inputs');
    out.manual = {
      inputs: (inputs ?? []).map((item, i): ManualInputJson => {
        const at = `on.manual.inputs[${i}]`;
        const im = asMap(item, at, [
          'code',
          'name',
          'type',
          'required',
          'default',
          'options',
          'description',
        ]);
        if (!im) throw new Unsupported('shape', at);
        return {
          code: asStr(im.code ?? null, `${at}.code`) ?? '',
          name: asStr(im.name ?? null, `${at}.name`),
          type: asStr(im.type ?? null, `${at}.type`),
          required: asBool(im.required ?? null, `${at}.required`) || undefined,
          default: asStr(im.default ?? null, `${at}.default`),
          options: asList(im.options ?? null, `${at}.options`),
          description: asStr(im.description ?? null, `${at}.description`),
        };
      }),
    };
  }
  return out;
};

/** 把一个阶段的作业排成泳道：只依赖同阶段某个作业、且是它的第一个后继的，接在它后面 */
const toLanes = (list: ParsedJob[], stage: string): EditorJob[][] => {
  const names = new Set(list.map((p) => p.job.name));
  const follower = new Map<string, ParsedJob>();
  const followers = new Set<ParsedJob>();
  for (const p of list) {
    const [only] = p.needs;
    if (
      p.needs.length === 1 &&
      only !== p.job.name &&
      names.has(only) &&
      !follower.has(only)
    ) {
      follower.set(only, p);
      followers.add(p);
    }
  }
  const lanes = list
    .filter((p) => !followers.has(p))
    .map((head) => {
      const lane: EditorJob[] = [
        { ...head.job, needs: head.needs.length ? head.needs : undefined },
      ];
      for (
        let next = follower.get(head.job.name);
        next;
        next = follower.get(next.job.name)
      )
        lane.push(next.job);
      return lane;
    });
  // 互相依赖成环的作业排不进任何泳道
  if (lanes.flat().length !== list.length)
    throw new Unsupported('cycle', `stages.${stage}`);
  return lanes;
};

const hasComments = (doc: ReturnType<typeof parseDocument>): boolean => {
  let found = Boolean(doc.commentBefore || doc.comment);
  if (!found)
    visit(doc, (_, node) => {
      const n = node as {
        comment?: string | null;
        commentBefore?: string | null;
      };
      if (n?.comment || n?.commentBefore) {
        found = true;
        return visit.BREAK;
      }
      return undefined;
    });
  return found;
};

export const fromYaml = (text: string): ParseResult => {
  const doc = parseDocument(text, { schema: 'failsafe', merge: false });
  const comments = doc.errors.length === 0 && hasComments(doc);
  if (doc.errors.length > 0)
    return { reason: 'syntax', detail: '', hasComments: false };
  try {
    const top =
      asMap(toRaw(doc.contents, doc, ''), '', [
        'version',
        'name',
        'on',
        'concurrency',
        'variables',
        'timeout',
        'stages',
        'jobs',
      ]) ?? {};
    const concurrency = asMap(top.concurrency ?? null, 'concurrency', [
      'group',
      'cancel_in_progress',
    ]);
    const group = asStr(concurrency?.group ?? null, 'concurrency.group');
    const jobsRaw = top.jobs ?? null;
    if (
      jobsRaw !== null &&
      (typeof jobsRaw !== 'object' || Array.isArray(jobsRaw))
    )
      throw new Unsupported('shape', 'jobs');
    const parsed = Object.entries(jobsRaw ?? {}).map(([name, raw]) =>
      parseJob(name, raw, `jobs.${name}`),
    );
    // 阶段顺序：stages 列表优先，其余按首次出现（与编译器一致）
    const order = [...(asList(top.stages ?? null, 'stages') ?? [])];
    for (const p of parsed)
      if (p.stage && !order.includes(p.stage)) order.push(p.stage);
    const stages = [...new Set(order)].map(
      (name): EditorStage => ({
        id: newId(),
        name,
        lanes: toLanes(
          parsed.filter((p) => p.stage === name),
          name,
        ),
      }),
    );
    // 显式写出的 needs 恰好等于自动推导的结果（上一个有作业的阶段的全部作业）时，按自动处理：两者等价
    let prev: string[] = [];
    for (const stage of stages) {
      for (const lane of stage.lanes) {
        const head = lane[0];
        if (
          head.needs &&
          head.needs.length === prev.length &&
          head.needs.every((n) => prev.includes(n))
        )
          lane[0] = { ...head, needs: undefined };
      }
      const names = stage.lanes.flat().map((j) => j.name);
      if (names.length > 0) prev = names;
    }
    return {
      hasComments: comments,
      model: {
        name: asStr(top.name ?? null, 'name'),
        on: parseTriggers(top.on ?? null),
        concurrency: group
          ? {
              group,
              cancel_in_progress:
                asBool(
                  concurrency?.cancel_in_progress ?? null,
                  'concurrency.cancel_in_progress',
                ) || undefined,
            }
          : undefined,
        variables: asRecord(top.variables ?? null, 'variables'),
        timeout_s: asDuration(top.timeout ?? null, 'timeout'),
        stages,
        loose: parsed
          .filter((p) => !p.stage)
          .map((p) => ({
            ...p.job,
            needs: p.needs.length ? p.needs : undefined,
          })),
      },
    };
  } catch (error) {
    if (error instanceof Unsupported)
      return {
        reason: error.reason,
        detail: error.detail,
        hasComments: comments,
      };
    throw error;
  }
};
