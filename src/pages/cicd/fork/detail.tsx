/**
 * 派生放行详情（/cicd/fork-request/:id）：合并请求信息（标题、分支、作者、提交、平台链接）、状态与处理人、
 * 放行后产生的运行链接；待放行时可放行 / 拒绝（modal.confirm，拒绝为危险操作）。
 */
import { CheckOutlined, CloseOutlined, LinkOutlined } from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { Link, useParams, useQuery } from '@umijs/max';
import {
  Alert,
  App,
  Button,
  Card,
  Descriptions,
  Flex,
  Result,
  Skeleton,
  Space,
  Typography,
} from 'antd';
import type React from 'react';
import { formatTime } from '@/features/cicd/format';
import { ForkStatusTag } from '@/features/cicd/policyTags';
import { useCicdStyles } from '@/features/cicd/styles';
import { CodeText } from '@/features/cicd/tags';
import {
  decideCicdForkRequest,
  getCicdForkRequest,
} from '@/services/cicd/fork';
import { getCicdErrorMessage, getErrorStatus } from '@/services/cicd/request';
import { usePermissions } from '@/services/system/permissions';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';

const ForkRequestDetailView: React.FC<{ id: string }> = ({ id }) => {
  const t = useT();
  const { message, modal } = App.useApp();
  const has = usePermissions();
  const { styles } = useCicdStyles();
  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'fork-request', id],
    queryFn: () => getCicdForkRequest(id, { silent: true }),
  });
  const request = useLastDefined(query.data);

  if (!request) {
    if (query.isError || query.isSuccess) {
      const status = query.isError ? getErrorStatus(query.error) : 404;
      return (
        <Result
          status={status === 404 ? '404' : status === 403 ? '403' : 'warning'}
          title={t('pages.cicd.fork.loadFailed')}
          subTitle={
            query.isError ? getCicdErrorMessage(query.error) : undefined
          }
          extra={
            <Button onClick={() => void query.refetch()}>
              {t('common.action.retry')}
            </Button>
          }
        />
      );
    }
    return <Skeleton active paragraph={{ rows: 6 }} />;
  }

  const pending = request.status === 1;
  const canDecide = has('cicd.pipeline.fork_approve');
  const decide = (decision: 'approve' | 'reject') =>
    modal.confirm({
      title: t(
        decision === 'approve'
          ? 'pages.cicd.fork.approve.title'
          : 'pages.cicd.fork.reject.title',
        { iid: request.mrIid ?? '' },
      ),
      content: t(
        decision === 'approve'
          ? 'pages.cicd.fork.approve.description'
          : 'pages.cicd.fork.reject.description',
      ),
      okButtonProps: decision === 'reject' ? { danger: true } : undefined,
      onOk: async () => {
        try {
          await decideCicdForkRequest(id, decision);
          message.success(
            t(
              decision === 'approve'
                ? 'pages.cicd.fork.approved'
                : 'pages.cicd.fork.rejected',
            ),
          );
        } catch {
          // 已由请求层提示
        }
        void query.refetch();
      },
    });

  return (
    <Card variant="outlined">
      <Flex justify="space-between" align="flex-start" gap={16} wrap>
        <div style={{ minWidth: 0 }}>
          <Space align="center" wrap>
            <Typography.Title level={4} className={styles.headTitle}>
              !{request.mrIid} {request.mrTitle}
            </Typography.Title>
            <ForkStatusTag status={request.status} />
          </Space>
          <div className={styles.secondary} style={{ marginTop: 8 }}>
            <span className={styles.code}>{request.sourceBranch}</span>
            {' → '}
            <span className={styles.code}>{request.targetBranch}</span>
          </div>
        </div>
        <Space>
          {request.url && (
            <Button
              icon={<LinkOutlined />}
              href={request.url}
              target="_blank"
              rel="noreferrer"
            >
              {t('pages.cicd.fork.openMr')}
            </Button>
          )}
          {canDecide && pending && (
            <>
              <Button
                type="primary"
                icon={<CheckOutlined />}
                onClick={() => decide('approve')}
              >
                {t('pages.cicd.fork.approve')}
              </Button>
              <Button
                danger
                icon={<CloseOutlined />}
                onClick={() => decide('reject')}
              >
                {t('pages.cicd.fork.reject')}
              </Button>
            </>
          )}
        </Space>
      </Flex>
      {pending && (
        <Alert
          type="info"
          showIcon
          style={{ marginTop: 16 }}
          title={t('pages.cicd.fork.pending.title')}
          description={t('pages.cicd.fork.pending.description')}
        />
      )}
      <Descriptions
        size="small"
        column={{ xs: 1, md: 2, xl: 4 }}
        className={styles.headMeta}
      >
        <Descriptions.Item label={t('pages.cicd.common.project')}>
          {request.projectName || t('common.empty')}
        </Descriptions.Item>
        <Descriptions.Item label={t('pages.cicd.fork.column.app')}>
          {request.appId ? (
            <Link to={`/cicd/app/${request.appId}`}>{request.appName}</Link>
          ) : (
            t('common.empty')
          )}
        </Descriptions.Item>
        <Descriptions.Item label={t('pages.cicd.fork.column.author')}>
          {request.author || t('common.empty')}
        </Descriptions.Item>
        <Descriptions.Item label={t('pages.cicd.fork.column.sha')}>
          <CodeText value={request.sha} copyable short />
        </Descriptions.Item>
        <Descriptions.Item label={t('common.column.createTime')}>
          {formatTime(request.createTime)}
        </Descriptions.Item>
        <Descriptions.Item label={t('pages.cicd.fork.column.decidedBy')}>
          {request.decidedByName
            ? `${request.decidedByName} · ${formatTime(request.decidedTime)}`
            : t('common.empty')}
        </Descriptions.Item>
        <Descriptions.Item label={t('pages.cicd.fork.column.delivery')}>
          <CodeText value={request.deliveryId} copyable />
        </Descriptions.Item>
        <Descriptions.Item label={t('pages.cicd.fork.column.runs')}>
          {request.runIds?.length ? (
            <Space size={8} wrap>
              {request.runIds.map((runId) => (
                <Link key={runId} to={`/cicd/run/${runId}`}>
                  {t('pages.cicd.policy.hit.run')} {runId.slice(0, 8)}
                </Link>
              ))}
            </Space>
          ) : (
            t('common.empty')
          )}
        </Descriptions.Item>
      </Descriptions>
    </Card>
  );
};

const ForkRequestDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  return (
    <PageContainer title={false}>
      {id && <ForkRequestDetailView key={id} id={id} />}
    </PageContainer>
  );
};

export default ForkRequestDetail;
