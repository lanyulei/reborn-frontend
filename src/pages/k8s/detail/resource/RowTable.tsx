/** 一组已取好的资源行：名称（可进详情）、状态、命名空间、创建时间，支持按名称搜索。 */
import { SearchOutlined } from '@ant-design/icons';
import type { ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { history } from '@umijs/max';
import { Alert, Button, Input } from 'antd';
import { useMemo, useState } from 'react';
import { formatTime, StateBadge } from '@/features/k8s/cells';
import { detailPath } from '@/features/k8s/meta';
import type { GVR, ListRow, StateCell } from '@/services/k8s/typings';
import { useT } from '@/utils/i18n';

type RowTableProps = {
  clusterId: string;
  gvr: GVR;
  rows: ListRow[];
  loading?: boolean;
  onReload?: () => void;
  /** 状态列之后追加的列（取自行的 cells） */
  cells?: { key: string; title: string }[];
  /** 表格上方的提示 */
  notice?: string;
  /** 取数失败的提示（带重试）：与「没有数据」区分开 */
  error?: string;
};

const RowTable = ({
  clusterId,
  gvr,
  rows,
  loading,
  onReload,
  cells = [],
  notice,
  error,
}: RowTableProps) => {
  const t = useT();
  const [keyword, setKeyword] = useState('');
  const filtered = useMemo(() => {
    const text = keyword.trim().toLowerCase();
    return text
      ? rows.filter((row) => row.name.toLowerCase().includes(text))
      : rows;
  }, [keyword, rows]);

  const columns: ProColumns<ListRow>[] = [
    {
      title: t('pages.k8s.column.name'),
      dataIndex: 'name',
      ellipsis: true,
      render: (_, row) => (
        <a
          onClick={() =>
            history.push(detailPath(clusterId, gvr, row.name, row.namespace))
          }
        >
          {row.name}
        </a>
      ),
    },
    {
      title: t('common.column.status'),
      key: 'status',
      width: 160,
      render: (_, row) => {
        const cell = row.cells?.status as StateCell | undefined;
        return cell ? (
          <StateBadge
            state={cell.state}
            text={cell.text}
            reason={cell.reason}
          />
        ) : (
          t('common.empty')
        );
      },
    },
    ...cells.map((cell) => ({
      title: cell.title,
      key: cell.key,
      width: 160,
      render: (_: unknown, row: ListRow) => {
        const value = row.cells?.[cell.key];
        return value === undefined || value === null || value === ''
          ? t('common.empty')
          : String(value);
      },
    })),
    {
      title: t('pages.k8s.column.namespace'),
      dataIndex: 'namespace',
      width: 200,
      ellipsis: true,
      renderText: (_, row) => row.namespace || t('common.empty'),
    },
    {
      title: t('common.column.createTime'),
      dataIndex: 'createTime',
      width: 180,
      renderText: (_, row) => formatTime(row.createTime) || t('common.empty'),
    },
  ];

  return (
    <>
      {error && (
        <Alert
          type="error"
          showIcon
          style={{ marginBottom: 12 }}
          title={error}
          action={
            onReload && (
              <Button size="small" onClick={onReload}>
                {t('pages.k8s.table.retry')}
              </Button>
            )
          }
        />
      )}
      {notice && (
        <Alert
          type="info"
          showIcon
          style={{ marginBottom: 12 }}
          title={notice}
        />
      )}
      <ProTable<ListRow>
        cardBordered={false}
        ghost
        rowKey="uid"
        search={false}
        loading={loading}
        columns={columns}
        columnEmptyText={t('common.empty')}
        dataSource={filtered}
        pagination={{ defaultPageSize: 10, showSizeChanger: true }}
        headerTitle={
          <Input
            allowClear
            onChange={(event) => setKeyword(event.target.value)}
            placeholder={t('pages.k8s.table.keyword')}
            style={{ width: 260 }}
            suffix={<SearchOutlined />}
            value={keyword}
          />
        }
        options={{ reload: onReload ?? false, density: true, setting: true }}
      />
    </>
  );
};

export default RowTable;
