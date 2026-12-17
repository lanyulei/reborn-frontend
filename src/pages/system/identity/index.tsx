import type { ActionType, ProColumns } from '@ant-design/pro-components';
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
import { App, Col, Form, Switch, Tag, Typography } from 'antd';
import React, { useRef, useState } from 'react';
import { SectionTitle } from '@/components/SectionTitle';
import { CreateButton, DeleteConfirmLink } from '@/components/TableActions';
import { FULL, HALF } from '@/constants/layout';
import { externalCallbackUri } from '@/features/identity/flow';
import {
  IDENTITY_TYPE_META,
  IDENTITY_TYPE_ORDER,
} from '@/features/identity/meta';
import {
  createIdentityProvider,
  deleteIdentityProvider,
  listIdentityProviders,
  setIdentityProviderEnabled,
  updateIdentityProvider,
} from '@/services/system/identity';
import { usePermissions } from '@/services/system/permissions';
import type {
  IdentityProvider,
  IdentityProviderConfig,
  IdentityProviderType,
} from '@/services/system/typings';
import {
  useEnumText,
  useFormRules,
  useOptions,
  useSubmitter,
  useT,
} from '@/utils/i18n';
import { updateTimeColumn } from '@/utils/table';

const CODE_PATTERN = /^[a-z][a-z0-9_-]{1,31}$/;
const HTTPS_URL_PATTERN = /^https:\/\/\S+$/;
const LDAP_URL_PATTERN = /^ldaps?:\/\/\S+$/;

interface ProviderFormValues {
  type: IdentityProviderType;
  code: string;
  name: string;
  sort?: number;
  autoCreate?: boolean;
  matchEmail?: boolean;
  /** 仅新建表单有此开关；编辑时启停在列表的开关上 */
  enabled?: boolean;
  config?: IdentityProviderConfig;
  /** 只写：表单里永远从空开始，不回填已保存的密钥 */
  secret?: string;
}

/** 表单值 → 新建 / 更新共有的入参；密钥留空即不传（更新时保持原值） */
const toParams = (values: ProviderFormValues) => ({
  name: values.name,
  sort: values.sort ?? 0,
  autoCreate: values.autoCreate ?? false,
  matchEmail: values.matchEmail ?? false,
  config: values.config ?? {},
  secret: values.secret || undefined,
});

/**
 * 登录方式：三方登录身份源（OIDC / LDAP / 飞书 / 钉钉 / 企业微信）的登记与启停。
 * 新建默认启用（可先关掉，核对配置后在列表里启用）；密钥只写不读。
 */
const IdentityProviderList: React.FC = () => {
  const actionRef = useRef<ActionType>(null);
  const { message, modal } = App.useApp();
  const has = usePermissions();
  const t = useT();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const typeText = useEnumText(IDENTITY_TYPE_META);
  const typeOptions = useOptions(IDENTITY_TYPE_META, IDENTITY_TYPE_ORDER);
  const [createOpen, setCreateOpen] = useState(false);
  const [editRow, setEditRow] = useState<IdentityProvider | null>(null);
  const canToggle = has('system.identity.status');

  const reload = () => actionRef.current?.reload();

  const setEnabled = async (record: IdentityProvider, enabled: boolean) => {
    try {
      await setIdentityProviderEnabled(record.id, enabled);
      message.success(t('common.msg.saved'));
    } catch {
      // 请求层已提示（如启用时配置或密钥不齐）
    }
    reload();
  };

  const yesNo = (value: boolean) =>
    t(value ? 'pages.system.identity.yes' : 'pages.system.identity.no');

  const columns: ProColumns<IdentityProvider>[] = [
    {
      title: t('pages.system.identity.column.name'),
      dataIndex: 'name',
      minWidth: 140,
    },
    {
      title: t('pages.system.identity.column.code'),
      dataIndex: 'code',
      copyable: true,
      minWidth: 120,
    },
    {
      title: t('pages.system.identity.column.type'),
      dataIndex: 'type',
      width: 110,
      render: (_, record) => <Tag>{typeText(record.type)}</Tag>,
    },
    {
      title: t('common.column.enabled'),
      dataIndex: 'enabled',
      width: 80,
      render: (_, record) => (
        <Switch
          size="small"
          checked={record.enabled}
          disabled={!canToggle}
          onChange={(checked) => {
            if (checked) {
              setEnabled(record, true);
              return;
            }
            modal.confirm({
              title: t('pages.system.identity.disable.title', {
                name: record.name,
              }),
              content: t('pages.system.identity.disable.description'),
              okButtonProps: { danger: true },
              onOk: () => setEnabled(record, false),
            });
          }}
        />
      ),
    },
    {
      title: t('pages.system.identity.column.autoCreate'),
      dataIndex: 'autoCreate',
      width: 100,
      render: (_, record) => yesNo(record.autoCreate),
    },
    {
      title: t('pages.system.identity.column.matchEmail'),
      dataIndex: 'matchEmail',
      width: 110,
      render: (_, record) => yesNo(record.matchEmail),
    },
    {
      title: t('pages.system.identity.column.identityCount'),
      dataIndex: 'identityCount',
      width: 110,
      render: (_, record) => Number(record.identityCount ?? 0),
    },
    updateTimeColumn(t, 170),
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 120,
      render: (_, record) => {
        const actions: React.ReactNode[] = [];
        if (has('system.identity.edit')) {
          actions.push(
            <a key="edit" onClick={() => setEditRow(record)}>
              {t('common.action.edit')}
            </a>,
          );
        }
        if (has('system.identity.delete')) {
          actions.push(
            <DeleteConfirmLink
              key="delete"
              title={t('pages.system.identity.delete.title', {
                name: record.name,
              })}
              description={t('pages.system.identity.delete.description', {
                count: Number(record.identityCount ?? 0),
              })}
              onConfirm={async () => {
                await deleteIdentityProvider(record.id);
                message.success(t('common.msg.deleted'));
                reload();
              }}
            />,
          );
        }
        return actions;
      },
    },
  ];

  /** 密钥输入：新建必填；编辑时留空 = 不修改，已保存的密钥不回显 */
  const secretField = (label: string, row: IdentityProvider | null) => (
    <ProFormText.Password
      name="secret"
      label={label}
      colProps={HALF}
      placeholder={
        row?.hasSecret ? t('pages.system.identity.form.secret.keep') : undefined
      }
      rules={[...(row ? [] : [rules.required(label)]), rules.maxChars(1024)]}
      fieldProps={{ autoComplete: 'new-password' }}
    />
  );

  const configText = (
    field: keyof IdentityProviderConfig,
    label: string,
    options: {
      required?: boolean;
      max: number;
      placeholder?: string;
      full?: boolean;
    },
  ) => (
    <ProFormText
      name={['config', field]}
      label={label}
      colProps={options.full ? FULL : HALF}
      placeholder={options.placeholder}
      rules={[
        ...(options.required ? [rules.required(label)] : []),
        rules.maxChars(options.max),
      ]}
    />
  );

  const typeFields = (
    type: IdentityProviderType,
    row: IdentityProvider | null,
  ) => {
    switch (type) {
      case 'oidc':
        return (
          <>
            <ProFormText
              name={['config', 'issuer']}
              label="Issuer"
              colProps={FULL}
              placeholder="https://idp.example.com"
              rules={[
                rules.required('Issuer'),
                rules.maxChars(512),
                {
                  pattern: HTTPS_URL_PATTERN,
                  message: t('pages.system.identity.form.issuer.pattern'),
                },
              ]}
            />
            {configText('clientId', 'Client ID', { required: true, max: 255 })}
            {secretField('Client Secret', row)}
            {configText('scopes', 'Scopes', {
              max: 255,
              placeholder: 'openid profile email',
            })}
            {configText(
              'usernameClaim',
              t('pages.system.identity.form.usernameClaim'),
              { max: 64, placeholder: 'preferred_username' },
            )}
          </>
        );
      case 'feishu':
        return (
          <>
            {configText('clientId', 'App ID', { required: true, max: 255 })}
            {secretField('App Secret', row)}
          </>
        );
      case 'dingtalk':
        return (
          <>
            {configText('clientId', 'Client ID', { required: true, max: 255 })}
            {secretField('Client Secret', row)}
            <ProFormText
              name={['config', 'corpId']}
              label="CorpId"
              colProps={HALF}
              tooltip={t('pages.system.identity.form.dingtalkCorpId.hint')}
              rules={[rules.required('CorpId'), rules.maxChars(64)]}
            />
          </>
        );
      case 'wecom':
        return (
          <>
            {configText('corpId', 'CorpID', { required: true, max: 64 })}
            {configText('agentId', 'AgentId', { required: true, max: 32 })}
            {secretField('Secret', row)}
          </>
        );
      case 'ldap':
        return (
          <>
            <ProFormText
              name={['config', 'ldapUrl']}
              label={t('pages.system.identity.form.ldapUrl')}
              colProps={FULL}
              placeholder="ldaps://ldap.example.com:636"
              rules={[
                rules.required(t('pages.system.identity.form.ldapUrl')),
                rules.maxChars(255),
                {
                  pattern: LDAP_URL_PATTERN,
                  message: t('pages.system.identity.form.ldapUrl.pattern'),
                },
              ]}
            />
            <ProFormSwitch
              name={['config', 'ldapStartTls']}
              label="StartTLS"
              colProps={HALF}
              tooltip={t('pages.system.identity.form.ldapStartTls.hint')}
            />
            <ProFormSwitch
              name={['config', 'ldapSkipVerify']}
              label={t('pages.system.identity.form.ldapSkipVerify')}
              colProps={HALF}
              extra={
                <Typography.Text type="warning">
                  {t('pages.system.identity.form.ldapSkipVerify.hint')}
                </Typography.Text>
              }
            />
            {configText(
              'ldapBindDn',
              t('pages.system.identity.form.ldapBindDn'),
              {
                required: true,
                max: 255,
                placeholder: 'cn=readonly,dc=example,dc=com',
              },
            )}
            {secretField(t('pages.system.identity.form.ldapBindPassword'), row)}
            {configText(
              'ldapBaseDn',
              t('pages.system.identity.form.ldapBaseDn'),
              {
                required: true,
                max: 255,
                placeholder: 'ou=people,dc=example,dc=com',
                full: true,
              },
            )}
            <ProFormText
              name={['config', 'ldapUserFilter']}
              label={t('pages.system.identity.form.ldapUserFilter')}
              colProps={FULL}
              placeholder="(&(objectClass=person)(uid={username}))"
              rules={[
                rules.required(t('pages.system.identity.form.ldapUserFilter')),
                rules.maxChars(512),
                {
                  validator: async (_, value?: string) => {
                    if (value && !value.includes('{username}')) {
                      throw new Error(
                        t('pages.system.identity.form.ldapUserFilter.pattern'),
                      );
                    }
                  },
                },
              ]}
            />
            {configText(
              'ldapUsernameAttr',
              t('pages.system.identity.form.ldapUsernameAttr'),
              { max: 64, placeholder: 'uid' },
            )}
            {configText(
              'ldapNameAttr',
              t('pages.system.identity.form.ldapNameAttr'),
              { max: 64, placeholder: 'cn' },
            )}
            {configText(
              'ldapEmailAttr',
              t('pages.system.identity.form.ldapEmailAttr'),
              { max: 64, placeholder: 'mail' },
            )}
          </>
        );
      default:
        return null;
    }
  };

  /** row 为空 = 新建；类型与编码建后不可改 */
  const fields = (row: IdentityProvider | null) => (
    <>
      <ProFormSelect
        name="type"
        label={t('pages.system.identity.column.type')}
        colProps={HALF}
        options={typeOptions}
        allowClear={false}
        disabled={!!row}
        rules={
          row ? [] : [rules.select(t('pages.system.identity.column.type'))]
        }
      />
      <ProFormText
        name="code"
        label={t('pages.system.identity.column.code')}
        colProps={HALF}
        disabled={!!row}
        tooltip={t('pages.system.identity.form.code.tooltip')}
        rules={
          row
            ? []
            : [
                rules.required(t('pages.system.identity.column.code')),
                {
                  pattern: CODE_PATTERN,
                  message: t('pages.system.identity.form.code.pattern'),
                },
              ]
        }
      />
      <ProFormText
        name="name"
        label={t('pages.system.identity.column.name')}
        colProps={HALF}
        tooltip={t('pages.system.identity.form.name.tooltip')}
        rules={[
          rules.required(t('pages.system.identity.column.name')),
          rules.maxChars(64),
        ]}
      />
      <ProFormDigit
        name="sort"
        label={t('pages.system.identity.form.sort')}
        colProps={HALF}
        tooltip={t('pages.system.identity.form.sort.tooltip')}
        min={0}
        max={9999}
        fieldProps={{ precision: 0 }}
      />
      <ProFormSwitch
        name="autoCreate"
        label={t('pages.system.identity.column.autoCreate')}
        colProps={HALF}
        tooltip={t('pages.system.identity.form.autoCreate.hint')}
      />
      <ProFormSwitch
        name="matchEmail"
        label={t('pages.system.identity.column.matchEmail')}
        colProps={HALF}
        tooltip={t('pages.system.identity.form.matchEmail.hint')}
      />
      {!row && (
        <ProFormSwitch
          name="enabled"
          label={t('common.column.enabled')}
          colProps={HALF}
          tooltip={t('pages.system.identity.form.enabled.tooltip')}
        />
      )}
      <ProFormDependency name={['type']}>
        {({ type }: { type?: IdentityProviderType }) =>
          type ? (
            <>
              <Col span={24}>
                <SectionTitle>
                  {t('pages.system.identity.section.config')}
                </SectionTitle>
              </Col>
              {typeFields(type, row)}
              {type !== 'ldap' && (
                <Col span={24}>
                  <Form.Item
                    label={t('pages.system.identity.form.callback')}
                    tooltip={t(
                      `pages.system.identity.form.callback.hint.${type}`,
                    )}
                  >
                    <Typography.Text copyable>
                      {externalCallbackUri()}
                    </Typography.Text>
                  </Form.Item>
                </Col>
              )}
            </>
          ) : null
        }
      </ProFormDependency>
    </>
  );

  return (
    <>
      <PageContainer title={false}>
        <ProTable<IdentityProvider>
          columnEmptyText={t('common.empty')}
          cardBordered
          headerTitle={
            has('system.identity.create') && (
              <CreateButton onClick={() => setCreateOpen(true)}>
                {t('pages.system.identity.action.create')}
              </CreateButton>
            )
          }
          rowKey="id"
          actionRef={actionRef}
          search={false}
          pagination={false}
          columns={columns}
          scroll={{ x: 'max-content' }}
          request={async () => {
            const result = await listIdentityProviders();
            return { data: result.items ?? [], success: true };
          }}
        />
      </PageContainer>

      <DrawerForm<ProviderFormValues>
        title={t('pages.system.identity.create.title')}
        width={720}
        grid
        rowProps={{ gutter: 16 }}
        open={createOpen}
        onOpenChange={setCreateOpen}
        drawerProps={{ destroyOnHidden: true }}
        initialValues={{
          sort: 0,
          autoCreate: false,
          matchEmail: false,
          enabled: true,
        }}
        submitter={submitter.create}
        onFinish={async (values) => {
          await createIdentityProvider({
            ...toParams(values),
            code: values.code,
            type: values.type,
            enabled: values.enabled ?? false,
          });
          message.success(t('pages.system.identity.create.success'));
          reload();
          return true;
        }}
      >
        {fields(null)}
      </DrawerForm>

      {editRow && (
        <DrawerForm<ProviderFormValues>
          key={`edit-identity-${editRow.id}`}
          title={t('pages.system.identity.edit.title', { name: editRow.name })}
          width={720}
          grid
          rowProps={{ gutter: 16 }}
          open={!!editRow}
          onOpenChange={(open) => {
            if (!open) setEditRow(null);
          }}
          drawerProps={{ destroyOnHidden: true }}
          initialValues={{
            type: editRow.type,
            code: editRow.code,
            name: editRow.name,
            sort: editRow.sort,
            autoCreate: editRow.autoCreate,
            matchEmail: editRow.matchEmail,
            config: editRow.config,
          }}
          submitter={submitter.save}
          onFinish={async (values) => {
            await updateIdentityProvider(editRow.id, toParams(values));
            message.success(t('common.msg.saved'));
            reload();
            return true;
          }}
        >
          {fields(editRow)}
        </DrawerForm>
      )}
    </>
  );
};

export default IdentityProviderList;
