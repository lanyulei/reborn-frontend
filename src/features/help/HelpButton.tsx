/**
 * 顶栏的帮助入口：在哪个页面点，就打开那个页面对应的文档（目录里登记了 routes 的）；没有对应文档时进帮助首页。
 * 在新标签页打开，不打断当前页面上正在做的事；已经在帮助页时就地回到首页。
 */
import { QuestionCircleOutlined } from '@ant-design/icons';
import { history, matchPath, useAccess, useLocation } from '@umijs/max';
import { Button, Tooltip } from 'antd';
import React from 'react';
import useHeaderActionStyles from '@/components/RightContent/style';
import { useT } from '@/utils/i18n';
import { HELP_PATH, visibleHelpDocs } from './manifest';

const isHelpPath = (pathname: string) =>
  pathname === HELP_PATH || pathname.startsWith(`${HELP_PATH}/`);

export const HelpButton: React.FC = () => {
  const { styles } = useHeaderActionStyles();
  const t = useT();
  const { pathname } = useLocation();
  const access = useAccess() as Record<string, unknown>;
  const label = t('help.title');

  if (isHelpPath(pathname)) {
    return (
      <Tooltip title={label}>
        <Button
          type="text"
          className={styles.action}
          aria-label={label}
          onClick={() => history.push(HELP_PATH)}
        >
          <QuestionCircleOutlined />
        </Button>
      </Tooltip>
    );
  }

  const doc = visibleHelpDocs(access).find((entry) =>
    entry.routes?.some((path) => matchPath({ path, end: true }, pathname)),
  );
  return (
    <Tooltip title={label}>
      <Button
        type="text"
        className={styles.action}
        aria-label={label}
        href={history.createHref(doc ? `${HELP_PATH}/${doc.slug}` : HELP_PATH)}
        target="_blank"
        rel="noopener noreferrer"
      >
        <QuestionCircleOutlined />
      </Button>
    </Tooltip>
  );
};
