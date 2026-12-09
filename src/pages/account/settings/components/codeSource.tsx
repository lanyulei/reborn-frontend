import { ModalForm, ProFormText } from '@ant-design/pro-components';
import { useQuery, useSearchParams } from '@umijs/max';
import { App, Badge, Button, Space, Table, Tag, Tooltip } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { createStyles } from 'antd-style';
import React, { useEffect, useRef, useState } from 'react';
import { getCicdErrorMessage, getErrorReason } from '@/services/cicd/request';
import {
  bindMyCicdIdentity,
  completeMyCicdIdentityBind,
  listMyCicdIdentities,
  startMyCicdIdentityBind,
} from '@/services/cicd/stats';
import type { CicdIdentity } from '@/services/cicd/typings';
import { useFormRules, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

const useStyles = createStyles(({ token }) => ({
  section: { marginTop: token.marginXL },
  title: {
    color: token.colorTextHeading,
    fontWeight: 600,
    fontSize: token.fontSizeLG,
  },
  hint: {
    margin: `${token.marginXXS}px 0 ${token.marginSM}px`,
    color: token.colorTextTertiary,
  },
  note: { marginLeft: token.marginXS, color: token.colorTextTertiary },
}));

/** 发起授权绑定时记在本标签页的 state（一次性）：代码平台跳回后只认本页发起的那一次 */
const PENDING_KEY = 'reborn:cicd_identity_bind';

const takePendingState = (): string | null => {
  const value = sessionStorage.getItem(PENDING_KEY);
  sessionStorage.removeItem(PENDING_KEY);
  return value;
};

/** 代码平台跳回时带的查询参数（OAuth 2.0 标准字段） */
const CALLBACK_PARAMS = ['code', 'state', 'error', 'error_description'];

/**
 * 代码平台账号：本人在各代码源的登录名。合并请求评论命令只认这里绑定的登录名
 * （按邮箱 / 用户名自动匹配出来的只用于通知）。没有可用的代码源时整段不显示。
 *
 * 两种绑定方式由代码源决定：配置了 OAuth 应用的代码源须到代码平台登录授权（整页跳转，
 * 授权后代码平台跳回本页，带 code 与 state，由服务端换取身份并校验归属）；没有配置的只能手填登录名，标为未验证。
 */
const CodeSourceBinding: React.FC = () => {
  const { message, modal } = App.useApp();
  const { styles } = useStyles();
  const t = useT();
  const rules = useFormRules();
  const [target, setTarget] = useState<CicdIdentity | null>(null);
  const [redirecting, setRedirecting] = useState<string>();
  const [searchParams, setSearchParams] = useSearchParams();
  const callbackHandled = useRef(false);

  const { data, refetch } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['account', 'cicd-identities'],
    // 没有交付模块或加载失败时整段不显示，不打扰登录方式的绑定
    queryFn: () =>
      listMyCicdIdentities({ silent: true })
        .then((res) => res.items ?? [])
        .catch(() => [] as CicdIdentity[]),
  });

  // 代码平台授权后跳回：把 code 与 state 交给服务端完成绑定，然后从地址栏清掉这些参数（只处理一次）
  const code = searchParams.get('code');
  const state = searchParams.get('state');
  const oauthError = searchParams.get('error');
  useEffect(() => {
    if (callbackHandled.current || (!state && !oauthError)) return;
    callbackHandled.current = true;
    const pending = takePendingState();
    const next = new URLSearchParams(searchParams);
    for (const key of CALLBACK_PARAMS) next.delete(key);
    next.set('tab', 'binding');
    setSearchParams(next, { replace: true });

    if (oauthError || !code || !state) {
      message.error(t('pages.account.binding.code.authDenied'));
      return;
    }
    if (pending !== state) {
      message.error(t('pages.account.binding.code.authMismatch'));
      return;
    }
    void completeMyCicdIdentityBind({ state, code }, { silent: true })
      .then(() => {
        message.success(t('pages.login.callback.bindSuccess'));
        return refetch();
      })
      .catch((error) => {
        message.error(
          getErrorReason(error) === 'CICD_IDENTITY_AUTH_FAILED'
            ? t('pages.account.binding.code.authFailed')
            : getCicdErrorMessage(error),
        );
      });
  }, [
    code,
    state,
    oauthError,
    searchParams,
    setSearchParams,
    message,
    t,
    refetch,
  ]);

  const authorize = async (item: CicdIdentity) => {
    setRedirecting(item.sourceId);
    try {
      const { url } = await startMyCicdIdentityBind({
        sourceId: item.sourceId,
      });
      // 服务端只接受本人发起的 state；这里再记一份，跳回时只认本标签页发起的这一次
      const pendingState = url ? new URL(url).searchParams.get('state') : null;
      if (!url || !pendingState) throw new Error('invalid authorize url');
      sessionStorage.setItem(PENDING_KEY, pendingState);
      // 成功即整页跳到代码平台的授权页，授权后跳回本页
      window.location.assign(url);
    } catch (error) {
      message.error(getCicdErrorMessage(error));
      setRedirecting(undefined);
    }
  };

  const unbind = (item: CicdIdentity) => {
    modal.confirm({
      title: t('pages.account.binding.code.unbind.title', {
        name: item.sourceName || item.sourceId,
      }),
      content: t('pages.account.binding.code.unbind.description'),
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await bindMyCicdIdentity({ sourceId: item.sourceId, login: '' });
          message.success(t('pages.account.binding.unbind.success'));
          await refetch();
        } catch {
          // 请求层已提示
        }
      },
    });
  };

  const columns: ColumnsType<CicdIdentity> = [
    {
      title: t('pages.account.binding.code.column.source'),
      dataIndex: 'sourceName',
      render: (_, item) => item.sourceName || item.sourceId,
    },
    {
      title: t('common.column.status'),
      dataIndex: 'manual',
      render: (_, item) => (
        <Space size={6}>
          <Badge
            status={item.manual ? 'success' : 'default'}
            text={t(
              item.manual
                ? 'pages.account.binding.bound'
                : 'pages.account.binding.unbound',
            )}
          />
          {item.manual &&
            (item.verified ? (
              <Tag color="success">
                {t('pages.account.binding.code.verified')}
              </Tag>
            ) : (
              <Tooltip
                title={
                  item.oauth
                    ? t('pages.account.binding.code.unverified.tooltip')
                    : undefined
                }
              >
                <Tag color={item.oauth ? 'warning' : undefined}>
                  {t('pages.account.binding.code.unverified')}
                </Tag>
              </Tooltip>
            ))}
        </Space>
      ),
    },
    {
      title: t('pages.account.binding.code.column.login'),
      dataIndex: 'login',
      render: (_, item) =>
        item.login ? (
          <>
            {item.login}
            {!item.manual && (
              <span className={styles.note}>
                {t('pages.account.binding.code.auto')}
              </span>
            )}
          </>
        ) : (
          t('common.empty')
        ),
    },
    {
      title: t('common.column.action'),
      key: 'action',
      render: (_, item) => (
        <Space size={0}>
          {item.oauth ? (
            <Button
              type="link"
              size="small"
              loading={redirecting === item.sourceId}
              onClick={() => void authorize(item)}
            >
              {t(
                item.manual
                  ? 'pages.account.binding.code.action.reauthorize'
                  : 'pages.account.binding.code.action.authorize',
              )}
            </Button>
          ) : (
            <Button type="link" size="small" onClick={() => setTarget(item)}>
              {t(
                item.manual
                  ? 'pages.account.binding.code.action.change'
                  : 'pages.account.binding.action.bind',
              )}
            </Button>
          )}
          {item.manual && (
            <Button
              type="link"
              size="small"
              danger
              onClick={() => unbind(item)}
            >
              {t('pages.account.binding.action.unbind')}
            </Button>
          )}
        </Space>
      ),
    },
  ];

  if (!data?.length) return null;

  return (
    <div className={styles.section}>
      <div className={styles.title}>
        {t('pages.account.binding.code.title')}
      </div>
      <div className={styles.hint}>{t('pages.account.binding.code.hint')}</div>
      <Table<CicdIdentity>
        size="small"
        rowKey="sourceId"
        pagination={false}
        columns={columns}
        dataSource={data}
        scroll={{ x: 'max-content' }}
      />

      {target && (
        <ModalForm<{ login: string }>
          title={t('pages.account.binding.code.modal.title', {
            name: target.sourceName || target.sourceId,
          })}
          width={480}
          open
          initialValues={{ login: target.login }}
          onOpenChange={(open) => {
            if (!open) setTarget(null);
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
              await bindMyCicdIdentity(
                { sourceId: target.sourceId, login: values.login.trim() },
                { silent: true },
              );
            } catch (error) {
              const reason = getErrorReason(error);
              message.error(
                reason === 'CICD_IDENTITY_TAKEN'
                  ? t('pages.account.binding.code.taken')
                  : reason === 'CICD_IDENTITY_VERIFY_REQUIRED'
                    ? t('pages.account.binding.code.verifyRequired')
                    : getCicdErrorMessage(error),
              );
              return false;
            }
            message.success(t('pages.login.callback.bindSuccess'));
            refetch();
            return true;
          }}
        >
          <ProFormText
            name="login"
            label={t('pages.account.binding.code.column.login')}
            extra={t('pages.account.binding.code.modal.extra')}
            fieldProps={{ autoComplete: 'off' }}
            rules={[
              rules.required(t('pages.account.binding.code.column.login')),
              rules.maxChars(255),
              {
                pattern: /^\S+$/,
                message: t('pages.account.binding.code.login.invalid'),
              },
            ]}
          />
        </ModalForm>
      )}
    </div>
  );
};

export default CodeSourceBinding;
