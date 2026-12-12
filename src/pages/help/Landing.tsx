/** 帮助文档首页：搜索入口，加上每个文档集一张卡片（简介与其中的文档）。 */
import {
  BookOutlined,
  CodeOutlined,
  RightOutlined,
  ToolOutlined,
} from '@ant-design/icons';
import { Link } from '@umijs/max';
import React from 'react';
import { type HelpEntry, helpSectionOf } from '@/features/help/manifest';
import { useHelpStyles } from '@/features/help/style';
import { useT } from '@/utils/i18n';
import { helpDocPath, SearchTrigger } from './Search';

const SECTION_ICONS: Record<string, React.ReactNode> = {
  guide: <BookOutlined />,
  ops: <ToolOutlined />,
  dev: <CodeOutlined />,
};

/** 卡片里最多逐篇列出的文档数：再多就改列分组（每个分组进它的第一篇） */
const CARD_LINKS = 5;

export const HelpLanding: React.FC<{
  docs: HelpEntry[];
  sections: string[];
  onSearch: () => void;
}> = ({ docs, sections, onSearch }) => {
  const { styles, cx } = useHelpStyles();
  const t = useT();
  return (
    <>
      <div className={styles.hero}>
        <h1 className={styles.heroTitle}>{t('help.title')}</h1>
        <div className={styles.heroSub}>{t('help.home.subtitle')}</div>
        <SearchTrigger large onClick={onSearch} />
      </div>
      <div className={styles.cardGrid}>
        {sections.map((section) => {
          const items = docs.filter(
            (doc) => helpSectionOf(doc.slug) === section,
          );
          const grouped = items.length > CARD_LINKS;
          const links = grouped
            ? items.filter((doc, i) => doc.group !== items[i - 1]?.group)
            : items;
          return (
            <div key={section} className={styles.sectionCard}>
              <div className={styles.sectionHead}>
                <span className={styles.sectionIcon}>
                  {SECTION_ICONS[section] ?? <BookOutlined />}
                </span>
                <div className="min-w-0 flex-1">
                  <div className={styles.sectionTitle}>
                    {t(`help.section.${section}`)}
                  </div>
                  <div className={styles.sectionDesc}>
                    {t(`help.section.${section}.desc`)}
                  </div>
                </div>
              </div>
              <ul className={cx(styles.sectionLinks, grouped && 'columns-2')}>
                {links.map((doc) => (
                  <li key={doc.slug}>
                    <Link to={helpDocPath(doc.slug)}>
                      {t(
                        grouped
                          ? `help.group.${doc.group}`
                          : `help.doc.${doc.slug}`,
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between">
                <Link to={helpDocPath(items[0].slug)}>
                  {t('help.home.start')} <RightOutlined />
                </Link>
                <span className={styles.hint}>
                  {t('help.home.count', { count: items.length })}
                </span>
              </div>
            </div>
          );
        })}
      </div>
      <div className={cx(styles.hint, 'mt-4 text-center')}>
        {t('help.version', { version: __APP_VERSION__ })}
      </div>
    </>
  );
};
