/**
 * 发布弹窗：选版本 / 回滚目标 / 只应用配置 → 预览（目标、镜像变化、Diff、审批与晋级检查、锁定）→ 发起。
 */
import { CheckCircleOutlined, WarningOutlined } from '@ant-design/icons';
import { history, useQuery } from '@umijs/max';
import {
  Alert,
  App,
  Checkbox,
  Collapse,
  Descriptions,
  Modal,
  Radio,
  Select,
  Skeleton,
  Space,
  Table,
  Tag,
  Typography,
  theme,
} from 'antd';
import type React from 'react';
import { useMemo, useState } from 'react';
import { YamlDiff } from '@/components/YamlEditor';
import { formatTime, shortSha } from '@/features/cicd/format';
import { RELEASE_KIND_META } from '@/features/cicd/meta';
import {
  RolloutPhaseTag,
  RolloutStrategyTag,
  rolloutStepText,
} from '@/features/cicd/rollout';
import { useCicdStyles } from '@/features/cicd/styles';
import { EnvClassTag } from '@/features/cicd/tags';
import { listCicdVersions } from '@/services/cicd/application';
import {
  createCicdRelease,
  listCicdReleases,
  previewCicdRelease,
} from '@/services/cicd/release';
import { getCicdErrorMessage } from '@/services/cicd/request';
import type {
  CicdAppEnv,
  CicdRelease,
  CicdReleasePreview,
  CicdReleaseTargetPreview,
  CicdVersion,
  ReleaseKind,
} from '@/services/cicd/typings';
import type { CicdGitOpsFilePreview } from '@/services/cicd/typingsRollout';
import { useEnumText, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { randomUUID } from '@/utils/uuid';

/** 差异行还原成前后两份文本交给 YamlDiff（与模板版本比较同一做法；"!" 截断说明两边都保留） */
const diffSides = (
  lines: CicdGitOpsFilePreview['lines'],
): { before: string; after: string } => ({
  before: (lines ?? [])
    .filter((l) => l.op !== '+')
    .map((l) => l.text ?? '')
    .join('\n'),
  after: (lines ?? [])
    .filter((l) => l.op !== '-')
    .map((l) => l.text ?? '')
    .join('\n'),
});

export const ReleaseModal: React.FC<{
  appId: string;
  appName: string;
  env: CicdAppEnv;
  /** 预选：发布某个版本 / 回滚到某次发布 */
  preset?: { kind: ReleaseKind; versionId?: string; releaseId?: string };
  onClose: () => void;
  onCreated?: (release: CicdRelease) => void;
}> = ({ appId, appName, env, preset, onClose, onCreated }) => {
  const t = useT();
  const { message } = App.useApp();
  const { styles } = useCicdStyles();
  const { token } = theme.useToken();
  const kindText = useEnumText(RELEASE_KIND_META);
  const [kind, setKind] = useState<ReleaseKind>(preset?.kind ?? 1);
  const [versionId, setVersionId] = useState<string | undefined>(
    preset?.versionId,
  );
  const [releaseId, setReleaseId] = useState<string | undefined>(
    preset?.releaseId,
  );
  const [skip, setSkip] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const versions = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'release-modal', 'versions', appId],
    queryFn: async () =>
      (
        await listCicdVersions(
          appId,
          { page: 1, pageSize: 50 },
          { silent: true },
        )
      ).items ?? [],
  });
  const history_ = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'release-modal', 'history', appId, env.envId],
    queryFn: async () =>
      (
        await listCicdReleases(
          { page: 1, pageSize: 20, appId, envId: env.envId, statuses: [4] },
          { silent: true },
        )
      ).items ?? [],
    enabled: kind === 2,
  });

  const canPreview =
    kind === 3 ||
    (kind === 1 && Boolean(versionId)) ||
    (kind === 2 && Boolean(releaseId));

  // 换条件重新预览期间保留上一次的预览（placeholderData）；失败则清空并显示错误
  const previewQuery = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: [
      'cicd',
      'release-modal',
      'preview',
      appId,
      env.envId,
      kind,
      kind === 1 ? (versionId ?? '') : '',
      kind === 2 ? (releaseId ?? '') : '',
    ],
    queryFn: () =>
      previewCicdRelease({
        appId,
        envId: env.envId,
        kind,
        versionId: kind === 1 ? versionId : undefined,
        releaseId: kind === 2 ? releaseId : undefined,
      }),
    enabled: canPreview,
    placeholderData: (previous) => previous,
  });
  const preview: CicdReleasePreview | undefined = canPreview
    ? previewQuery.data
    : undefined;
  const previewing = canPreview && previewQuery.isFetching;
  const previewError =
    canPreview && previewQuery.isError
      ? getCicdErrorMessage(previewQuery.error)
      : undefined;

  const blocked =
    Boolean(preview?.locked) || (preview?.promotionOk === false && !skip);

  const submit = async () => {
    setSubmitting(true);
    try {
      const { release } = await createCicdRelease(
        {
          appId,
          envId: env.envId,
          kind,
          versionId: kind === 1 ? versionId : undefined,
          releaseId: kind === 2 ? releaseId : undefined,
          skipPromotion: skip || undefined,
          requestId: randomUUID(),
        },
        { silent: true },
      );
      message.success(
        t(
          release.status === 1
            ? 'pages.cicd.release.submittedApproval'
            : 'pages.cicd.release.submitted',
        ),
      );
      onCreated?.(release);
      onClose();
      history.push(`/cicd/release/${release.id}`);
    } catch (error) {
      message.error(getCicdErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  const targetColumns = useMemo(
    () => [
      {
        title: t('pages.cicd.release.target.cluster'),
        dataIndex: 'clusterName',
        render: (_: unknown, r: CicdReleaseTargetPreview) => (
          <div>
            <div>{r.clusterName ?? r.clusterId}</div>
            <div className={styles.cellSub}>{r.namespace}</div>
          </div>
        ),
      },
      {
        title: t('pages.cicd.release.target.workload'),
        dataIndex: 'workload',
        render: (v: string, r: CicdReleaseTargetPreview) => (
          <div>
            <span className={styles.code}>{v || t('common.empty')}</span>
            {r.rollout && (
              <>
                <Space size={4} style={{ marginTop: 4, display: 'flex' }}>
                  <RolloutStrategyTag strategy={r.rollout.strategy} />
                  <RolloutPhaseTag phase={r.rollout.phase} />
                </Space>
                {(r.rollout.steps?.length ?? 0) > 0 && (
                  <div className={styles.cellSub}>
                    {r.rollout.steps
                      ?.map((s) => rolloutStepText(t, s))
                      .join(' → ')}
                  </div>
                )}
              </>
            )}
          </div>
        ),
      },
      {
        title: t('pages.cicd.release.target.image'),
        dataIndex: 'image',
        render: (_: unknown, r: CicdReleaseTargetPreview) => (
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
    ],
    [t, styles, token],
  );

  const versionLabel = (v: CicdVersion) =>
    `${v.name}${v.commitSha ? ` · ${shortSha(v.commitSha)}` : ''}${v.envs?.length ? ` · ${v.envs.join(', ')}` : ''}`;

  return (
    <Modal
      open
      width={760}
      title={
        <Space>
          {t('pages.cicd.release.modal.title', {
            app: appName,
            env: env.envName,
          })}
          <EnvClassTag envClass={env.envClass} />
        </Space>
      }
      okText={t('pages.cicd.release.modal.ok')}
      okButtonProps={{
        disabled: !canPreview || blocked || previewing || Boolean(previewError),
        danger: env.envClass === 'prod',
      }}
      confirmLoading={submitting}
      onOk={submit}
      onCancel={onClose}
      destroyOnHidden
    >
      <Radio.Group
        value={kind}
        onChange={(e) => {
          setKind(e.target.value as ReleaseKind);
          setSkip(false);
        }}
        optionType="button"
        options={[
          { value: 1, label: kindText(1) },
          { value: 2, label: kindText(2), disabled: !env.current },
          { value: 3, label: kindText(3), disabled: !env.current },
        ]}
        style={{ marginBottom: 16 }}
      />
      {kind === 1 && (
        <Select
          showSearch={{ optionFilterProp: 'label' }}
          style={{ width: '100%', marginBottom: 16 }}
          placeholder={t('pages.cicd.release.modal.pickVersion')}
          loading={versions.isLoading}
          value={versionId}
          onChange={setVersionId}
          options={(versions.data ?? []).map((v) => ({
            value: v.id,
            label: versionLabel(v),
          }))}
        />
      )}
      {kind === 2 && (
        <Select
          style={{ width: '100%', marginBottom: 16 }}
          placeholder={t('pages.cicd.release.modal.pickRelease')}
          loading={history_.isLoading}
          value={releaseId}
          onChange={setReleaseId}
          options={(history_.data ?? [])
            .filter((r) => r.id !== env.current?.id)
            .map((r) => ({
              value: r.id,
              label: `${r.versionName ?? ''} · ${formatTime(r.finishTime ?? r.createTime)} · ${r.actorName ?? ''}`,
            }))}
        />
      )}
      {kind === 3 && (
        <Alert
          type="info"
          showIcon
          style={{ marginBottom: 16 }}
          title={t('pages.cicd.release.modal.configOnly', {
            version: env.current?.versionName ?? '',
          })}
        />
      )}

      {previewError && (
        <Alert
          type="error"
          showIcon
          style={{ marginBottom: 16 }}
          title={previewError}
        />
      )}
      {previewing && !preview && <Skeleton active paragraph={{ rows: 4 }} />}
      {preview && (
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
          {preview.promotionOk === false && (
            <Alert
              type="warning"
              showIcon
              icon={<WarningOutlined />}
              style={{ marginBottom: 12 }}
              title={t('pages.cicd.release.modal.promotionBlocked')}
              description={
                <Space orientation="vertical" size={4}>
                  <span>{preview.promotionHint}</span>
                  {preview.canSkipPromotion && (
                    <Checkbox
                      checked={skip}
                      onChange={(e) => setSkip(e.target.checked)}
                    >
                      {t('pages.cicd.release.modal.skipPromotion')}
                    </Checkbox>
                  )}
                </Space>
              }
            />
          )}
          {preview.approvalRequired && (
            <Alert
              type="info"
              showIcon
              style={{ marginBottom: 12 }}
              title={t('pages.cicd.release.modal.approval', {
                template: preview.approvalTemplateName ?? '',
              })}
            />
          )}
          {preview.configChanged && (
            <Alert
              type="info"
              showIcon
              style={{ marginBottom: 12 }}
              title={t('pages.cicd.release.modal.configChanged')}
            />
          )}
          {preview.version && (
            <Descriptions size="small" column={2} style={{ marginBottom: 12 }}>
              <Descriptions.Item label={t('pages.cicd.release.column.version')}>
                <span className={styles.code}>{preview.version.name}</span>
              </Descriptions.Item>
              <Descriptions.Item label={t('pages.cicd.version.column.commit')}>
                <span className={styles.code}>
                  {shortSha(preview.version.commitSha)}
                </span>
              </Descriptions.Item>
              <Descriptions.Item
                label={t('pages.cicd.release.target.image')}
                span={2}
              >
                <Typography.Text className={styles.code} copyable>
                  {preview.version.image}
                  {preview.version.digest ? `@${preview.version.digest}` : ''}
                </Typography.Text>
              </Descriptions.Item>
            </Descriptions>
          )}
          <Table<CicdReleaseTargetPreview>
            size="small"
            rowKey={(r, i) => `${r.clusterId}-${r.namespace}-${i}`}
            pagination={false}
            dataSource={preview.targets ?? []}
            columns={targetColumns}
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
          {(preview.gitopsFiles?.length ?? 0) > 0 && (
            <Collapse
              size="small"
              style={{ marginTop: 12 }}
              items={preview.gitopsFiles?.map((f, i) => {
                const sides = diffSides(f.lines);
                return {
                  key: `${f.repo}@${f.branch}:${f.path}:${i}`,
                  label: (
                    <Space size={8} wrap>
                      <span className={styles.code}>
                        {f.repo}@{f.branch}:{f.path}
                      </span>
                      {f.error ? (
                        <Tag color="warning">
                          {t('pages.cicd.gitops.file.error')}
                        </Tag>
                      ) : f.changed ? (
                        <span className={styles.hint}>
                          +{f.added ?? 0} −{f.removed ?? 0}
                        </span>
                      ) : (
                        <Tag>{t('pages.cicd.gitops.file.unchanged')}</Tag>
                      )}
                    </Space>
                  ),
                  children: f.error ? (
                    <Alert type="warning" showIcon title={f.error} />
                  ) : f.changed ? (
                    <YamlDiff
                      before={sides.before}
                      after={sides.after}
                      maxHeight={360}
                    />
                  ) : (
                    <div className={styles.hint}>
                      {t('pages.cicd.gitops.file.unchanged.hint')}
                    </div>
                  ),
                };
              })}
            />
          )}
          {!preview.locked && preview.promotionOk !== false && (
            <div className={styles.hint} style={{ marginTop: 12 }}>
              <CheckCircleOutlined /> {t('pages.cicd.release.modal.ready')}
            </div>
          )}
        </>
      )}
      {!preview && !previewing && !previewError && (
        <Collapse
          size="small"
          items={[
            {
              key: 'help',
              label: t('pages.cicd.release.modal.help.title'),
              children: (
                <div className={styles.secondary}>
                  {t('pages.cicd.release.modal.help.body')}
                </div>
              ),
            },
          ]}
        />
      )}
    </Modal>
  );
};
