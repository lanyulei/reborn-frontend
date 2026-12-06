/**
 * 派生合并请求放行（/cicd/fork-request，隐藏于菜单，流水线权限下）：派生仓库的合并请求缺省不触发流水线，
 * 在此逐条放行 / 拒绝；放行即按原载荷触发一次。
 */
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { Link } from '@umijs/max';
import { App, Typography } from 'antd';
import type React from 'react';
import { useRef } from 'react';
import { ConfirmLink } from '@/components/TableActions';
import { formatTime, shortSha } from '@/features/cicd/format';
import { useProjectOptions } from '@/features/cicd/hooks';
import { FORK_STATUS_META } from '@/features/cicd/policyMeta';
import { ForkStatusTag } from '@/features/cicd/policyTags';
import { useCicdStyles } from '@/features/cicd/styles';
import {
  decideCicdForkRequest,
  listCicdForkRequests,
} from '@/services/cicd/fork';
import type {
  CicdForkRequest,
  ForkRequestStatus,
} from '@/services/cicd/typingsPolicy';
import { usePermissions } from '@/services/system/permissions';
import { useT, useValueEnum } from '@/utils/i18n';
import { toTableResult } from '@/utils/table';

const ForkRequestList: React.FC = () => {
  const t = useT();
  const { message } = App.useApp();
  const { styles } = useCicdStyles();
  const has = usePermissions();
  const actionRef = useRef<ActionType>(null);
  const projects = useProjectOptions();
  const statusEnum = useValueEnum(FORK_STATUS_META);
  const canDecide = has('cicd.pipeline.fork_approve');

  const decide = async (
    record: CicdForkRequest,
    decision: 'approve' | 'reject',
  ) => {
    await decideCicdForkRequest(record.id, decision);
    message.success(
      t(
        decision === 'approve'
          ? 'pages.cicd.fork.approved'
          : 'pages.cicd.fork.rejected',
      ),
    );
    actionRef.current?.reload();
  };

  const columns: ProColumns<CicdForkRequest>[] = [
    {
      title: t('pages.cicd.fork.column.mr'),
      dataIndex: 'mrTitle',
      search: false,
      render: (_, r) => (
        <div>
          <Link to={`/cicd/fork-request/${r.id}`} className={styles.cellTitle}>
            !{r.mrIid} {r.mrTitle}
          </Link>
          <div className={styles.cellSub}>
            <span className={styles.code}>{r.sourceBranch}</span>
            {' → '}
            <span className={styles.code}>{r.targetBranch}</span>
            {r.sha ? ` · ${shortSha(r.sha)}` : ''}
          </div>
        </div>
      ),
    },
    {
      title: t('pages.cicd.common.project'),
      dataIndex: 'projectId',
      valueType: 'select',
      fieldProps: {
        showSearch: true,
        options: projects.map((p) => ({ value: p.id, label: p.name })),
      },
      width: 180,
      render: (_, r) => (
        <div>
          <div>{r.projectName}</div>
          {r.appId && (
            <Link to={`/cicd/app/${r.appId}`} className={styles.cellSub}>
              {r.appName}
            </Link>
          )}
        </div>
      ),
    },
    {
      title: t('pages.cicd.fork.column.author'),
      dataIndex: 'author',
      search: false,
      width: 140,
    },
    {
      title: t('common.column.status'),
      dataIndex: 'status',
      valueType: 'select',
      valueEnum: statusEnum,
      width: 100,
      render: (_, r) => <ForkStatusTag status={r.status} />,
    },
    {
      title: t('pages.cicd.fork.column.decidedBy'),
      dataIndex: 'decidedByName',
      search: false,
      width: 160,
      render: (_, r) =>
        r.decidedByName ? (
          <div>
            <div>{r.decidedByName}</div>
            <div className={styles.cellSub}>{formatTime(r.decidedTime)}</div>
          </div>
        ) : (
          t('common.empty')
        ),
    },
    {
      title: t('common.column.createTime'),
      dataIndex: 'createTime',
      search: false,
      width: 170,
      render: (_, r) => formatTime(r.createTime),
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 160,
      render: (_, record) => {
        const actions: React.ReactNode[] = [
          <Link key="view" to={`/cicd/fork-request/${record.id}`}>
            {t('common.action.view')}
          </Link>,
        ];
        if (canDecide && record.status === 1) {
          actions.push(
            <ConfirmLink
              key="approve"
              title={t('pages.cicd.fork.approve.title', {
                iid: record.mrIid ?? '',
              })}
              description={t('pages.cicd.fork.approve.description')}
              onConfirm={() => decide(record, 'approve')}
            >
              {t('pages.cicd.fork.approve')}
            </ConfirmLink>,
            <ConfirmLink
              key="reject"
              danger
              title={t('pages.cicd.fork.reject.title', {
                iid: record.mrIid ?? '',
              })}
              description={t('pages.cicd.fork.reject.description')}
              onConfirm={() => decide(record, 'reject')}
            >
              {t('pages.cicd.fork.reject')}
            </ConfirmLink>,
          );
        }
        return actions;
      },
    },
  ];

  return (
    <PageContainer title={false}>
      <ProTable<CicdForkRequest>
        cardBordered
        headerTitle={
          <Typography.Text type="secondary">
            {t('pages.cicd.fork.hint')}
          </Typography.Text>
        }
        rowKey="id"
        actionRef={actionRef}
        search={{ labelWidth: 'auto' }}
        columns={columns}
        columnEmptyText={t('common.empty')}
        scroll={{ x: 'max-content' }}
        request={async (p) =>
          toTableResult(
            await listCicdForkRequests({
              page: p.current,
              pageSize: p.pageSize,
              projectId: p.projectId || undefined,
              status: p.status
                ? (Number(p.status) as ForkRequestStatus)
                : undefined,
            }),
          )
        }
      />
    </PageContainer>
  );
};

export default ForkRequestList;
