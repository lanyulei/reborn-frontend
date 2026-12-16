/**
 * 应用详情四个页签的列定义（版本 / 流水线 / 运行 / 发布）。
 * 从 detail.tsx 原样搬出（纯代码移动，行为不变）；闭包依赖通过参数显式传入。
 */
import { DownOutlined } from '@ant-design/icons';
import type { ProColumns } from '@ant-design/pro-components';
import { Link } from '@umijs/max';
import { Dropdown, Space, Tag, Tooltip, Typography } from 'antd';
import { formatTime, shortSha } from '@/features/cicd/format';
import type { useCicdStyles } from '@/features/cicd/styles';
import {
  EnvClassTag,
  ReleaseStatusTag,
  RunHistory,
  RunStatusTag,
  TriggerTag,
} from '@/features/cicd/tags';
import type {
  CicdAppEnv,
  CicdPipeline,
  CicdRelease,
  CicdRun,
  CicdVersion,
  ReleaseKind,
} from '@/services/cicd/typings';
import type { Translate } from '@/utils/i18n';

type Styles = ReturnType<typeof useCicdStyles>['styles'];

/** 版本页签的「发布」意图：目标环境 + 发布 / 回滚 + 预选版本 */
export interface ReleaseIntent {
  env: CicdAppEnv;
  kind: ReleaseKind;
  versionId?: string;
  releaseId?: string;
}

export const buildVersionColumns = (deps: {
  t: Translate;
  styles: Styles;
  canRelease: boolean;
  /** 当前档位够得着的环境（「发布」只列这些） */
  boundEnvs: CicdAppEnv[];
  onRelease: (intent: ReleaseIntent) => void;
  onProvenance: (version: CicdVersion) => void;
}): ProColumns<CicdVersion>[] => {
  const { t, styles, canRelease, boundEnvs, onRelease, onProvenance } = deps;
  return [
    {
      title: t('pages.cicd.version.column.name'),
      dataIndex: 'name',
      render: (_, v) => (
        <div>
          <span className={styles.code}>{v.name}</span>
          {v.signed && (
            <Tooltip
              title={t('pages.cicd.supplyChain.signed.tooltip', {
                fingerprint: (v.signKeyFingerprint ?? '').slice(0, 16),
              })}
            >
              <Tag color="success" style={{ marginInlineStart: 8 }}>
                {t('pages.cicd.supplyChain.signed')}
              </Tag>
            </Tooltip>
          )}
          {v.hasSbom && (
            <Tooltip
              title={t('pages.cicd.supplyChain.sbom.tooltip', {
                n: v.sbomComponents ?? 0,
              })}
            >
              <Tag color="blue" style={{ marginInlineStart: v.signed ? 0 : 8 }}>
                SBOM
              </Tag>
            </Tooltip>
          )}
          <div className={styles.cellSub}>
            {v.ref} · {shortSha(v.commitSha)}
            {v.runId && (
              <>
                {' · '}
                <Link to={`/cicd/run/${v.runId}`}>#{v.runNumber}</Link>
              </>
            )}
          </div>
        </div>
      ),
    },
    {
      title: t('pages.cicd.version.column.image'),
      dataIndex: 'image',
      width: 260,
      render: (_, v) =>
        v.image ? (
          <Typography.Text
            className={styles.code}
            style={{ maxWidth: 240 }}
            ellipsis={{ tooltip: v.image }}
            copyable={{ text: v.image }}
          >
            {v.image}
          </Typography.Text>
        ) : (
          t('common.empty')
        ),
    },
    {
      title: t('pages.cicd.version.column.envs'),
      dataIndex: 'envs',
      width: 140,
      render: (_, v) =>
        v.envs?.length ? (
          v.envs.map((e) => <Tag key={e}>{e}</Tag>)
        ) : (
          <span className={styles.hint}>
            {t('pages.cicd.version.notDeployed')}
          </span>
        ),
    },
    {
      title: t('pages.cicd.version.column.reports'),
      dataIndex: 'testsTotal',
      width: 180,
      render: (_, v) => {
        const parts: string[] = [];
        if (v.testsTotal)
          parts.push(
            t('pages.cicd.version.tests', {
              total: v.testsTotal,
              failed: v.testsFailed ?? 0,
            }),
          );
        if (v.coveragePercent)
          parts.push(
            t('pages.cicd.version.coverage', {
              percent: v.coveragePercent.toFixed(1),
            }),
          );
        if (v.vulnsCritical || v.vulnsHigh)
          parts.push(
            t('pages.cicd.version.vulns', {
              critical: v.vulnsCritical ?? 0,
              high: v.vulnsHigh ?? 0,
            }),
          );
        return parts.length ? (
          <span className={styles.cellSub}>{parts.join(' · ')}</span>
        ) : (
          t('common.empty')
        );
      },
    },
    {
      title: t('common.column.createTime'),
      dataIndex: 'createTime',
      width: 160,
      render: (_, v) => formatTime(v.createTime),
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      width: 140,
      fixed: 'right',
      render: (_, v) => [
        canRelease &&
          (boundEnvs.length === 1 ? (
            <a
              key="release"
              onClick={() =>
                onRelease({
                  env: boundEnvs[0],
                  kind: 1,
                  versionId: v.id,
                })
              }
            >
              {t('pages.cicd.release.action.release')}
            </a>
          ) : boundEnvs.length > 1 ? (
            <Dropdown
              key="release"
              menu={{
                items: boundEnvs.map((e) => ({
                  key: e.envId,
                  label: t('pages.cicd.version.releaseTo', {
                    env: e.envName,
                  }),
                  onClick: () =>
                    onRelease({ env: e, kind: 1, versionId: v.id }),
                })),
              }}
            >
              <a>
                {t('pages.cicd.release.action.release')} <DownOutlined />
              </a>
            </Dropdown>
          ) : null),
        <a key="provenance" onClick={() => onProvenance(v)}>
          {t('pages.cicd.supplyChain.provenance')}
        </a>,
      ],
    },
  ];
};

export const buildPipelineColumns = (deps: {
  t: Translate;
}): ProColumns<CicdPipeline>[] => {
  const { t } = deps;
  return [
    {
      title: t('pages.cicd.common.name'),
      dataIndex: ['spec', 'name'],
      render: (_, p) => (
        <Space size={6}>
          <Link to={`/cicd/pipeline/${p.id}`}>{p.spec.name}</Link>
          {p.spec.isMain && (
            <Tag color="blue" style={{ marginInlineEnd: 0 }}>
              {t('pages.cicd.pipeline.main')}
            </Tag>
          )}
          {p.spec.enabled === false && (
            <Tag style={{ marginInlineEnd: 0 }}>{t('enum.enabled.false')}</Tag>
          )}
        </Space>
      ),
    },
    {
      title: t('pages.cicd.pipeline.column.recent'),
      dataIndex: 'recent',
      render: (_, p) => <RunHistory runs={p.recent} />,
    },
    {
      title: t('pages.cicd.pipeline.column.owner'),
      dataIndex: 'ownerName',
      width: 120,
    },
    {
      title: t('common.column.updateTime'),
      dataIndex: 'updateTime',
      width: 170,
      render: (_, p) => formatTime(p.updateTime),
    },
  ];
};

export const buildRunColumns = (deps: {
  t: Translate;
  styles: Styles;
}): ProColumns<CicdRun>[] => {
  const { t, styles } = deps;
  return [
    {
      title: t('pages.cicd.run.column.number'),
      dataIndex: 'number',
      width: 90,
      render: (_, r) => (
        <Link to={`/cicd/run/${r.id}`} className={styles.code}>
          #{r.number}
        </Link>
      ),
    },
    {
      title: t('common.column.status'),
      dataIndex: 'status',
      width: 110,
      render: (_, r) => <RunStatusTag status={r.status} />,
    },
    { title: t('pages.cicd.run.column.pipeline'), dataIndex: 'pipelineName' },
    {
      title: t('pages.cicd.run.column.ref'),
      dataIndex: ['event', 'branch'],
      render: (_, r) => (
        <div>
          <span className={styles.code}>
            {r.event?.tag ?? r.event?.branch ?? r.event?.ref}
          </span>
          <div className={styles.cellSub}>
            {shortSha(r.event?.sha)} {r.event?.message?.split('\n')[0]}
          </div>
        </div>
      ),
    },
    {
      title: t('pages.cicd.run.column.trigger'),
      dataIndex: 'trigger',
      width: 100,
      render: (_, r) => <TriggerTag trigger={r.trigger} />,
    },
    {
      title: t('common.column.createTime'),
      dataIndex: 'createTime',
      width: 170,
      render: (_, r) => formatTime(r.createTime),
    },
  ];
};

export const buildReleaseColumns = (deps: {
  t: Translate;
  styles: Styles;
}): ProColumns<CicdRelease>[] => {
  const { t, styles } = deps;
  return [
    {
      title: t('pages.cicd.release.column.env'),
      dataIndex: 'envName',
      width: 160,
      render: (_, r) => (
        <Space size={4}>
          <Link to={`/cicd/release/${r.id}`}>{r.envName}</Link>
          <EnvClassTag envClass={r.envClass} />
        </Space>
      ),
    },
    {
      title: t('pages.cicd.release.column.version'),
      dataIndex: 'versionName',
      render: (_, r) => <span className={styles.code}>{r.versionName}</span>,
    },
    {
      title: t('common.column.status'),
      dataIndex: 'status',
      width: 120,
      render: (_, r) => <ReleaseStatusTag status={r.status} />,
    },
    {
      title: t('pages.cicd.release.column.actor'),
      dataIndex: 'actorName',
      width: 120,
    },
    {
      title: t('common.column.createTime'),
      dataIndex: 'createTime',
      width: 170,
      render: (_, r) => formatTime(r.createTime),
    },
  ];
};
