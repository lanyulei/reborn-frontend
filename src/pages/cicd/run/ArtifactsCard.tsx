/**
 * 运行制品卡：ListCicdRunArtifacts 的只读元数据（名称、作业、大小、条目数、摘要、上传 / 到期时间）。
 * 没有制品时不渲染；运行结束后重新取一次（上传在作业末尾完成）。
 */
import { useQuery } from '@umijs/max';
import { Card, Table, Tooltip, Typography } from 'antd';
import type React from 'react';
import { formatTime } from '@/features/cicd/format';
import { useCicdStyles } from '@/features/cicd/styles';
import { listCicdRunArtifacts } from '@/services/cicd/artifact';
import type { CicdRunArtifact } from '@/services/cicd/typingsInsight';
import { formatBytes } from '@/utils/format';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

export const ArtifactsCard: React.FC<{ runId: string; finished: boolean }> = ({
  runId,
  finished,
}) => {
  const t = useT();
  const { styles } = useCicdStyles();
  const { data } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'run', runId, 'artifacts', finished],
    queryFn: async () => {
      try {
        return (
          (await listCicdRunArtifacts(runId, { silent: true })).items ?? []
        );
      } catch {
        return [];
      }
    },
    placeholderData: (previous) => previous,
  });
  const items = data ?? [];
  if (items.length === 0) return null;
  return (
    <Card
      variant="outlined"
      title={t('pages.cicd.run.artifacts')}
      style={{ marginTop: 16 }}
      extra={
        <Tooltip title={t('pages.cicd.run.artifacts.hint')}>
          <span className={styles.hint}>{items.length}</span>
        </Tooltip>
      }
    >
      <Table<CicdRunArtifact>
        rowKey={(a) => `${a.jobId ?? ''}/${a.name}`}
        size="small"
        pagination={false}
        dataSource={items}
        columns={[
          {
            title: t('pages.cicd.run.artifact.name'),
            dataIndex: 'name',
            render: (_, a) => (
              <div>
                <span className={styles.code}>{a.name}</span>
                {a.sha256 && (
                  <div className={styles.cellSub}>
                    <Typography.Text
                      className={styles.code}
                      copyable={{ text: a.sha256 }}
                    >
                      sha256:{a.sha256.slice(0, 12)}
                    </Typography.Text>
                  </div>
                )}
              </div>
            ),
          },
          {
            title: t('pages.cicd.run.artifact.job'),
            dataIndex: 'jobName',
            width: 160,
          },
          {
            title: t('pages.cicd.run.artifact.size'),
            dataIndex: 'bytes',
            width: 110,
            render: (_, a) => (
              <span className={styles.tabular}>
                {formatBytes(a.bytes) || t('common.empty')}
              </span>
            ),
          },
          {
            title: t('pages.cicd.run.artifact.entries'),
            dataIndex: 'entries',
            width: 90,
            render: (_, a) => (
              <span className={styles.tabular}>{a.entries ?? 0}</span>
            ),
          },
          {
            title: t('common.column.createTime'),
            dataIndex: 'createTime',
            width: 170,
            render: (_, a) => formatTime(a.createTime),
          },
          {
            title: t('pages.cicd.run.artifact.expire'),
            dataIndex: 'expireTime',
            width: 170,
            render: (_, a) =>
              a.expireTime ? formatTime(a.expireTime) : t('common.empty'),
          },
        ]}
      />
    </Card>
  );
};
