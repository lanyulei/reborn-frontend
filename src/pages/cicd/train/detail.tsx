/**
 * 发布单详情（/cicd/release-train/:id）：头部 标题 / 环境 / 状态 / 发起人 / 工单 / 当前批 / 总批数，条目按批分组
 * （应用、版本、发布链接、状态）；操作：草稿编辑 / 预览 / 提交，批间暂停时继续下一批，进行中取消，已结束回滚。
 * 未结束时每 5 秒刷新。
 */
import {
  EditOutlined,
  EyeOutlined,
  PlayCircleOutlined,
  RollbackOutlined,
  SendOutlined,
  StopOutlined,
} from '@ant-design/icons';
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
  Table,
  Typography,
} from 'antd';
import type React from 'react';
import { useMemo, useState } from 'react';
import { SectionTitle } from '@/components/SectionTitle';
import { formatTime } from '@/features/cicd/format';
import { usePageVisible } from '@/features/cicd/hooks';
import { isActiveTrain } from '@/features/cicd/meta';
import { useCicdStyles } from '@/features/cicd/styles';
import { EnvClassTag } from '@/features/cicd/tags';
import { TrainItemStatusTag, TrainStatusTag } from '@/features/cicd/train';
import { getCicdErrorMessage, getErrorStatus } from '@/services/cicd/request';
import {
  cancelCicdReleaseTrain,
  getCicdReleaseTrain,
  previewCicdReleaseTrain,
  resumeCicdReleaseTrain,
  rollbackCicdReleaseTrain,
  submitCicdReleaseTrain,
} from '@/services/cicd/train';
import type { CicdReleaseTrainItem } from '@/services/cicd/typingsTrain';
import { usePermissions } from '@/services/system/permissions';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';
import { PreviewModal } from './PreviewModal';
import { TrainDrawer } from './TrainDrawer';

const REFRESH_MS = 5000;

const TrainDetailView: React.FC<{ id: string }> = ({ id }) => {
  const t = useT();
  const { message, modal } = App.useApp();
  const has = usePermissions();
  const { styles } = useCicdStyles();
  const visible = usePageVisible();
  const [editing, setEditing] = useState(false);
  const [previewing, setPreviewing] = useState(false);
  const [busy, setBusy] = useState(false);

  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'release-train', id],
    queryFn: () => getCicdReleaseTrain(id, { silent: true }),
    refetchInterval: (q) =>
      visible && isActiveTrain(q.state.data?.train.status) ? REFRESH_MS : false,
  });
  const data = useLastDefined(query.data);
  const train = data?.train;
  const preview = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'release-train', id, 'preview'],
    queryFn: () => previewCicdReleaseTrain(id, { silent: true }),
    enabled: previewing,
  });

  const batches = useMemo(() => {
    const groups = new Map<number, CicdReleaseTrainItem[]>();
    for (const item of train?.items ?? []) {
      const batch = item.batch || 1;
      groups.set(batch, [...(groups.get(batch) ?? []), item]);
    }
    return [...groups.entries()].sort(([a], [b]) => a - b);
  }, [train]);

  if (!train) {
    if (query.isError) {
      const status = getErrorStatus(query.error);
      return (
        <Result
          status={status === 404 ? '404' : status === 403 ? '403' : 'warning'}
          title={t('pages.cicd.train.loadFailed')}
          subTitle={getCicdErrorMessage(query.error)}
          extra={
            <Button onClick={() => void query.refetch()}>
              {t('common.action.retry')}
            </Button>
          }
        />
      );
    }
    return <Skeleton active paragraph={{ rows: 8 }} />;
  }

  const canManage = has('cicd.release.train');
  const isDraft = train.status === 1;
  const active = isActiveTrain(train.status);
  const finished = train.status === 5 || train.status === 6;

  /** 执行一个动作：成功提示、失败由请求层提示；之后刷新 */
  const run = async (action: () => Promise<unknown>, successId: string) => {
    setBusy(true);
    try {
      await action();
      message.success(t(successId));
    } catch {
      // 已由请求层提示
    } finally {
      setBusy(false);
      void query.refetch();
    }
  };

  const confirmSubmit = () =>
    modal.confirm({
      title: t('pages.cicd.train.submit.title'),
      content: t('pages.cicd.train.submit.description'),
      onOk: () =>
        run(() => submitCicdReleaseTrain(id), 'pages.cicd.train.submitted'),
    });
  const confirmResume = () =>
    modal.confirm({
      title: t('pages.cicd.train.resume.title', {
        n: (train.currentBatch ?? 0) + 1,
      }),
      content: t('pages.cicd.train.resume.description'),
      onOk: () =>
        run(() => resumeCicdReleaseTrain(id), 'pages.cicd.train.resumed'),
    });
  const confirmCancel = () =>
    modal.confirm({
      title: t('pages.cicd.train.cancel.title'),
      content: t(
        train.status === 2
          ? 'pages.cicd.release.cancel.description.approval'
          : 'pages.cicd.train.cancel.description',
      ),
      okButtonProps: { danger: true },
      onOk: () =>
        run(() => cancelCicdReleaseTrain(id), 'pages.cicd.train.cancelled'),
    });
  const confirmRollback = () =>
    modal.confirm({
      title: t('pages.cicd.train.rollback.title'),
      content: t('pages.cicd.train.rollback.description'),
      okButtonProps: { danger: true },
      onOk: async () => {
        setBusy(true);
        try {
          const { items } = await rollbackCicdReleaseTrain(id);
          const failed = (items ?? []).filter((it) => !it.releaseId);
          message.success(
            t('pages.cicd.train.rollback.done', {
              n: (items ?? []).length - failed.length,
            }),
          );
          if (failed.length > 0) {
            modal.warning({
              title: t('pages.cicd.train.rollback.partial'),
              content: (
                <ul style={{ paddingInlineStart: 20 }}>
                  {failed.map((it) => (
                    <li key={it.appId}>
                      {it.appName || it.appId}：{it.error}
                    </li>
                  ))}
                </ul>
              ),
            });
          }
        } catch {
          // 已由请求层提示
        } finally {
          setBusy(false);
          void query.refetch();
        }
      },
    });

  const itemColumns = [
    {
      title: t('pages.cicd.release.column.app'),
      dataIndex: 'appName',
      render: (_: unknown, r: CicdReleaseTrainItem) => (
        <Link to={`/cicd/app/${r.appId}`}>{r.appName || r.appId}</Link>
      ),
    },
    {
      title: t('pages.cicd.release.column.version'),
      dataIndex: 'versionName',
      render: (v: string) => (
        <span className={styles.code}>{v || t('common.empty')}</span>
      ),
    },
    {
      title: t('common.column.status'),
      dataIndex: 'status',
      width: 120,
      render: (_: unknown, r: CicdReleaseTrainItem) => (
        <TrainItemStatusTag status={r.status} />
      ),
    },
    {
      title: t('pages.cicd.train.column.release'),
      dataIndex: 'releaseId',
      width: 120,
      render: (_: unknown, r: CicdReleaseTrainItem) =>
        r.releaseId ? (
          <Link to={`/cicd/release/${r.releaseId}`}>
            {t('pages.cicd.train.openRelease')}
          </Link>
        ) : (
          t('common.empty')
        ),
    },
    {
      title: t('pages.cicd.train.column.error'),
      dataIndex: 'error',
      render: (v: string) =>
        v ? (
          <Typography.Text type="danger">{v}</Typography.Text>
        ) : (
          t('common.empty')
        ),
    },
  ];

  return (
    <>
      <Card variant="outlined">
        <Flex justify="space-between" align="flex-start" gap={16} wrap>
          <div style={{ minWidth: 0 }}>
            <Space align="center" wrap>
              <Typography.Title level={4} className={styles.headTitle}>
                {train.spec.title}
              </Typography.Title>
              <TrainStatusTag status={train.status} />
            </Space>
            <Space size={6} wrap style={{ marginTop: 8 }}>
              <span className={styles.secondary}>{train.projectName}</span>
              <span className={styles.secondary}>→ {train.envName}</span>
              <EnvClassTag envClass={train.envClass} />
            </Space>
          </div>
          <Space wrap>
            {canManage && isDraft && (
              <Button icon={<EditOutlined />} onClick={() => setEditing(true)}>
                {t('common.action.edit')}
              </Button>
            )}
            {isDraft && (
              <Button
                icon={<EyeOutlined />}
                onClick={() => setPreviewing(true)}
              >
                {t('pages.cicd.train.action.preview')}
              </Button>
            )}
            {canManage && isDraft && (
              <Button
                type="primary"
                icon={<SendOutlined />}
                loading={busy}
                onClick={confirmSubmit}
              >
                {t('pages.cicd.train.action.submit')}
              </Button>
            )}
            {canManage && train.status === 4 && (
              <Button
                type="primary"
                icon={<PlayCircleOutlined />}
                loading={busy}
                onClick={confirmResume}
              >
                {t('pages.cicd.train.action.resume')}
              </Button>
            )}
            {canManage && active && (
              <Button
                danger
                icon={<StopOutlined />}
                loading={busy}
                onClick={confirmCancel}
              >
                {t('pages.cicd.train.action.cancel')}
              </Button>
            )}
            {canManage && finished && (
              <Button
                danger
                icon={<RollbackOutlined />}
                loading={busy}
                onClick={confirmRollback}
              >
                {t('pages.cicd.train.action.rollback')}
              </Button>
            )}
          </Space>
        </Flex>
        <Descriptions
          size="small"
          column={{ xs: 1, md: 2, xl: 4 }}
          className={styles.headMeta}
        >
          <Descriptions.Item label={t('pages.cicd.release.column.actor')}>
            {train.actorName || t('common.empty')}
          </Descriptions.Item>
          <Descriptions.Item label={t('pages.cicd.train.column.batches')}>
            {t('pages.cicd.train.batchProgress', {
              current: train.currentBatch ?? 0,
              total: train.batchTotal ?? batches.length,
            })}
          </Descriptions.Item>
          <Descriptions.Item label={t('pages.cicd.train.form.pauseBetween')}>
            {t(
              train.spec.pauseBetween
                ? 'pages.cicd.common.yes'
                : 'pages.cicd.common.no',
            )}
          </Descriptions.Item>
          <Descriptions.Item label={t('pages.cicd.release.column.ticket')}>
            {train.ticketNumber ? (
              <Link to={`/ticket/detail/${train.ticketId}`}>
                {train.ticketNumber}
              </Link>
            ) : (
              t('common.empty')
            )}
          </Descriptions.Item>
          <Descriptions.Item label={t('common.column.createTime')}>
            {formatTime(train.createTime)}
          </Descriptions.Item>
          <Descriptions.Item label={t('pages.cicd.run.column.startTime')}>
            {train.startTime ? formatTime(train.startTime) : t('common.empty')}
          </Descriptions.Item>
          <Descriptions.Item label={t('pages.cicd.run.column.finishTime')}>
            {train.finishTime
              ? formatTime(train.finishTime)
              : t('common.empty')}
          </Descriptions.Item>
          <Descriptions.Item label={t('common.column.updateTime')}>
            {formatTime(train.updateTime)}
          </Descriptions.Item>
          {train.spec.description && (
            <Descriptions.Item
              label={t('pages.cicd.common.description')}
              span={4}
            >
              {train.spec.description}
            </Descriptions.Item>
          )}
        </Descriptions>
        {train.error && (
          <Alert
            type="error"
            showIcon
            style={{ marginTop: 12 }}
            title={train.error}
          />
        )}
        {train.status === 2 && (
          <Alert
            type="info"
            showIcon
            style={{ marginTop: 12 }}
            title={t('pages.cicd.train.pendingApproval.hint')}
          />
        )}
        {train.status === 4 && (
          <Alert
            type="warning"
            showIcon
            style={{ marginTop: 12 }}
            title={t('pages.cicd.train.paused.hint', {
              n: train.currentBatch ?? 0,
            })}
            action={
              canManage && (
                <Button size="small" type="primary" onClick={confirmResume}>
                  {t('pages.cicd.train.action.resume')}
                </Button>
              )
            }
          />
        )}
      </Card>

      <Card
        variant="outlined"
        title={t('pages.cicd.train.items')}
        style={{ marginTop: 16 }}
      >
        {batches.map(([batch, items], index) => (
          <div key={batch} style={{ marginTop: index === 0 ? 0 : 16 }}>
            <SectionTitle>
              {t('pages.cicd.train.batchNo', { n: batch })}
              <span className={styles.hint} style={{ marginInlineStart: 8 }}>
                {t('pages.cicd.train.batchApps', { n: items.length })}
              </span>
            </SectionTitle>
            <Table<CicdReleaseTrainItem>
              size="small"
              rowKey="appId"
              pagination={false}
              dataSource={items}
              columns={itemColumns}
            />
          </div>
        ))}
      </Card>

      {editing && (
        <TrainDrawer
          row={train}
          onClose={() => setEditing(false)}
          onSaved={() => {
            setEditing(false);
            void query.refetch();
          }}
        />
      )}
      {previewing && (
        <PreviewModal
          title={train.spec.title}
          preview={preview.data}
          loading={preview.isFetching}
          error={preview.isError ? preview.error : undefined}
          onClose={() => setPreviewing(false)}
        />
      )}
    </>
  );
};

const TrainDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  return (
    <PageContainer title={false}>
      {id && <TrainDetailView id={id} />}
    </PageContainer>
  );
};

export default TrainDetail;
