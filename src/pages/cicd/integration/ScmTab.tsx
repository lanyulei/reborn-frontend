/**
 * 代码源页签：登记 / 编辑 / 删除 / 测试连接；令牌与 webhook 密钥只写不读。
 * 从 index.tsx 原样搬出（纯代码移动，行为不变）。
 */
import type { ProColumns } from '@ant-design/pro-components';
import {
  DrawerForm,
  ProForm,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
  ProTable,
} from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import { App, Badge, Col, Space, Tag, Typography } from 'antd';

import type React from 'react';
import { useState } from 'react';
import { CreateButton, DeleteConfirmLink } from '@/components/TableActions';
import { FULL, HALF } from '@/constants/layout';
import { formatTime } from '@/features/cicd/format';
import {
  CICD_LIMITS,
  SCM_KIND_META,
  SCM_KIND_ORDER,
} from '@/features/cicd/meta';
import { useCicdStyles } from '@/features/cicd/styles';
import {
  createCicdScmSource,
  deleteCicdScmSource,
  listCicdScmSources,
  testCicdScmSource,
  updateCicdScmSource,
} from '@/services/cicd/integration';
import { getCicdErrorMessage } from '@/services/cicd/request';
import type { CicdScmSource, CicdScmSourceSpec } from '@/services/cicd/typings';
import { usePermissions } from '@/services/system/permissions';
import {
  useEnumText,
  useFormRules,
  useOptions,
  useSubmitter,
  useT,
} from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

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

export const ScmTab: React.FC = () => {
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
