/**
 * 上手清单：装好之后还差哪几步（数据来自系统状态总览的 onboarding）。系统状态页与首页卡片共用。
 * 每项链接到完成它的页面；当前用户没有目标页面的权限时只显示文字，不给链接。
 * 后端新增了前端还不认识的检查项时原样显示它的键，不给链接。
 */
import {
  CheckCircleFilled,
  ClockCircleOutlined,
  QuestionCircleOutlined,
} from '@ant-design/icons';
import { Link, useAccess, useIntl } from '@umijs/max';
import { Flex, Tag } from 'antd';
import { createStyles } from 'antd-style';
import type React from 'react';
import type { OnboardingItem } from '@/services/system/status';
import { useT } from '@/utils/i18n';

/** 检查项 → 完成它的页面与该页面的权限（access 缺省 = 登录即可访问） */
const TARGETS: Record<string, { path: string; access?: string }> = {
  admin_password_changed: { path: '/account/settings?tab=security' },
  users_created: { path: '/system/user', access: 'canSystemUser' },
  dept_created: { path: '/system/dept', access: 'canSystemDept' },
  notify_channel_enabled: {
    path: '/notify/channel',
    access: 'canNotifyChannel',
  },
  // 发送成功靠渠道页的「测试发送」或真实事件触发：入口同在渠道页
  notify_delivered: { path: '/notify/channel', access: 'canNotifyChannel' },
  monitor_datasource_added: {
    path: '/monitor/datasource',
    access: 'canMonitorDatasource',
  },
  k8s_cluster_added: { path: '/k8s/cluster', access: 'canK8sCluster' },
  cmdb_populated: { path: '/cmdb/sync', access: 'canCmdbSync' },
  oncall_schedule_created: { path: '/oncall/group', access: 'canOncallGroup' },
};

const useStyles = createStyles(({ token, css }) => ({
  row: css`
    padding: 10px 0;
    border-bottom: 1px solid ${token.colorBorderSecondary};
    &:last-child {
      border-bottom: none;
    }
  `,
  title: css`
    flex: auto;
    min-width: 0;
    color: ${token.colorText};
  `,
  done: css`
    color: ${token.colorTextTertiary};
  `,
}));

/** 已完成的项数（没查出来的不算完成） */
export const countOnboardingDone = (items: OnboardingItem[]): number =>
  items.filter((item) => !item.unknown && item.done).length;

export const OnboardingChecklist: React.FC<{ items: OnboardingItem[] }> = ({
  items,
}) => {
  const t = useT();
  const intl = useIntl();
  const access = useAccess() as Record<string, unknown>;
  const { styles, cx } = useStyles();

  return (
    <div>
      {items.map((item) => {
        const titleId = `pages.system.status.onboarding.item.${item.key}`;
        const title = titleId in intl.messages ? t(titleId) : item.key;
        const target = TARGETS[item.key];
        const reachable =
          target !== undefined &&
          (target.access === undefined || access[target.access] === true);
        const done = !item.unknown && item.done === true;
        return (
          <Flex key={item.key} gap={12} align="center" className={styles.row}>
            {item.unknown ? (
              <Tag icon={<QuestionCircleOutlined />} style={{ margin: 0 }}>
                {t('pages.system.status.onboarding.state.unknown')}
              </Tag>
            ) : done ? (
              <Tag
                color="success"
                icon={<CheckCircleFilled />}
                style={{ margin: 0 }}
              >
                {t('pages.system.status.onboarding.state.done')}
              </Tag>
            ) : (
              <Tag
                color="warning"
                icon={<ClockCircleOutlined />}
                style={{ margin: 0 }}
              >
                {t('pages.system.status.onboarding.state.todo')}
              </Tag>
            )}
            <span className={cx(styles.title, done && styles.done)}>
              {title}
            </span>
            {reachable && (
              <Link to={target.path}>
                {t(
                  done
                    ? 'pages.system.status.onboarding.view'
                    : 'pages.system.status.onboarding.go',
                )}
              </Link>
            )}
          </Flex>
        );
      })}
    </div>
  );
};
