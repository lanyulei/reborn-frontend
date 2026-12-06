/**
 * 流水线列表（/cicd/pipeline）：按项目 / 应用 / 分组 / 标签筛选，收藏置顶筛选；每行带最近 10 次运行的状态条；
 * 可直接运行。新建走抽屉（基本信息），定义在详情页编辑。
 */
import { StarFilled, StarOutlined } from '@ant-design/icons';
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { history, Link } from '@umijs/max';
import { App, Space, Tag, Tooltip } from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import { CreateButton, DeleteConfirmLink } from '@/components/TableActions';
import { formatTime } from '@/features/cicd/format';
import {
  usePageVisible,
  usePolledRequest,
  useProjectOptions,
} from '@/features/cicd/hooks';
import { CICD_LIMITS } from '@/features/cicd/meta';
import { useCicdStyles } from '@/features/cicd/styles';
import { RunHistory } from '@/features/cicd/tags';
import {
  deleteCicdPipeline,
  favoriteCicdPipeline,
  listCicdPipelines,
} from '@/services/cicd/pipeline';
import type { CicdPipeline } from '@/services/cicd/typings';
import { usePermissions } from '@/services/system/permissions';
import { useT } from '@/utils/i18n';
import { parseBoolParam } from '@/utils/table';
import { PipelineDrawer } from './PipelineDrawer';
import { RunModal } from './RunModal';

const REFRESH_MS = 15_000;

const PipelineList: React.FC = () => {
  const t = useT();
  const { message } = App.useApp();
  const { styles } = useCicdStyles();
  const has = usePermissions();
  const actionRef = useRef<ActionType>(null);
  const visible = usePageVisible();
  const polled = usePolledRequest();
  const projects = useProjectOptions();
  const [groups, setGroups] = useState<string[]>([]);
  const [creating, setCreating] = useState(false);
  const [runRow, setRunRow] = useState<CicdPipeline>();

  const reload = () => actionRef.current?.reload();

  const toggleFavorite = async (row: CicdPipeline) => {
    try {
      await favoriteCicdPipeline(row.id, !row.favorite);
      reload();
    } catch {
      // 已由请求层提示
    }
  };

  const columns: ProColumns<CicdPipeline>[] = [
    {
      title: t('common.column.keyword'),
      dataIndex: 'keyword',
      hideInTable: true,
      fieldProps: {
        placeholder: t('pages.cicd.pipeline.search.placeholder'),
        maxLength: CICD_LIMITS.keywordMax,
      },
    },
    {
      title: t('pages.cicd.common.project'),
      dataIndex: 'projectId',
      hideInTable: true,
      valueType: 'select',
      fieldProps: {
        showSearch: true,
        optionFilterProp: 'label',
        options: projects.map((p) => ({ value: p.id, label: p.name })),
      },
    },
    {
      title: t('pages.cicd.pipeline.column.group'),
      dataIndex: 'groupName',
      hideInTable: true,
      valueType: 'select',
      fieldProps: { options: groups.map((g) => ({ value: g, label: g })) },
    },
    {
      title: t('pages.cicd.pipeline.column.tag'),
      dataIndex: 'tag',
      hideInTable: true,
    },
    {
      title: t('pages.cicd.pipeline.favoriteOnly'),
      dataIndex: 'favorite',
      hideInTable: true,
      valueType: 'switch',
    },
    {
      title: t('pages.cicd.common.name'),
      dataIndex: ['spec', 'name'],
      search: false,
      render: (_, record) => (
        <Space size={8} align="start">
          <a
            onClick={() => void toggleFavorite(record)}
            title={t(
              record.favorite
                ? 'pages.cicd.pipeline.unfavorite'
                : 'pages.cicd.pipeline.favorite',
            )}
          >
            {record.favorite ? (
              <StarFilled style={{ color: '#faad14' }} />
            ) : (
              <StarOutlined className={styles.hint} />
            )}
          </a>
          <div>
            <Space size={6}>
              <Link
                to={`/cicd/pipeline/${record.id}`}
                className={styles.cellTitle}
              >
                {record.spec.name}
              </Link>
              {record.spec.isMain && (
                <Tag color="blue" style={{ marginInlineEnd: 0 }}>
                  {t('pages.cicd.pipeline.main')}
                </Tag>
              )}
              {record.spec.enabled === false && (
                <Tag style={{ marginInlineEnd: 0 }}>
                  {t('enum.enabled.false')}
                </Tag>
              )}
              {record.lintError && (
                <Tooltip title={record.lintError}>
                  <Tag color="error" style={{ marginInlineEnd: 0 }}>
                    {t('pages.cicd.pipeline.lintError')}
                  </Tag>
                </Tooltip>
              )}
            </Space>
            <div className={styles.cellSub}>
              {record.projectName}
              {record.appName ? ` · ${record.appName}` : ''}
              {record.spec.groupName ? ` · ${record.spec.groupName}` : ''}
            </div>
          </div>
        </Space>
      ),
    },
    {
      title: t('pages.cicd.pipeline.column.recent'),
      dataIndex: 'recent',
      search: false,
      width: 160,
      render: (_, record) => <RunHistory runs={record.recent} />,
    },
    {
      title: t('pages.cicd.pipeline.column.lastRun'),
      dataIndex: 'lastRun',
      search: false,
      width: 170,
      render: (_, record) => {
        const last = record.recent?.[0];
        return last ? (
          formatTime(last.createTime)
        ) : (
          <span className={styles.hint}>
            {t('pages.cicd.pipeline.neverRun')}
          </span>
        );
      },
    },
    {
      title: t('pages.cicd.pipeline.column.tag'),
      dataIndex: ['spec', 'tags'],
      search: false,
      width: 160,
      render: (_, record) =>
        record.spec.tags?.length
          ? record.spec.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)
          : t('common.empty'),
    },
    {
      title: t('pages.cicd.pipeline.column.owner'),
      dataIndex: 'ownerName',
      search: false,
      width: 110,
    },
    {
      title: t('pages.cicd.pipeline.column.nextTime'),
      dataIndex: 'nextTime',
      search: false,
      width: 160,
      render: (_, record) =>
        record.nextTime ? formatTime(record.nextTime) : t('common.empty'),
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 150,
      render: (_, record) => {
        const actions: React.ReactNode[] = [];
        if (
          has('cicd.pipeline.run') &&
          record.spec.enabled !== false &&
          !record.lintError
        ) {
          actions.push(
            <a key="run" onClick={() => setRunRow(record)}>
              {t('pages.cicd.pipeline.action.run')}
            </a>,
          );
        }
        actions.push(
          <Link key="view" to={`/cicd/pipeline/${record.id}`}>
            {t('common.action.view')}
          </Link>,
        );
        if (has('cicd.pipeline.delete') && !record.isRelease) {
          actions.push(
            <DeleteConfirmLink
              key="delete"
              title={t('pages.cicd.pipeline.delete.title', {
                name: record.spec.name,
              })}
              description={t('pages.cicd.pipeline.delete.description')}
              onConfirm={async () => {
                await deleteCicdPipeline(record.id);
                message.success(t('common.msg.deleted'));
                reload();
              }}
            />,
          );
        }
        return actions;
      },
    },
  ];

  return (
    <PageContainer title={false}>
      <ProTable<CicdPipeline>
        cardBordered
        headerTitle={
          has('cicd.pipeline.create') && (
            <CreateButton onClick={() => setCreating(true)}>
              {t('pages.cicd.pipeline.create')}
            </CreateButton>
          )
        }
        rowKey="id"
        actionRef={actionRef}
        search={{ labelWidth: 'auto' }}
        columns={columns}
        columnEmptyText={t('common.empty')}
        scroll={{ x: 'max-content' }}
        polling={visible ? REFRESH_MS : undefined}
        request={(p) =>
          polled(async () => {
            const result = await listCicdPipelines(
              {
                page: p.current,
                pageSize: p.pageSize,
                keyword: p.keyword || undefined,
                projectId: p.projectId || undefined,
                groupName: p.groupName || undefined,
                tag: p.tag || undefined,
                favorite: parseBoolParam(p.favorite) || undefined,
              },
              { silent: true },
            );
            // 轮询时分组列表多半没变：内容一致就保留原引用，避免每次刷新重渲染搜索栏
            const next = result.groups ?? [];
            setGroups((prev) =>
              prev.length === next.length && prev.every((g, i) => g === next[i])
                ? prev
                : next,
            );
            return result;
          })
        }
      />
      {creating && (
        <PipelineDrawer
          row={null}
          onClose={() => setCreating(false)}
          onSaved={(p) => {
            setCreating(false);
            history.push(`/cicd/pipeline/${p.id}`);
          }}
        />
      )}
      {runRow && (
        <RunModal pipeline={runRow} onClose={() => setRunRow(undefined)} />
      )}
    </PageContainer>
  );
};

export default PipelineList;
