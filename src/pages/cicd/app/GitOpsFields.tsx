/**
 * 环境绑定抽屉 · GitOps 部署方式（6）：发布时把镜像提交到配置仓库的一个文件，由集群里的 GitOps 控制器（Argo CD / Flux）同步；
 * 平台不直接写集群。更新方式：kustomize（images）/ yaml_path（点路径）/ helm_value（values 里的镜像键）。
 */
import {
  ProFormDependency,
  ProFormDigit,
  ProFormRadio,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { Alert, Col } from 'antd';
import type React from 'react';
import { FULL, HALF } from '@/constants/layout';
import { useScmSources } from '@/features/cicd/hooks';
import type { DeployConfig } from '@/services/cicd/typings';
import type { GitOpsDeploy, GitOpsKind } from '@/services/cicd/typingsRollout';
import { useFormRules, useT } from '@/utils/i18n';

/** 等待同步时可观察的工作负载类型 */
const SYNC_KINDS = ['Deployment', 'StatefulSet', 'DaemonSet'] as const;
type SyncKind = (typeof SYNC_KINDS)[number];

const GITOPS_KINDS: readonly GitOpsKind[] = [
  'kustomize',
  'yaml_path',
  'helm_value',
];

/** 路径 / 提交说明里可用的变量（提示用） */
const PATH_VARS = `\${ENV} \${APP} \${NAMESPACE} \${PROJECT} \${VERSION}`;

export interface GitOpsValues {
  gitScmSourceId?: string;
  gitRepo?: string;
  gitBranch?: string;
  gitPath?: string;
  gitKind?: GitOpsKind;
  gitImageName?: string;
  /** auto 对应后端的空串（版本有摘要时按 digest） */
  gitPin?: 'auto' | 'digest' | 'tag';
  gitKey?: string;
  gitValueFormat?: 'image' | 'tag' | 'digest';
  gitDoc?: number;
  /** helm_value：写镜像映射键还是只写标签键 */
  gitHelmMode?: 'image' | 'tag';
  gitHelmKey?: string;
  gitCommitMessage?: string;
  gitWaitSync?: boolean;
  gitSyncKind?: SyncKind;
  gitSyncName?: string;
}

export const gitopsToValues = (config?: DeployConfig): GitOpsValues => {
  const g = config?.gitops;
  const syncKind = SYNC_KINDS.find((k) => k === config?.workload?.kind);
  return {
    gitScmSourceId: g?.scmSourceId,
    gitRepo: g?.repo,
    gitBranch: g?.branch,
    gitPath: g?.path,
    gitKind: g?.kind ?? 'kustomize',
    gitImageName: g?.imageName,
    gitPin: g?.pin || 'auto',
    gitKey: g?.key,
    gitValueFormat: g?.valueFormat || 'image',
    gitDoc: g?.doc ?? 0,
    gitHelmMode: g?.tagKey ? 'tag' : 'image',
    gitHelmKey: g?.tagKey || g?.imageKey,
    gitCommitMessage: g?.commitMessage,
    gitWaitSync: g?.waitSync,
    gitSyncKind: syncKind ?? 'Deployment',
    gitSyncName: g ? config?.workload?.name : undefined,
  };
};

export const valuesToGitops = (values: GitOpsValues): DeployConfig => {
  const kind = values.gitKind ?? 'kustomize';
  const helmKey = values.gitHelmKey?.trim() || undefined;
  const gitops: GitOpsDeploy = {
    scmSourceId: values.gitScmSourceId ?? '',
    repo: values.gitRepo?.trim() ?? '',
    branch: values.gitBranch?.trim() ?? '',
    path: values.gitPath?.trim() ?? '',
    kind,
    commitMessage: values.gitCommitMessage?.trim() || undefined,
    waitSync: values.gitWaitSync || undefined,
  };
  if (kind === 'kustomize') {
    gitops.imageName = values.gitImageName?.trim() || undefined;
    gitops.pin =
      values.gitPin && values.gitPin !== 'auto' ? values.gitPin : undefined;
  } else if (kind === 'yaml_path') {
    gitops.key = values.gitKey?.trim() || undefined;
    gitops.valueFormat = values.gitValueFormat;
    gitops.doc = values.gitDoc || undefined;
  } else if (values.gitHelmMode === 'tag') {
    gitops.tagKey = helmKey;
  } else {
    gitops.imageKey = helmKey;
  }
  return {
    gitops,
    workload: values.gitWaitSync
      ? {
          kind: values.gitSyncKind ?? 'Deployment',
          name: values.gitSyncName?.trim() || undefined,
        }
      : undefined,
  };
};

/** GitOps 表单项（放在 grid 的 DrawerForm 里） */
export const GitOpsFields: React.FC = () => {
  const t = useT();
  const rules = useFormRules();
  const scmSources = useScmSources();
  return (
    <>
      <Col span={24}>
        <Alert
          type="info"
          showIcon
          title={t('pages.cicd.gitops.hint')}
          description={t('pages.cicd.gitops.hint.detail')}
          style={{ marginBottom: 16 }}
        />
      </Col>
      <ProFormSelect
        name="gitScmSourceId"
        label={t('pages.cicd.gitops.scmSource')}
        tooltip={t('pages.cicd.gitops.scmSource.tooltip')}
        colProps={HALF}
        rules={[rules.select(t('pages.cicd.gitops.scmSource'))]}
        options={scmSources
          .filter((s) => s.spec.enabled !== false)
          .map((s) => ({ value: s.id, label: s.spec.name }))}
        fieldProps={{ showSearch: true, optionFilterProp: 'label' }}
      />
      <ProFormText
        name="gitRepo"
        label={t('pages.cicd.gitops.repo')}
        colProps={HALF}
        placeholder="group/project"
        extra={t('pages.cicd.gitops.external.hint')}
        rules={[rules.required(t('pages.cicd.gitops.repo'))]}
        fieldProps={{ maxLength: 255 }}
      />
      <ProFormText
        name="gitBranch"
        label={t('pages.cicd.gitops.branch')}
        tooltip={t('pages.cicd.gitops.branch.tooltip')}
        colProps={HALF}
        placeholder="main"
        rules={[rules.required(t('pages.cicd.gitops.branch'))]}
        fieldProps={{ maxLength: 255 }}
      />
      <ProFormSelect
        name="gitKind"
        label={t('pages.cicd.gitops.kind')}
        colProps={HALF}
        allowClear={false}
        options={GITOPS_KINDS.map((k) => ({
          value: k,
          label: t(`pages.cicd.gitops.kind.${k}`),
        }))}
      />
      <ProFormDependency name={['gitKind']}>
        {({ gitKind }) => (
          <ProFormText
            name="gitPath"
            label={t('pages.cicd.gitops.path')}
            colProps={FULL}
            placeholder={
              gitKind === 'helm_value'
                ? `apps/\${APP}/values-\${ENV}.yaml`
                : gitKind === 'yaml_path'
                  ? `apps/\${APP}/\${ENV}/deployment.yaml`
                  : `apps/\${APP}/overlays/\${ENV}/kustomization.yaml`
            }
            extra={t('pages.cicd.gitops.path.hint', { vars: PATH_VARS })}
            rules={[rules.required(t('pages.cicd.gitops.path'))]}
            fieldProps={{ maxLength: 255 }}
          />
        )}
      </ProFormDependency>
      <ProFormDependency name={['gitKind', 'gitHelmMode']}>
        {({ gitKind, gitHelmMode }) => {
          if (gitKind === 'yaml_path') {
            return (
              <>
                <ProFormText
                  name="gitKey"
                  label={t('pages.cicd.gitops.key')}
                  tooltip={t('pages.cicd.gitops.key.tooltip')}
                  colProps={FULL}
                  placeholder="spec.template.spec.containers.0.image"
                  rules={[rules.required(t('pages.cicd.gitops.key'))]}
                  fieldProps={{ maxLength: 255 }}
                />
                <ProFormSelect
                  name="gitValueFormat"
                  label={t('pages.cicd.gitops.valueFormat')}
                  colProps={HALF}
                  allowClear={false}
                  options={(['image', 'tag', 'digest'] as const).map((v) => ({
                    value: v,
                    label: t(`pages.cicd.gitops.valueFormat.${v}`),
                  }))}
                />
                <ProFormDigit
                  name="gitDoc"
                  label={t('pages.cicd.gitops.doc')}
                  tooltip={t('pages.cicd.gitops.doc.tooltip')}
                  colProps={HALF}
                  min={0}
                  max={63}
                  fieldProps={{ precision: 0 }}
                />
              </>
            );
          }
          if (gitKind === 'helm_value') {
            return (
              <>
                <ProFormRadio.Group
                  name="gitHelmMode"
                  label={t('pages.cicd.gitops.helmMode')}
                  colProps={HALF}
                  options={[
                    {
                      value: 'image',
                      label: t('pages.cicd.gitops.helmMode.image'),
                    },
                    {
                      value: 'tag',
                      label: t('pages.cicd.gitops.helmMode.tag'),
                    },
                  ]}
                />
                <ProFormText
                  name="gitHelmKey"
                  label={t(
                    gitHelmMode === 'tag'
                      ? 'pages.cicd.gitops.tagKey'
                      : 'pages.cicd.gitops.imageKey',
                  )}
                  tooltip={t(
                    gitHelmMode === 'tag'
                      ? 'pages.cicd.gitops.tagKey.tooltip'
                      : 'pages.cicd.gitops.imageKey.tooltip',
                  )}
                  colProps={HALF}
                  placeholder={gitHelmMode === 'tag' ? 'image.tag' : 'image'}
                  rules={[
                    rules.required(
                      t(
                        gitHelmMode === 'tag'
                          ? 'pages.cicd.gitops.tagKey'
                          : 'pages.cicd.gitops.imageKey',
                      ),
                    ),
                  ]}
                  fieldProps={{ maxLength: 255 }}
                />
              </>
            );
          }
          return (
            <>
              <ProFormText
                name="gitImageName"
                label={t('pages.cicd.gitops.imageName')}
                tooltip={t('pages.cicd.gitops.imageName.tooltip')}
                colProps={HALF}
                placeholder={t('pages.cicd.gitops.imageName.placeholder')}
                fieldProps={{ maxLength: 255 }}
              />
              <ProFormSelect
                name="gitPin"
                label={t('pages.cicd.gitops.pin')}
                colProps={HALF}
                allowClear={false}
                options={(['auto', 'digest', 'tag'] as const).map((v) => ({
                  value: v,
                  label: t(`pages.cicd.gitops.pin.${v}`),
                }))}
              />
            </>
          );
        }}
      </ProFormDependency>
      <ProFormTextArea
        name="gitCommitMessage"
        label={t('pages.cicd.gitops.commitMessage')}
        tooltip={t('pages.cicd.gitops.commitMessage.tooltip')}
        colProps={FULL}
        placeholder={t('pages.cicd.gitops.commitMessage.placeholder')}
        fieldProps={{ rows: 2, maxLength: 500 }}
      />
      <ProFormSwitch
        name="gitWaitSync"
        label={t('pages.cicd.gitops.waitSync')}
        tooltip={t('pages.cicd.gitops.waitSync.tooltip')}
        colProps={FULL}
      />
      <ProFormDependency name={['gitWaitSync']}>
        {({ gitWaitSync }) =>
          gitWaitSync ? (
            <>
              <ProFormSelect
                name="gitSyncKind"
                label={t('pages.cicd.appEnv.workloadKind')}
                colProps={HALF}
                allowClear={false}
                options={SYNC_KINDS.map((k) => ({ value: k, label: k }))}
              />
              <ProFormText
                name="gitSyncName"
                label={t('pages.cicd.appEnv.workloadName')}
                colProps={HALF}
                placeholder={t('pages.cicd.appEnv.sameAsApp')}
                fieldProps={{ maxLength: 253 }}
              />
            </>
          ) : null
        }
      </ProFormDependency>
    </>
  );
};
