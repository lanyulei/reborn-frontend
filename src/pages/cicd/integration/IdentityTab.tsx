/**
 * 账号绑定页签（管理端）：谁绑定了哪个代码平台账号；只能解除，不能代为绑定。
 * 从 index.tsx 原样搬出（纯代码移动，行为不变）。
 */
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import { App, Badge, Typography } from 'antd';
import type React from 'react';
import { useRef } from 'react';
import { ConfirmLink } from '@/components/TableActions';
import { formatTime } from '@/features/cicd/format';
import { useCicdStyles } from '@/features/cicd/styles';
import { listCicdScmSources } from '@/services/cicd/integration';
import { listCicdIdentities, releaseCicdIdentity } from '@/services/cicd/stats';
import type { CicdIdentity } from '@/services/cicd/typings';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { toTableResult } from '@/utils/table';

// ---------------------------------------------------------------------------
// 账号绑定（管理端：谁绑定了哪个代码平台账号；只能解除，不能代为绑定）
// ---------------------------------------------------------------------------

export const IdentityTab: React.FC = () => {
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
