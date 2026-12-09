/**
 * 交付集成（/cicd/integration，独立菜单项）：代码源 / 镜像仓库 / 全局凭据 / webhook 投递 / 评论命令五个页签（?tab=）。
 * 令牌与口令只写不读；代码源可测试连接；投递记录可重放。
 */
import { CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import {
  DrawerForm,
  PageContainer,
  ProForm,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
  ProTable,
} from '@ant-design/pro-components';
import { Link, useQuery, useSearchParams } from '@umijs/max';
import { App, Badge, Col, Space, Tag, Typography } from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import {
  ConfirmLink,
  CreateButton,
  DeleteConfirmLink,
} from '@/components/TableActions';
import { FULL, HALF } from '@/constants/layout';
import { formatTime } from '@/features/cicd/format';
import {
  CICD_LIMITS,
  DELIVERY_RESULT_META,
  REGISTRY_KIND_META,
  REGISTRY_KIND_ORDER,
  SCM_KIND_META,
  SCM_KIND_ORDER,
} from '@/features/cicd/meta';
import { useCicdStyles } from '@/features/cicd/styles';
import {
  createCicdRegistry,
  createCicdScmSource,
  deleteCicdRegistry,
  deleteCicdScmSource,
  listCicdRegistries,
  listCicdScmSources,
  testCicdScmSource,
  updateCicdRegistry,
  updateCicdScmSource,
} from '@/services/cicd/integration';
import { getCicdErrorMessage } from '@/services/cicd/request';
import {
  listCicdWebhookDeliveries,
  replayCicdWebhookDelivery,
} from '@/services/cicd/run';
import { listCicdIdentities, releaseCicdIdentity } from '@/services/cicd/stats';
import type {
  CicdIdentity,
  CicdRegistry,
  CicdRegistrySpec,
  CicdScmSource,
  CicdScmSourceSpec,
  CicdWebhookDelivery,
  DeliveryResult,
} from '@/services/cicd/typings';
import { usePermissions } from '@/services/system/permissions';
import {
  useEnumText,
  useFormRules,
  useOptions,
  useSubmitter,
  useT,
  useValueEnum,
} from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { toTableResult } from '@/utils/table';
import { CredentialTable } from './CredentialTable';
import { MrCommandHelp, MrCommandTab } from './MrCommandTab';

// ---------------------------------------------------------------------------
// 代码源
// ---------------------------------------------------------------------------

const ScmDrawer: React.FC<{
  row: CicdScmSource | null;
  /** 授权回调地址：所有代码源相同；undefined = 还没有任何代码源（保存后才知道），'' = 站点地址未配置 */
  callbackUrl: string | undefined;
  onClose: () => void;
  onSaved: () => void;
}> = ({ row, callbackUrl, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const kindOptions = useOptions(SCM_KIND_META, SCM_KIND_ORDER);
  const { styles } = useCicdStyles();
  return (
    <DrawerForm<CicdScmSourceSpec>
      title={
        row
          ? t('pages.cicd.scm.edit.title', { name: row.spec.name })
          : t('pages.cicd.scm.create')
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
              ...row.spec,
              token: undefined,
              webhookSecret: undefined,
              oauthClientSecret: undefined,
            }
          : { kind: 1, enabled: true, baseUrl: 'https://' }
      }
      submitter={row ? submitter.save : submitter.create}
      onFinish={async (values) => {
        const spec: CicdScmSourceSpec = {
          name: values.name.trim(),
          kind: values.kind,
          baseUrl: values.baseUrl.trim(),
          token: values.token || undefined,
          webhookSecret: values.webhookSecret || undefined,
          caCert: values.caCert?.trim() || undefined,
          enabled: values.enabled ?? true,
          description: values.description?.trim() || undefined,
          // 留空 = 不配置授权验证（服务端据此清掉已保存的应用密钥）
          oauthClientId: values.oauthClientId?.trim() || undefined,
          oauthClientSecret: values.oauthClientSecret || undefined,
        };
        if (row)
          await updateCicdScmSource(row.id, { spec, version: row.version });
        else await createCicdScmSource(spec);
        message.success(t(row ? 'common.msg.saved' : 'common.msg.created'));
        onSaved();
        return true;
      }}
    >
      <ProFormText
        name="name"
        label={t('pages.cicd.common.name')}
        colProps={HALF}
        rules={[
          rules.required(t('pages.cicd.common.name')),
          rules.max(CICD_LIMITS.nameMax),
        ]}
      />
      <ProFormSelect
        name="kind"
        label={t('pages.cicd.scm.column.kind')}
        colProps={HALF}
        options={kindOptions}
        allowClear={false}
      />
      <ProFormText
        name="baseUrl"
        label={t('pages.cicd.scm.column.baseUrl')}
        tooltip={t('pages.cicd.scm.form.baseUrl.tooltip')}
        colProps={FULL}
        rules={[rules.required(t('pages.cicd.scm.column.baseUrl'))]}
        fieldProps={{ maxLength: 512 }}
      />
      <ProFormText.Password
        name="token"
        label={t('pages.cicd.scm.form.token')}
        tooltip={t('pages.cicd.scm.form.token.tooltip')}
        colProps={HALF}
        placeholder={
          row?.hasToken
            ? t('pages.cicd.credential.form.secret.keep')
            : undefined
        }
        rules={
          row ? undefined : [rules.required(t('pages.cicd.scm.form.token'))]
        }
        fieldProps={{ autoComplete: 'new-password', maxLength: 1024 }}
      />
      <ProFormText.Password
        name="webhookSecret"
        label={t('pages.cicd.scm.form.webhookSecret')}
        tooltip={t('pages.cicd.scm.form.webhookSecret.tooltip')}
        colProps={HALF}
        placeholder={
          row
            ? t('pages.cicd.credential.form.secret.keep')
            : t('pages.cicd.scm.form.webhookSecret.auto')
        }
        fieldProps={{ autoComplete: 'new-password', maxLength: 256 }}
      />
      <ProFormTextArea
        name="caCert"
        label={t('pages.cicd.scm.form.caCert')}
        tooltip={t('pages.cicd.scm.form.caCert.tooltip')}
        colProps={FULL}
        fieldProps={{
          rows: 3,
          maxLength: 16384,
          style: { fontFamily: 'monospace' },
        }}
      />
      <ProFormText
        name="oauthClientId"
        label={t('pages.cicd.scm.form.oauthClientId')}
        tooltip={t('pages.cicd.scm.form.oauthClientId.tooltip')}
        colProps={HALF}
        fieldProps={{ autoComplete: 'off', maxLength: 255 }}
      />
      <ProFormText.Password
        name="oauthClientSecret"
        label={t('pages.cicd.scm.form.oauthClientSecret')}
        tooltip={t('pages.cicd.scm.form.oauthClientSecret.tooltip')}
        colProps={HALF}
        dependencies={['oauthClientId', 'baseUrl']}
        placeholder={
          row?.hasOauthSecret
            ? t('pages.cicd.credential.form.secret.keep')
            : undefined
        }
        rules={[
          ({ getFieldValue }) => ({
            // 填了应用 ID 时密钥必填，除非沿用已保存的密钥：应用 ID 与实例地址都没改（服务端同样校验）
            validator: async (_, value: string | undefined) => {
              const id = String(getFieldValue('oauthClientId') ?? '').trim();
              const baseUrl = String(getFieldValue('baseUrl') ?? '').trim();
              const keepSaved =
                !!row?.hasOauthSecret &&
                id === (row.spec.oauthClientId ?? '') &&
                baseUrl === row.spec.baseUrl;
              if (id && !value && !keepSaved)
                throw new Error(
                  t('common.validation.required', {
                    label: t('pages.cicd.scm.form.oauthClientSecret'),
                  }),
                );
            },
          }),
        ]}
        fieldProps={{ autoComplete: 'new-password', maxLength: 1024 }}
      />
      <Col span={24}>
        <ProForm.Item
          label={t('pages.cicd.scm.form.callbackUrl')}
          tooltip={t('pages.cicd.scm.form.callbackUrl.tooltip')}
        >
          {callbackUrl ? (
            <Typography.Text className={styles.code} copyable>
              {callbackUrl}
            </Typography.Text>
          ) : (
            <Typography.Text type="secondary">
              {t(
                callbackUrl === undefined
                  ? 'pages.cicd.scm.form.callbackUrl.afterSave'
                  : 'pages.cicd.scm.form.callbackUrl.missing',
              )}
            </Typography.Text>
          )}
        </ProForm.Item>
      </Col>
      <ProFormTextArea
        name="description"
        label={t('pages.cicd.common.description')}
        colProps={FULL}
        fieldProps={{
          rows: 2,
          maxLength: CICD_LIMITS.descMax,
          showCount: true,
        }}
      />
      <ProFormSwitch
        name="enabled"
        label={t('common.column.enabled')}
        colProps={HALF}
      />
    </DrawerForm>
  );
};

const ScmTab: React.FC = () => {
  const t = useT();
  const { message } = App.useApp();
  const { styles } = useCicdStyles();
  const has = usePermissions();
  const kindText = useEnumText(SCM_KIND_META);
  const [formRow, setFormRow] = useState<CicdScmSource | null | undefined>(
    undefined,
  );
  const [testing, setTesting] = useState<string>();
  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'scm-sources'],
    queryFn: async () =>
      (await listCicdScmSources(undefined, { silent: true })).items ?? [],
  });
  const canManage = has('cicd.integration.scm');

  const test = async (row: CicdScmSource) => {
    setTesting(row.id);
    try {
      const res = await testCicdScmSource(row.id);
      if (res.ok)
        message.success(
          t('pages.cicd.scm.test.ok', { login: res.login ?? '' }),
        );
      else message.error(res.message || t('pages.cicd.scm.test.failed'));
    } catch (error) {
      message.error(getCicdErrorMessage(error));
    } finally {
      setTesting(undefined);
    }
  };

  const columns: ProColumns<CicdScmSource>[] = [
    {
      title: t('pages.cicd.common.name'),
      dataIndex: ['spec', 'name'],
      render: (_, s) => (
        <div>
          <Space size={6}>
            <span className={styles.cellTitle}>{s.spec.name}</span>
            <Tag>{kindText(s.spec.kind)}</Tag>
            {s.spec.oauthClientId && <Tag>{t('pages.cicd.scm.oauth')}</Tag>}
            {s.spec.enabled === false && <Tag>{t('enum.enabled.false')}</Tag>}
          </Space>
          <div className={styles.cellSub}>{s.spec.baseUrl}</div>
        </div>
      ),
    },
    {
      title: t('pages.cicd.scm.column.token'),
      dataIndex: 'hasToken',
      width: 100,
      render: (_, s) =>
        s.hasToken ? (
          <Badge status="success" text={t('pages.cicd.scm.tokenSet')} />
        ) : (
          <Badge status="default" text={t('pages.cicd.scm.tokenMissing')} />
        ),
    },
    {
      title: t('pages.cicd.scm.column.webhookUrl'),
      dataIndex: 'webhookUrl',
      render: (_, s) => (
        <Typography.Text className={styles.code} copyable>
          {s.webhookUrl}
        </Typography.Text>
      ),
    },
    {
      title: t('pages.cicd.scm.column.apps'),
      dataIndex: 'appCount',
      width: 80,
      render: (_, s) => s.appCount ?? 0,
    },
    {
      title: t('common.column.updateTime'),
      dataIndex: 'updateTime',
      width: 170,
      render: (_, s) => formatTime(s.updateTime),
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      width: 180,
      hideInTable: !canManage,
      render: (_, s) => [
        <a
          key="test"
          onClick={() => void test(s)}
          aria-disabled={testing === s.id}
        >
          {testing === s.id
            ? t('pages.cicd.scm.testing')
            : t('pages.cicd.scm.test')}
        </a>,
        <a key="edit" onClick={() => setFormRow(s)}>
          {t('common.action.edit')}
        </a>,
        <DeleteConfirmLink
          key="delete"
          title={t('pages.cicd.scm.delete.title', { name: s.spec.name })}
          description={t('pages.cicd.scm.delete.description')}
          onConfirm={async () => {
            await deleteCicdScmSource(s.id);
            message.success(t('common.msg.deleted'));
            void query.refetch();
          }}
        />,
      ],
    },
  ];

  return (
    <>
      <ProTable<CicdScmSource>
        cardBordered
        rowKey="id"
        search={false}
        options={{ reload: () => void query.refetch() }}
        pagination={false}
        loading={query.isFetching}
        headerTitle={
          canManage && (
            <CreateButton onClick={() => setFormRow(null)}>
              {t('pages.cicd.scm.create')}
            </CreateButton>
          )
        }
        dataSource={query.data ?? []}
        columns={columns}
        columnEmptyText={t('common.empty')}
        scroll={{ x: 'max-content' }}
      />
      {formRow !== undefined && (
        <ScmDrawer
          key={formRow?.id ?? 'create'}
          row={formRow}
          callbackUrl={(() => {
            // 回调地址对所有代码源相同；protojson 省略空串，所以有代码源而字段缺失 = 站点地址未配置
            const known = formRow ?? query.data?.[0];
            return known ? (known.identityCallbackUrl ?? '') : undefined;
          })()}
          onClose={() => setFormRow(undefined)}
          onSaved={() => {
            setFormRow(undefined);
            void query.refetch();
          }}
        />
      )}
    </>
  );
};

// ---------------------------------------------------------------------------
// 镜像仓库
// ---------------------------------------------------------------------------

const RegistryDrawer: React.FC<{
  row: CicdRegistry | null;
  onClose: () => void;
  onSaved: () => void;
}> = ({ row, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const kindOptions = useOptions(REGISTRY_KIND_META, REGISTRY_KIND_ORDER);
  return (
    <DrawerForm<CicdRegistrySpec>
      title={
        row
          ? t('pages.cicd.registry.edit.title', { name: row.spec.name })
          : t('pages.cicd.registry.create')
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
          ? { ...row.spec, secret: undefined }
          : { kind: 2, enabled: true, insecure: false }
      }
      submitter={row ? submitter.save : submitter.create}
      onFinish={async (values) => {
        const spec: CicdRegistrySpec = {
          name: values.name.trim(),
          kind: values.kind,
          server: values.server.trim(),
          prefix: values.prefix?.trim() || undefined,
          username: values.username?.trim() || undefined,
          secret: values.secret || undefined,
          insecure: values.insecure ?? false,
          enabled: values.enabled ?? true,
          description: values.description?.trim() || undefined,
        };
        if (row)
          await updateCicdRegistry(row.id, { spec, version: row.version });
        else await createCicdRegistry(spec);
        message.success(t(row ? 'common.msg.saved' : 'common.msg.created'));
        onSaved();
        return true;
      }}
    >
      <ProFormText
        name="name"
        label={t('pages.cicd.common.name')}
        colProps={HALF}
        rules={[
          rules.required(t('pages.cicd.common.name')),
          rules.max(CICD_LIMITS.nameMax),
        ]}
      />
      <ProFormSelect
        name="kind"
        label={t('pages.cicd.registry.column.kind')}
        colProps={HALF}
        options={kindOptions}
        allowClear={false}
      />
      <ProFormText
        name="server"
        label={t('pages.cicd.registry.column.server')}
        tooltip={t('pages.cicd.registry.form.server.tooltip')}
        colProps={HALF}
        rules={[rules.required(t('pages.cicd.registry.column.server'))]}
        fieldProps={{ maxLength: 255 }}
      />
      <ProFormText
        name="prefix"
        label={t('pages.cicd.registry.form.prefix')}
        tooltip={t('pages.cicd.registry.form.prefix.tooltip')}
        colProps={HALF}
        fieldProps={{ maxLength: 255 }}
      />
      <ProFormText
        name="username"
        label={t('pages.cicd.credential.form.username')}
        colProps={HALF}
        fieldProps={{ maxLength: 128 }}
      />
      <ProFormText.Password
        name="secret"
        label={t('pages.cicd.registry.form.secret')}
        colProps={HALF}
        placeholder={
          row?.hasSecret
            ? t('pages.cicd.credential.form.secret.keep')
            : undefined
        }
        fieldProps={{ autoComplete: 'new-password', maxLength: 4096 }}
      />
      <ProFormTextArea
        name="description"
        label={t('pages.cicd.common.description')}
        colProps={FULL}
        fieldProps={{
          rows: 2,
          maxLength: CICD_LIMITS.descMax,
          showCount: true,
        }}
      />
      <ProFormSwitch
        name="insecure"
        label={t('pages.cicd.registry.form.insecure')}
        tooltip={t('pages.cicd.registry.form.insecure.tooltip')}
        colProps={HALF}
      />
      <ProFormSwitch
        name="enabled"
        label={t('common.column.enabled')}
        colProps={HALF}
      />
    </DrawerForm>
  );
};

const RegistryTab: React.FC = () => {
  const t = useT();
  const { message } = App.useApp();
  const { styles } = useCicdStyles();
  const has = usePermissions();
  const kindText = useEnumText(REGISTRY_KIND_META);
  const [formRow, setFormRow] = useState<CicdRegistry | null | undefined>(
    undefined,
  );
  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'registries'],
    queryFn: async () =>
      (await listCicdRegistries(undefined, { silent: true })).items ?? [],
  });
  const canManage = has('cicd.integration.registry');

  const columns: ProColumns<CicdRegistry>[] = [
    {
      title: t('pages.cicd.common.name'),
      dataIndex: ['spec', 'name'],
      render: (_, r) => (
        <div>
          <Space size={6}>
            <span className={styles.cellTitle}>{r.spec.name}</span>
            <Tag>{kindText(r.spec.kind)}</Tag>
            {r.spec.insecure && (
              <Tag color="warning">
                {t('pages.cicd.registry.form.insecure')}
              </Tag>
            )}
            {r.spec.enabled === false && <Tag>{t('enum.enabled.false')}</Tag>}
          </Space>
          <div className={styles.cellSub}>{r.spec.description}</div>
        </div>
      ),
    },
    {
      title: t('pages.cicd.registry.column.server'),
      dataIndex: ['spec', 'server'],
      render: (_, r) => (
        <span className={styles.code}>
          {r.spec.server}
          {r.spec.prefix ? `/${r.spec.prefix}` : ''}
        </span>
      ),
    },
    {
      title: t('pages.cicd.credential.form.username'),
      dataIndex: ['spec', 'username'],
      width: 140,
      render: (_, r) => r.spec.username || t('pages.cicd.registry.anonymous'),
    },
    {
      title: t('pages.cicd.scm.column.apps'),
      dataIndex: 'appCount',
      width: 80,
      render: (_, r) => r.appCount ?? 0,
    },
    {
      title: t('common.column.updateTime'),
      dataIndex: 'updateTime',
      width: 170,
      render: (_, r) => formatTime(r.updateTime),
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      width: 120,
      hideInTable: !canManage,
      render: (_, r) => [
        <a key="edit" onClick={() => setFormRow(r)}>
          {t('common.action.edit')}
        </a>,
        <DeleteConfirmLink
          key="delete"
          title={t('pages.cicd.registry.delete.title', { name: r.spec.name })}
          description={t('pages.cicd.registry.delete.description')}
          onConfirm={async () => {
            await deleteCicdRegistry(r.id);
            message.success(t('common.msg.deleted'));
            void query.refetch();
          }}
        />,
      ],
    },
  ];

  return (
    <>
      <ProTable<CicdRegistry>
        cardBordered
        rowKey="id"
        search={false}
        options={{ reload: () => void query.refetch() }}
        pagination={false}
        loading={query.isFetching}
        headerTitle={
          canManage && (
            <CreateButton onClick={() => setFormRow(null)}>
              {t('pages.cicd.registry.create')}
            </CreateButton>
          )
        }
        dataSource={query.data ?? []}
        columns={columns}
        columnEmptyText={t('common.empty')}
        scroll={{ x: 'max-content' }}
      />
      {formRow !== undefined && (
        <RegistryDrawer
          key={formRow?.id ?? 'create'}
          row={formRow}
          onClose={() => setFormRow(undefined)}
          onSaved={() => {
            setFormRow(undefined);
            void query.refetch();
          }}
        />
      )}
    </>
  );
};

// ---------------------------------------------------------------------------
// webhook 投递
// ---------------------------------------------------------------------------

const WebhookTab: React.FC = () => {
  const t = useT();
  const { message } = App.useApp();
  const { styles } = useCicdStyles();
  const has = usePermissions();
  const actionRef = useRef<ActionType>(null);
  const resultEnum = useValueEnum(DELIVERY_RESULT_META);
  const sources = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'webhook', 'sources'],
    queryFn: async () =>
      (await listCicdScmSources(undefined, { silent: true })).items ?? [],
  });

  const columns: ProColumns<CicdWebhookDelivery>[] = [
    {
      title: t('pages.cicd.wizard.scm'),
      dataIndex: 'sourceId',
      hideInTable: true,
      valueType: 'select',
      fieldProps: {
        options: (sources.data ?? []).map((s) => ({
          value: s.id,
          label: s.spec.name,
        })),
      },
    },
    {
      title: t('pages.cicd.app.column.repo'),
      dataIndex: 'repo',
      hideInTable: true,
    },
    {
      title: t('pages.cicd.webhook.column.result'),
      dataIndex: 'result',
      hideInTable: true,
      valueType: 'select',
      valueEnum: resultEnum,
    },
    {
      title: t('common.column.createTime'),
      dataIndex: 'createTime',
      search: false,
      width: 170,
      render: (_, d) => formatTime(d.createTime),
    },
    {
      title: t('pages.cicd.webhook.column.result'),
      dataIndex: 'result',
      search: false,
      width: 110,
      render: (_, d) => {
        const meta = d.result ? DELIVERY_RESULT_META[d.result] : undefined;
        return meta ? (
          <Tag
            color={meta.color}
            icon={
              d.result === 1 ? (
                <CheckCircleOutlined />
              ) : d.result === 3 ? (
                <CloseCircleOutlined />
              ) : undefined
            }
            style={{ marginInlineEnd: 0 }}
          >
            {t(meta.textId)}
          </Tag>
        ) : (
          t('common.empty')
        );
      },
    },
    {
      title: t('pages.cicd.wizard.scm'),
      dataIndex: 'sourceName',
      search: false,
      width: 140,
    },
    {
      title: t('pages.cicd.webhook.column.event'),
      dataIndex: 'event',
      search: false,
      width: 120,
      render: (_, d) => <span className={styles.code}>{d.event}</span>,
    },
    {
      title: t('pages.cicd.app.column.repo'),
      dataIndex: 'repo',
      search: false,
      render: (_, d) => (
        <div>
          <span className={styles.code}>{d.repo}</span>
          <div className={styles.cellSub}>{d.ref}</div>
        </div>
      ),
    },
    {
      title: t('pages.cicd.webhook.column.reason'),
      dataIndex: 'reason',
      search: false,
      render: (_, d) =>
        d.runIds?.length ? (
          <Space size={4} wrap>
            {d.runIds.map((id) => (
              <Link key={id} to={`/cicd/run/${id}`} className={styles.code}>
                {id.slice(0, 8)}
              </Link>
            ))}
          </Space>
        ) : (
          <span className={styles.cellSub}>
            {d.reason || t('common.empty')}
          </span>
        ),
    },
    {
      title: t('pages.cicd.webhook.column.deliveryId'),
      dataIndex: 'deliveryId',
      search: false,
      width: 160,
      render: (_, d) => (
        <span className={styles.code}>{d.deliveryId?.slice(0, 16)}</span>
      ),
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      width: 90,
      hideInTable: !has('cicd.integration.webhook'),
      render: (_, d) => [
        <ConfirmLink
          key="replay"
          title={t('pages.cicd.webhook.replay.title')}
          description={t('pages.cicd.webhook.replay.description')}
          onConfirm={async () => {
            await replayCicdWebhookDelivery(d.id);
            message.success(t('pages.cicd.webhook.replayed'));
            actionRef.current?.reload();
          }}
        >
          {t('pages.cicd.webhook.replay')}
        </ConfirmLink>,
      ],
    },
  ];

  return (
    <ProTable<CicdWebhookDelivery>
      cardBordered
      rowKey="id"
      actionRef={actionRef}
      search={{ labelWidth: 'auto' }}
      columns={columns}
      columnEmptyText={t('common.empty')}
      scroll={{ x: 'max-content' }}
      request={async (p) =>
        toTableResult(
          await listCicdWebhookDeliveries({
            page: p.current,
            pageSize: p.pageSize,
            sourceId: p.sourceId || undefined,
            repo: p.repo || undefined,
            result: p.result ? (Number(p.result) as DeliveryResult) : undefined,
          }),
        )
      }
    />
  );
};

// ---------------------------------------------------------------------------
// 账号绑定（管理端：谁绑定了哪个代码平台账号；只能解除，不能代为绑定）
// ---------------------------------------------------------------------------

const IdentityTab: React.FC = () => {
  const t = useT();
  const { message } = App.useApp();
  const { styles } = useCicdStyles();
  const actionRef = useRef<ActionType>(null);
  const scmOptions = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'scm-sources', 'identity-filter'],
    queryFn: async () =>
      ((await listCicdScmSources(undefined, { silent: true })).items ?? []).map(
        (s) => ({ label: s.spec.name, value: s.id }),
      ),
  });

  const columns: ProColumns<CicdIdentity>[] = [
    {
      title: t('pages.cicd.identity.column.source'),
      dataIndex: 'sourceId',
      valueType: 'select',
      fieldProps: { options: scmOptions.data ?? [], showSearch: true },
      render: (_, it) => it.sourceName || it.sourceId,
    },
    {
      title: t('pages.cicd.identity.column.login'),
      dataIndex: 'login',
      render: (_, it) => <span className={styles.cellTitle}>{it.login}</span>,
    },
    {
      title: t('pages.cicd.identity.column.user'),
      dataIndex: 'userName',
      search: false,
      render: (_, it) => it.userName || it.userId,
    },
    {
      title: t('common.column.status'),
      dataIndex: 'verified',
      search: false,
      width: 110,
      render: (_, it) =>
        it.verified ? (
          <Badge status="success" text={t('pages.cicd.identity.verified')} />
        ) : (
          <Badge
            status={it.oauth ? 'warning' : 'default'}
            text={t('pages.cicd.identity.unverified')}
          />
        ),
    },
    {
      title: t('common.column.updateTime'),
      dataIndex: 'updateTime',
      search: false,
      width: 170,
      render: (_, it) => formatTime(it.updateTime),
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      width: 100,
      render: (_, it) => [
        <ConfirmLink
          key="release"
          danger
          title={t('pages.cicd.identity.release.title', {
            login: it.login ?? '',
            user: it.userName || it.userId || '',
          })}
          description={t('pages.cicd.identity.release.description')}
          onConfirm={async () => {
            await releaseCicdIdentity({
              sourceId: it.sourceId,
              login: it.login ?? '',
            });
            message.success(t('pages.cicd.identity.released'));
            actionRef.current?.reload();
          }}
        >
          {t('pages.cicd.identity.release')}
        </ConfirmLink>,
      ],
    },
  ];

  return (
    <ProTable<CicdIdentity>
      cardBordered
      rowKey={(it) => `${it.sourceId}:${it.login}`}
      actionRef={actionRef}
      headerTitle={
        <Typography.Text type="secondary">
          {t('pages.cicd.identity.hint')}
        </Typography.Text>
      }
      search={{ labelWidth: 'auto' }}
      columns={columns}
      columnEmptyText={t('common.empty')}
      scroll={{ x: 'max-content' }}
      request={async (p) =>
        toTableResult(
          await listCicdIdentities({
            page: p.current,
            pageSize: p.pageSize,
            sourceId: p.sourceId || undefined,
            login: p.login?.trim() || undefined,
          }),
        )
      }
    />
  );
};

// ---------------------------------------------------------------------------
// 页面
// ---------------------------------------------------------------------------

const IntegrationPage: React.FC = () => {
  const t = useT();
  const has = usePermissions();
  const [params, setParams] = useSearchParams();
  const tab = params.get('tab') ?? 'scm';
  const setTab = (key: string) => {
    params.set('tab', key);
    setParams(params, { replace: true });
  };
  const items = [
    {
      key: 'scm',
      label: t('pages.cicd.integration.tab.scm'),
      children: <ScmTab />,
    },
    {
      key: 'registry',
      label: t('pages.cicd.integration.tab.registry'),
      children: <RegistryTab />,
    },
    {
      key: 'credential',
      label: t('pages.cicd.integration.tab.credential'),
      children: (
        <CredentialTable page canManage={has('cicd.integration.credential')} />
      ),
    },
    {
      key: 'webhook',
      label: t('pages.cicd.integration.tab.webhook'),
      children: <WebhookTab />,
    },
    {
      key: 'mr-command',
      label: (
        <span>
          {t('pages.cicd.mrCommand.tab')}
          <MrCommandHelp />
        </span>
      ),
      children: <MrCommandTab />,
    },
    ...(has('cicd.integration.identity')
      ? [
          {
            key: 'identity',
            label: t('pages.cicd.integration.tab.identity'),
            children: <IdentityTab />,
          },
        ]
      : []),
  ];
  // 与交付管理各页同一种外壳：无标题的 PageContainer，页签放在页头（这里的页签是本页的四个分区，按 ?tab= 切换）
  const active = items.find((it) => it.key === tab) ?? items[0];
  return (
    <PageContainer
      title={false}
      tabList={items.map((it) => ({ key: it.key, tab: it.label }))}
      tabActiveKey={active.key}
      onTabChange={setTab}
    >
      {active.children}
    </PageContainer>
  );
};

export default IntegrationPage;
