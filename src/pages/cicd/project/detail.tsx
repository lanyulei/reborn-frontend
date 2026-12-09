/**
 * 项目详情（/cicd/project/:id）：基本信息、环境（新建 / 编辑 / 删除 / 锁定；部署目标为 k8s 集群 + 命名空间模板或
 * 主机作业模板 + 参数映射、多目标分批与批间暂停、发布后自动回滚、审批模板）、
 * 项目凭据、角色数据范围（在角色上设置项目档位）。
 */
import { LockOutlined, PlusOutlined } from '@ant-design/icons';
import type { ProColumns } from '@ant-design/pro-components';
import {
  DrawerForm,
  PageContainer,
  ProFormDependency,
  ProFormDigit,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProTable,
} from '@ant-design/pro-components';
import { useParams, useQuery } from '@umijs/max';
import {
  Alert,
  App,
  Button,
  Card,
  Col,
  Descriptions,
  Flex,
  Form,
  Input,
  Result,
  Select,
  Skeleton,
  Space,
  Table,
  Tabs,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import type React from 'react';
import { useMemo, useState } from 'react';
import {
  type KeyValue,
  KeyValueEditor,
  kvToRecord,
  recordToKv,
  validateKeyValues,
} from '@/components/KeyValueEditor';
import { SectionTitle } from '@/components/SectionTitle';
import { DeleteConfirmLink } from '@/components/TableActions';
import { FULL, HALF } from '@/constants/layout';
import { formatTime } from '@/features/cicd/format';
import {
  CICD_LIMITS,
  ENV_CLASS_META,
  ENV_CLASS_ORDER,
  ENV_NAME_REGEX,
  SCOPE_LEVEL_META,
  SCOPE_LEVEL_ORDER,
  VAR_NAME_REGEX,
} from '@/features/cicd/meta';
import { useCicdStyles } from '@/features/cicd/styles';
import { EnvClassTag } from '@/features/cicd/tags';
import {
  createCicdEnvironment,
  deleteCicdEnvironment,
  deleteCicdProjectRoleScope,
  getCicdProject,
  getCicdRoleScope,
  lockCicdEnvironment,
  setCicdProjectRoleScope,
  updateCicdEnvironment,
} from '@/services/cicd/project';
import { getCicdErrorMessage, getErrorStatus } from '@/services/cicd/request';
import type {
  CicdEnvironment,
  CicdEnvironmentSpec,
  DeployTarget,
  EnvClass,
  ScopeLevel,
} from '@/services/cicd/typings';
import { listJobTemplates } from '@/services/job/template';
import { useClusterOptions } from '@/services/k8s/useClusterOptions';
import { usePermissions } from '@/services/system/permissions';
import { listRoles } from '@/services/system/role';
import { listCatalog } from '@/services/ticket';
import {
  selectPlaceholder,
  useEnumText,
  useFormRules,
  useOptions,
  useSubmitter,
  useT,
} from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';
import { CredentialTable } from '../integration/CredentialTable';
import { ProjectDrawer } from './index';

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

/** 新建 / 编辑环境 */
const EnvDrawer: React.FC<{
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

/** 角色数据范围：选角色 → 该角色在本项目的档位 */
const ScopePanel: React.FC<{ projectId: string; projectName: string }> = ({
  projectId,
  projectName,
}) => {
  const t = useT();
  const { message, modal } = App.useApp();
  const levelOptions = useOptions(SCOPE_LEVEL_META, SCOPE_LEVEL_ORDER);
  const levelText = useEnumText(SCOPE_LEVEL_META);
  const { styles } = useCicdStyles();
  const [roleId, setRoleId] = useState<string>();
  const roles = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'scope', 'roles'],
    queryFn: async () =>
      (await listRoles({ page: 1, pageSize: 100 })).items ?? [],
  });
  const scope = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'scope', roleId ?? ''],
    queryFn: async () =>
      (await getCicdRoleScope(roleId ?? '', { silent: true })).items ?? [],
    enabled: Boolean(roleId),
  });
  const [saving, setSaving] = useState(false);
  // 范围没有成功读到（加载中 / 失败）时选择框显示不出当前档位，不允许改
  const scopeReady = scope.isSuccess && !scope.isFetching;
  const current = scopeReady
    ? scope.data?.find((it) => it.projectId === projectId)
    : undefined;

  const setLevel = async (level?: ScopeLevel) => {
    if (!roleId || !scopeReady || saving) return;
    setSaving(true);
    try {
      // 只写「角色 + 本项目」这一条，该角色在其他项目的范围不经过这里
      if (level) await setCicdProjectRoleScope(roleId, projectId, level);
      else await deleteCicdProjectRoleScope(roleId, projectId);
      message.success(t('common.msg.saved'));
    } catch {
      // 已由请求层提示；重新读取让选择框回到服务端的值
    } finally {
      setSaving(false);
    }
    void scope.refetch();
  };

  return (
    <div>
      <Alert
        type="info"
        showIcon
        style={{ marginBottom: 16 }}
        title={t('pages.cicd.scope.hint')}
      />
      <Space wrap style={{ marginBottom: 16 }}>
        <Select
          showSearch={{ optionFilterProp: 'label' }}
          style={{ width: 280 }}
          placeholder={t('pages.cicd.scope.pickRole')}
          loading={roles.isLoading}
          value={roleId}
          onChange={setRoleId}
          options={(roles.data ?? []).map((r) => ({
            value: r.id,
            label: `${r.name}（${r.code}）`,
          }))}
        />
        {roleId && (
          <Select
            allowClear
            style={{ width: 200 }}
            placeholder={
              scopeReady ? t('pages.cicd.scope.noAccess') : undefined
            }
            value={current?.level}
            loading={scope.isFetching || saving}
            disabled={!scopeReady || saving}
            onChange={(v) => {
              if (v || !current) {
                void setLevel(v);
                return;
              }
              // 清空 = 收回该角色对本项目的访问，按破坏性操作确认
              modal.confirm({
                title: t('pages.cicd.scope.revoke.title'),
                content: t('pages.cicd.scope.revoke.description', {
                  project: projectName,
                }),
                okButtonProps: { danger: true },
                onOk: () => setLevel(undefined),
              });
            }}
            options={levelOptions}
          />
        )}
      </Space>
      {roleId && scope.isError && !scope.isFetching && (
        <Alert
          type="error"
          showIcon
          style={{ marginBottom: 16 }}
          title={t('pages.cicd.scope.loadFailed')}
          description={getCicdErrorMessage(scope.error)}
          action={
            <Button size="small" onClick={() => void scope.refetch()}>
              {t('common.action.retry')}
            </Button>
          }
        />
      )}
      {roleId && !scope.isError && (
        <Table
          size="small"
          rowKey="projectId"
          pagination={false}
          loading={scope.isLoading}
          dataSource={scope.data ?? []}
          columns={[
            {
              title: t('pages.cicd.common.project'),
              dataIndex: 'projectName',
              render: (v: string, r) => (
                <span
                  className={
                    r.projectId === projectId ? styles.cellTitle : undefined
                  }
                >
                  {v || r.projectId}
                  {r.projectId === projectId ? `（${projectName}）` : ''}
                </span>
              ),
            },
            {
              title: t('pages.cicd.project.column.level'),
              dataIndex: 'level',
              width: 140,
              render: (v: ScopeLevel) => <Tag>{levelText(v)}</Tag>,
            },
          ]}
          locale={{ emptyText: t('pages.cicd.scope.empty') }}
        />
      )}
    </div>
  );
};

const ProjectDetailView: React.FC<{ id: string }> = ({ id }) => {
  const t = useT();
  const { message, modal } = App.useApp();
  const has = usePermissions();
  const { styles } = useCicdStyles();
  const levelText = useEnumText(SCOPE_LEVEL_META);
  const [editing, setEditing] = useState(false);
  const [envRow, setEnvRow] = useState<CicdEnvironment | null | undefined>(
    undefined,
  );

  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'project', id],
    queryFn: () => getCicdProject(id, { silent: true }),
  });
  const data = useLastDefined(query.data);
  const envs = useMemo(
    () =>
      [...(data?.environments ?? [])].sort(
        (a, b) => (a.spec.position ?? 0) - (b.spec.position ?? 0),
      ),
    [data],
  );

  if (!data) {
    if (query.isError) {
      const status = getErrorStatus(query.error);
      return (
        <Result
          status={status === 404 ? '404' : status === 403 ? '403' : 'warning'}
          title={t('pages.cicd.project.loadFailed')}
          subTitle={getCicdErrorMessage(query.error)}
          extra={
            <Button onClick={() => void query.refetch()}>
              {t('common.action.retry')}
            </Button>
          }
        />
      );
    }
    return <Skeleton active paragraph={{ rows: 8 }} />;
  }
  const { project } = data;
  const isAdmin = (project.level ?? 0) >= 4;

  const toggleLock = (env: CicdEnvironment) => {
    if (env.locked) {
      modal.confirm({
        title: t('pages.cicd.env.unlock.title', { env: env.spec.name }),
        content: t('pages.cicd.env.unlock.description', {
          user: env.lockUserName ?? '',
          reason: env.lockReason ?? '',
        }),
        onOk: async () => {
          await lockCicdEnvironment(env.id, { locked: false });
          void query.refetch();
        },
      });
      return;
    }
    let reason = '';
    modal.confirm({
      title: t('pages.cicd.env.lock.title', { env: env.spec.name }),
      content: (
        <Input
          placeholder={t('pages.cicd.env.lock.reason')}
          maxLength={255}
          onChange={(e) => {
            reason = e.target.value;
          }}
        />
      ),
      okButtonProps: { danger: true },
      onOk: async () => {
        await lockCicdEnvironment(env.id, { locked: true, reason });
        void query.refetch();
      },
    });
  };

  const envColumns: ProColumns<CicdEnvironment>[] = [
    {
      title: t('pages.cicd.common.name'),
      dataIndex: ['spec', 'name'],
      render: (_, env) => (
        <Space size={6}>
          <span className={styles.cellTitle}>{env.spec.name}</span>
          <EnvClassTag envClass={env.spec.class} />
          {env.locked && (
            <Tooltip
              title={t('pages.cicd.env.lockedBy', {
                user: env.lockUserName ?? '',
                reason: env.lockReason ?? '',
              })}
            >
              <Tag color="error" icon={<LockOutlined />}>
                {t('pages.cicd.env.lockedTag')}
              </Tag>
            </Tooltip>
          )}
          {(env.spec.autoRollback ?? 0) > 0 && (
            <Tag color="orange">
              {t(`pages.cicd.autoRollback.tag.${env.spec.autoRollback}`)}
            </Tag>
          )}
        </Space>
      ),
    },
    {
      title: t('pages.cicd.env.column.position'),
      dataIndex: ['spec', 'position'],
      width: 80,
      render: (_, env) => env.spec.position ?? 0,
    },
    {
      title: t('pages.cicd.env.targets'),
      dataIndex: ['spec', 'targets'],
      render: (_, env) => (
        <div>
          {env.spec.targets.map((tg, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: 目标无稳定标识
            <div key={i} className={styles.cellSub}>
              {tg.kind === 'host' ? (
                <>
                  {t('pages.cicd.env.target.kind.host')} /{' '}
                  <span className={styles.code}>{tg.jobTemplateId}</span>
                </>
              ) : (
                <>
                  {tg.clusterName ?? tg.clusterId} /{' '}
                  <span className={styles.code}>{tg.namespace}</span>
                </>
              )}
            </div>
          ))}
          {(env.spec.batchSize ?? 0) > 0 && (
            <Tag style={{ marginTop: 4 }}>
              {t(
                env.spec.batchPause
                  ? 'pages.cicd.env.batchTag.pause'
                  : 'pages.cicd.env.batchTag',
                { n: env.spec.batchSize },
              )}
            </Tag>
          )}
        </div>
      ),
    },
    {
      title: t('pages.cicd.env.approvalRequired'),
      dataIndex: ['spec', 'approvalRequired'],
      width: 180,
      render: (_, env) =>
        env.spec.approvalRequired ? (
          <Tag color="gold">
            {env.approvalTemplateName || t('pages.cicd.common.yes')}
          </Tag>
        ) : (
          <Tag>{t('pages.cicd.common.no')}</Tag>
        ),
    },
    {
      title: t('common.column.updateTime'),
      dataIndex: 'updateTime',
      width: 170,
      render: (_, env) => formatTime(env.updateTime),
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      width: 180,
      hideInTable: !has('cicd.project.env') || !isAdmin,
      render: (_, env) => [
        <a key="edit" onClick={() => setEnvRow(env)}>
          {t('common.action.edit')}
        </a>,
        has('cicd.app.lock') && (
          <a key="lock" onClick={() => toggleLock(env)}>
            {t(env.locked ? 'pages.cicd.env.unlock' : 'pages.cicd.env.lock')}
          </a>
        ),
        <DeleteConfirmLink
          key="delete"
          title={t('pages.cicd.env.delete.title', { name: env.spec.name })}
          description={t('pages.cicd.env.delete.description')}
          onConfirm={async () => {
            await deleteCicdEnvironment(env.id);
            message.success(t('common.msg.deleted'));
            void query.refetch();
          }}
        />,
      ],
    },
  ];

  return (
    <>
      <Card variant="outlined">
        <Flex justify="space-between" align="flex-start" gap={16} wrap>
          <div className={styles.headMain}>
            <Typography.Title level={4} className={styles.headTitle}>
              {project.spec.name}
            </Typography.Title>
            <Space size={6}>
              <Tag className={styles.code}>{project.spec.code}</Tag>
              {project.level && (
                <Tag>
                  {t('pages.cicd.project.myLevel', {
                    level: levelText(project.level),
                  })}
                </Tag>
              )}
            </Space>
          </div>
          {has('cicd.project.edit') && isAdmin && (
            <Button onClick={() => setEditing(true)}>
              {t('common.action.edit')}
            </Button>
          )}
        </Flex>
        <Descriptions
          size="small"
          column={{ xs: 1, md: 2, xl: 4 }}
          className={styles.headMeta}
        >
          <Descriptions.Item label={t('pages.cicd.project.column.apps')}>
            {project.appCount ?? 0}
          </Descriptions.Item>
          <Descriptions.Item label={t('pages.cicd.project.column.pipelines')}>
            {project.pipelineCount ?? 0}
          </Descriptions.Item>
          <Descriptions.Item
            label={t('pages.cicd.project.column.maxConcurrent')}
          >
            {project.spec.maxConcurrent || 10}
          </Descriptions.Item>
          <Descriptions.Item
            label={t('pages.cicd.project.column.retentionDays')}
          >
            {t('pages.cicd.project.days', {
              n: project.spec.retentionDays || 180,
            })}
          </Descriptions.Item>
          <Descriptions.Item
            label={t('pages.cicd.common.description')}
            span={4}
          >
            {project.spec.description || t('common.empty')}
          </Descriptions.Item>
        </Descriptions>
      </Card>

      <Card
        variant="outlined"
        style={{ marginTop: 16 }}
        styles={{ body: { paddingTop: 0 } }}
      >
        <Tabs
          defaultActiveKey="envs"
          items={[
            {
              key: 'envs',
              label: t('pages.cicd.project.tab.envs'),
              children: (
                <ProTable<CicdEnvironment>
                  className={styles.tabTable}
                  rowKey="id"
                  search={false}
                  options={false}
                  pagination={false}
                  size="small"
                  headerTitle={
                    has('cicd.project.env') &&
                    isAdmin && (
                      <Button
                        type="primary"
                        icon={<PlusOutlined />}
                        onClick={() => setEnvRow(null)}
                      >
                        {t('pages.cicd.env.create')}
                      </Button>
                    )
                  }
                  dataSource={envs}
                  columns={envColumns}
                  columnEmptyText={t('common.empty')}
                />
              ),
            },
            ...(has('cicd.project.credential') && isAdmin
              ? [
                  {
                    key: 'credentials',
                    label: t('pages.cicd.project.tab.credentials'),
                    children: <CredentialTable projectId={id} />,
                  },
                ]
              : []),
            ...(has('cicd.project.scope') && isAdmin
              ? [
                  {
                    key: 'scope',
                    label: t('pages.cicd.project.tab.scope'),
                    children: (
                      <ScopePanel
                        projectId={id}
                        projectName={project.spec.name}
                      />
                    ),
                  },
                ]
              : []),
          ]}
        />
      </Card>

      {editing && (
        <ProjectDrawer
          row={project}
          onClose={() => setEditing(false)}
          onSaved={() => {
            setEditing(false);
            void query.refetch();
          }}
        />
      )}
      {envRow !== undefined && (
        <EnvDrawer
          key={envRow?.id ?? 'create'}
          projectId={id}
          row={envRow}
          nextPosition={envs.length}
          onClose={() => setEnvRow(undefined)}
          onSaved={() => {
            setEnvRow(undefined);
            void query.refetch();
          }}
        />
      )}
    </>
  );
};

const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  return (
    <PageContainer title={false}>
      {id && <ProjectDetailView key={id} id={id} />}
    </PageContainer>
  );
};

export default ProjectDetail;
