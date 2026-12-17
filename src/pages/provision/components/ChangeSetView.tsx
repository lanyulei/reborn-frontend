/**
 * 变更集：这次会新增、修改、替换、销毁哪些资源。销毁与替换排在最前面；展开一行看属性的前后对比。
 * 属性里的敏感值后端已打码；「执行后才知道」的值在计划阶段还没有。
 */
import { Empty, Segmented, Table, Tag } from 'antd';
import type React from 'react';
import { useMemo, useState } from 'react';
import type {
  ProvisionChangeAction,
  ProvisionChangeSet,
  ProvisionResourceChange,
} from '@/services/provision/typings';
import { useT } from '@/utils/i18n';
import { ACTION_META, ACTIONS } from './meta';
import { useProvisionStyles } from './styles';
import { ActionTag, Code } from './tags';

type Attrs = Record<string, unknown>;

const parseAttrs = (text?: string): Attrs => {
  if (!text) return {};
  try {
    const value: unknown = JSON.parse(text);
    return value && typeof value === 'object' && !Array.isArray(value)
      ? (value as Attrs)
      : {};
  } catch {
    return {};
  }
};

const show = (value: unknown): string =>
  typeof value === 'string' ? value : JSON.stringify(value, null, 2);

interface AttrRow {
  key: string;
  before?: unknown;
  after?: unknown;
  hasBefore: boolean;
  hasAfter: boolean;
  /** 执行后才知道 */
  unknown: boolean;
  /** 这个属性的变化引起了替换 */
  forcesReplace: boolean;
}

/** 只列有变化的顶层属性 */
const diffAttrs = (change: ProvisionResourceChange): AttrRow[] => {
  const before = parseAttrs(change.before);
  const after = parseAttrs(change.after);
  const unknown = new Set((change.unknown ?? []).map((p) => p.split('.')[0]));
  const replace = new Set(
    (change.replacePaths ?? []).map((p) => p.split('.')[0]),
  );
  const keys = [
    ...new Set([...Object.keys(before), ...Object.keys(after), ...unknown]),
  ].sort();
  return keys
    .map((key) => ({
      key,
      before: before[key],
      after: after[key],
      hasBefore: key in before && before[key] !== null,
      hasAfter: key in after && after[key] !== null,
      unknown: unknown.has(key),
      forcesReplace: replace.has(key),
    }))
    .filter(
      (row) =>
        row.unknown ||
        ((row.hasBefore || row.hasAfter) &&
          JSON.stringify(row.before) !== JSON.stringify(row.after)),
    );
};

const AttrTable: React.FC<{ change: ProvisionResourceChange }> = ({
  change,
}) => {
  const t = useT();
  const { styles, cx } = useProvisionStyles();
  const rows = useMemo(() => diffAttrs(change), [change]);
  if (change.action === 'move') {
    return (
      <span className={styles.hint}>
        {t('pages.provision.changeset.moveOnly')}
      </span>
    );
  }
  if (rows.length === 0) {
    return (
      <span className={styles.hint}>
        {t('pages.provision.changeset.noAttrs')}
      </span>
    );
  }
  return (
    <Table<AttrRow>
      size="small"
      rowKey="key"
      pagination={false}
      dataSource={rows}
      columns={[
        {
          title: t('pages.provision.changeset.attr'),
          dataIndex: 'key',
          width: 220,
          render: (_, row) => (
            <>
              <Code>{row.key}</Code>
              {row.forcesReplace && (
                <Tag color="warning" style={{ marginInlineStart: 8 }}>
                  {t('pages.provision.changeset.forcesReplace')}
                </Tag>
              )}
            </>
          ),
        },
        {
          title: t('pages.provision.changeset.before'),
          render: (_, row) =>
            row.hasBefore ? (
              <div className={cx(styles.attrValue, styles.removed)}>
                {show(row.before)}
              </div>
            ) : (
              t('common.empty')
            ),
        },
        {
          title: t('pages.provision.changeset.after'),
          render: (_, row) =>
            row.unknown ? (
              <span className={styles.hint}>
                {t('pages.provision.changeset.unknown')}
              </span>
            ) : row.hasAfter ? (
              <div className={styles.attrValue}>{show(row.after)}</div>
            ) : (
              t('common.empty')
            ),
        },
      ]}
    />
  );
};

const ORDER = Object.fromEntries(ACTIONS.map((action, i) => [action, i]));

export const ChangeSetView: React.FC<{
  changeset?: ProvisionChangeSet;
  /** 没有任何变化时的说明 */
  emptyText?: string;
}> = ({ changeset, emptyText }) => {
  const t = useT();
  const [filter, setFilter] = useState<ProvisionChangeAction | 'all'>('all');
  const resources = useMemo(
    () =>
      [...(changeset?.resources ?? [])].sort(
        (a, b) =>
          (ORDER[a.action] ?? 9) - (ORDER[b.action] ?? 9) ||
          a.address.localeCompare(b.address),
      ),
    [changeset],
  );
  const outputs = changeset?.outputs ?? [];

  if (resources.length === 0 && outputs.length === 0) {
    return (
      <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        description={emptyText ?? t('pages.provision.changeset.empty')}
      />
    );
  }

  const present = ACTIONS.filter((action) =>
    resources.some((r) => r.action === action),
  );
  const shown =
    filter === 'all' ? resources : resources.filter((r) => r.action === filter);

  return (
    <div>
      {present.length > 1 && (
        <Segmented
          style={{ marginBottom: 12 }}
          value={filter}
          onChange={(value) => setFilter(value as typeof filter)}
          options={[
            {
              value: 'all',
              label: `${t('pages.provision.changeset.all')} ${resources.length}`,
            },
            ...present.map((action) => ({
              value: action,
              label: `${t(ACTION_META[action].textId)} ${
                resources.filter((r) => r.action === action).length
              }`,
            })),
          ]}
        />
      )}
      {resources.length > 0 && (
        <Table<ProvisionResourceChange>
          size="small"
          rowKey="address"
          dataSource={shown}
          pagination={
            shown.length > 50 ? { pageSize: 50, showSizeChanger: false } : false
          }
          expandable={{
            expandedRowRender: (row) => <AttrTable change={row} />,
          }}
          columns={[
            {
              title: t('pages.provision.changeset.action'),
              dataIndex: 'action',
              width: 100,
              render: (_, row) => <ActionTag action={row.action} />,
            },
            {
              title: t('pages.provision.resource.address'),
              dataIndex: 'address',
              render: (_, row) =>
                row.previousAddress ? (
                  <>
                    <Code>{row.previousAddress}</Code>
                    {' → '}
                    <Code>{row.address}</Code>
                  </>
                ) : (
                  <Code>{row.address}</Code>
                ),
            },
            {
              title: t('pages.provision.resource.type'),
              dataIndex: 'type',
              width: 220,
            },
            {
              title: t('pages.provision.resource.externalId'),
              dataIndex: 'externalId',
              width: 240,
              render: (_, row) =>
                row.externalId ? (
                  <Code copyable>{row.externalId}</Code>
                ) : (
                  t('common.empty')
                ),
            },
          ]}
        />
      )}
      {outputs.length > 0 && (
        <div style={{ marginTop: 12 }}>
          {t('pages.provision.changeset.outputs')}
          {outputs.map((output) => (
            <Tag key={output.name} style={{ marginInlineStart: 8 }}>
              {output.name}
              {output.sensitive
                ? ` · ${t('pages.provision.common.sensitive')}`
                : ''}
            </Tag>
          ))}
        </div>
      )}
    </div>
  );
};
