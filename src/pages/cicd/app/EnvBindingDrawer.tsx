/**
 * 应用环境绑定抽屉：部署方式（更新镜像 / 清单目录 / Helm / 表单生成标准清单 / 主机作业模板 / GitOps）、对应配置、环境级变量。
 * 主机方式只对主机应用（kind=3）且环境配有 host 目标时可选；GitOps 方式须环境有 K8s 目标。
 * 渐进式发布（Argo Rollouts）：更新镜像方式可选 Rollout 类型；表单清单方式可选灰度 / 蓝绿策略。
 * 保存后配置标记「未生效」，经一次发布（应用配置）才生效。
 */
import {
  DrawerForm,
  ProFormDependency,
  ProFormDigit,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import { Alert, App, Col, Form } from 'antd';
import type React from 'react';
import {
  type KeyValue,
  KeyValueEditor,
  kvToRecord,
  recordToKv,
  validateKeyValues,
} from '@/components/KeyValueEditor';
import { SectionTitle } from '@/components/SectionTitle';
import { FULL, HALF } from '@/constants/layout';
import { useEnvironments } from '@/features/cicd/hooks';
import {
  CICD_LIMITS,
  DEPLOY_METHOD_META,
  DEPLOY_METHOD_ORDER,
  VAR_NAME_REGEX,
  WORKLOAD_KINDS,
} from '@/features/cicd/meta';
import { putCicdAppEnv } from '@/services/cicd/application';
import type {
  AppKind,
  CicdAppEnv,
  CicdAppEnvSpec,
  DeployMethod,
} from '@/services/cicd/typings';
import { listHelmRepoOptions } from '@/services/k8s/helm';
import { useFormRules, useOptions, useSubmitter, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import {
  GitOpsFields,
  type GitOpsValues,
  gitopsToValues,
  valuesToGitops,
} from './GitOpsFields';
import {
  StrategyFields,
  type StrategyValues,
  strategyToValues,
  valuesToStrategy,
} from './StrategyFields';

interface Values extends StrategyValues, GitOpsValues {
  method: DeployMethod;
  workloadKind?: (typeof WORKLOAD_KINDS)[number];
  workloadName?: string;
  container?: string;
  manifestPath?: string;
  repoId?: string;
  chartPath?: string;
  chart?: string;
  chartVersion?: string;
  releaseName?: string;
  values?: string;
  imageKey?: string;
  replicas?: number;
  port?: number;
  targetPort?: number;
  formEnv?: KeyValue[];
  cpu?: string;
  memory?: string;
  healthPath?: string;
  serviceType?: 'ClusterIP' | 'NodePort';
  variables?: KeyValue[];
}

export const EnvBindingDrawer: React.FC<{
  appId: string;
  /** 应用类型：主机应用（3）才可选主机部署 */
  appKind: AppKind;
  /** 所属项目：用来读环境的部署目标，判断是否有 host 目标 */
  projectId: string;
  env: CicdAppEnv;
  onClose: () => void;
  onSaved: () => void;
}> = ({ appId, appKind, projectId, env, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const environments = useEnvironments(projectId);
  const envSpec = environments.find((e) => e.id === env.envId)?.spec;
  // 环境信息未加载到（无权限等）时不按目标类型限制，交给后端校验
  const hasHostTarget =
    !envSpec || envSpec.targets.some((tg) => tg.kind === 'host');
  const hostAllowed = appKind === 3 && hasHostTarget;
  const hasK8sTarget =
    !envSpec || envSpec.targets.some((tg) => tg.kind !== 'host');
  const allMethodOptions = useOptions(DEPLOY_METHOD_META, DEPLOY_METHOD_ORDER);
  const methodOptions = allMethodOptions.map((o) =>
    o.value === 5 && !hostAllowed
      ? {
          ...o,
          disabled: true,
          label: `${o.label}（${t('pages.cicd.appEnv.hostUnavailable')}）`,
        }
      : o.value === 6 && !hasK8sTarget
        ? {
            ...o,
            disabled: true,
            label: `${o.label}（${t('pages.cicd.gitops.unavailable')}）`,
          }
        : o,
  );
  const repos = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'app-env', 'helm-repos'],
    queryFn: async () =>
      (await listHelmRepoOptions({ silent: true })).items ?? [],
  });
  const spec = env.spec;
  const initial: Values = {
    method: spec?.method ?? 1,
    workloadKind: spec?.config?.workload?.kind ?? 'Deployment',
    workloadName: spec?.config?.workload?.name,
    container: spec?.config?.workload?.container,
    manifestPath: spec?.config?.manifestPath,
    repoId: spec?.config?.helm?.repoId,
    chartPath: spec?.config?.helm?.chartPath,
    chart: spec?.config?.helm?.chart,
    chartVersion: spec?.config?.helm?.chartVersion,
    releaseName: spec?.config?.helm?.releaseName,
    values: spec?.config?.helm?.values,
    imageKey: spec?.config?.helm?.imageKey,
    replicas: spec?.config?.form?.replicas ?? 1,
    port: spec?.config?.form?.port ?? 80,
    targetPort: spec?.config?.form?.targetPort,
    formEnv: recordToKv(spec?.config?.form?.env),
    cpu: spec?.config?.form?.cpu,
    memory: spec?.config?.form?.memory,
    healthPath: spec?.config?.form?.healthPath,
    serviceType: spec?.config?.form?.serviceType || 'ClusterIP',
    ...strategyToValues(spec?.config?.form?.strategy),
    ...gitopsToValues(spec?.method === 6 ? spec.config : undefined),
    variables: recordToKv(spec?.variables),
  };

  return (
    <DrawerForm<Values>
      title={t('pages.cicd.appEnv.title', { env: env.envName })}
      width={720}
      grid
      rowProps={{ gutter: 16 }}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      drawerProps={{ destroyOnHidden: true }}
      initialValues={initial}
      submitter={submitter.save}
      onFinish={async (values) => {
        const body: CicdAppEnvSpec = {
          method: values.method,
          variables: kvToRecord(values.variables),
          config:
            values.method === 1
              ? {
                  workload: {
                    kind: values.workloadKind ?? 'Deployment',
                    name: values.workloadName?.trim() || undefined,
                    container: values.container?.trim() || undefined,
                  },
                }
              : values.method === 2
                ? { manifestPath: values.manifestPath?.trim() ?? '' }
                : values.method === 4
                  ? {
                      form: {
                        replicas: values.replicas ?? 1,
                        port: values.port ?? 80,
                        targetPort: values.targetPort || undefined,
                        env: kvToRecord(values.formEnv),
                        cpu: values.cpu?.trim() || undefined,
                        memory: values.memory?.trim() || undefined,
                        healthPath: values.healthPath?.trim() || undefined,
                        serviceType: values.serviceType || undefined,
                        strategy: valuesToStrategy(values),
                      },
                    }
                  : values.method === 5
                    ? {}
                    : values.method === 6
                      ? valuesToGitops(values)
                      : {
                          helm: {
                            repoId: values.repoId || undefined,
                            chartPath: values.repoId
                              ? undefined
                              : values.chartPath?.trim() || undefined,
                            chart: values.repoId
                              ? values.chart?.trim() || undefined
                              : undefined,
                            chartVersion: values.repoId
                              ? values.chartVersion?.trim() || undefined
                              : undefined,
                            releaseName:
                              values.releaseName?.trim() || undefined,
                            values: values.values || undefined,
                            imageKey: values.imageKey?.trim() || undefined,
                          },
                        },
        };
        await putCicdAppEnv(appId, env.envId, body);
        message.success(t('common.msg.saved'));
        onSaved();
        return true;
      }}
    >
      <Col span={24}>
        <Alert
          type="info"
          showIcon
          title={t('pages.cicd.appEnv.hint')}
          style={{ marginBottom: 16 }}
        />
      </Col>
      <ProFormSelect
        name="method"
        label={t('pages.cicd.appEnv.method')}
        colProps={HALF}
        options={methodOptions}
        rules={[rules.select(t('pages.cicd.appEnv.method'))]}
        allowClear={false}
      />
      <ProFormDependency name={['method']}>
        {({ method }) => {
          if (method === 1) {
            return (
              <>
                <ProFormSelect
                  name="workloadKind"
                  label={t('pages.cicd.appEnv.workloadKind')}
                  colProps={HALF}
                  options={WORKLOAD_KINDS.map((k) => ({ value: k, label: k }))}
                  allowClear={false}
                />
                <ProFormDependency name={['workloadKind']}>
                  {({ workloadKind }) =>
                    workloadKind === 'Rollout' ? (
                      <Col span={24}>
                        <Alert
                          type="info"
                          showIcon
                          title={t('pages.cicd.rollout.form.hint.workload')}
                          description={t('pages.cicd.rollout.form.hint.common')}
                          style={{ marginBottom: 16 }}
                        />
                      </Col>
                    ) : null
                  }
                </ProFormDependency>
                <ProFormText
                  name="workloadName"
                  label={t('pages.cicd.appEnv.workloadName')}
                  tooltip={t('pages.cicd.appEnv.workloadName.tooltip')}
                  colProps={HALF}
                  placeholder={t('pages.cicd.appEnv.sameAsApp')}
                  fieldProps={{ maxLength: 253 }}
                />
                <ProFormText
                  name="container"
                  label={t('pages.cicd.appEnv.container')}
                  colProps={HALF}
                  placeholder={t('pages.cicd.appEnv.firstContainer')}
                  fieldProps={{ maxLength: 253 }}
                />
              </>
            );
          }
          if (method === 2) {
            return (
              <ProFormText
                name="manifestPath"
                label={t('pages.cicd.appEnv.manifestPath')}
                tooltip={t('pages.cicd.appEnv.manifestPath.tooltip')}
                colProps={HALF}
                rules={[rules.required(t('pages.cicd.appEnv.manifestPath'))]}
                fieldProps={{ maxLength: 255 }}
              />
            );
          }
          if (method === 4) {
            return (
              <>
                <Col span={24}>
                  <Alert
                    type="info"
                    showIcon
                    title={t('pages.cicd.appEnv.form.hint')}
                    style={{ marginBottom: 16 }}
                  />
                </Col>
                <ProFormDigit
                  name="replicas"
                  label={t('pages.cicd.appEnv.form.replicas')}
                  colProps={HALF}
                  min={1}
                  max={50}
                  fieldProps={{ precision: 0 }}
                  rules={[rules.required(t('pages.cicd.appEnv.form.replicas'))]}
                />
                <ProFormSelect
                  name="serviceType"
                  label={t('pages.cicd.appEnv.form.serviceType')}
                  colProps={HALF}
                  allowClear={false}
                  options={[
                    { value: 'ClusterIP', label: 'ClusterIP' },
                    { value: 'NodePort', label: 'NodePort' },
                  ]}
                />
                <ProFormDigit
                  name="port"
                  label={t('pages.cicd.appEnv.form.port')}
                  colProps={HALF}
                  min={1}
                  max={65535}
                  fieldProps={{ precision: 0 }}
                  rules={[rules.required(t('pages.cicd.appEnv.form.port'))]}
                />
                <ProFormDigit
                  name="targetPort"
                  label={t('pages.cicd.appEnv.form.targetPort')}
                  tooltip={t('pages.cicd.appEnv.form.targetPort.tooltip')}
                  colProps={HALF}
                  min={0}
                  max={65535}
                  placeholder={t('pages.cicd.appEnv.form.targetPort.same')}
                  fieldProps={{ precision: 0 }}
                />
                <ProFormText
                  name="cpu"
                  label={t('pages.cicd.appEnv.form.cpu')}
                  tooltip={t('pages.cicd.appEnv.form.resources.tooltip')}
                  colProps={HALF}
                  placeholder="500m"
                  fieldProps={{ maxLength: 32 }}
                />
                <ProFormText
                  name="memory"
                  label={t('pages.cicd.appEnv.form.memory')}
                  tooltip={t('pages.cicd.appEnv.form.resources.tooltip')}
                  colProps={HALF}
                  placeholder="256Mi"
                  fieldProps={{ maxLength: 32 }}
                />
                <ProFormText
                  name="healthPath"
                  label={t('pages.cicd.appEnv.form.healthPath')}
                  tooltip={t('pages.cicd.appEnv.form.healthPath.tooltip')}
                  colProps={FULL}
                  placeholder="/healthz"
                  fieldProps={{ maxLength: 255 }}
                />
                <StrategyFields />
                <Col span={24}>
                  <Form.Item
                    name="formEnv"
                    label={t('pages.cicd.appEnv.form.env')}
                    tooltip={t('pages.cicd.appEnv.form.env.tooltip')}
                    rules={[
                      {
                        validator: (_, rows: KeyValue[] | undefined) =>
                          validateKeyValues(rows, {
                            keyPattern: VAR_NAME_REGEX,
                            keyMax: 64,
                            valueMax: 4096,
                          })
                            ? Promise.resolve()
                            : Promise.reject(
                                new Error(t('pages.cicd.variables.invalid')),
                              ),
                      },
                    ]}
                  >
                    <KeyValueEditor
                      max={CICD_LIMITS.variablesMax}
                      keyPlaceholder="KEY"
                      valuePlaceholder="value"
                      addText={t('pages.cicd.variables.add')}
                    />
                  </Form.Item>
                </Col>
              </>
            );
          }
          if (method === 6) return <GitOpsFields />;
          if (method === 5) {
            return (
              <Col span={24}>
                <Alert
                  type="info"
                  showIcon
                  title={t('pages.cicd.appEnv.host.hint')}
                  style={{ marginBottom: 16 }}
                />
              </Col>
            );
          }
          return (
            <>
              <ProFormDependency name={['chartPath']}>
                {({ chartPath }) => (
                  <ProFormSelect
                    name="repoId"
                    label={t('pages.cicd.appEnv.helmRepo')}
                    colProps={HALF}
                    disabled={Boolean(chartPath?.trim())}
                    dependencies={['chartPath']}
                    rules={[
                      {
                        validator: (_, value) =>
                          value || chartPath?.trim()
                            ? Promise.resolve()
                            : Promise.reject(
                                new Error(
                                  t('pages.cicd.appEnv.chartPath.oneOf'),
                                ),
                              ),
                      },
                    ]}
                    options={(repos.data ?? []).map((r) => ({
                      value: r.id,
                      label: `${r.name}（${r.type === 2 ? 'OCI' : 'HTTP'}）`,
                    }))}
                    fieldProps={{
                      showSearch: true,
                      optionFilterProp: 'label',
                      loading: repos.isLoading,
                    }}
                  />
                )}
              </ProFormDependency>
              <ProFormText
                name="releaseName"
                label={t('pages.cicd.appEnv.releaseName')}
                colProps={HALF}
                placeholder={t('pages.cicd.appEnv.sameAsApp')}
                fieldProps={{ maxLength: 53 }}
              />
              <ProFormDependency name={['repoId', 'chartPath']}>
                {({ repoId, chartPath }) => (
                  <>
                    <ProFormText
                      name="chart"
                      label={t('pages.cicd.appEnv.chart')}
                      colProps={HALF}
                      disabled={Boolean(chartPath?.trim())}
                      rules={
                        repoId
                          ? [rules.required(t('pages.cicd.appEnv.chart'))]
                          : undefined
                      }
                      fieldProps={{ maxLength: 128 }}
                    />
                    <ProFormText
                      name="chartVersion"
                      label={t('pages.cicd.appEnv.chartVersion')}
                      colProps={HALF}
                      disabled={Boolean(chartPath?.trim())}
                      fieldProps={{ maxLength: 64 }}
                    />
                    <ProFormText
                      name="chartPath"
                      label={t('pages.cicd.appEnv.chartPath')}
                      tooltip={t('pages.cicd.appEnv.chartPath.tooltip')}
                      colProps={HALF}
                      disabled={Boolean(repoId)}
                      fieldProps={{ maxLength: 255 }}
                    />
                  </>
                )}
              </ProFormDependency>
              <ProFormText
                name="imageKey"
                label={t('pages.cicd.appEnv.imageKey')}
                tooltip={t('pages.cicd.appEnv.imageKey.tooltip')}
                colProps={HALF}
                fieldProps={{ maxLength: 128 }}
              />
              <ProFormTextArea
                name="values"
                label={t('pages.cicd.appEnv.values')}
                tooltip={t('pages.cicd.appEnv.values.tooltip')}
                colProps={FULL}
                fieldProps={{ rows: 6, style: { fontFamily: 'monospace' } }}
              />
            </>
          );
        }}
      </ProFormDependency>
      <Col span={24}>
        <SectionTitle>{t('pages.cicd.common.variables')}</SectionTitle>
        <Form.Item
          name="variables"
          rules={[
            {
              validator: (_, rows: KeyValue[] | undefined) =>
                validateKeyValues(rows, {
                  keyPattern: VAR_NAME_REGEX,
                  keyMax: 64,
                  valueMax: 4096,
                })
                  ? Promise.resolve()
                  : Promise.reject(
                      new Error(t('pages.cicd.variables.invalid')),
                    ),
            },
          ]}
        >
          <KeyValueEditor
            max={CICD_LIMITS.variablesMax}
            keyPlaceholder="KEY"
            valuePlaceholder="value"
            addText={t('pages.cicd.variables.add')}
          />
        </Form.Item>
      </Col>
    </DrawerForm>
  );
};
