/**
 * 发布详情的「灰度进度」卡：渐进式发布（Argo Rollouts 灰度 / 蓝绿）的策略、阶段、步骤、各目标进度与最近一次人工操作；
 * 发布执行中时可推进 / 全量推进 / 中止。进度随发布详情的轮询刷新。
 */
import {
  DoubleRightOutlined,
  StepForwardOutlined,
  StopOutlined,
} from '@ant-design/icons';
import { Link } from '@umijs/max';
import { App, Button, Card, Flex, Progress, Space, Steps, Table } from 'antd';
import { createStyles } from 'antd-style';
import type React from 'react';
import { useState } from 'react';
import { formatTime } from '@/features/cicd/format';
import {
  RolloutPhaseTag,
  RolloutStrategyTag,
  rolloutStepText,
} from '@/features/cicd/rollout';
import { useCicdStyles } from '@/features/cicd/styles';
import { abortCicdRollout, promoteCicdRelease } from '@/services/cicd/release';
import type { CicdRelease } from '@/services/cicd/typings';
import type {
  CicdRollout,
  CicdRolloutTarget,
} from '@/services/cicd/typingsRollout';
import { useClusterOptions } from '@/services/k8s/useClusterOptions';
import { usePermissions } from '@/services/system/permissions';
import { useT } from '@/utils/i18n';

const useStyles = createStyles(({ css }) => ({
  /** 步骤多（至多 20 步）时横向滚动 */
  steps: css`
    margin-bottom: 16px;
    padding-bottom: 4px;
    overflow-x: auto;
    .ant-steps {
      width: max-content;
      min-width: 100%;
    }
  `,
  weight: css`
    flex: 0 0 240px;
  `,
}));

const KNOWN_ACTIONS = new Set(['promote', 'promote-full', 'abort']);

export const RolloutCard: React.FC<{
  release: CicdRelease;
  rollout: CicdRollout;
  /** 操作后刷新发布详情 */
  onChanged: () => void;
}> = ({ release, rollout, onChanged }) => {
  const t = useT();
  const { message, modal } = App.useApp();
  const has = usePermissions();
  const { styles: cicd } = useCicdStyles();
  const { styles } = useStyles();
  const clusters = useClusterOptions();
  const [promoting, setPromoting] = useState(false);

  const running = release.status === 3;
  const steps = rollout.steps ?? [];
  const targets = rollout.targets ?? [];
  const lastAction = rollout.lastAction;
  const clusterName = (id?: string) =>
    clusters.data?.find((c) => c.id === id)?.name ?? id ?? '';

  /** 操作成功的提示：目标集群要求变更审批时，操作转成了变更单，执行后才生效 */
  const run = async (
    call: () => Promise<{ release: CicdRelease }>,
    doneId: string,
  ) => {
    try {
      const { release: next } = await call();
      message.success(
        t(
          next?.rollout?.lastAction?.changeIds?.length
            ? 'pages.cicd.rollout.changeSubmitted'
            : doneId,
        ),
      );
    } catch {
      // 已由请求层提示
    }
    onChanged();
  };
  const promote = async () => {
    setPromoting(true);
    await run(
      () => promoteCicdRelease(release.id),
      'pages.cicd.rollout.promote.done',
    );
    setPromoting(false);
  };
  const confirmPromoteFull = () =>
    modal.confirm({
      title: t('pages.cicd.rollout.promoteFull.title'),
      content: t('pages.cicd.rollout.promoteFull.description'),
      onOk: () =>
        run(
          () => promoteCicdRelease(release.id, true),
          'pages.cicd.rollout.promoteFull.done',
        ),
    });
  const confirmAbort = () =>
    modal.confirm({
      title: t('pages.cicd.rollout.abort.title'),
      content: t('pages.cicd.rollout.abort.description'),
      okButtonProps: { danger: true },
      onOk: () =>
        run(
          () => abortCicdRollout(release.id),
          'pages.cicd.rollout.abort.done',
        ),
    });

  return (
    <Card
      variant="outlined"
      style={{ marginTop: 16 }}
      title={
        <Space size={8}>
          <span>{t('pages.cicd.rollout.title')}</span>
          <RolloutStrategyTag strategy={rollout.strategy} />
          <RolloutPhaseTag phase={rollout.phase} />
        </Space>
      }
      extra={
        running && (
          <Space>
            {has('cicd.release.promote') && (
              <>
                <Button
                  type="primary"
                  icon={<StepForwardOutlined />}
                  loading={promoting}
                  disabled={!(rollout.waiting || rollout.phase === 'paused')}
                  onClick={promote}
                >
                  {t('pages.cicd.rollout.action.promote')}
                </Button>
                <Button
                  icon={<DoubleRightOutlined />}
                  onClick={confirmPromoteFull}
                >
                  {t('pages.cicd.rollout.action.promoteFull')}
                </Button>
              </>
            )}
            {has('cicd.release.abort_rollout') && (
              <Button danger icon={<StopOutlined />} onClick={confirmAbort}>
                {t('pages.cicd.rollout.action.abort')}
              </Button>
            )}
          </Space>
        )
      }
    >
      {steps.length > 0 && (
        <div className={styles.steps}>
          <Steps
            size="small"
            current={rollout.step ?? 0}
            status={
              rollout.phase === 'degraded'
                ? 'error'
                : rollout.phase === 'healthy'
                  ? 'finish'
                  : 'process'
            }
            items={steps.map((s) => ({ title: rolloutStepText(t, s) }))}
          />
        </div>
      )}
      <Flex gap={16} align="center" wrap>
        <Flex gap={8} align="center" className={styles.weight}>
          <span className={cicd.secondary}>
            {t('pages.cicd.rollout.weight')}
          </span>
          <Progress
            size="small"
            percent={rollout.weight ?? 0}
            status={rollout.phase === 'degraded' ? 'exception' : 'normal'}
            style={{ flex: 1 }}
          />
        </Flex>
        {rollout.waiting && running && (
          <span>{t('pages.cicd.rollout.waiting')}</span>
        )}
        {rollout.message && (
          <span className={cicd.secondary}>{rollout.message}</span>
        )}
      </Flex>
      {targets.length > 0 && (
        <Table<CicdRolloutTarget>
          size="small"
          style={{ marginTop: 16 }}
          rowKey={(r) => `${r.clusterId}/${r.namespace}/${r.name}`}
          pagination={false}
          dataSource={targets}
          scroll={{ x: 'max-content' }}
          columns={[
            {
              title: t('pages.cicd.release.target.cluster'),
              dataIndex: 'clusterId',
              render: (_, r) => (
                <div>
                  <div>{clusterName(r.clusterId)}</div>
                  <div className={cicd.cellSub}>{r.namespace}</div>
                </div>
              ),
            },
            {
              title: 'Rollout',
              dataIndex: 'name',
              render: (_, r) => <span className={cicd.code}>{r.name}</span>,
            },
            {
              title: t('pages.cicd.rollout.column.phase'),
              dataIndex: 'phase',
              render: (_, r) => <RolloutPhaseTag phase={r.phase} />,
            },
            {
              title: t('pages.cicd.rollout.column.step'),
              dataIndex: 'step',
              render: (_, r) =>
                r.steps?.length
                  ? `${Math.min(r.step ?? 0, r.steps.length)} / ${r.steps.length}`
                  : t('common.empty'),
            },
            {
              title: t('pages.cicd.rollout.weight'),
              dataIndex: 'weight',
              render: (_, r) => `${r.weight ?? 0}%`,
            },
            {
              title: t('pages.cicd.rollout.column.ready'),
              dataIndex: 'ready',
              render: (_, r) => `${r.ready ?? 0} / ${r.desired ?? 0}`,
            },
            {
              title: t('pages.cicd.rollout.column.message'),
              dataIndex: 'message',
              render: (_, r) => r.message || t('common.empty'),
            },
          ]}
        />
      )}
      {lastAction?.action && (
        <div className={cicd.hint} style={{ marginTop: 12 }}>
          {t('pages.cicd.rollout.lastAction', {
            user: lastAction.userName ?? '',
            action: KNOWN_ACTIONS.has(lastAction.action)
              ? t(`pages.cicd.rollout.lastAction.${lastAction.action}`)
              : lastAction.action,
            time: formatTime(lastAction.time),
          })}
          {(lastAction.changeIds?.length ?? 0) > 0 && (
            <>
              {' · '}
              {t('pages.cicd.rollout.lastAction.changes')}{' '}
              <Space size={4} wrap>
                {lastAction.changeIds?.map((cid) => (
                  <Link
                    key={cid}
                    to={`/k8s/change?id=${cid}`}
                    className={cicd.code}
                  >
                    {cid.slice(0, 8)}
                  </Link>
                ))}
              </Space>
            </>
          )}
        </div>
      )}
    </Card>
  );
};
