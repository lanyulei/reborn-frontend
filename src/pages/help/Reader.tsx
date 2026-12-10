/**
 * 帮助文档阅读页：铺满内容区（不留四周间距、不套卡片），顶上是吸顶的文档集页签与搜索入口，下面三栏——
 * 左侧当前文档集的目录（按分组），中间正文与上一篇 / 下一篇，右侧本篇大纲（随滚动高亮）。
 */
import { Link, useLocation, useQuery } from '@umijs/max';
import { Alert, Anchor, Button, Empty, Skeleton } from 'antd';
import type React from 'react';
import { useEffect, useMemo, useRef } from 'react';
import { loadHelpDoc } from '@/features/help/content';
import { HelpDoc } from '@/features/help/HelpDoc';
import {
  HELP_PATH,
  type HelpEntry,
  helpSectionOf,
} from '@/features/help/manifest';
import { type HelpHeading, prepareDoc } from '@/features/help/markdown';
import {
  HELP_READER_CLASS,
  HelpFullBleed,
  useHelpStyles,
} from '@/features/help/style';
import { useT } from '@/utils/i18n';
import { DOC_QUERY_OPTIONS, helpDocPath, SearchTrigger } from './Search';

/** 固定顶栏的高度：文档集页签吸在它下面 */
const HEADER_HEIGHT = 56;
/** 吸顶的目录、大纲与锚点定位的位置：让开固定顶栏与吸顶的页签栏（高 52），再留 16 */
const STICKY_TOP = HEADER_HEIGHT + 52 + 16;

/** 相邻的同组文档归到一个分组标题下 */
const groupDocs = (docs: HelpEntry[]) => {
  const groups: { key: string; docs: HelpEntry[] }[] = [];
  for (const doc of docs) {
    const last = groups[groups.length - 1];
    if (last?.key === doc.group) last.docs.push(doc);
    else groups.push({ key: doc.group, docs: [doc] });
  }
  return groups;
};

/** 大纲：二级标题一层，三级标题挂在它前面最近的二级标题下（一级标题就是文档标题，不列） */
const outlineItems = (headings: HelpHeading[]) => {
  type Item = { key: string; href: string; title: string; children?: Item[] };
  const items: Item[] = [];
  for (const h of headings) {
    const item = { key: h.id, href: `#${h.id}`, title: h.text };
    const parent = items[items.length - 1];
    if (h.level === 2 || (h.level === 3 && !parent)) items.push(item);
    else if (h.level === 3)
      parent.children = [...(parent.children ?? []), item];
  }
  return items;
};

export const HelpReader: React.FC<{
  docs: HelpEntry[];
  sections: string[];
  current?: HelpEntry;
  locale: string;
  onSearch: () => void;
}> = ({ docs, sections, current, locale, onSearch }) => {
  const t = useT();
  const { styles, cx } = useHelpStyles();
  const { hash } = useLocation();

  const activeSection = current ? helpSectionOf(current.slug) : sections[0];
  const groups = useMemo(
    () =>
      groupDocs(
        docs.filter((doc) => helpSectionOf(doc.slug) === activeSection),
      ),
    [docs, activeSection],
  );
  // 目录比屏幕高时自己滚动：打开某一篇后把它滚进目录的可见范围（只滚目录，不动页面）
  const navRef = useRef<HTMLDivElement>(null);
  const slug = current?.slug;
  useEffect(() => {
    const nav = navRef.current;
    const item = slug && nav?.querySelector<HTMLElement>('[aria-current]');
    if (!nav || !item) return;
    const box = nav.getBoundingClientRect();
    const at = item.getBoundingClientRect();
    if (at.top < box.top) nav.scrollTop -= box.top - at.top + 8;
    else if (at.bottom > box.bottom)
      nav.scrollTop += at.bottom - box.bottom + 8;
  }, [slug]);

  const index = current ? docs.indexOf(current) : -1;
  const prev = index > 0 ? docs[index - 1] : undefined;
  const next = index >= 0 ? docs[index + 1] : undefined;

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ['help-doc', locale, current?.slug],
    queryFn: () => loadHelpDoc(locale, current?.slug ?? ''),
    enabled: !!current,
    ...DOC_QUERY_OPTIONS,
  });
  const prepared = useMemo(
    () => (data ? prepareDoc(data.source) : undefined),
    [data],
  );
  const outline = useMemo(
    () => outlineItems(prepared?.headings ?? []),
    [prepared],
  );

  const body = () => {
    if (!current) {
      return (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={t('help.notFound')}
        >
          <Link to={HELP_PATH}>
            <Button>{t('help.backHome')}</Button>
          </Link>
        </Empty>
      );
    }
    if (isLoading) return <Skeleton active paragraph={{ rows: 10 }} />;
    if (isError || !prepared) {
      return (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={t('help.loadFailed')}
        >
          <Button onClick={() => void refetch()}>
            {t('common.action.retry')}
          </Button>
        </Empty>
      );
    }
    return (
      <>
        {data?.fallback && (
          <Alert
            type="info"
            showIcon
            title={t('help.fallback')}
            // antd 的样式会盖掉 Tailwind 的 margin 工具类
            style={{ marginBottom: 24 }}
          />
        )}
        <HelpDoc slug={current.slug} content={prepared.content} hash={hash} />
        <div className={styles.pager}>
          {prev && (
            <Link to={helpDocPath(prev.slug)} className={styles.pagerCard}>
              <span className={styles.pagerLabel}>{t('help.prev')}</span>
              <span className={styles.pagerTitle}>
                {t(`help.doc.${prev.slug}`)}
              </span>
            </Link>
          )}
          {next && (
            <Link
              to={helpDocPath(next.slug)}
              className={cx(styles.pagerCard, styles.pagerNext)}
            >
              <span className={styles.pagerLabel}>{t('help.next')}</span>
              <span className={styles.pagerTitle}>
                {t(`help.doc.${next.slug}`)}
              </span>
            </Link>
          )}
        </div>
        <div className={cx(styles.footer, styles.hint)}>
          {t('help.version', { version: __APP_VERSION__ })}
        </div>
      </>
    );
  };

  return (
    <div
      className={cx(styles.panel, HELP_READER_CLASS)}
      style={
        {
          '--help-header': `${HEADER_HEIGHT}px`,
          '--help-top': `${STICKY_TOP}px`,
        } as React.CSSProperties
      }
    >
      <HelpFullBleed />
      <div className={styles.topbar}>
        <div className={styles.tabs}>
          {sections.map((key) => {
            const first = docs.find((doc) => helpSectionOf(doc.slug) === key);
            return (
              first && (
                <Link
                  key={key}
                  to={helpDocPath(first.slug)}
                  className={cx(
                    styles.tab,
                    key === activeSection && styles.tabActive,
                  )}
                >
                  {t(`help.section.${key}`)}
                </Link>
              )
            );
          })}
        </div>
        <SearchTrigger onClick={onSearch} />
      </div>
      <div className="flex flex-1 flex-col md:flex-row">
        <nav
          aria-label={t('help.nav')}
          className={cx(styles.sidebar, 'w-full shrink-0 md:w-60')}
        >
          <div ref={navRef} className={styles.sticky}>
            {groups.map((group) => (
              <div key={group.key} className={styles.group}>
                <div className={styles.groupTitle}>
                  {t(`help.group.${group.key}`)}
                </div>
                {group.docs.map((doc) => (
                  <Link
                    key={doc.slug}
                    to={helpDocPath(doc.slug)}
                    aria-current={doc === current ? 'page' : undefined}
                    className={cx(
                      styles.navItem,
                      doc === current && styles.navItemActive,
                    )}
                  >
                    {t(`help.doc.${doc.slug}`)}
                  </Link>
                ))}
              </div>
            ))}
          </div>
        </nav>
        <div className={styles.card}>
          <main className={cx(styles.content, 'min-w-0 flex-1')}>
            <div className={styles.contentInner}>{body()}</div>
          </main>
          {outline.length > 0 && (
            <aside
              className={cx(styles.aside, 'hidden w-56 shrink-0 xl:block')}
            >
              <div className={styles.sticky}>
                <div className={styles.asideTitle}>{t('help.outline')}</div>
                <Anchor
                  affix={false}
                  targetOffset={STICKY_TOP}
                  items={outline}
                />
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
};
