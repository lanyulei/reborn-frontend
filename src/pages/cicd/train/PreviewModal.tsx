/**
 * 发布单汇总预览：环境锁定 / 审批 / 批数提示，逐条目折叠面板（目标、镜像变化、集群 Diff；无法预览时显示原因）。
 */
import {
  Alert,
  Collapse,
  Modal,
  Skeleton,
  Space,
  Table,
  Tag,
  theme,
} from 'antd';
import type React from 'react';
import { YamlDiff } from '@/components/YamlEditor';
import { useCicdStyles } from '@/features/cicd/styles';
import { TrainItemStatusTag } from '@/features/cicd/train';
import { getCicdErrorMessage } from '@/services/cicd/request';
import type { CicdReleaseTargetPreview } from '@/services/cicd/typings';
import type { CicdReleaseTrainPreview } from '@/services/cicd/typingsTrain';
import { useT } from '@/utils/i18n';

const TargetTable: React.FC<{ targets?: CicdReleaseTargetPreview[] }> = ({
  targets,
}) => {
  const t = useT();
  const { styles } = useCicdStyles();
  const { token } = theme.useToken();
  return (
    <Table<CicdReleaseTargetPreview>
      size="small"
      rowKey={(r, i) => `${r.clusterId}-${r.namespace}-${i}`}
      pagination={false}
      dataSource={targets ?? []}
      columns={[
        {
          title: t('pages.cicd.release.target.cluster'),
          dataIndex: 'clusterName',
          render: (_, r) => (
            <div>
              <div>{r.clusterName ?? r.clusterId}</div>
              <div className={styles.cellSub}>{r.namespace}</div>
            </div>
          ),
        },
        {
          title: t('pages.cicd.release.target.workload'),
          dataIndex: 'workload',
          render: (v: string) => (
            <span className={styles.code}>{v || t('common.empty')}</span>
          ),
        },
        {
          title: t('pages.cicd.release.target.image'),
          dataIndex: 'image',
          render: (_, r) => (
            <div>
              {r.currentImage && (
                <div
                  className={styles.cellSub}
                  style={{ textDecoration: 'line-through' }}
                >
                  {r.currentImage}
                </div>
              )}
              <div className={styles.code}>{r.image || t('common.empty')}</div>
              {r.approvalRequired && (
                <Tag color="gold" style={{ marginTop: 4 }}>
                  {t('pages.cicd.release.target.clusterApproval')}
                </Tag>
              )}
              {r.error && (
                <div
                  className={styles.cellSub}
                  style={{ color: token.colorWarning }}
                >
                  {r.error}
                </div>
              )}
            </div>
          ),
        },
      ]}
      expandable={{
        rowExpandable: (r) => Boolean(r.beforeYaml || r.afterYaml),
        expandedRowRender: (r) => (
          <YamlDiff
            before={r.beforeYaml ?? ''}
            after={r.afterYaml ?? ''}
            maxHeight={360}
          />
        ),
      }}
    />
  );
};

export const PreviewModal: React.FC<{
  title: string;
  preview?: CicdReleaseTrainPreview;
  loading: boolean;
  error?: unknown;
  onClose: () => void;
}> = ({ title, preview, loading, error, onClose }) => {
  const t = useT();
  const { styles } = useCicdStyles();
  return (
    <Modal
      open
      width={860}
      title={t('pages.cicd.train.preview.title', { title })}
      footer={null}
      onCancel={onClose}
      destroyOnHidden
    >
      {error ? (
        <Alert type="error" showIcon title={getCicdErrorMessage(error)} />
      ) : loading || !preview ? (
        <Skeleton active paragraph={{ rows: 6 }} />
      ) : (
        <>
          {preview.locked && (
            <Alert
              type="error"
              showIcon
              style={{ marginBottom: 12 }}
              title={t('pages.cicd.release.modal.locked')}
              description={preview.lockHint}
            />
          )}
          {preview.approvalRequired && (
            <Alert
              type="info"
              showIcon
              style={{ marginBottom: 12 }}
              title={t('pages.cicd.train.preview.approval', {
                template: preview.approvalTemplateName ?? '',
              })}
            />
          )}
          <div className={styles.secondary} style={{ marginBottom: 12 }}>
            {t('pages.cicd.train.preview.summary', {
              items: preview.items?.length ?? 0,
              batches: preview.batchTotal ?? 0,
            })}
          </div>
          <Collapse
            size="small"
            items={(preview.items ?? []).map((it, i) => ({
              key: it.item.appId || String(i),
              label: (
                <Space size={8} wrap>
                  <span>{it.item.appName || it.item.appId}</span>
                  <span className={styles.code}>{it.item.versionName}</span>
                  <Tag style={{ marginInlineEnd: 0 }}>
                    {t('pages.cicd.train.batchNo', { n: it.item.batch || 1 })}
                  </Tag>
                  <TrainItemStatusTag status={it.item.status} />
                </Space>
              ),
              children: it.error ? (
                <Alert type="warning" showIcon title={it.error} />
              ) : (
                <>
                  {it.preview?.promotionOk === false && (
                    <Alert
                      type="warning"
                      showIcon
                      style={{ marginBottom: 12 }}
                      title={t('pages.cicd.release.modal.promotionBlocked')}
                      description={it.preview.promotionHint}
                    />
                  )}
                  {it.preview?.configChanged && (
                    <Alert
                      type="info"
                      showIcon
                      style={{ marginBottom: 12 }}
                      title={t('pages.cicd.release.modal.configChanged')}
                    />
                  )}
                  <TargetTable targets={it.preview?.targets} />
                </>
              ),
            }))}
          />
        </>
      )}
    </Modal>
  );
};
