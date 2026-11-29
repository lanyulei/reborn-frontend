/**
 * 字段列表：详情抽屉里的非表格字段展示——横排「标题: 值」（标题左、带冒号，值右对齐排布），
 * 两列网格、可跨列。替代 bordered Descriptions 的表格观感；与 SectionTitle 的分组约定配套
 * （组间 24px）。value 为空时的兜底由调用方负责（多数场景已自带 t('common.empty')）。
 */
import { createStyles } from 'antd-style';
import type React from 'react';

const useStyles = createStyles(({ token, css }) => ({
  list: css`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px 24px;
  `,
  listSingle: css`
    grid-template-columns: minmax(0, 1fr);
  `,
  item: css`
    display: flex;
    gap: 8px;
    min-width: 0;
    line-height: 22px;
  `,
  itemFull: css`
    grid-column: 1 / -1;
  `,
  label: css`
    flex: none;
    color: ${token.colorTextTertiary};
    white-space: nowrap;
    &::after {
      content: ':';
    }
  `,
  value: css`
    flex: 1;
    min-width: 0;
    color: ${token.colorText};
    word-break: break-word;
  `,
}));

export interface FieldItem {
  label: React.ReactNode;
  value: React.ReactNode;
  /** 跨满整行（长内容：指纹、原因说明、标签集等） */
  full?: boolean;
}

export const FieldList: React.FC<{
  items: readonly FieldItem[];
  /** 单列布局（逐条 key: value 的场景，如附加信息） */
  column?: 1 | 2;
}> = ({ items, column = 2 }) => {
  const { styles, cx } = useStyles();
  if (items.length === 0) return null;
  return (
    <div className={cx(styles.list, column === 1 && styles.listSingle)}>
      {items.map((item, index) => (
        <div
          // label 即字段的稳定标识（同一列表内不重复）
          // biome-ignore lint/suspicious/noArrayIndexKey: label 可能含动态插值，退化为位置标识
          key={index}
          className={cx(styles.item, item.full && styles.itemFull)}
        >
          <span className={styles.label}>{item.label}</span>
          <span className={styles.value}>{item.value}</span>
        </div>
      ))}
    </div>
  );
};

export default FieldList;
