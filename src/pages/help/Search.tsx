/**
 * 帮助文档的搜索：一个长得像输入框的入口按钮，加一个搜索弹窗（Ctrl / ⌘ K 也能打开）。
 * 搜的是当前语言下看得到的全部文档；正文在弹窗第一次打开时才加载。
 */
import { SearchOutlined } from '@ant-design/icons';
import { history, Link, useQuery } from '@umijs/max';
import { Input, Modal } from 'antd';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { loadHelpDoc } from '@/features/help/content';
import { HELP_PATH, type HelpEntry } from '@/features/help/manifest';
import { prepareDoc, searchHelpDocs } from '@/features/help/markdown';
import { useHelpStyles } from '@/features/help/style';
import { useT } from '@/utils/i18n';

/** 正文是打在包里的静态分块：加载过就不用再取；离线时照常尝试（分块可能已在浏览器缓存里） */
export const DOC_QUERY_OPTIONS = {
  networkMode: 'always',
  retry: false,
  refetchOnWindowFocus: false,
  refetchOnReconnect: false,
  staleTime: Number.POSITIVE_INFINITY,
} as const;

export const helpDocPath = (slug: string, id = '') =>
  `${HELP_PATH}/${slug}${id ? `#${id}` : ''}`;

const isMac =
  typeof navigator !== 'undefined' && /mac/i.test(navigator.platform);

export const SearchTrigger: React.FC<{
  large?: boolean;
  onClick: () => void;
}> = ({ large, onClick }) => {
  const { styles, cx } = useHelpStyles();
  const t = useT();
  return (
    <button
      type="button"
      className={cx(styles.searchTrigger, large && styles.searchTriggerLarge)}
      onClick={onClick}
    >
      <SearchOutlined />
      <span className={styles.searchTriggerText}>
        {t('help.search.placeholder')}
      </span>
      <kbd className={styles.kbd}>{isMac ? '⌘ K' : 'Ctrl K'}</kbd>
    </button>
  );
};

/** 把片段里命中的关键词标出来 */
const Marked: React.FC<{ text: string; keyword: string }> = ({
  text,
  keyword,
}) => {
  const at = text.toLowerCase().indexOf(keyword.toLowerCase());
  if (at < 0 || !keyword) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <mark>{text.slice(at, at + keyword.length)}</mark>
      {text.slice(at + keyword.length)}
    </>
  );
};

const SearchBody: React.FC<{
  docs: HelpEntry[];
  locale: string;
  onClose: () => void;
}> = ({ docs, locale, onClose }) => {
  const t = useT();
  const { styles, cx } = useHelpStyles();
  const [keyword, setKeyword] = useState('');
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const { data } = useQuery({
    queryKey: ['help-search', locale, docs.map((doc) => doc.slug)],
    queryFn: () =>
      Promise.all(
        docs.map(async ({ slug }) => ({
          slug,
          content: prepareDoc((await loadHelpDoc(locale, slug)).source).content,
        })),
      ),
    ...DOC_QUERY_OPTIONS,
  });
  const needle = keyword.trim();
  const hits = useMemo(
    () => searchHelpDocs(data ?? [], needle),
    [data, needle],
  );

  const open = (index: number) => {
    const hit = hits[index];
    if (!hit) return;
    onClose();
    history.push(helpDocPath(hit.slug, hit.id));
  };
  const move = (step: number) => {
    if (hits.length === 0) return;
    const next = (active + step + hits.length) % hits.length;
    setActive(next);
    listRef.current?.children[next]?.scrollIntoView({ block: 'nearest' });
  };

  const body = () => {
    if (!needle) {
      return <div className={styles.searchEmpty}>{t('help.search.hint')}</div>;
    }
    if (!data) {
      return (
        <div className={styles.searchEmpty}>{t('help.search.loading')}</div>
      );
    }
    if (hits.length === 0) {
      return <div className={styles.searchEmpty}>{t('help.search.empty')}</div>;
    }
    return (
      <div ref={listRef} className={styles.hitList}>
        {hits.map((hit, index) => (
          <Link
            key={`${hit.slug}#${hit.id}`}
            to={helpDocPath(hit.slug, hit.id)}
            className={cx(styles.hit, index === active && styles.hitActive)}
            onMouseEnter={() => setActive(index)}
            onClick={onClose}
          >
            <div className={styles.hitTitle}>
              {t(`help.doc.${hit.slug}`)}
              {hit.id ? ` › ${hit.heading}` : ''}
            </div>
            <div className={styles.hitSnippet}>
              <Marked text={hit.snippet} keyword={needle} />
            </div>
          </Link>
        ))}
      </div>
    );
  };

  return (
    <>
      <div className={styles.searchInput}>
        <Input
          autoFocus
          allowClear
          size="large"
          variant="borderless"
          prefix={<SearchOutlined />}
          placeholder={t('help.search.placeholder')}
          value={keyword}
          onChange={(event) => {
            setKeyword(event.target.value);
            setActive(0);
          }}
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown') {
              event.preventDefault();
              move(1);
            } else if (event.key === 'ArrowUp') {
              event.preventDefault();
              move(-1);
            } else if (event.key === 'Enter') {
              open(active);
            }
          }}
        />
      </div>
      {body()}
      <div className={styles.searchFoot}>
        <span>
          <kbd className={styles.kbd}>↑</kbd>{' '}
          <kbd className={styles.kbd}>↓</kbd> {t('help.search.key.select')}
        </span>
        <span>
          <kbd className={styles.kbd}>Enter</kbd> {t('help.search.key.open')}
        </span>
        <span>
          <kbd className={styles.kbd}>Esc</kbd> {t('help.search.key.close')}
        </span>
      </div>
    </>
  );
};

export const HelpSearch: React.FC<{
  docs: HelpEntry[];
  locale: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}> = ({ docs, locale, open, onOpenChange }) => {
  const { styles } = useHelpStyles();
  const t = useT();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onOpenChange(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onOpenChange]);

  return (
    <Modal
      open={open}
      onCancel={() => onOpenChange(false)}
      footer={null}
      closable={false}
      destroyOnHidden
      width={640}
      className={styles.searchModal}
      aria-label={t('help.search.placeholder')}
    >
      <SearchBody
        docs={docs}
        locale={locale}
        onClose={() => onOpenChange(false)}
      />
    </Modal>
  );
};
