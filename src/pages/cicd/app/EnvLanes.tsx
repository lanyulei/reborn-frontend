/**
 * 环境泳道：各环境当前版本 / 进行中的发布 / 锁定 / 绑定配置与发布、回滚入口。
 * 从 detail.tsx 原样搬出（纯代码移动，行为不变）；操作回调与档位判断由父级传入。
 */
import {
  LockOutlined,
  MoreOutlined,
  RollbackOutlined,
} from '@ant-design/icons';
import { Link } from '@umijs/max';
import type { MenuProps } from 'antd';
import { Badge, Button, Dropdown, Space, Tag, Tooltip, theme } from 'antd';
import type React from 'react';
import { formatAgo } from '@/features/cicd/format';
import { DEPLOY_METHOD_META } from '@/features/cicd/meta';
import { useCicdStyles } from '@/features/cicd/styles';
import { EnvClassTag, ReleaseStatusTag } from '@/features/cicd/tags';
import type { CicdAppEnv } from '@/services/cicd/typings';
import { useEnumText, useT } from '@/utils/i18n';
import type { ReleaseIntent } from './columns';
import { DriftTag } from './Drift';

export const EnvLanes: React.FC<{
  envs: CicdAppEnv[];
  now: number;
  /** 档位不够时的提示文案（够时为 undefined） */
  releaseLack: (env: CicdAppEnv) => string | undefined;
  /** 环境卡片「更多」菜单项 */
  envMenu: (env: CicdAppEnv) => MenuProps['items'];
  canRelease: boolean;
  canEdit: boolean;
  onBind: (env: CicdAppEnv) => void;
  onRelease: (intent: ReleaseIntent) => void;
}> = ({
  envs,
  now,
  releaseLack,
  envMenu,
  canRelease,
  canEdit,
  onBind,
  onRelease,
}) => {
  const t = useT();
  const { styles } = useCicdStyles();
  const { token } = theme.useToken();
  const methodText = useEnumText(DEPLOY_METHOD_META);

  return (
    <div className={styles.lanes}>
      {envs.map((env) => {
        const lack = releaseLack(env);
        const blocked = Boolean(env.active) || env.locked || Boolean(lack);
        const menu = envMenu(env) ?? [];
        return (
          <div key={env.envId} className={styles.lane}>
            <div className={styles.laneHead}>
              <Badge
                status={
                  env.active
                    ? 'processing'
                    : env.drift?.drifted
                      ? 'warning'
                      : env.current
                        ? 'success'
                        : 'default'
                }
              />
              <span className={styles.laneName}>{env.envName}</span>
              <EnvClassTag envClass={env.envClass} />
              <span className={styles.laneHeadExtra}>
                <DriftTag drift={env.drift} />
                {env.locked && (
                  <Tooltip
                    title={t('pages.cicd.env.lockedBy', {
                      user: env.lockUserName ?? '',
                      reason: env.lockReason ?? '',
                    })}
                  >
                    <LockOutlined style={{ color: token.colorError }} />
                  </Tooltip>
                )}
                {env.bound && menu.length > 0 && (
                  <Dropdown trigger={['click']} menu={{ items: menu }}>
                    <Button
                      type="text"
                      size="small"
                      icon={<MoreOutlined />}
                      title={t('common.action.more')}
                    />
                  </Dropdown>
                )}
              </span>
            </div>
            {!env.bound ? (
              <div className={styles.laneUnbound}>
                <span>{t('pages.cicd.app.envUnbound')}</span>
                {canEdit && (
                  <Button onClick={() => onBind(env)}>
                    {t('pages.cicd.app.bindEnv')}
                  </Button>
                )}
              </div>
            ) : (
              <>
                <div className={styles.laneBody}>
                  <div>
                    <div className={styles.laneLabel}>
                      {t('pages.cicd.app.currentVersion')}
                    </div>
                    {env.current ? (
                      <>
                        <div className={styles.laneVersion}>
                          {env.current.versionName}
                        </div>
                        <div className={styles.laneMeta}>
                          {env.current.actorName} ·{' '}
                          {formatAgo(
                            env.current.finishTime ?? env.current.createTime,
                            now,
                            t,
                          )}
                        </div>
                      </>
                    ) : (
                      <div className={styles.secondary}>
                        {t('pages.cicd.app.neverReleased')}
                      </div>
                    )}
                  </div>
                  {env.active && (
                    <div className={styles.laneActive}>
                      <ReleaseStatusTag status={env.active.status} />
                      <Link
                        to={`/cicd/release/${env.active.id}`}
                        className={styles.code}
                      >
                        {env.active.versionName}
                      </Link>
                    </div>
                  )}
                  <dl className={styles.laneInfo}>
                    <dt>{t('pages.cicd.appEnv.method')}</dt>
                    <dd>
                      <Space size={6} wrap>
                        {env.spec
                          ? methodText(env.spec.method)
                          : t('common.empty')}
                        {env.pendingConfig && (
                          <Tag color="warning" style={{ marginInlineEnd: 0 }}>
                            {t('pages.cicd.app.pendingConfig')}
                          </Tag>
                        )}
                        {env.approvalRequired && (
                          <Tag style={{ marginInlineEnd: 0 }}>
                            {t('pages.cicd.env.approvalRequired')}
                          </Tag>
                        )}
                      </Space>
                    </dd>
                    <dt>{t('pages.cicd.env.targets')}</dt>
                    <dd>
                      {env.targets?.length
                        ? env.targets.map((tg) => (
                            <div key={`${tg.clusterId}/${tg.namespace}`}>
                              {tg.clusterName ?? tg.clusterId} / {tg.namespace}
                            </div>
                          ))
                        : t('common.empty')}
                    </dd>
                  </dl>
                </div>
                {canRelease && (
                  <div className={styles.laneFoot}>
                    <Tooltip title={lack}>
                      <Button
                        type="primary"
                        disabled={blocked}
                        onClick={() => onRelease({ env, kind: 1 })}
                      >
                        {t('pages.cicd.release.action.release')}
                      </Button>
                    </Tooltip>
                    {env.current && (
                      <Tooltip
                        title={
                          lack ??
                          t('pages.cicd.release.action.rollback.tooltip')
                        }
                      >
                        <Button
                          icon={<RollbackOutlined />}
                          disabled={blocked}
                          onClick={() => onRelease({ env, kind: 2 })}
                        >
                          {t('pages.cicd.release.action.rollback')}
                        </Button>
                      </Tooltip>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        );
      })}
    </div>
  );
};
