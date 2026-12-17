/**
 * 顶栏的全局搜索（Ctrl/⌘ K）：按当前语言的菜单文案搜页面，中文标题另建全拼与首字母索引，
 * 结果按匹配度排序、按顶部分组标注。索引完全来自路由表、语言包和已有权限计算，不请求后端；
 * 拼音库用动态 import，只在第一次打开搜索时加载，主包不背这个体积。
 */
import { SearchOutlined } from '@ant-design/icons';
import { history, useAccess, useAppData } from '@umijs/max';
import { Button, Input, Modal, Tooltip } from 'antd';
import { createStyles } from 'antd-style';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import useHeaderActionStyles from '@/components/RightContent/style';
import { useT } from '@/utils/i18n';
import { MENU_GROUPS } from './menuGroups';

/** useAppData().routes 里每条路由用到的字段（umi 生成，字段与 config/routes.ts 一致） */
interface FlatRoute {
  path?: string;
  name?: string;
  access?: string;
  hideInMenu?: boolean;
  parentId?: string;
}

/** 搜索索引项：一个可进入的菜单页面 */
interface Item {
  path: string;
  title: string;
  /** 上级菜单的标题（模块 / 子菜单），用于结果里的路径提示 */
  crumb: string[];
  /** 顶部分组 key（menu.group.<key>），根级页面没有 */
  groupKey?: string;
}

const LAYOUT_ROOT = 'ant-design-pro-layout';
const RESULT_LIMIT = 12;
/** 空查询时的建议条数：一屏放下，不在半行处截断 */
const SUGGESTION_LIMIT = 8;

/** 标题 → 全拼 / 首字母，打开过一次搜索后才有值（pinyin-pro 动态加载） */
const pinyinCache = new Map<string, { full: string; abbr: string }>();
let pinyinLoading: Promise<void> | null = null;

const loadPinyin = (titles: string[]): Promise<void> => {
  pinyinLoading ??= import('pinyin-pro').then(({ pinyin }) => {
    for (const title of titles) {
      const full = pinyin(title, { toneType: 'none', type: 'string' })
        .replace(/\s+/g, '')
        .toLowerCase();
      const abbr = pinyin(title, {
        pattern: 'first',
        toneType: 'none',
        type: 'string',
      })
        .replace(/\s+/g, '')
        .toLowerCase();
      pinyinCache.set(title, { full, abbr });
    }
  });
  return pinyinLoading;
};

const useStyles = createStyles(({ token, css }) => ({
  input: css`
    padding: 12px 16px;
    font-size: ${token.fontSizeLG}px;
  `,
  list: css`
    max-height: 360px;
    overflow-y: auto;
    border-top: 1px solid ${token.colorSplit};
  `,
  item: css`
    display: flex;
    gap: 8px;
    align-items: center;
    padding: 8px 16px;
    cursor: pointer;
  `,
  itemActive: css`
    background: ${token.colorFillSecondary};
  `,
  itemTitle: css`
    flex: none;
    color: ${token.colorText};
  `,
  itemCrumb: css`
    overflow: hidden;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
    white-space: nowrap;
    text-overflow: ellipsis;
  `,
  itemGroup: css`
    margin-inline-start: auto;
    flex: none;
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
  empty: css`
    padding: 24px 16px;
    color: ${token.colorTextTertiary};
    text-align: center;
  `,
  hint: css`
    padding: 8px 16px;
    border-top: 1px solid ${token.colorSplit};
    color: ${token.colorTextTertiary};
    font-size: ${token.fontSizeSM}px;
  `,
}));

export const GlobalSearch: React.FC = () => {
  const t = useT();
  const { styles, cx } = useStyles();
  const { styles: headerStyles } = useHeaderActionStyles();
  const access = useAccess() as Record<string, unknown>;
  const { routes } = useAppData() as { routes?: Record<string, FlatRoute> };
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);

  /** 菜单索引：可见（含上级可见）、有权限、在布局内的路由，顺序同路由表 */
  const items = useMemo<Item[]>(() => {
    const entries = Object.entries(routes ?? {});
    const byId = new Map(entries);
    const groupOf = new Map<string, string>();
    for (const group of MENU_GROUPS) {
      for (const module of group.modules) groupOf.set(module, group.key);
    }
    const result: Item[] = [];
    for (const [id, route] of entries) {
      if (!route.name || route.hideInMenu || !route.path) continue;
      // 沿 parentId 往上收名字链：只有落在布局根下的才是业务页面（/user、/public 这些独立根排除），
      // 挂在隐藏分支下的（个人设置、各详情页、页签子页）不进索引，与侧栏菜单一致
      const chain: { name: string; access?: string }[] = [];
      let ok = true;
      let curId: string | undefined = id;
      while (curId) {
        if (curId === LAYOUT_ROOT) break;
        const cur = byId.get(curId);
        if (!cur) {
          ok = false;
          break;
        }
        if (curId !== id && cur.hideInMenu) ok = false;
        if (cur.name) chain.unshift({ name: cur.name, access: cur.access });
        curId = cur.parentId;
      }
      if (!ok || curId !== LAYOUT_ROOT || chain.length === 0) continue;
      if (chain.some((it) => it.access && !access[it.access])) continue;
      const names = chain.map((it) => it.name);
      result.push({
        path: route.path,
        title: t(`menu.${names.join('.')}`),
        crumb: chain
          .slice(0, -1)
          .map((_, i) => t(`menu.${names.slice(0, i + 1).join('.')}`)),
        groupKey: groupOf.get(route.path.split('/')[1] ?? ''),
      });
    }
    return result;
  }, [routes, access, t]);

  // 第一次打开时再加载拼音索引；加载完成前退化为标题/路径匹配
  useEffect(() => {
    if (open) void loadPinyin(items.map((it) => it.title));
  }, [open, items]);

  // Ctrl/⌘ K 全局开关
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const close = () => {
    setOpen(false);
    setQuery('');
    setActive(0);
  };

  const results = useMemo<Item[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, SUGGESTION_LIMIT);
    const scored: { item: Item; score: number }[] = [];
    for (const item of items) {
      const title = item.title.toLowerCase();
      const path = item.path.toLowerCase();
      let score = 0;
      if (title.startsWith(q)) score = 6;
      else if (title.includes(q)) score = 5;
      else if (path.includes(q)) score = 4;
      else {
        const py = pinyinCache.get(item.title);
        if (py) {
          if (py.full.startsWith(q) || py.abbr.startsWith(q)) score = 3;
          else if (py.full.includes(q) || py.abbr.includes(q)) score = 2;
        }
      }
      if (score === 0 && item.crumb.some((c) => c.toLowerCase().includes(q)))
        score = 1;
      if (score > 0) scored.push({ item, score });
    }
    return scored
      .sort((a, b) => b.score - a.score)
      .slice(0, RESULT_LIMIT)
      .map((s) => s.item);
  }, [query, items]);

  useEffect(() => setActive(0), [query]);

  // 键盘上下移动时保持选中项可见
  useEffect(() => {
    listRef.current
      ?.querySelector('[aria-selected="true"]')
      ?.scrollIntoView({ block: 'nearest' });
  }, [active, results]);

  const go = (item: Item) => {
    close();
    history.push(item.path);
  };

  const label = t('app.search.trigger');
  return (
    <>
      <Tooltip title={label}>
        <Button
          type="text"
          className={headerStyles.action}
          aria-label={label}
          onClick={() => setOpen(true)}
        >
          <SearchOutlined />
        </Button>
      </Tooltip>
      <Modal
        open={open}
        title={null}
        closable={false}
        footer={null}
        width={560}
        destroyOnHidden
        styles={{ body: { padding: 0 } }}
        onCancel={close}
      >
        <Input
          autoFocus
          variant="borderless"
          className={styles.input}
          allowClear
          prefix={<SearchOutlined />}
          placeholder={t('app.search.placeholder')}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
              e.preventDefault();
              setActive((i) => {
                const next = i + (e.key === 'ArrowDown' ? 1 : -1);
                return (next + results.length) % results.length;
              });
            } else if (e.key === 'Enter' && results[active]) {
              go(results[active]);
            }
          }}
        />
        <div ref={listRef} className={styles.list} role="listbox">
          {results.map((item, i) => (
            <div
              key={item.path}
              role="option"
              aria-selected={i === active}
              tabIndex={-1}
              className={cx(styles.item, i === active && styles.itemActive)}
              onMouseEnter={() => setActive(i)}
              onClick={() => go(item)}
            >
              <span className={styles.itemTitle}>{item.title}</span>
              {item.crumb.length > 0 && (
                <span className={styles.itemCrumb}>
                  {item.crumb.join(' / ')}
                </span>
              )}
              <span className={styles.itemGroup}>
                {item.groupKey ? t(`menu.group.${item.groupKey}`) : ''}
              </span>
            </div>
          ))}
          {results.length === 0 && (
            <div className={styles.empty}>{t('app.search.empty')}</div>
          )}
        </div>
        <div className={styles.hint}>{t('app.search.hint')}</div>
      </Modal>
    </>
  );
};

export default GlobalSearch;
