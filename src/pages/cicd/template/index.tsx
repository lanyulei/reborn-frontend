/**
 * 模板版本管理（/cicd/template，管理端）：按模板标识分组列出各版本（状态 / 使用数 / 自测结果），新建草稿版本
 * （从内置模板、已有版本或平台定义的流水线派生）。
 */
import { Link, useQuery } from '@umijs/max';
import { Alert, Card, Empty, Select, Skeleton, Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import type React from 'react';
import { useMemo, useState } from 'react';
import { RouteTabsPage } from '@/components/RouteTabs';
import { CreateButton } from '@/components/TableActions';
import { formatTime, num } from '@/features/cicd/format';
import { ADMIN_TABS } from '@/features/cicd/groups';
import { TemplateStatusTag } from '@/features/cicd/policyTags';
import { useCicdStyles } from '@/features/cicd/styles';
import { RunStatusTag } from '@/features/cicd/tags';
import { getCicdErrorMessage } from '@/services/cicd/request';
import { listCicdTemplateVersions } from '@/services/cicd/template';
import type { CicdTemplateVersion } from '@/services/cicd/typingsPolicy';
import { usePermissions } from '@/services/system/permissions';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';
import { CreateVersionModal } from './CreateVersionModal';

interface Group {
  key: string;
  name: string;
  release?: boolean;
  versions: CicdTemplateVersion[];
}

/** 版本按 key 分组（接口已按 key 升序、版本号降序返回）；组名取最高版本的名称 */
const groupByKey = (items: CicdTemplateVersion[]): Group[] => {
  const groups = new Map<string, Group>();
  for (const item of items) {
    const group = groups.get(item.key);
    if (group) group.versions.push(item);
    else
      groups.set(item.key, {
        key: item.key,
        name: item.name ?? item.key,
        release: item.release,
        versions: [item],
      });
  }
  return [...groups.values()];
};

const TemplateVersionList: React.FC = () => {
  const t = useT();
  const { styles } = useCicdStyles();
  const has = usePermissions();
  const [filterKey, setFilterKey] = useState<string>();
  const [creating, setCreating] = useState(false);
  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'template-versions'],
    queryFn: async () =>
      (await listCicdTemplateVersions(undefined, { silent: true })).items ?? [],
  });
  const items = useLastDefined(query.data);
  const groups = useMemo(() => groupByKey(items ?? []), [items]);
  const shown = filterKey ? groups.filter((g) => g.key === filterKey) : groups;

  const columns: ColumnsType<CicdTemplateVersion> = [
    {
      title: t('pages.cicd.tplver.column.version'),
      dataIndex: 'version',
      width: 90,
      render: (_, r) =>
        r.id ? (
          <Link to={`/cicd/template/${r.id}`} className={styles.code}>
            v{r.version ?? 0}
          </Link>
        ) : (
          <span className={styles.code}>v{r.version ?? 0}</span>
        ),
    },
    {
      title: t('common.column.status'),
      dataIndex: 'status',
      width: 100,
      render: (_, r) => (
        <TemplateStatusTag status={r.status} version={r.version} />
      ),
    },
    {
      title: t('pages.cicd.common.name'),
      dataIndex: 'name',
      render: (_, r) => (
        <div>
          <div>{r.name}</div>
          {r.description && (
            <div className={styles.cellSub}>{r.description}</div>
          )}
        </div>
      ),
    },
    {
      title: t('pages.cicd.tplver.column.languages'),
      dataIndex: 'languages',
      width: 180,
      render: (_, r) =>
        r.languages?.length ? (
          <Space size={4} wrap>
            {r.languages.map((lang) => (
              <Tag key={lang}>{lang}</Tag>
            ))}
          </Space>
        ) : (
          t('common.empty')
        ),
    },
    {
      title: t('pages.cicd.tplver.column.params'),
      dataIndex: 'params',
      width: 80,
      render: (_, r) => r.params?.length ?? 0,
    },
    {
      title: t('pages.cicd.tplver.column.usage'),
      dataIndex: 'usageCount',
      width: 90,
      render: (_, r) => num(r.usageCount),
    },
    {
      title: t('pages.cicd.tplver.column.selfTest'),
      dataIndex: 'selfTestStatus',
      width: 120,
      render: (_, r) =>
        r.selfTestStatus ? (
          r.selfTestRunId ? (
            <Link to={`/cicd/run/${r.selfTestRunId}`}>
              <RunStatusTag status={r.selfTestStatus} />
            </Link>
          ) : (
            <RunStatusTag status={r.selfTestStatus} />
          )
        ) : (
          <span className={styles.hint}>
            {t('pages.cicd.tplver.selfTest.none')}
          </span>
        ),
    },
    {
      title: t('common.column.updateTime'),
      dataIndex: 'updateTime',
      width: 200,
      render: (_, r) =>
        r.updateTime ? (
          <div>
            <div>{formatTime(r.updateTime)}</div>
            {r.updateUserName && (
              <div className={styles.cellSub}>{r.updateUserName}</div>
            )}
          </div>
        ) : (
          t('common.empty')
        ),
    },
  ];

  return (
    <RouteTabsPage tabs={ADMIN_TABS}>
      {query.isError && (
        <Alert
          type="error"
          showIcon
          style={{ marginBottom: 16 }}
          title={getCicdErrorMessage(query.error)}
        />
      )}
      <Card variant="outlined" style={{ marginBottom: 16 }}>
        <Space wrap>
          {has('cicd.template.edit') && (
            <CreateButton onClick={() => setCreating(true)}>
              {t('pages.cicd.tplver.create')}
            </CreateButton>
          )}
          <Select
            allowClear
            showSearch
            placeholder={t('pages.cicd.tplver.filter.key')}
            style={{ width: 240 }}
            value={filterKey}
            onChange={(value) => setFilterKey(value)}
            options={groups.map((g) => ({
              value: g.key,
              label: `${g.name} (${g.key})`,
            }))}
          />
          <span className={styles.hint}>{t('pages.cicd.tplver.hint')}</span>
        </Space>
      </Card>
      {!items ? (
        <Skeleton active paragraph={{ rows: 8 }} />
      ) : shown.length === 0 ? (
        <Card variant="outlined">
          <Empty description={t('common.empty')} />
        </Card>
      ) : (
        shown.map((group) => (
          <Card
            key={group.key}
            variant="outlined"
            style={{ marginBottom: 16 }}
            title={
              <Space>
                <span>{group.name}</span>
                <span className={styles.code}>{group.key}</span>
                {group.release && (
                  <Tag color="magenta">
                    {t('pages.cicd.pipeline.releasePipeline')}
                  </Tag>
                )}
              </Space>
            }
            extra={
              <span className={styles.hint}>
                {t('pages.cicd.tplver.group.count', {
                  n: group.versions.length,
                })}
              </span>
            }
          >
            <Table<CicdTemplateVersion>
              size="small"
              rowKey={(r) => r.id || `${r.key}@${r.version ?? 0}`}
              pagination={{ pageSize: 20, hideOnSinglePage: true }}
              columns={columns}
              dataSource={group.versions}
            />
          </Card>
        ))
      )}
      {creating && (
        <CreateVersionModal
          versions={items ?? []}
          onClose={() => setCreating(false)}
          onCreated={() => {
            setCreating(false);
            void query.refetch();
          }}
        />
      )}
    </RouteTabsPage>
  );
};

export default TemplateVersionList;
