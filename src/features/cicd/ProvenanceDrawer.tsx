/**
 * 版本的来源证明抽屉（GetCicdVersionProvenance）：版本、构建、源码、SBOM、签名、部署记录、核验命令，
 * 以及可下载的来源声明（in-toto statement / SLSA Provenance v1）。回答「这个镜像从哪份源码、由哪次运行构建，
 * 现在跑在哪些环境、谁发的、哪张审批单」。平台只登记摘要信息，密码学核验用给出的 cosign 命令自行完成。
 */
import { DownloadOutlined } from '@ant-design/icons';
import { Link, useQuery } from '@umijs/max';
import {
  Alert,
  Button,
  Descriptions,
  Drawer,
  Empty,
  Skeleton,
  Table,
  Tag,
  Typography,
} from 'antd';
import type React from 'react';
import { SectionTitle } from '@/components/SectionTitle';
import { getCicdVersionProvenance } from '@/services/cicd/provenance';
import { getCicdErrorMessage, getErrorReason } from '@/services/cicd/request';
import type { CicdProvenanceDeployment } from '@/services/cicd/typingsP3Pipeline';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { formatTime, shortSha } from './format';
import { RELEASE_KIND_META } from './meta';
import { useCicdStyles } from './styles';
import { CodeText, EnvClassTag, ReleaseStatusTag, TriggerTag } from './tags';

const SECTION_STYLE = { margin: '20px 0 8px' };

export const ProvenanceDrawer: React.FC<{
  versionId: string;
  versionName?: string;
  onClose: () => void;
}> = ({ versionId, versionName, onClose }) => {
  const t = useT();
  const { styles } = useCicdStyles();
  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'version', versionId, 'provenance'],
    queryFn: () => getCicdVersionProvenance(versionId, { silent: true }),
  });
  const data = query.data;
  const { version, build, source, sbom, signature } = data ?? {};
  const empty = t('common.empty');
  const yesNo = (v?: boolean) =>
    t(v ? 'pages.cicd.common.yes' : 'pages.cicd.common.no');

  const download = () => {
    if (!data?.statementJson) return;
    const url = URL.createObjectURL(
      new Blob([data.statementJson], { type: 'application/json' }),
    );
    const a = document.createElement('a');
    a.href = url;
    a.download = `${version?.name || versionId}-provenance.intoto.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const command = (label: string, text?: string) =>
    text ? (
      <div style={{ marginBottom: 12 }}>
        <div className={styles.hint} style={{ marginBottom: 4 }}>
          {label}
        </div>
        <Typography.Paragraph
          className={styles.codeBlock}
          copyable={{ text }}
          style={{ marginBottom: 0 }}
        >
          {text}
        </Typography.Paragraph>
      </div>
    ) : null;

  return (
    <Drawer
      open
      size={760}
      title={t('pages.cicd.supplyChain.provenance.title', {
        name: versionName ?? version?.name ?? '',
      })}
      onClose={onClose}
      destroyOnHidden
      extra={
        data?.statementJson ? (
          <Button icon={<DownloadOutlined />} onClick={download}>
            {t('pages.cicd.supplyChain.statement.download')}
          </Button>
        ) : undefined
      }
    >
      {query.isError ? (
        getErrorReason(query.error) === 'CICD_FEATURE_DISABLED' ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={t('pages.cicd.supplyChain.featureDisabled')}
          />
        ) : (
          <Alert
            type="error"
            showIcon
            title={getCicdErrorMessage(query.error)}
            action={
              <Button size="small" onClick={() => void query.refetch()}>
                {t('common.action.retry')}
              </Button>
            }
          />
        )
      ) : !data ? (
        <Skeleton active paragraph={{ rows: 10 }} />
      ) : (
        <>
          <SectionTitle style={{ margin: '0 0 8px' }}>
            {t('pages.cicd.supplyChain.section.version')}
          </SectionTitle>
          <Descriptions size="small" column={2}>
            <Descriptions.Item label={t('pages.cicd.version.column.name')}>
              <span className={styles.code}>{version?.name ?? empty}</span>
            </Descriptions.Item>
            <Descriptions.Item label={t('pages.cicd.release.column.app')}>
              {version?.appName ?? empty}
            </Descriptions.Item>
            <Descriptions.Item
              label={t('pages.cicd.version.column.image')}
              span={2}
            >
              <CodeText value={version?.image} copyable />
            </Descriptions.Item>
            <Descriptions.Item
              label={t('pages.cicd.supplyChain.digest')}
              span={2}
            >
              <CodeText value={version?.digest} copyable />
            </Descriptions.Item>
            <Descriptions.Item label={t('pages.cicd.run.column.commit')}>
              <CodeText value={version?.commitSha} short copyable />
            </Descriptions.Item>
            <Descriptions.Item label={t('pages.cicd.run.column.ref')}>
              <span className={styles.code}>{version?.ref || empty}</span>
            </Descriptions.Item>
          </Descriptions>

          <SectionTitle style={SECTION_STYLE}>
            {t('pages.cicd.supplyChain.section.build')}
          </SectionTitle>
          {build ? (
            <Descriptions size="small" column={2}>
              <Descriptions.Item label={t('pages.cicd.supplyChain.build.run')}>
                {build.runId ? (
                  <Link to={`/cicd/run/${build.runId}`}>
                    #{build.runNumber}
                  </Link>
                ) : (
                  empty
                )}
                {build.jobName && (
                  <span className={styles.cellSub}> {build.jobName}</span>
                )}
              </Descriptions.Item>
              <Descriptions.Item label={t('pages.cicd.run.column.pipeline')}>
                {build.pipelineId ? (
                  <Link to={`/cicd/pipeline/${build.pipelineId}`}>
                    {build.pipelineName}
                  </Link>
                ) : (
                  empty
                )}
              </Descriptions.Item>
              <Descriptions.Item label={t('pages.cicd.run.column.trigger')}>
                <TriggerTag trigger={build.trigger} />
              </Descriptions.Item>
              <Descriptions.Item label={t('pages.cicd.run.column.actor')}>
                {build.actorName || build.actor || empty}
              </Descriptions.Item>
              <Descriptions.Item
                label={t('pages.cicd.supplyChain.build.runner')}
              >
                {build.runnerName || empty}
              </Descriptions.Item>
              <Descriptions.Item label={t('pages.cicd.run.column.startTime')}>
                {build.startTime ? formatTime(build.startTime) : empty}
              </Descriptions.Item>
              <Descriptions.Item label={t('pages.cicd.run.column.finishTime')}>
                {build.finishTime ? formatTime(build.finishTime) : empty}
              </Descriptions.Item>
            </Descriptions>
          ) : (
            <span className={styles.hint}>
              {t('pages.cicd.supplyChain.build.purged')}
            </span>
          )}

          <SectionTitle style={SECTION_STYLE}>
            {t('pages.cicd.supplyChain.section.source')}
          </SectionTitle>
          <Descriptions size="small" column={2}>
            <Descriptions.Item
              label={t('pages.cicd.supplyChain.source.repo')}
              span={2}
            >
              <CodeText value={source?.repoUrl} copyable />
            </Descriptions.Item>
            <Descriptions.Item label={t('pages.cicd.run.column.commit')}>
              <CodeText value={source?.commitSha} copyable />
            </Descriptions.Item>
            <Descriptions.Item label={t('pages.cicd.run.column.ref')}>
              <span className={styles.code}>{source?.ref || empty}</span>{' '}
              {source?.protected === true && (
                <Tag color="success">
                  {t('pages.cicd.supplyChain.source.protected')}
                </Tag>
              )}
              {source?.protected === false && (
                <Tag color="warning">
                  {t('pages.cicd.supplyChain.source.unprotected')}
                </Tag>
              )}
            </Descriptions.Item>
          </Descriptions>

          <SectionTitle style={SECTION_STYLE}>SBOM</SectionTitle>
          {sbom ? (
            <Descriptions size="small" column={2}>
              <Descriptions.Item
                label={t('pages.cicd.supplyChain.sbom.format')}
              >
                {sbom.format || empty}
              </Descriptions.Item>
              <Descriptions.Item
                label={t('pages.cicd.supplyChain.sbom.components')}
              >
                {sbom.components ?? 0}
              </Descriptions.Item>
              <Descriptions.Item label="SHA-256" span={2}>
                <CodeText value={sbom.sha256} copyable />
              </Descriptions.Item>
              <Descriptions.Item
                label={t('pages.cicd.supplyChain.sbom.artifact')}
                span={2}
              >
                <span className={styles.code}>{sbom.artifact || empty}</span>
                <span className={styles.cellSub}>
                  {' '}
                  {sbom.artifactExpireTime
                    ? t('pages.cicd.supplyChain.sbom.expire', {
                        time: formatTime(sbom.artifactExpireTime),
                      })
                    : t('pages.cicd.supplyChain.sbom.expired')}
                </span>
                {sbom.runId && sbom.artifactExpireTime && (
                  <>
                    {' '}
                    <Link to={`/cicd/run/${sbom.runId}`}>
                      {t('pages.cicd.supplyChain.sbom.viewRun')}
                    </Link>
                  </>
                )}
              </Descriptions.Item>
              <Descriptions.Item
                label={t('pages.cicd.supplyChain.sbom.attested')}
                span={2}
              >
                {yesNo(sbom.attested)}
                <span className={styles.cellSub}>
                  {' '}
                  {t('pages.cicd.supplyChain.sbom.hint')}
                </span>
              </Descriptions.Item>
            </Descriptions>
          ) : (
            <span className={styles.hint}>
              {t('pages.cicd.supplyChain.sbom.none')}
            </span>
          )}

          <SectionTitle style={SECTION_STYLE}>
            {t('pages.cicd.supplyChain.section.signature')}
          </SectionTitle>
          {signature ? (
            <Descriptions size="small" column={2}>
              <Descriptions.Item
                label={t('pages.cicd.supplyChain.sign.digest')}
                span={2}
              >
                <CodeText value={signature.digest} copyable />{' '}
                <Tag
                  color={signature.verifiedDigestMatch ? 'success' : 'error'}
                >
                  {t(
                    signature.verifiedDigestMatch
                      ? 'pages.cicd.supplyChain.sign.match'
                      : 'pages.cicd.supplyChain.sign.mismatch',
                  )}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item
                label={t('pages.cicd.supplyChain.sign.fingerprint')}
                span={2}
              >
                <CodeText value={signature.keyFingerprint} copyable />
              </Descriptions.Item>
              <Descriptions.Item
                label={t('pages.cicd.supplyChain.sign.credential')}
              >
                <span className={styles.code}>
                  {signature.credential || empty}
                </span>
              </Descriptions.Item>
              <Descriptions.Item
                label={t('pages.cicd.supplyChain.sign.signedAt')}
              >
                {signature.signedAt ? formatTime(signature.signedAt) : empty}
              </Descriptions.Item>
              <Descriptions.Item
                label={t('pages.cicd.supplyChain.sign.provenance')}
              >
                {yesNo(signature.provenance)}
              </Descriptions.Item>
            </Descriptions>
          ) : (
            <span className={styles.hint}>
              {t('pages.cicd.supplyChain.sign.none')}
            </span>
          )}

          <SectionTitle style={SECTION_STYLE}>
            {t('pages.cicd.supplyChain.section.deployments')}
          </SectionTitle>
          <Table<CicdProvenanceDeployment>
            rowKey="releaseId"
            size="small"
            pagination={false}
            dataSource={data.deployments ?? []}
            scroll={{ x: 'max-content' }}
            locale={{ emptyText: t('pages.cicd.version.notDeployed') }}
            columns={[
              {
                title: t('pages.cicd.release.column.env'),
                dataIndex: 'envName',
                render: (_, d) => (
                  <>
                    <Link to={`/cicd/release/${d.releaseId}`}>
                      {d.envName || d.envId}
                    </Link>{' '}
                    <EnvClassTag envClass={d.envClass} />
                    {d.current && (
                      <Tag color="blue">
                        {t('pages.cicd.supplyChain.deploy.current')}
                      </Tag>
                    )}
                  </>
                ),
              },
              {
                title: t('common.column.status'),
                dataIndex: 'status',
                render: (_, d) => (
                  <>
                    <ReleaseStatusTag status={d.status} />
                    {d.kind && d.kind !== 1 && d.kind in RELEASE_KIND_META && (
                      <span className={styles.cellSub}>
                        {t(
                          RELEASE_KIND_META[
                            d.kind as keyof typeof RELEASE_KIND_META
                          ].textId,
                        )}
                      </span>
                    )}
                  </>
                ),
              },
              {
                title: t('pages.cicd.run.column.actor'),
                dataIndex: 'actorName',
                render: (_, d) => d.actorName || d.actor || empty,
              },
              {
                title: t('pages.cicd.supplyChain.deploy.ticket'),
                dataIndex: 'ticketNumber',
                render: (_, d) =>
                  d.ticketId ? (
                    <Link to={`/ticket/detail/${d.ticketId}`}>
                      {d.ticketNumber || shortSha(d.ticketId)}
                    </Link>
                  ) : (
                    empty
                  ),
              },
              {
                title: t('pages.cicd.supplyChain.deploy.time'),
                dataIndex: 'finishTime',
                render: (_, d) => formatTime(d.finishTime ?? d.createTime),
              },
            ]}
          />

          {(data.verifyCommand || data.verifyAttestationCommand) && (
            <>
              <SectionTitle style={SECTION_STYLE}>
                {t('pages.cicd.supplyChain.section.verify')}
              </SectionTitle>
              {command(
                t('pages.cicd.supplyChain.verify.signature'),
                data.verifyCommand,
              )}
              {command(
                t('pages.cicd.supplyChain.verify.attestation'),
                data.verifyAttestationCommand,
              )}
            </>
          )}
          <div className={styles.hint} style={{ marginTop: 12 }}>
            {data.statementJson
              ? t('pages.cicd.supplyChain.statement.hint')
              : t('pages.cicd.supplyChain.statement.none')}
          </div>
        </>
      )}
    </Drawer>
  );
};
