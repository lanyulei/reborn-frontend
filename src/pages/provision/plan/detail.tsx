/**
 * 变更计划详情（/provision/plan/:id）：这次会改什么（变更集）、守卫的发现、受影响的上层栈、审批记录。
 * 批准后执行的就是这一份；计划之后栈的状态变了、引用的输出变了、过了有效期，计划自动作废。
 * 含销毁或替换的计划，批准时要原样输入栈名称。
 * 计划还会变化（等审批、等执行、执行中）时每 5 秒刷新。
 */
import { Link, useModel, useParams, useQuery } from '@umijs/max';
import {
  Alert,
  App,
  Button,
  Descriptions,
  Flex,
  Table,
  Tag,
  Typography,
} from 'antd';
import type React from 'react';
import { useState } from 'react';
import { SectionTitle } from '@/components/SectionTitle';
import {
  approveProvisionPlan,
  approveProvisionPlanElevated,
  getProvisionPlan,
  type PlanReviewBody,
  rejectProvisionPlan,
  withdrawAnyProvisionPlan,
  withdrawProvisionPlan,
} from '@/services/provision/plan';
import { getProvisionErrorMessage } from '@/services/provision/request';
import type {
  ProvisionPlan,
  ProvisionReferenceTo,
} from '@/services/provision/typings';
import { usePermissions } from '@/services/system/permissions';
import { formatTime } from '@/utils/format';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { usePageVisible } from '@/utils/usePageVisible';
import { ChangeSetView } from '../components/ChangeSetView';
import { CostEstimateView } from '../components/CostEstimate';
import { DetailShell } from '../components/DetailShell';
import { CommentModal } from '../components/dialogs';
import { useNow, useUserText } from '../components/hooks';
import { isActivePlan, PLAN_STATUS_META } from '../components/meta';
import { ApprovalList, GuardList } from '../components/Review';
import { useProvisionStyles } from '../components/styles';
import { Code, Counts, EnumBadge } from '../components/tags';

type Verb = 'approve' | 'approveElevated' | 'reject';

const ACTIONS: Record<
  Verb,
  (id: string, body?: PlanReviewBody) => Promise<{ plan: ProvisionPlan }>
> = {
  approve: approveProvisionPlan,
  approveElevated: approveProvisionPlanElevated,
  reject: rejectProvisionPlan,
};

const PlanView: React.FC<{ plan: ProvisionPlan; onChanged: () => void }> = ({
  plan,
  onChanged,
}) => {
  const t = useT();
  const { message, modal } = App.useApp();
  const { styles } = useProvisionStyles();
  const has = usePermissions();
  const userText = useUserText();
  const { initialState } = useModel('@@initialState');
  const me = initialState?.currentUser?.id;
  const [verb, setVerb] = useState<Verb>();

  const pending = plan.status === 'pending';
  const mine = Boolean(me) && plan.creator === me;
  const voted = (plan.approvals ?? []).some((a) => a.userId === me);
  const canVote = pending && !mine && !voted;
  const withdrawable = pending || plan.status === 'approved';
  // 会销毁现有资源的计划（含替换）：批准是放行销毁的闸门，要原样输入栈名称
  const destroys = (plan.counts?.delete ?? 0) + (plan.counts?.replace ?? 0);
  const dependents = plan.dependents ?? [];
  // 冷静期：还没到点时每 5 秒看一次，到点后提示自己消失
  const executeAfter = plan.executeAfter
    ? new Date(plan.executeAfter).getTime()
    : 0;
  const now = useNow(
    plan.status === 'approved' && executeAfter > Date.now(),
    5000,
  );
  const cooling = plan.status === 'approved' && executeAfter > now;

  const withdraw = (anyone: boolean) =>
    modal.confirm({
      title: t('pages.provision.plan.withdraw.title'),
      content: t('pages.provision.plan.withdraw.description'),
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await (anyone ? withdrawAnyProvisionPlan : withdrawProvisionPlan)(
            plan.id,
          );
          message.success(t('pages.provision.plan.withdrawn'));
          onChanged();
        } catch {
          // 失败由请求层提示
        }
      },
    });

  return (
    <div>
      <Flex justify="space-between" align="center" wrap gap={8}>
        <Flex align="center" gap={12} wrap>
          <Typography.Title level={4} style={{ margin: 0 }}>
            <Link to={`/provision/stack/${plan.stackId}`}>
              {plan.stackName || plan.stackId.slice(0, 8)}
            </Link>
          </Typography.Title>
          {plan.destroy ? (
            <Tag color="error">{t('pages.provision.plan.kind.destroy')}</Tag>
          ) : plan.revert ? (
            <Tag color="warning">{t('pages.provision.plan.kind.revert')}</Tag>
          ) : (
            <Tag>{t('pages.provision.plan.kind.change')}</Tag>
          )}
          <EnumBadge meta={PLAN_STATUS_META} value={plan.status} />
          <Counts counts={plan.counts} />
        </Flex>
        <Flex gap={8} wrap>
          {canVote && has('provision.plan.approve') && (
            <Button type="primary" onClick={() => setVerb('approve')}>
              {t('pages.provision.approval.action.approve')}
            </Button>
          )}
          {canVote &&
            plan.elevated &&
            has('provision.plan.approve_elevated') && (
              <Button type="primary" onClick={() => setVerb('approveElevated')}>
                {t('pages.provision.approval.action.approveElevated')}
              </Button>
            )}
          {canVote && has('provision.plan.approve') && (
            <Button danger onClick={() => setVerb('reject')}>
              {t('pages.provision.approval.action.reject')}
            </Button>
          )}
          {withdrawable && mine && has('provision.plan.withdraw') && (
            <Button onClick={() => withdraw(false)}>
              {t('pages.provision.plan.action.withdraw')}
            </Button>
          )}
          {withdrawable && !mine && has('provision.plan.withdraw_any') && (
            <Button onClick={() => withdraw(true)}>
              {t('pages.provision.plan.action.withdraw')}
            </Button>
          )}
        </Flex>
      </Flex>

      <div className={styles.notices}>
        {plan.status === 'blocked' && (
          <Alert
            className={styles.notice}
            type="error"
            showIcon
            title={t('pages.provision.plan.notice.blocked')}
          />
        )}
        {pending && mine && (
          <Alert
            className={styles.notice}
            type="info"
            showIcon
            title={t('pages.provision.plan.notice.mine')}
          />
        )}
        {pending && plan.elevated && (
          <Alert
            className={styles.notice}
            type="warning"
            showIcon
            title={t('pages.provision.plan.notice.elevated')}
          />
        )}
        {cooling && (
          <Alert
            className={styles.notice}
            type="warning"
            showIcon
            title={t('pages.provision.plan.notice.cooling', {
              time: formatTime(plan.executeAfter),
            })}
          />
        )}
        {plan.voidReason && (
          <Alert
            className={styles.notice}
            type="warning"
            showIcon
            title={plan.voidReason}
          />
        )}
      </div>

      <Descriptions
        size="small"
        column={{ xs: 1, md: 2, xl: 4 }}
        items={[
          {
            key: 'creator',
            label: t('pages.provision.common.creator'),
            children: userText(plan.creator) || t('common.empty'),
          },
          {
            key: 'createTime',
            label: t('common.column.createTime'),
            children: formatTime(plan.createTime),
          },
          {
            key: 'expireTime',
            label: t('pages.provision.plan.column.expireTime'),
            children: formatTime(plan.expireTime) || t('common.empty'),
          },
          {
            key: 'run',
            label: t('pages.provision.plan.planRun'),
            children: plan.runId ? (
              <Link to={`/provision/run/${plan.runId}`}>
                {plan.runId.slice(0, 8)}
              </Link>
            ) : (
              t('common.empty')
            ),
          },
          {
            key: 'applyRun',
            label: t('pages.provision.plan.applyRun'),
            children: plan.applyRunId ? (
              <Link to={`/provision/run/${plan.applyRunId}`}>
                {plan.applyRunId.slice(0, 8)}
              </Link>
            ) : (
              t('common.empty')
            ),
          },
          {
            key: 'baseSerial',
            label: t('pages.provision.plan.baseSerial'),
            children: plan.baseSerial ?? '0',
          },
          ...(plan.permitId
            ? [
                {
                  key: 'permit',
                  label: t('pages.provision.plan.permit'),
                  children: (
                    <Link to={`/provision/permit?id=${plan.permitId}`}>
                      {plan.permitId.slice(0, 8)}
                    </Link>
                  ),
                },
              ]
            : []),
          {
            key: 'digest',
            label: t('pages.provision.plan.digest'),
            span: 3,
            children: <Code copyable>{plan.changesetDigest}</Code>,
          },
        ]}
      />

      <SectionTitle>{t('pages.provision.plan.section.guard')}</SectionTitle>
      <GuardList findings={plan.guard} />
      {dependents.length > 0 && (
        <>
          <SectionTitle>
            {t('pages.provision.plan.section.dependents')}
          </SectionTitle>
          <div className={styles.hint} style={{ marginBottom: 8 }}>
            {t('pages.provision.plan.dependents.hint')}
          </div>
          <Table<ProvisionReferenceTo>
            size="small"
            rowKey={(row) => `${row.stackId}:${row.variable}`}
            pagination={false}
            dataSource={dependents}
            columns={[
              {
                title: t('pages.provision.reference.upper'),
                render: (_, row) => (
                  <Link to={`/provision/stack/${row.stackId}`}>
                    {row.stackName || row.stackId.slice(0, 8)}
                  </Link>
                ),
              },
              {
                title: t('pages.provision.reference.variable'),
                render: (_, row) => <Code>{row.variable}</Code>,
              },
              {
                title: t('pages.provision.reference.output'),
                render: (_, row) => <Code>{row.output}</Code>,
              },
            ]}
          />
        </>
      )}
      <SectionTitle>{t('pages.provision.plan.section.approvals')}</SectionTitle>
      <ApprovalList approvals={plan.approvals} />
      {plan.costEstimate && (
        <>
          <SectionTitle>
            {t('pages.provision.pricing.estimate.title')}
          </SectionTitle>
          <CostEstimateView estimate={plan.costEstimate} />
        </>
      )}
      <SectionTitle>{t('pages.provision.plan.section.changeset')}</SectionTitle>
      <ChangeSetView changeset={plan.changeset} />
      {plan.revert && (
        <>
          <SectionTitle>{t('pages.provision.plan.section.drift')}</SectionTitle>
          <ChangeSetView
            changeset={plan.drift}
            emptyText={t('pages.provision.run.drift.empty')}
          />
        </>
      )}

      {verb && (
        <CommentModal
          danger={verb === 'reject'}
          required={verb === 'reject'}
          title={t(`pages.provision.approval.action.${verb}`)}
          description={
            verb === 'reject'
              ? undefined
              : t('pages.provision.plan.approve.description')
          }
          label={t('pages.provision.approval.comment')}
          onClose={() => setVerb(undefined)}
          confirmName={
            verb !== 'reject' && destroys > 0 && plan.stackName
              ? plan.stackName
              : undefined
          }
          onSubmit={async (comment, confirmName) => {
            await ACTIONS[verb](plan.id, { comment, confirmName });
            message.success(t('pages.provision.approval.done'));
            onChanged();
          }}
        />
      )}
    </div>
  );
};

const ProvisionPlanDetailPage: React.FC = () => {
  const { id = '' } = useParams<{ id: string }>();
  const visible = usePageVisible();
  const { data, error, isLoading, refetch } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'plan', id],
    queryFn: () =>
      getProvisionPlan(id, { silent: true }).then((result) => result.plan),
    refetchInterval: (query) =>
      visible && isActivePlan(query.state.data) ? 5000 : false,
  });
  return (
    <DetailShell
      loading={isLoading}
      error={!data && error ? getProvisionErrorMessage(error) : undefined}
      onRetry={() => void refetch()}
    >
      {data && <PlanView plan={data} onChanged={() => void refetch()} />}
    </DetailShell>
  );
};

export default ProvisionPlanDetailPage;
