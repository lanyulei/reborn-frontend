/** 快速执行：检查结果展示（主机数与清单、高危命令规则命中、审批提示） */
import { Alert, Collapse } from 'antd';
import type React from 'react';
import type { JobAdhocCheck } from '@/services/job/typings';
import { useT } from '@/utils/i18n';
import { HostTable, summarizeHosts } from '../components/HostTable';
import { JOB_LIMITS } from '../components/meta';
import { RiskHits } from '../components/RiskHits';
import { useJobStyles } from '../components/styles';
import { isSubmittable } from './helpers';

/** 检查结果：主机数与清单、高危命令规则命中、审批提示 */
export const CheckResult: React.FC<{ check: JobAdhocCheck }> = ({ check }) => {
  const t = useT();
  const { styles } = useJobStyles();
  const hosts = check.hosts ?? [];
  const summary = summarizeHosts(hosts);
  const maxHosts = check.maxHosts || JOB_LIMITS.targetCiMax;
  const reasons = check.approvalReasons ?? [];
  const hits = check.riskHits ?? [];
  return (
    <div>
      <div className={styles.hostCount}>
        {t('pages.job.run.hostCount', { n: summary.runnable })}
      </div>
      {(check.truncated || summary.total > maxHosts) && (
        <Alert
          type="error"
          showIcon
          title={t('pages.job.hosts.truncated', { max: maxHosts })}
          style={{ marginTop: 8 }}
        />
      )}
      {summary.problems > 0 && (
        <Alert
          type="error"
          showIcon
          title={t('pages.job.run.problems', { n: summary.problems })}
          style={{ marginTop: 8 }}
        />
      )}
      {summary.total === 0 && (
        <Alert
          type="error"
          showIcon
          title={t('pages.job.run.noHosts')}
          style={{ marginTop: 8 }}
        />
      )}
      {summary.total > 0 && (
        <Collapse
          ghost
          size="small"
          style={{ marginTop: 4 }}
          // 有不能执行的主机时直接展开，便于定位
          defaultActiveKey={summary.problems > 0 ? ['hosts'] : []}
          items={[
            {
              key: 'hosts',
              label: t('pages.job.run.hostList', { n: summary.total }),
              children: <HostTable hosts={hosts} pageSize={8} />,
            },
          ]}
        />
      )}
      {hits.length > 0 && (
        <Alert
          type={check.blocked ? 'error' : 'warning'}
          showIcon
          title={t(
            check.blocked
              ? 'pages.job.adhoc.check.blocked'
              : 'pages.job.adhoc.check.riskHits',
          )}
          description={<RiskHits hits={hits} />}
          style={{ marginTop: 8 }}
        />
      )}
      {reasons.length > 0 &&
        (check.approvalReady ? (
          <Alert
            type="info"
            showIcon
            title={t('pages.job.approval.notice', {
              reasons: reasons.join(t('pages.job.common.separator')),
            })}
            style={{ marginTop: 8 }}
          />
        ) : (
          <Alert
            type="error"
            showIcon
            title={t('pages.job.approval.unavailable')}
            description={reasons.join(t('pages.job.common.separator'))}
            style={{ marginTop: 8 }}
          />
        ))}
      {isSubmittable(check) && hits.length === 0 && reasons.length === 0 && (
        <Alert
          type="success"
          showIcon
          title={t('pages.job.adhoc.check.ok')}
          style={{ marginTop: 8 }}
        />
      )}
    </div>
  );
};
