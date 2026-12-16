/**
 * 左侧模型选择（吸顶；搜索 / 分组 / 收藏置顶）。
 * 从 index.tsx 原样搬出（纯代码移动，行为不变）；搜索关键字是本组件自己的状态。
 */
import { SearchOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Empty, Input, Menu, Spin } from 'antd';
import type React from 'react';
import { useMemo, useState } from 'react';
import { IconGlyph } from '@/components/IconPicker';
import { useCmdbStyles } from '@/features/cmdb/styles';
import type { CmdbModel } from '@/services/cmdb/typings';
import { useT } from '@/utils/i18n';
import type { CatalogGroup } from '../components/useCatalog';

export const ModelSidebar: React.FC<{
  loading: boolean;
  models: CmdbModel[];
  groups: CatalogGroup[];
  favorites: string[] | null;
  activeCode?: string;
  onSelect: (code: string) => void;
}> = ({ loading, models, groups, favorites, activeCode, onSelect }) => {
  const t = useT();
  const { styles } = useCmdbStyles();
  const [modelKeyword, setModelKeyword] = useState('');
  const kw = modelKeyword.trim().toLowerCase();
  const visibleModels = useMemo(
    () =>
      models.filter(
        (m) =>
          !kw ||
          m.name.toLowerCase().includes(kw) ||
          m.code.toLowerCase().includes(kw),
      ),
    [models, kw],
  );

  const menuItems = useMemo<MenuProps['items']>(() => {
    const menuItem = (m: (typeof visibleModels)[number]) => ({
      key: m.code,
      label: (
        <span className={styles.modelMenuItem}>
          <IconGlyph icon={m.icon} size={16} />
          <span className={styles.modelMenuName}>{m.name}</span>
          <span className={styles.modelMenuCount}>
            {m.ciCount ? Number(m.ciCount) : 0}
          </span>
        </span>
      ),
    });
    const items: MenuProps['items'] = [];
    if (favorites) {
      const favs = visibleModels.filter((m) => favorites.includes(m.code));
      if (favs.length > 0) {
        items.push({
          key: 'favorites',
          type: 'group' as const,
          label: t('pages.cmdb.overview.favorites'),
          children: favs.map(menuItem),
        });
      }
    }
    for (const g of groups) {
      const list = visibleModels.filter((m) => m.category === g.code);
      if (list.length === 0) continue;
      items.push({
        key: `group-${g.code}`,
        type: 'group' as const,
        label: g.name,
        children: list.map(menuItem),
      });
    }
    return items;
  }, [favorites, groups, visibleModels, t, styles]);

  return (
    <aside className={styles.splitSide}>
      <div className={styles.splitSideTitle}>
        {t('pages.cmdb.ci.models.title')}
      </div>
      <div style={{ padding: '8px 16px 0' }}>
        <Input
          allowClear
          prefix={<SearchOutlined />}
          placeholder={t('pages.cmdb.ci.models.search')}
          value={modelKeyword}
          onChange={(e) => setModelKeyword(e.target.value)}
        />
      </div>
      {loading && models.length === 0 ? (
        <div style={{ padding: 24, textAlign: 'center' }}>
          <Spin />
        </div>
      ) : visibleModels.length === 0 ? (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={t('pages.cmdb.ci.models.empty')}
          style={{ padding: 24 }}
        />
      ) : (
        <Menu
          mode="inline"
          inlineIndent={12}
          className={styles.modelMenu}
          selectedKeys={activeCode ? [activeCode] : []}
          items={menuItems}
          onClick={({ key }) => onSelect(key)}
          style={{
            borderInlineEnd: 0,
            marginTop: 4,
            marginBottom: 6,
            background: 'transparent',
          }}
        />
      )}
    </aside>
  );
};
