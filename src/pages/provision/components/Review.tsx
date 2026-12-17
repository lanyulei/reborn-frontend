/** 审批相关的展示：守卫发现（为什么被拦截 / 要升级审批）与审批记录；计划与销毁许可共用。 */
import { Tag } from 'antd';
import type React from 'react';
import type {
  ProvisionApproval,
  ProvisionGuardFinding,
} from '@/services/provision/typings';
import { formatTime } from '@/utils/format';
import { useT } from '@/utils/i18n';
import { useUserText } from './hooks';
import { CASCADE_KIND_META, GUARD_LEVEL_META, GUARD_RULE_META } from './meta';
import { useProvisionStyles } from './styles';
import { Code } from './tags';

const LEVEL_ORDER = { block: 0, elevated: 1, warn: 2 } as const;

export const GuardList: React.FC<{ findings?: ProvisionGuardFinding[] }> = ({
  findings,
}) => {
  const t = useT();
  const { styles } = useProvisionStyles();
  const sorted = [...(findings ?? [])].sort(
    (a, b) => (LEVEL_ORDER[a.level] ?? 9) - (LEVEL_ORDER[b.level] ?? 9),
  );
  if (sorted.length === 0) {
    return (
      <span className={styles.hint}>{t('pages.provision.guard.none')}</span>
    );
  }
  return (
    <div>
      {sorted.map((finding, index) => {
        const level = GUARD_LEVEL_META[finding.level];
        const rule = GUARD_RULE_META[finding.rule];
        return (
          <div
            // biome-ignore lint/suspicious/noArrayIndexKey: 同一规则可以有多条内容相同的发现，列表只读不重排
            key={`${index}:${finding.rule}:${finding.address ?? ''}`}
            className={styles.entry}
          >
            <div>
              <Tag color={level?.color}>
                {level ? t(level.textId) : finding.level}
              </Tag>
              {rule ? t(rule.textId) : finding.rule}
              {finding.address && (
                <div>
                  <Code>{finding.address}</Code>
                </div>
              )}
              {finding.detail && (
                <div className={styles.hint}>{finding.detail}</div>
              )}
              {(finding.cascade?.length ?? 0) > 0 && (
                // 连带删除：这类资源被销毁时，云上会跟着一起没了的东西
                <div>
                  {t('pages.provision.guard.cascadeOf', {
                    count: finding.count ?? 1,
                  })}
                  {finding.cascade
                    ?.map((kind) =>
                      CASCADE_KIND_META[kind]
                        ? t(CASCADE_KIND_META[kind].textId)
                        : kind,
                    )
                    .join(t('pages.provision.common.listSeparator'))}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export const ApprovalList: React.FC<{ approvals?: ProvisionApproval[] }> = ({
  approvals,
}) => {
  const t = useT();
  const { styles } = useProvisionStyles();
  const userText = useUserText();
  if (!approvals?.length) {
    return (
      <span className={styles.hint}>{t('pages.provision.approval.none')}</span>
    );
  }
  return (
    <div>
      {approvals.map((approval) => (
        <div key={approval.userId} className={styles.entry}>
          <div>
            <Tag color={approval.approved ? 'success' : 'error'}>
              {t(
                approval.approved
                  ? 'pages.provision.approval.approved'
                  : 'pages.provision.approval.rejected',
              )}
            </Tag>
            {userText(approval.userId)}
            {approval.elevated && (
              <Tag style={{ marginInlineStart: 8 }}>
                {t('pages.provision.approval.elevated')}
              </Tag>
            )}
            <span className={styles.hint} style={{ marginInlineStart: 8 }}>
              {formatTime(approval.createTime)}
            </span>
            {approval.comment && <div>{approval.comment}</div>}
          </div>
        </div>
      ))}
    </div>
  );
};
