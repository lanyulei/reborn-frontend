/**
 * 销毁许可：受保护的资源（生产环境的栈、有状态的资源类型、打开了「禁止销毁」的栈）要销毁或替换，
 * 先要有一张点名到资源的许可。申请人与关闭「禁止销毁」开关的人不能审批；生产环境要两人批准；
 * 批准时要原样输入栈名称。
 */
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { Link, useModel, useSearchParams } from '@umijs/max';
import { App, Button, Descriptions, Drawer, Flex, Tag } from 'antd';
import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import { SectionTitle } from '@/components/SectionTitle';
import { CreateButton } from '@/components/TableActions';
import {
  approveProvisionPermit,
  approveProvisionPermitElevated,
  getProvisionPermit,
  listProvisionPermits,
  type PermitReviewBody,
  rejectProvisionPermit,
  revokeProvisionPermit,
} from '@/services/provision/permit';
import {
  PROVISION_PERMIT_STATUSES,
  type ProvisionPermit,
  type ProvisionPermitStatus,
} from '@/services/provision/typings';
import { usePermissions } from '@/services/system/permissions';
import { formatTime } from '@/utils/format';
import { useOptions, useT } from '@/utils/i18n';
import { toTableResult } from '@/utils/table';
import { CommentModal } from '../components/dialogs';
import { fetchStackOptions, useUserText } from '../components/hooks';
import { PERMIT_STATUS_META } from '../components/meta';
import { ApprovalList } from '../components/Review';
import { Code, EnumBadge } from '../components/tags';
import { PermitForm } from './PermitForm';

type Verb = 'approve' | 'approveElevated' | 'reject';

const ACTIONS: Record<
  Verb,
  (id: string, body?: PermitReviewBody) => Promise<{ permit: ProvisionPermit }>
> = {
  approve: approveProvisionPermit,
  approveElevated: approveProvisionPermitElevated,
  reject: rejectProvisionPermit,
};

const ProvisionPermitPage: React.FC = () => {
  const t = useT();
  const { message, modal } = App.useApp();
  const has = usePermissions();
  const userText = useUserText();
  const { initialState } = useModel('@@initialState');
  const me = initialState?.currentUser?.id;
  const actionRef = useRef<ActionType>(null);
  const statusOptions = useOptions(
    PERMIT_STATUS_META,
    PROVISION_PERMIT_STATUSES,
  );
  const [creating, setCreating] = useState(false);
  const [detail, setDetail] = useState<ProvisionPermit>();
  const [vote, setVote] = useState<{ verb: Verb; row: ProvisionPermit }>();
  const reload = () => actionRef.current?.reload();
  /** 打开详情：列表行不一定带审批记录，取一次完整的；取不到就用列表行 */
  const openDetail = async (row: ProvisionPermit) => {
    try {
      setDetail((await getProvisionPermit(row.id, { silent: true })).permit);
    } catch {
      setDetail(row);
    }
  };

  // 从别处带着 ?id= 进来（计划详情里的「销毁许可」）：直接打开这张许可；看不到或不存在就停在列表
  const [searchParams] = useSearchParams();
  const linkedId = searchParams.get('id');
  useEffect(() => {
    if (!linkedId) return;
    let stale = false;
    getProvisionPermit(linkedId, { silent: true })
      .then(({ permit }) => {
        if (!stale) setDetail(permit);
      })
      .catch(() => undefined);
    return () => {
      stale = true;
    };
  }, [linkedId]);

  const scopeOf = (permit: ProvisionPermit) =>
    permit.wholeStack
      ? t('pages.provision.permit.scope.whole')
      : t('pages.provision.permit.scope.resources', {
          n: permit.targets?.length ?? 0,
        });

  const revoke = (permit: ProvisionPermit) =>
    modal.confirm({
      title: t('pages.provision.permit.revoke.title'),
      content: t('pages.provision.permit.revoke.description'),
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await revokeProvisionPermit(permit.id);
          message.success(t('pages.provision.permit.revoked'));
          setDetail(undefined);
          reload();
        } catch {
          // 失败由请求层提示
        }
      },
    });

  /**
   * 这张许可上当前用户能做的操作。表态（批准 / 驳回）只在详情抽屉里出现：列表行不带审批记录，
   * 判断不了本人是否已经表态。
   */
  const actionsOf = (permit: ProvisionPermit, asButton: boolean) => {
    const pending = permit.status === 'pending';
    const voted = (permit.approvals ?? []).some((a) => a.userId === me);
    const canVote = asButton && pending && permit.creator !== me && !voted;
    const nodes: React.ReactNode[] = [];
    const add = (
      key: string,
      text: string,
      onClick: () => void,
      danger = false,
    ) =>
      nodes.push(
        asButton ? (
          <Button key={key} danger={danger} onClick={onClick}>
            {text}
          </Button>
        ) : (
          <a key={key} onClick={onClick}>
            {text}
          </a>
        ),
      );
    if (canVote && has('provision.permit.approve')) {
      add('approve', t('pages.provision.approval.action.approve'), () =>
        setVote({ verb: 'approve', row: permit }),
      );
    }
    if (canVote && has('provision.permit.approve_elevated')) {
      add(
        'approveElevated',
        t('pages.provision.approval.action.approveElevated'),
        () => setVote({ verb: 'approveElevated', row: permit }),
      );
    }
    if (canVote && has('provision.permit.approve')) {
      add(
        'reject',
        t('pages.provision.approval.action.reject'),
        () => setVote({ verb: 'reject', row: permit }),
        true,
      );
    }
    if (
      (pending || permit.status === 'approved') &&
      has('provision.permit.revoke')
    ) {
      add(
        'revoke',
        t('pages.provision.permit.action.revoke'),
        () => revoke(permit),
        true,
      );
    }
    return nodes;
  };

  const columns: ProColumns<ProvisionPermit>[] = [
    {
      title: t('pages.provision.common.stack'),
      dataIndex: 'stackId',
      valueType: 'select',
      request: fetchStackOptions,
      fieldProps: { showSearch: true },
      render: (_, record) => (
        <Link to={`/provision/stack/${record.stackId}`}>
          {record.stackName || record.stackId.slice(0, 8)}
        </Link>
      ),
    },
    {
      title: t('pages.provision.permit.column.scope'),
      dataIndex: 'wholeStack',
      search: false,
      width: 130,
      render: (_, record) => (
        <Tag color={record.wholeStack ? 'error' : undefined}>
          {scopeOf(record)}
        </Tag>
      ),
    },
    {
      title: t('common.column.status'),
      dataIndex: 'status',
      valueType: 'select',
      fieldProps: { options: statusOptions },
      width: 120,
      render: (_, record) => (
        <EnumBadge meta={PERMIT_STATUS_META} value={record.status} />
      ),
    },
    {
      title: t('pages.provision.permit.form.reason'),
      dataIndex: 'reason',
      search: false,
      ellipsis: true,
      width: 260,
    },
    {
      title: t('pages.provision.common.creator'),
      dataIndex: 'creator',
      search: false,
      width: 140,
      renderText: (_, record) => userText(record.creator),
    },
    {
      title: t('common.column.createTime'),
      dataIndex: 'createTime',
      valueType: 'dateTime',
      search: false,
      width: 170,
    },
    {
      title: t('pages.provision.plan.column.expireTime'),
      dataIndex: 'expireTime',
      valueType: 'dateTime',
      search: false,
      width: 170,
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 140,
      render: (_, record) => [
        <a key="view" onClick={() => void openDetail(record)}>
          {t('common.action.view')}
        </a>,
        ...actionsOf(record, false),
      ],
    },
  ];

  return (
    <PageContainer title={false}>
      <ProTable<ProvisionPermit>
        cardBordered
        headerTitle={
          has('provision.permit.create') && (
            <CreateButton onClick={() => setCreating(true)}>
              {t('pages.provision.permit.create.title')}
            </CreateButton>
          )
        }
        rowKey="id"
        actionRef={actionRef}
        search={{ labelWidth: 'auto' }}
        columns={columns}
        columnEmptyText={t('common.empty')}
        scroll={{ x: 'max-content' }}
        request={async (params) =>
          toTableResult(
            await listProvisionPermits({
              page: params.current,
              pageSize: params.pageSize,
              stackId: params.stackId || undefined,
              status: (params.status as ProvisionPermitStatus) || undefined,
            }),
          )
        }
      />
      {creating && (
        <PermitForm onClose={() => setCreating(false)} onSaved={reload} />
      )}
      {detail && (
        <Drawer
          open
          size={720}
          title={t('pages.provision.permit.detail.title')}
          onClose={() => setDetail(undefined)}
          destroyOnHidden
          extra={<Flex gap={8}>{actionsOf(detail, true)}</Flex>}
        >
          <Descriptions
            size="small"
            column={2}
            items={[
              {
                key: 'stack',
                label: t('pages.provision.common.stack'),
                children: (
                  <Link to={`/provision/stack/${detail.stackId}`}>
                    {detail.stackName || detail.stackId.slice(0, 8)}
                  </Link>
                ),
              },
              {
                key: 'status',
                label: t('common.column.status'),
                children: (
                  <EnumBadge meta={PERMIT_STATUS_META} value={detail.status} />
                ),
              },
              {
                key: 'creator',
                label: t('pages.provision.common.creator'),
                children: userText(detail.creator),
              },
              {
                key: 'expire',
                label: t('pages.provision.plan.column.expireTime'),
                children: formatTime(detail.expireTime),
              },
              {
                key: 'reason',
                label: t('pages.provision.permit.form.reason'),
                span: 2,
                children: detail.reason,
              },
              {
                key: 'backup',
                label: t('pages.provision.permit.form.backupNote'),
                span: 2,
                children: detail.backupNote,
              },
              ...(detail.usedPlanId
                ? [
                    {
                      key: 'used',
                      label: t('pages.provision.permit.usedPlan'),
                      span: 2,
                      children: (
                        <Link to={`/provision/plan/${detail.usedPlanId}`}>
                          {detail.usedPlanId.slice(0, 8)}
                        </Link>
                      ),
                    },
                  ]
                : []),
            ]}
          />
          <SectionTitle>
            {t('pages.provision.permit.column.scope')}
          </SectionTitle>
          {detail.wholeStack ? (
            <Tag color="error">{t('pages.provision.permit.scope.whole')}</Tag>
          ) : (
            (detail.targets ?? []).map((target) => (
              <div key={target.address}>
                <Code>{target.address}</Code>
                {target.externalId && (
                  <>
                    {' · '}
                    <Code copyable>{target.externalId}</Code>
                  </>
                )}
              </div>
            ))
          )}
          <SectionTitle>
            {t('pages.provision.plan.section.approvals')}
          </SectionTitle>
          <ApprovalList approvals={detail.approvals} />
        </Drawer>
      )}
      {vote && (
        <CommentModal
          danger={vote.verb === 'reject'}
          required={vote.verb === 'reject'}
          title={t(`pages.provision.approval.action.${vote.verb}`)}
          description={
            vote.verb === 'reject'
              ? undefined
              : t('pages.provision.permit.approve.description')
          }
          label={t('pages.provision.approval.comment')}
          onClose={() => setVote(undefined)}
          confirmName={vote.verb !== 'reject' ? vote.row.stackName : undefined}
          onSubmit={async (comment, confirmName) => {
            await ACTIONS[vote.verb](vote.row.id, { comment, confirmName });
            message.success(t('pages.provision.approval.done'));
            setDetail(undefined);
            reload();
          }}
        />
      )}
    </PageContainer>
  );
};

export default ProvisionPermitPage;
