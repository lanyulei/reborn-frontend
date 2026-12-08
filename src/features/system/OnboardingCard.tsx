/**
 * 首页的上手清单卡片：只给有「系统状态」权限的用户看，且只在还有没完成的步骤时出现。
 * 没有权限时不发请求；请求失败（含 403）、清单为空或已全部完成时什么都不渲染，也不弹提示——
 * 首页对其余用户与原先完全一样。
 */
import { Link, useAccess, useQuery } from '@umijs/max';
import { Card } from 'antd';
import type React from 'react';
import { getSystemStatusOverview } from '@/services/system/status';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import {
  countOnboardingDone,
  OnboardingChecklist,
} from './OnboardingChecklist';

const OnboardingCardBody: React.FC = () => {
  const t = useT();
  const { data: items } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['system', 'status', 'onboarding-card'],
    // 失败即当作没有清单：卡片是首页的附加内容，不能因为它打扰用户
    queryFn: () =>
      getSystemStatusOverview({ silent: true })
        .then((res) => res.onboarding ?? [])
        .catch(() => []),
  });
  if (!items || items.length === 0) return null;
  const done = countOnboardingDone(items);
  // 没查出来的项不算待办：只有确实还有没完成的步骤才提醒
  if (!items.some((item) => !item.unknown && !item.done)) return null;

  return (
    <Card
      variant="outlined"
      title={t('pages.system.status.onboarding.title')}
      extra={
        <>
          <span style={{ marginInlineEnd: 16 }}>
            {t('pages.system.status.onboarding.progress', {
              done,
              total: items.length,
            })}
          </span>
          <Link to="/system/status">
            {t('pages.system.status.onboarding.viewStatus')}
          </Link>
        </>
      }
      style={{ maxWidth: 720, margin: '0 auto' }}
    >
      <OnboardingChecklist items={items} />
    </Card>
  );
};

export const OnboardingCard: React.FC = () => {
  const access = useAccess();
  if (!access.canSystemStatus) return null;
  return <OnboardingCardBody />;
};
