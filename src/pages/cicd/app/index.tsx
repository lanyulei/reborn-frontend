/**
 * 应用列表（/cicd/app）：当前用户数据范围内的应用，按项目筛选、关键字搜索、只看我负责的；
 * 卡片式信息（名称 / 项目 / 仓库 / 负责人 / webhook 状态 / 最近一次构建）。接入应用走向导抽屉。
 */
import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { history, Link, useSearchParams } from '@umijs/max';
import { Space, Tag, Tooltip } from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import { EmptyGuide } from '@/components/EmptyGuide';
import { CreateButton } from '@/components/TableActions';
import { formatAgo, formatTime } from '@/features/cicd/format';
import {
  useNow,
  usePageVisible,
  usePolledRequest,
  useProjectOptions,
} from '@/features/cicd/hooks';
import {
  APP_KIND_META,
  CICD_LIMITS,
  WEBHOOK_STATE_META,
} from '@/features/cicd/meta';
import { useCicdStyles } from '@/features/cicd/styles';
import { RunStatusTag } from '@/features/cicd/tags';
import { listCicdApplications } from '@/services/cicd/application';
import type { CicdApplication } from '@/services/cicd/typings';
import { usePermissions } from '@/services/system/permissions';
import { useEnumText, useT } from '@/utils/i18n';
import { parseBoolParam } from '@/utils/table';
import { CreateWizard } from './CreateWizard';

const REFRESH_MS = 15_000;

const AppList: React.FC = () => {
  const t = useT();
  const { styles } = useCicdStyles();
  const has = usePermissions();
  const actionRef = useRef<ActionType>(null);
  const visible = usePageVisible();
  const now = useNow(visible, 10_000);
  const polled = usePolledRequest();
  const projects = useProjectOptions();
  const kindText = useEnumText(APP_KIND_META);
  const [params, setParams] = useSearchParams();
  const [creating, setCreating] = useState(params.get('create') === '1');
  // 空表引导：区分「加载完成且没有应用」与「还有数据/还没加载完」
  const [rowsEmpty, setRowsEmpty] = useState(false);

  const closeCreate = () => {
    setCreating(false);
    if (params.has('create')) {
      params.delete('create');
      setParams(params, { replace: true });
    }
  };

  const columns: ProColumns<CicdApplication>[] = [
    {
      title: t('common.column.keyword'),
      dataIndex: 'keyword',
      hideInTable: true,
      fieldProps: {
        placeholder: t('pages.cicd.app.search.placeholder'),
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
      title: t('pages.cicd.app.mine'),
      dataIndex: 'mine',
      hideInTable: true,
      valueType: 'switch',
    },
    {
      title: t('pages.cicd.common.name'),
      dataIndex: ['spec', 'name'],
      search: false,
      render: (_, record) => (
        <div>
          <Link to={`/cicd/app/${record.id}`} className={styles.cellTitle}>
            {record.spec.name}
          </Link>
          <div className={styles.cellSub}>
            {record.projectName} · {kindText(record.spec.kind)}
          </div>
        </div>
      ),
    },
    {
      title: t('pages.cicd.app.column.repo'),
      dataIndex: ['spec', 'repo'],
      search: false,
      render: (_, record) => (
        <div>
          <span className={styles.code}>{record.spec.repo}</span>
          <div className={styles.cellSub}>
            {record.scmSourceName} · {record.spec.defaultBranch}
            {record.spec.subdir ? ` · /${record.spec.subdir}` : ''}
          </div>
        </div>
      ),
    },
    {
      title: t('pages.cicd.app.column.owner'),
      dataIndex: 'ownerName',
      search: false,
      width: 120,
      render: (_, record) => record.ownerName || t('common.empty'),
    },
    {
      title: t('pages.cicd.app.column.webhook'),
      dataIndex: 'webhookState',
      search: false,
      width: 110,
      render: (_, record) => {
        const meta = record.webhookState
          ? WEBHOOK_STATE_META[record.webhookState]
          : undefined;
        return meta ? (
          <Tooltip
            title={t(`enum.cicd.webhookState.${record.webhookState}.hint`)}
          >
            <Tag color={meta.color} style={{ marginInlineEnd: 0 }}>
              {t(meta.textId)}
            </Tag>
          </Tooltip>
        ) : (
          t('common.empty')
        );
      },
    },
    {
      title: t('pages.cicd.app.column.lastRun'),
      dataIndex: 'lastRun',
      search: false,
      width: 240,
      render: (_, record) => {
        const run = record.lastRun;
        if (!run)
          return (
            <span className={styles.hint}>
              {t('pages.cicd.app.neverBuilt')}
            </span>
          );
        return (
          <Space size={8}>
            <RunStatusTag status={run.status} />
            <Link to={`/cicd/run/${run.id}`} className={styles.code}>
              #{run.number}
            </Link>
            <Tooltip title={formatTime(run.createTime)}>
              <span className={styles.cellSub}>
                {formatAgo(run.createTime, now, t)}
              </span>
            </Tooltip>
          </Space>
        );
      },
    },
    {
      title: t('common.column.enabled'),
      dataIndex: ['spec', 'enabled'],
      search: false,
      width: 80,
      render: (_, record) =>
        record.spec.enabled === false ? (
          <Tag style={{ marginInlineEnd: 0 }}>{t('enum.enabled.false')}</Tag>
        ) : (
          <Tag color="success" style={{ marginInlineEnd: 0 }}>
            {t('enum.enabled.true')}
          </Tag>
        ),
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 90,
      render: (_, record) => [
        <Link key="view" to={`/cicd/app/${record.id}`}>
          {t('common.action.view')}
        </Link>,
      ],
    },
  ];

  return (
    <PageContainer title={false}>
      <ProTable<CicdApplication>
        cardBordered
        onLoad={(rows) => setRowsEmpty(rows.length === 0)}
        locale={
          rowsEmpty
            ? {
                emptyText: (
                  <EmptyGuide
                    description={t('pages.cicd.app.empty.new')}
                    actions={
                      has('cicd.app.create')
                        ? [
                            {
                              text: t('pages.cicd.app.create'),
                              onClick: () => setCreating(true),
                            },
                          ]
                        : undefined
                    }
                  />
                ),
              }
            : undefined
        }
        headerTitle={
          has('cicd.app.create') && (
            <CreateButton onClick={() => setCreating(true)}>
              {t('pages.cicd.app.create')}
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
          polled(() =>
            listCicdApplications(
              {
                page: p.current,
                pageSize: p.pageSize,
                keyword: p.keyword || undefined,
                projectId: p.projectId || undefined,
                mine: parseBoolParam(p.mine) || undefined,
              },
              { silent: true },
            ),
          )
        }
      />
      {creating && (
        <CreateWizard
          onClose={closeCreate}
          onCreated={(app) => {
            closeCreate();
            history.push(`/cicd/app/${app.id}`);
          }}
        />
      )}
    </PageContainer>
  );
};

export default AppList;
