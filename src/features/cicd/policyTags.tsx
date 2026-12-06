/**
 * 治理页面共享的小标签：策略模式、命中结果、派生放行状态、模板版本状态、策略作用范围。
 */
import { Tag } from 'antd';
import type React from 'react';
import type {
  CicdPolicySpec,
  ForkRequestStatus,
  PolicyHitResult,
  PolicyMode,
  TemplateVersionStatus,
} from '@/services/cicd/typingsPolicy';
import { useEnumText, useT } from '@/utils/i18n';
import { ENV_CLASS_META } from './meta';
import {
  FORK_STATUS_META,
  HIT_RESULT_META,
  POLICY_MODE_META,
  POLICY_SCOPE_META,
  TEMPLATE_STATUS_META,
} from './policyMeta';
import { EnvClassTag } from './tags';

/** 策略模式：拦截 / 仅提示（试运行） */
export const PolicyModeTag: React.FC<{ mode?: PolicyMode }> = ({ mode }) => {
  const t = useT();
  const meta = mode ? POLICY_MODE_META[mode] : undefined;
  if (!mode || !meta) return t('common.empty');
  return (
    <Tag color={meta.color} style={{ marginInlineEnd: 0 }}>
      {t(meta.textId)}
    </Tag>
  );
};

/** 命中结果 */
export const HitResultTag: React.FC<{ result?: PolicyHitResult }> = ({
  result,
}) => {
  const t = useT();
  const meta = result ? HIT_RESULT_META[result] : undefined;
  if (!result || !meta) return t('common.empty');
  return (
    <Tag color={meta.color} style={{ marginInlineEnd: 0 }}>
      {t(meta.textId)}
    </Tag>
  );
};

/** 派生放行状态 */
export const ForkStatusTag: React.FC<{ status?: ForkRequestStatus }> = ({
  status,
}) => {
  const t = useT();
  const meta = status ? FORK_STATUS_META[status] : undefined;
  if (!status || !meta) return t('common.empty');
  return (
    <Tag color={meta.color} style={{ marginInlineEnd: 0 }}>
      {t(meta.textId)}
    </Tag>
  );
};

/** 模板版本状态；内置 0 版没有状态字段，显示「内置」 */
export const TemplateStatusTag: React.FC<{
  status?: TemplateVersionStatus;
  version?: number;
}> = ({ status, version }) => {
  const t = useT();
  if (!status && version === 0)
    return (
      <Tag color="blue" style={{ marginInlineEnd: 0 }}>
        {t('enum.cicd.tplStatus.builtin')}
      </Tag>
    );
  const meta = status ? TEMPLATE_STATUS_META[status] : undefined;
  if (!status || !meta) return t('common.empty');
  return (
    <Tag color={meta.color} style={{ marginInlineEnd: 0 }}>
      {t(meta.textId)}
    </Tag>
  );
};

/** 策略作用范围：全局 / 项目名 / 环境类别 */
export const PolicyScopeText: React.FC<{
  spec: Pick<CicdPolicySpec, 'scope' | 'envClass'>;
  projectName?: string;
}> = ({ spec, projectName }) => {
  const t = useT();
  const scopeText = useEnumText(POLICY_SCOPE_META);
  if (spec.scope === 'project')
    return <>{projectName || t('enum.cicd.policyScope.project')}</>;
  if (
    spec.scope === 'env_class' &&
    spec.envClass &&
    ENV_CLASS_META[spec.envClass]
  )
    return <EnvClassTag envClass={spec.envClass} />;
  return <>{scopeText(spec.scope)}</>;
};
