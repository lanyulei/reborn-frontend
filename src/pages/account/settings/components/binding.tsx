import { ModalForm, ProFormText } from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import { App, Badge, Button, Empty, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import React, { useState } from 'react';
import { startExternalAuth } from '@/features/identity/flow';
import { IDENTITY_TYPE_META } from '@/features/identity/meta';
import { getErrorReason } from '@/services/system/domainRequest';
import {
  bindLdapIdentity,
  listMyIdentities,
  unbindMyIdentity,
} from '@/services/system/identity';
import { getErrorMessage } from '@/services/system/request';
import type { MyIdentity } from '@/services/system/typings';
import { encodeSensitive } from '@/utils/encoding';
import { formatTime } from '@/utils/format';
import { useEnumText, useFormRules, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import CodeSourceBinding from './codeSource';

/** 账号绑定：本人在各登录方式下绑定的外部账号；绑定后可用它登录 */
const BindingView: React.FC = () => {
  const { message, modal } = App.useApp();
  const t = useT();
  const rules = useFormRules();
  const typeText = useEnumText(IDENTITY_TYPE_META);
  const [ldapTarget, setLdapTarget] = useState<MyIdentity | null>(null);
  const [redirecting, setRedirecting] = useState<string>();

  const { data, isLoading, refetch } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['account', 'identities'],
    queryFn: () => listMyIdentities().then((res) => res.items ?? []),
  });

  const bind = async (item: MyIdentity) => {
    if (item.type === 'ldap') {
      setLdapTarget(item);
      return;
    }
    setRedirecting(item.provider);
    try {
      // 成功即整页跳到身份源的授权页，授权后经回调页回到本页
      await startExternalAuth('bind', item.provider);
    } catch {
      // 请求层已提示
      setRedirecting(undefined);
    }
  };

  const unbind = (item: MyIdentity) => {
    modal.confirm({
      title: t('pages.account.binding.unbind.title', { name: item.name }),
      content: t('pages.account.binding.unbind.description'),
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await unbindMyIdentity(item.provider);
          message.success(t('pages.account.binding.unbind.success'));
          await refetch();
        } catch {
          // 请求层已提示
        }
      },
    });
  };

  const columns: ColumnsType<MyIdentity> = [
    { title: t('pages.account.binding.column.name'), dataIndex: 'name' },
    {
      title: t('pages.system.identity.column.type'),
      dataIndex: 'type',
      render: (_, item) => <Tag>{typeText(item.type)}</Tag>,
    },
    {
      title: t('common.column.status'),
      dataIndex: 'bound',
      render: (_, item) => (
        <Badge
          status={item.bound ? 'success' : 'default'}
          text={t(
            item.bound
              ? 'pages.account.binding.bound'
              : 'pages.account.binding.unbound',
          )}
        />
      ),
    },
    {
      title: t('pages.account.binding.column.displayName'),
      dataIndex: 'displayName',
      render: (_, item) => item.displayName || t('common.empty'),
    },
    {
      title: t('pages.account.binding.column.bindTime'),
      dataIndex: 'bindTime',
      render: (_, item) => formatTime(item.bindTime) || t('common.empty'),
    },
    {
      title: t('pages.account.binding.column.lastLoginTime'),
      dataIndex: 'lastLoginTime',
      render: (_, item) => formatTime(item.lastLoginTime) || t('common.empty'),
    },
    {
      title: t('common.column.action'),
      key: 'action',
      render: (_, item) =>
        item.bound ? (
          <Button type="link" size="small" danger onClick={() => unbind(item)}>
            {t('pages.account.binding.action.unbind')}
          </Button>
        ) : (
          <Button
            type="link"
            size="small"
            loading={redirecting === item.provider}
            onClick={() => bind(item)}
          >
            {t('pages.account.binding.action.bind')}
          </Button>
        ),
    },
  ];

  return (
    <>
      <Table<MyIdentity>
        size="small"
        rowKey="provider"
        loading={isLoading}
        pagination={false}
        columns={columns}
        dataSource={data ?? []}
        scroll={{ x: 'max-content' }}
        locale={{
          emptyText: (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={t('pages.account.binding.empty')}
            />
          ),
        }}
      />

      <CodeSourceBinding />

      {/* 绑定 LDAP 账号：口令与登录一致，经 Base64 编码后传输，只用于向目录服务器校验 */}
      {ldapTarget && (
        <ModalForm<{ username: string; password: string }>
          title={t('pages.account.binding.ldap.title', {
            name: ldapTarget.name,
          })}
          width={480}
          open
          onOpenChange={(open) => {
            if (!open) setLdapTarget(null);
          }}
          modalProps={{ destroyOnHidden: true }}
          submitter={{
            searchConfig: {
              submitText: t('pages.account.binding.action.bind'),
              resetText: t('common.action.cancel'),
            },
          }}
          onFinish={async (values) => {
            try {
              await bindLdapIdentity({
                provider: ldapTarget.provider,
                username: values.username,
                password: encodeSensitive(values.password),
              });
            } catch (error) {
              const reason = getErrorReason(error);
              message.error(
                reason === 'INVALID_CREDENTIALS'
                  ? t('pages.account.binding.ldap.invalid')
                  : reason === 'EXTERNAL_IDENTITY_BOUND'
                    ? t('pages.login.callback.identityBound')
                    : getErrorMessage(error),
              );
              return false;
            }
            message.success(t('pages.login.callback.bindSuccess'));
            refetch();
            return true;
          }}
        >
          <ProFormText
            name="username"
            label={t('pages.account.binding.ldap.username')}
            rules={[
              rules.required(t('pages.account.binding.ldap.username')),
              rules.maxChars(128),
            ]}
          />
          <ProFormText.Password
            name="password"
            label={t('pages.account.binding.ldap.password')}
            rules={[rules.required(t('pages.account.binding.ldap.password'))]}
          />
        </ModalForm>
      )}
    </>
  );
};

export default BindingView;
