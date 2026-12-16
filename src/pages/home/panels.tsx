/** 首页卡片的外壳与行：标题 + 「查看全部」+ 加载骨架 / 空态 / 列表。 */
import { Link } from '@umijs/max';
import { Card, Empty, Skeleton } from 'antd';
import type React from 'react';
import { useT } from '@/utils/i18n';
import { useStyles } from './style';

export const Panel: React.FC<{
  title: string;
  /** 「查看全部」跳到的页面 */
  more?: string;
  loading?: boolean;
  /** 没有数据时的说明；有 children 时不显示 */
  empty?: string;
  /** 列表上方固定显示的内容（如值班的本周条），加载中与空态时也在 */
  header?: React.ReactNode;
  children?: React.ReactNode;
}> = ({ title, more, loading, empty, header, children }) => {
  const t = useT();
  const { styles } = useStyles();
  return (
    <Card
      className={styles.panel}
      title={title}
      extra={more && <Link to={more}>{t('pages.home.more')}</Link>}
    >
      {header}
      {loading ? (
        <Skeleton active title={false} paragraph={{ rows: 3 }} />
      ) : (
        // 调用方没有数据时传进来的是 false（「有数据 && 列表」的写法），所以按真假判断而不是只判空值
        children || (
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={empty} />
        )
      )}
    </Card>
  );
};

/** 一行：左边标题（可点）+ 补充说明，右边状态 / 时间 */
export const Row: React.FC<{
  title: string;
  to?: string;
  meta?: React.ReactNode;
  side?: React.ReactNode;
  /** 标题前的标记（级别标签等） */
  prefix?: React.ReactNode;
}> = ({ title, to, meta, side, prefix }) => {
  const { styles } = useStyles();
  return (
    <div className={styles.row}>
      {prefix}
      <div className={styles.rowMain}>
        {to ? (
          <Link className={styles.rowTitle} to={to} title={title}>
            {title}
          </Link>
        ) : (
          <span className={styles.rowTitle} title={title}>
            {title}
          </span>
        )}
        {meta && <div className={styles.rowMeta}>{meta}</div>}
      </div>
      {side && <div className={styles.rowSide}>{side}</div>}
    </div>
  );
};
