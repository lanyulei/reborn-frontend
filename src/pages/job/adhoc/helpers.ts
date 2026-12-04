/** 快速执行：表单值类型与初值、提交体组装、字节数校验、检查结果能否提交的判定 */
import type { JobAdhocBody } from '@/services/job/execution';
import type {
  JobAdhoc,
  JobAdhocCheck,
  JobAdhocKind,
  JobInterpreter,
} from '@/services/job/typings';
import { byteLength } from '../components/format';
import { summarizeHosts } from '../components/HostTable';
import { JOB_LIMITS } from '../components/meta';
import {
  buildTarget,
  TARGET_INITIAL,
  type TargetFormValues,
} from '../components/TargetFields';
import type { UploadedFile } from './FileField';

type ScriptSource = 'inline' | 'library';

export interface AdhocFormValues extends TargetFormValues {
  kind: JobAdhocKind;
  credentialId?: string;
  command?: string;
  scriptSource: ScriptSource;
  scriptId?: string;
  interpreter: JobInterpreter;
  script?: string;
  scriptArgs?: string;
  file?: UploadedFile;
  fileName?: string;
  dest?: string;
  /** 文件权限（与目标主机的选择方式 mode 区分） */
  fileMode?: string;
  forks: number;
  timeoutS: number;
  port: number;
  become?: boolean;
  batchSize?: number;
  maxFailPercent?: number;
  runnerZone?: string;
}

export const DEFAULTS: AdhocFormValues = {
  ...TARGET_INITIAL,
  kind: 2,
  scriptSource: 'inline',
  interpreter: 'bash',
  fileMode: '0644',
  forks: JOB_LIMITS.forks.default,
  timeoutS: JOB_LIMITS.timeoutS.default,
  port: JOB_LIMITS.port.default,
  become: false,
  batchSize: 0,
  maxFailPercent: 0,
};

/** 确认弹窗里预览的行数 */
export const PREVIEW_LINES = 5;

const buildAdhoc = (values: AdhocFormValues): JobAdhoc => {
  switch (values.kind) {
    case 2:
      return { command: values.command ?? '' };
    case 3:
      return values.scriptSource === 'library'
        ? {
            scriptId: values.scriptId ?? '',
            scriptArgs: values.scriptArgs?.trim() ?? '',
          }
        : {
            script: values.script ?? '',
            interpreter: values.interpreter,
            scriptArgs: values.scriptArgs?.trim() ?? '',
          };
    default:
      return {
        // 检查时可不带文件
        fileId: values.file?.id ?? '',
        fileName: values.fileName?.trim() ?? '',
        dest: values.dest?.trim() ?? '',
        mode: values.fileMode?.trim() || '0644',
      };
  }
};

export const buildBody = (
  values: AdhocFormValues,
): Omit<JobAdhocBody, 'requestId'> => ({
  kind: values.kind,
  adhoc: buildAdhoc(values),
  target: buildTarget(values),
  credentialId: values.credentialId ?? '',
  options: {
    forks: values.forks,
    timeoutS: values.timeoutS,
    port: values.port,
    become: values.become ?? false,
    batchSize: values.batchSize ?? 0,
    maxFailPercent: values.batchSize ? (values.maxFailPercent ?? 0) : 0,
  },
  runnerZone: values.runnerZone?.trim() ?? '',
});

/** 字节数上限校验（后端按 UTF-8 字节限长） */
export const maxBytes = (max: number, message: string) => ({
  validator: (_: unknown, value?: string) =>
    byteLength(value) <= max
      ? Promise.resolve()
      : Promise.reject(new Error(message)),
});

/** 检查结果能否提交 */
export const isSubmittable = (check: JobAdhocCheck): boolean => {
  const summary = summarizeHosts(check.hosts ?? []);
  const maxHosts = check.maxHosts || JOB_LIMITS.targetCiMax;
  return !(
    check.blocked ||
    check.truncated ||
    summary.total > maxHosts ||
    summary.problems > 0 ||
    summary.runnable === 0 ||
    ((check.approvalReasons?.length ?? 0) > 0 && !check.approvalReady)
  );
};
