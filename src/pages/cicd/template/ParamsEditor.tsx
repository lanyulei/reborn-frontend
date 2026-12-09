/**
 * 模板参数表编辑器：受控的参数行列表（code / 名称 / 类型 / 必填 / 缺省值 / 选项 / 说明），只读时以表格展示。
 * YAML 里以 ${param.<code>} 引用。
 */
import { DeleteOutlined, PlusOutlined } from '@ant-design/icons';
import { Button, Input, Select, Switch, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type React from 'react';
import { useCicdStyles } from '@/features/cicd/styles';
import type { CicdTemplateParam } from '@/services/cicd/typings';
import { inputPlaceholder, selectPlaceholder, useT } from '@/utils/i18n';

const TYPES: CicdTemplateParam['type'][] = [
  'string',
  'text',
  'int',
  'bool',
  'enum',
];
const MAX_PARAMS = 50;

/** 编辑中的一行：带稳定的行键（code 可编辑，不能当 key） */
export interface ParamRow extends CicdTemplateParam {
  rowKey: string;
}

let seq = 0;
const nextKey = (): string => {
  seq += 1;
  return `p${seq}`;
};
export const toRows = (params?: CicdTemplateParam[]): ParamRow[] =>
  (params ?? []).map((p) => ({ ...p, rowKey: nextKey() }));

export const fromRows = (rows: ParamRow[]): CicdTemplateParam[] =>
  rows.map(({ rowKey: _ignored, ...p }) => ({
    ...p,
    code: p.code.trim(),
    name: p.name.trim(),
    default: p.default || undefined,
    options: p.type === 'enum' ? p.options?.filter(Boolean) : undefined,
    description: p.description?.trim() || undefined,
  }));

export const ParamsEditor: React.FC<{
  value: ParamRow[];
  onChange: (rows: ParamRow[]) => void;
  readOnly?: boolean;
}> = ({ value, onChange, readOnly }) => {
  const t = useT();
  const { styles } = useCicdStyles();
  const update = (key: string, patch: Partial<CicdTemplateParam>) =>
    onChange(value.map((r) => (r.rowKey === key ? { ...r, ...patch } : r)));

  const columns: ColumnsType<ParamRow> = [
    {
      title: t('pages.cicd.tplver.param.code'),
      dataIndex: 'code',
      width: 180,
      render: (_, r) =>
        readOnly ? (
          <span className={styles.code}>{r.code}</span>
        ) : (
          <Input
            value={r.code}
            placeholder="image_tag"
            maxLength={32}
            onChange={(e) => update(r.rowKey, { code: e.target.value })}
          />
        ),
    },
    {
      title: t('pages.cicd.common.name'),
      dataIndex: 'name',
      width: 180,
      render: (_, r) =>
        readOnly ? (
          r.name
        ) : (
          <Input
            placeholder={inputPlaceholder()}
            value={r.name}
            maxLength={64}
            onChange={(e) => update(r.rowKey, { name: e.target.value })}
          />
        ),
    },
    {
      title: t('pages.cicd.tplver.param.type'),
      dataIndex: 'type',
      width: 120,
      render: (_, r) =>
        readOnly ? (
          <Tag>{r.type}</Tag>
        ) : (
          <Select
            placeholder={selectPlaceholder()}
            value={r.type}
            style={{ width: '100%' }}
            options={TYPES.map((type) => ({ value: type, label: type }))}
            onChange={(type) => update(r.rowKey, { type })}
          />
        ),
    },
    {
      title: t('pages.cicd.tplver.param.required'),
      dataIndex: 'required',
      width: 80,
      render: (_, r) =>
        readOnly ? (
          t(r.required ? 'pages.cicd.common.yes' : 'pages.cicd.common.no')
        ) : (
          <Switch
            size="small"
            checked={r.required === true}
            onChange={(required) => update(r.rowKey, { required })}
          />
        ),
    },
    {
      title: t('pages.cicd.tplver.param.default'),
      dataIndex: 'default',
      width: 180,
      render: (_, r) =>
        readOnly ? (
          <span className={styles.code}>{r.default ?? t('common.empty')}</span>
        ) : (
          <Input
            placeholder={inputPlaceholder()}
            value={r.default ?? ''}
            maxLength={255}
            onChange={(e) => update(r.rowKey, { default: e.target.value })}
          />
        ),
    },
    {
      title: t('pages.cicd.tplver.param.options'),
      dataIndex: 'options',
      width: 220,
      render: (_, r) =>
        r.type !== 'enum' ? (
          <span className={styles.hint}>{t('common.empty')}</span>
        ) : readOnly ? (
          (r.options ?? []).join(', ')
        ) : (
          <Select
            placeholder={selectPlaceholder()}
            mode="tags"
            style={{ width: '100%' }}
            value={r.options ?? []}
            tokenSeparators={[',']}
            open={false}
            onChange={(options) => update(r.rowKey, { options })}
          />
        ),
    },
    {
      title: t('pages.cicd.common.description'),
      dataIndex: 'description',
      render: (_, r) =>
        readOnly ? (
          r.description || t('common.empty')
        ) : (
          <Input
            placeholder={inputPlaceholder()}
            value={r.description ?? ''}
            maxLength={255}
            onChange={(e) => update(r.rowKey, { description: e.target.value })}
          />
        ),
    },
  ];
  if (!readOnly)
    columns.push({
      title: t('common.column.action'),
      width: 60,
      render: (_, r) => (
        <Button
          type="text"
          size="small"
          danger
          icon={<DeleteOutlined />}
          onClick={() =>
            onChange(value.filter((row) => row.rowKey !== r.rowKey))
          }
        />
      ),
    });

  return (
    <>
      <Table<ParamRow>
        size="small"
        rowKey="rowKey"
        pagination={false}
        columns={columns}
        dataSource={value}
        locale={{ emptyText: t('pages.cicd.tplver.param.empty') }}
      />
      {!readOnly && (
        <Button
          type="dashed"
          icon={<PlusOutlined />}
          block
          style={{ marginTop: 12 }}
          disabled={value.length >= MAX_PARAMS}
          onClick={() =>
            onChange([
              ...value,
              { rowKey: nextKey(), code: '', name: '', type: 'string' },
            ])
          }
        >
          {t('pages.cicd.tplver.param.add')}
        </Button>
      )}
    </>
  );
};
