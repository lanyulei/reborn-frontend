/**
 * 治理（策略 / 豁免 / 派生放行 / 模板版本）的枚举元数据：只保存结构与 i18n 键（文案在 locales/<lang>/cicdPolicy.ts）。
 */
import type {
  ForkRequestStatus,
  PolicyHitResult,
  PolicyKind,
  PolicyMode,
  PolicyScope,
  TemplateVersionStatus,
} from '@/services/cicd/typingsPolicy';
import type { EnumMeta } from '@/utils/i18n';

export const POLICY_KIND_META: EnumMeta<PolicyKind> = {
  required_step: { textId: 'enum.cicd.policyKind.required_step' },
  image_allowlist: { textId: 'enum.cicd.policyKind.image_allowlist' },
  quality_gate: { textId: 'enum.cicd.policyKind.quality_gate' },
  source_restriction: { textId: 'enum.cicd.policyKind.source_restriction' },
  release_window: { textId: 'enum.cicd.policyKind.release_window' },
  auto_deploy_scope: { textId: 'enum.cicd.policyKind.auto_deploy_scope' },
  rollback_approval: { textId: 'enum.cicd.policyKind.rollback_approval' },
  require_signature: { textId: 'enum.cicd.policyKind.require_signature' },
  require_sbom: { textId: 'enum.cicd.policyKind.require_sbom' },
};
export const POLICY_KIND_ORDER: readonly PolicyKind[] = [
  'required_step',
  'image_allowlist',
  'quality_gate',
  'source_restriction',
  'release_window',
  'auto_deploy_scope',
  'rollback_approval',
  'require_signature',
  'require_sbom',
];

export const POLICY_SCOPE_META: EnumMeta<PolicyScope> = {
  global: { textId: 'enum.cicd.policyScope.global' },
  project: { textId: 'enum.cicd.policyScope.project' },
  env_class: { textId: 'enum.cicd.policyScope.env_class' },
};
export const POLICY_SCOPE_ORDER: readonly PolicyScope[] = [
  'global',
  'project',
  'env_class',
];

export const POLICY_MODE_META: Record<
  PolicyMode,
  { textId: string; color: string }
> = {
  enforce: { textId: 'enum.cicd.policyMode.enforce', color: 'red' },
  audit: { textId: 'enum.cicd.policyMode.audit', color: 'gold' },
};
export const POLICY_MODE_ORDER: readonly PolicyMode[] = ['enforce', 'audit'];

export const HIT_RESULT_META: Record<
  PolicyHitResult,
  { textId: string; color: string }
> = {
  blocked: { textId: 'enum.cicd.hitResult.blocked', color: 'error' },
  audited: { textId: 'enum.cicd.hitResult.audited', color: 'warning' },
  exempted: { textId: 'enum.cicd.hitResult.exempted', color: 'default' },
};
export const HIT_RESULT_ORDER: readonly PolicyHitResult[] = [
  'blocked',
  'audited',
  'exempted',
];

export const FORK_STATUS_META: Record<
  ForkRequestStatus,
  { textId: string; color: string; status: EnumMeta[PropertyKey]['status'] }
> = {
  1: { textId: 'enum.cicd.forkStatus.1', color: 'warning', status: 'Warning' },
  2: { textId: 'enum.cicd.forkStatus.2', color: 'success', status: 'Success' },
  3: { textId: 'enum.cicd.forkStatus.3', color: 'error', status: 'Error' },
};
export const FORK_STATUS_ORDER: readonly ForkRequestStatus[] = [1, 2, 3];

export const TEMPLATE_STATUS_META: Record<
  TemplateVersionStatus,
  { textId: string; color: string }
> = {
  draft: { textId: 'enum.cicd.tplStatus.draft', color: 'default' },
  canary: { textId: 'enum.cicd.tplStatus.canary', color: 'warning' },
  released: { textId: 'enum.cicd.tplStatus.released', color: 'success' },
  withdrawn: { textId: 'enum.cicd.tplStatus.withdrawn', color: 'default' },
};

/** 策略参数里的「一周几天」选项：0 = 周日 */
export const WEEK_DAYS: readonly number[] = [1, 2, 3, 4, 5, 6, 0];

/** 模板适用语言选项（与后端识别结果一致） */
export const TEMPLATE_LANGUAGES = [
  'go',
  'java',
  'node',
  'static',
  'python',
  'unknown',
] as const;

/** 模板标识格式 */
export const TEMPLATE_KEY_REGEX = /^[a-z][a-z0-9-]{0,31}$/;

/** 豁免：原因长度、最长期限 */
export const EXEMPTION_LIMITS = {
  reasonMin: 4,
  reasonMax: 512,
  maxDays: 90,
} as const;
