/**
 * 新建 / 编辑环境抽屉：部署目标（k8s 集群 + 命名空间模板 / 主机作业模板 + 参数映射）、
 * 多目标分批与批间暂停、发布后自动回滚、审批模板、变量。
 * 从 detail.tsx 原样搬出（纯代码移动，行为不变）。
 */
import { PlusOutlined } from '@ant-design/icons';
import {
  DrawerForm,
  ProFormDependency,
  ProFormDigit,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
} from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import {
  Alert,
  App,
  Button,
  Col,
  Flex,
  Form,
  Input,
  Select,
  Typography,
} from 'antd';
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
import {
  CICD_LIMITS,
  ENV_CLASS_META,
  ENV_CLASS_ORDER,
  ENV_NAME_REGEX,
  VAR_NAME_REGEX,
} from '@/features/cicd/meta';
import {
  createCicdEnvironment,
  updateCicdEnvironment,
} from '@/services/cicd/project';
import type {
  CicdEnvironment,
  CicdEnvironmentSpec,
  DeployTarget,
  EnvClass,
} from '@/services/cicd/typings';
import { listJobTemplates } from '@/services/job/template';
import { useClusterOptions } from '@/services/k8s/useClusterOptions';
import { listCatalog } from '@/services/ticket';
import {
  selectPlaceholder,
  useFormRules,
  useOptions,
  useSubmitter,
  useT,
} from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

interface TargetValue {
  kind: DeployTarget['kind'];
  clusterId?: string;
  namespace?: string;
  jobTemplateId?: string;
  params?: KeyValue[];
}

interface EnvValues {
  name: string;
  class: EnvClass;
  position: number;
  approvalRequired?: boolean;
  approvalTemplateId?: string;
  targets: TargetValue[];
  batchSize?: number;
  batchPause?: boolean;
  autoRollback?: 0 | 1 | 2;
  autoRollbackWindowS?: number;
  variables?: KeyValue[];
}

const NEW_K8S_TARGET: TargetValue = {
  kind: 'k8s',
  clusterId: '',
  namespace: `\${PROJECT}-\${ENV}`,
};

/** 主机目标参数值里可用的变量（提示用） */
const HOST_PARAM_VARS = `\${IMAGE} \${VERSION} \${APP} \${ENV} \${PROJECT} \${ARTIFACT} \${ARTIFACT_SHA256}`;

export const EnvDrawer: React.FC<{
  projectId: string;
  row: CicdEnvironment | null;
  nextPosition: number;
  onClose: () => void;
  onSaved: () => void;
}> = ({ projectId, row, nextPosition, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const classOptions = useOptions(ENV_CLASS_META, ENV_CLASS_ORDER);
  const clusters = useClusterOptions();
  const templates = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'env-drawer', 'ticket-templates'],
    queryFn: async () => {
      const { items } = await listCatalog();
      return (items ?? []).flatMap((c) =>
        (c.templates ?? []).map((tp) => ({
          value: tp.id,
          label: `${c.name} / ${tp.name}`,
        })),
      );
    },
  });
  const jobTemplates = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'env-drawer', 'job-templates'],
    queryFn: async () =>
      (
        await listJobTemplates(
          { page: 1, pageSize: 100, enabled: true },
          { silent: true },
        )
      ).items ?? [],
  });
  const [form] = Form.useForm<EnvValues>();
  const envClass = Form.useWatch('class', form);

  return (
    <DrawerForm<EnvValues>
      form={form}
      title={
        row
          ? t('pages.cicd.env.edit.title', { name: row.spec.name })
          : t('pages.cicd.env.create')
      }
      width={720}
      grid
      rowProps={{ gutter: 16 }}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      drawerProps={{ destroyOnHidden: true }}
      initialValues={
        row
          ? {
              name: row.spec.name,
              class: row.spec.class,
              position: row.spec.position ?? 0,
              approvalRequired: row.spec.approvalRequired,
              approvalTemplateId: row.spec.approvalTemplateId || undefined,
              targets: row.spec.targets.map((tg) => ({
                kind: tg.kind === 'host' ? 'host' : 'k8s',
                clusterId: tg.clusterId,
                namespace: tg.namespace,
                jobTemplateId: tg.jobTemplateId,
                params: recordToKv(tg.params),
              })),
              batchSize: row.spec.batchSize ?? 0,
              batchPause: row.spec.batchPause,
              autoRollback: row.spec.autoRollback ?? 0,
              autoRollbackWindowS: row.spec.autoRollbackWindowS || 600,
              variables: recordToKv(row.spec.variables),
            }
          : {
              class: 'dev',
              position: nextPosition,
              targets: [NEW_K8S_TARGET],
              batchSize: 0,
              autoRollback: 0,
              autoRollbackWindowS: 600,
            }
      }
      submitter={row ? submitter.save : submitter.create}
      onFinish={async (values) => {
        const spec: CicdEnvironmentSpec = {
          name: (row?.spec.name ?? values.name).trim(),
          class: values.class,
          position: values.position,
          approvalRequired: values.approvalRequired,
          approvalTemplateId: values.approvalRequired
            ? values.approvalTemplateId
            : undefined,
          targets: values.targets.map((tg) =>
            tg.kind === 'host'
              ? {
                  kind: 'host',
                  jobTemplateId: tg.jobTemplateId,
                  params: kvToRecord(tg.params),
                }
              : {
                  kind: 'k8s',
                  clusterId: tg.clusterId,
                  namespace: tg.namespace?.trim() ?? '',
                },
          ),
          batchSize: values.batchSize || undefined,
          batchPause: values.batchSize ? values.batchPause : undefined,
          autoRollback: values.autoRollback || undefined,
          autoRollbackWindowS:
            values.autoRollback === 2 ? values.autoRollbackWindowS : undefined,
          variables: kvToRecord(values.variables),
        };
        if (row)
          await updateCicdEnvironment(row.id, { spec, version: row.version });
        else await createCicdEnvironment(projectId, spec);
        message.success(t(row ? 'common.msg.saved' : 'common.msg.created'));
        onSaved();
        return true;
      }}
    >
      <ProFormText
        name="name"
        label={t('pages.cicd.common.name')}
        tooltip={t('pages.cicd.env.form.name.tooltip')}
        colProps={HALF}
        disabled={Boolean(row)}
        rules={
          row
            ? undefined
            : [
                rules.required(t('pages.cicd.common.name')),
                {
                  pattern: ENV_NAME_REGEX,
                  message: t('pages.cicd.env.form.name.rule'),
                },
              ]
        }
      />
      <ProFormSelect
        name="class"
        label={t('pages.cicd.env.column.class')}
        tooltip={t('pages.cicd.env.form.class.tooltip')}
        colProps={HALF}
        options={classOptions}
        allowClear={false}
        rules={[rules.select(t('pages.cicd.env.column.class'))]}
      />
      <ProFormDigit
        name="position"
        label={t('pages.cicd.env.column.position')}
        tooltip={t('pages.cicd.env.form.position.tooltip')}
        colProps={HALF}
        min={0}
        max={100}
        fieldProps={{ precision: 0 }}
      />
      <ProFormSwitch
        name="approvalRequired"
        label={t('pages.cicd.env.approvalRequired')}
        tooltip={t('pages.cicd.env.form.approval.tooltip', {
          default:
            envClass === 'prod'
              ? t('pages.cicd.common.yes')
              : t('pages.cicd.common.no'),
        })}
        colProps={HALF}
      />
      <Form.Item
        noStyle
        shouldUpdate={(a, b) => a.approvalRequired !== b.approvalRequired}
      >
        {({ getFieldValue }) =>
          getFieldValue('approvalRequired') ? (
            <ProFormSelect
              name="approvalTemplateId"
              label={t('pages.cicd.env.form.approvalTemplate')}
              tooltip={t('pages.cicd.env.form.approvalTemplate.tooltip')}
              colProps={FULL}
              options={templates.data ?? []}
              fieldProps={{
                showSearch: true,
                optionFilterProp: 'label',
                loading: templates.isLoading,
              }}
              rules={[rules.select(t('pages.cicd.env.form.approvalTemplate'))]}
            />
          ) : null
        }
      </Form.Item>
      <Col span={24}>
        <SectionTitle>{t('pages.cicd.env.targets')}</SectionTitle>
        <Form.List
          name="targets"
          rules={[
            {
              validator: (_, v) =>
                v?.length
                  ? Promise.resolve()
                  : Promise.reject(
                      new Error(t('pages.cicd.env.targets.required')),
                    ),
            },
          ]}
        >
          {(fields, { add, remove }, { errors }) => (
            <>
              {fields.map((field) => (
                <Form.Item
                  key={field.key}
                  noStyle
                  shouldUpdate={(a: EnvValues, b: EnvValues) =>
                    a.targets?.[field.name]?.kind !==
                    b.targets?.[field.name]?.kind
                  }
                >
                  {({ getFieldValue }) => {
                    const kind: TargetValue['kind'] =
                      getFieldValue(['targets', field.name, 'kind']) ?? 'k8s';
                    return (
                      <div style={{ marginBottom: 12 }}>
                        <Flex gap={8} align="flex-start">
                          <Form.Item
                            name={[field.name, 'kind']}
                            style={{ width: 130, marginBottom: 0 }}
                          >
                            <Select
                              placeholder={selectPlaceholder()}
                              options={[
                                {
                                  value: 'k8s',
                                  label: t('pages.cicd.env.target.kind.k8s'),
                                },
                                {
                                  value: 'host',
                                  label: t('pages.cicd.env.target.kind.host'),
                                },
                              ]}
                            />
                          </Form.Item>
                          {kind === 'host' ? (
                            <Form.Item
                              name={[field.name, 'jobTemplateId']}
                              rules={[
                                rules.select(
                                  t('pages.cicd.env.target.jobTemplate'),
                                ),
                              ]}
                              style={{ flex: 1, marginBottom: 0 }}
                            >
                              <Select
                                showSearch={{ optionFilterProp: 'label' }}
                                placeholder={t(
                                  'pages.cicd.env.target.jobTemplate',
                                )}
                                loading={jobTemplates.isLoading}
                                options={(jobTemplates.data ?? []).map(
                                  (tp) => ({
                                    value: tp.id,
                                    label: tp.projectName
                                      ? `${tp.spec.name}（${tp.projectName}）`
                                      : tp.spec.name,
                                  }),
                                )}
                              />
                            </Form.Item>
                          ) : (
                            <>
                              <Form.Item
                                name={[field.name, 'clusterId']}
                                rules={[
                                  rules.select(
                                    t('pages.cicd.env.target.cluster'),
                                  ),
                                ]}
                                style={{ flex: 1, marginBottom: 0 }}
                              >
                                <Select
                                  showSearch={{ optionFilterProp: 'label' }}
                                  placeholder={t(
                                    'pages.cicd.env.target.cluster',
                                  )}
                                  loading={clusters.isLoading}
                                  options={(clusters.data ?? []).map((c) => ({
                                    value: c.id,
                                    label: c.displayName || c.name,
                                  }))}
                                />
                              </Form.Item>
                              <Form.Item
                                name={[field.name, 'namespace']}
                                rules={[
                                  rules.required(
                                    t('pages.cicd.env.target.namespace'),
                                  ),
                                  rules.max(128),
                                ]}
                                style={{ flex: 1, marginBottom: 0 }}
                              >
                                <Input placeholder="${PROJECT}-${ENV}" />
                              </Form.Item>
                            </>
                          )}
                          <Button
                            type="text"
                            danger
                            disabled={fields.length <= 1}
                            onClick={() => remove(field.name)}
                          >
                            {t('common.action.delete')}
                          </Button>
                        </Flex>
                        {kind === 'host' && (
                          <Form.Item
                            name={[field.name, 'params']}
                            style={{ marginTop: 8, marginBottom: 0 }}
                            extra={t('pages.cicd.env.target.params.hint', {
                              vars: HOST_PARAM_VARS,
                            })}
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
                                        new Error(
                                          t('pages.cicd.variables.invalid'),
                                        ),
                                      ),
                              },
                            ]}
                          >
                            <KeyValueEditor
                              max={50}
                              keyPlaceholder={t(
                                'pages.cicd.env.target.params.key',
                              )}
                              valuePlaceholder="${IMAGE}"
                              addText={t('pages.cicd.env.target.params.add')}
                            />
                          </Form.Item>
                        )}
                      </div>
                    );
                  }}
                </Form.Item>
              ))}
              <Button
                type="dashed"
                icon={<PlusOutlined />}
                disabled={fields.length >= CICD_LIMITS.targetsMax}
                onClick={() => add(NEW_K8S_TARGET)}
              >
                {t('pages.cicd.env.target.add')}
              </Button>
              <Form.ErrorList errors={errors} />
              <div style={{ marginTop: 8 }} className="hint">
                <Typography.Text type="secondary">
                  {t('pages.cicd.env.target.namespace.hint')}
                </Typography.Text>
              </div>
            </>
          )}
        </Form.List>
      </Col>
      <Col span={24}>
        <SectionTitle>{t('pages.cicd.env.batch')}</SectionTitle>
      </Col>
      <ProFormDigit
        name="batchSize"
        label={t('pages.cicd.env.batchSize')}
        tooltip={t('pages.cicd.env.batchSize.tooltip')}
        colProps={HALF}
        min={0}
        max={10}
        fieldProps={{ precision: 0 }}
      />
      <ProFormDependency name={['batchSize']}>
        {({ batchSize }) => (
          <ProFormSwitch
            name="batchPause"
            label={t('pages.cicd.env.batchPause')}
            tooltip={t('pages.cicd.env.batchPause.tooltip')}
            colProps={HALF}
            disabled={!batchSize}
          />
        )}
      </ProFormDependency>
      <Col span={24}>
        <SectionTitle>{t('pages.cicd.autoRollback.title')}</SectionTitle>
      </Col>
      <ProFormSelect
        name="autoRollback"
        label={t('pages.cicd.autoRollback.mode')}
        colProps={HALF}
        allowClear={false}
        options={([0, 1, 2] as const).map((v) => ({
          value: v,
          label: t(`pages.cicd.autoRollback.mode.${v}`),
        }))}
      />
      <ProFormDependency name={['autoRollback']}>
        {({ autoRollback }) => (
          <>
            {autoRollback === 2 && (
              <ProFormDigit
                name="autoRollbackWindowS"
                label={t('pages.cicd.autoRollback.window')}
                tooltip={t('pages.cicd.autoRollback.window.tooltip')}
                colProps={HALF}
                min={60}
                max={7200}
                fieldProps={{ precision: 0 }}
                rules={[rules.required(t('pages.cicd.autoRollback.window'))]}
              />
            )}
            {autoRollback > 0 && (
              <Col span={24}>
                <Alert
                  type="info"
                  showIcon
                  title={t('pages.cicd.autoRollback.hint')}
                  description={
                    autoRollback === 2
                      ? t('pages.cicd.autoRollback.hint.alert')
                      : undefined
                  }
                  style={{ marginBottom: 16 }}
                />
              </Col>
            )}
          </>
        )}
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
