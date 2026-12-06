/**
 * 流水线版本历史：每次保存定义记一条；可查看某版 YAML、与当前编辑器内容对比，编辑者可恢复到某版
 * （只载入编辑器成为未保存的草稿，保存才落库）。
 */
import type { ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import { App, Drawer, Skeleton, Space } from 'antd';
import type React from 'react';
import { useState } from 'react';
import { YamlDiff, YamlEditor } from '@/components/YamlEditor';
import { formatTime } from '@/features/cicd/format';
import {
  getCicdPipelineRevision,
  listCicdPipelineRevisions,
} from '@/services/cicd/pipeline';
import type { CicdPipelineRevision } from '@/services/cicd/typings';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { toTableResult } from '@/utils/table';

const RevisionDrawer: React.FC<{
  pipelineId: string;
  revision: CicdPipelineRevision;
  mode: 'view' | 'diff';
  currentYaml: string;
  onClose: () => void;
}> = ({ pipelineId, revision, mode, currentYaml, onClose }) => {
  const t = useT();
  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'pipeline', pipelineId, 'revision', revision.id],
    queryFn: async () =>
      (await getCicdPipelineRevision(pipelineId, revision.id)).revision.yaml ??
      '',
  });
  return (
    <Drawer
      open
      size={mode === 'diff' ? 960 : 720}
      destroyOnHidden
      title={t(
        mode === 'diff'
          ? 'pages.cicd.pipeline.revision.compare.title'
          : 'pages.cicd.pipeline.revision.view.title',
        { version: revision.version },
      )}
      onClose={onClose}
    >
      {query.data === undefined ? (
        <Skeleton active paragraph={{ rows: 10 }} />
      ) : mode === 'diff' ? (
        <YamlDiff before={query.data} after={currentYaml} maxHeight={720} />
      ) : (
        <YamlEditor value={query.data} readOnly height={720} />
      )}
    </Drawer>
  );
};

export const RevisionTab: React.FC<{
  pipelineId: string;
  /** 编辑器里的当前内容（可能未保存） */
  currentYaml: string;
  dirty: boolean;
  canRestore: boolean;
  onRestore: (yaml: string) => void;
}> = ({ pipelineId, currentYaml, dirty, canRestore, onRestore }) => {
  const t = useT();
  const { modal, message } = App.useApp();
  const [opened, setOpened] = useState<{
    revision: CicdPipelineRevision;
    mode: 'view' | 'diff';
  }>();

  const restore = async (revision: CicdPipelineRevision) => {
    try {
      const res = await getCicdPipelineRevision(pipelineId, revision.id);
      onRestore(res.revision.yaml ?? '');
      message.success(
        t('pages.cicd.pipeline.revision.restored', {
          version: revision.version,
        }),
      );
    } catch {
      // 已由请求层提示
    }
  };
  const confirmRestore = (revision: CicdPipelineRevision) => {
    if (!dirty) {
      void restore(revision);
      return;
    }
    modal.confirm({
      title: t('pages.cicd.pipeline.revision.restore.title', {
        version: revision.version,
      }),
      content: t('pages.cicd.pipeline.revision.restore.description'),
      onOk: () => restore(revision),
    });
  };

  const columns: ProColumns<CicdPipelineRevision>[] = [
    {
      title: t('pages.cicd.pipeline.revision.version'),
      dataIndex: 'version',
      width: 100,
      render: (_, r) => `v${r.version}`,
    },
    {
      title: t('pages.cicd.pipeline.revision.actor'),
      dataIndex: 'actorName',
      width: 160,
    },
    {
      title: t('common.column.createTime'),
      dataIndex: 'createTime',
      width: 180,
      render: (_, r) => formatTime(r.createTime),
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      render: (_, r) => (
        <Space>
          <a onClick={() => setOpened({ revision: r, mode: 'view' })}>
            {t('common.action.view')}
          </a>
          <a onClick={() => setOpened({ revision: r, mode: 'diff' })}>
            {t('pages.cicd.pipeline.revision.compare')}
          </a>
          {canRestore && (
            <a onClick={() => confirmRestore(r)}>
              {t('pages.cicd.pipeline.revision.restore')}
            </a>
          )}
        </Space>
      ),
    },
  ];

  return (
    <>
      <ProTable<CicdPipelineRevision>
        rowKey="id"
        search={false}
        options={false}
        size="small"
        columns={columns}
        columnEmptyText={t('common.empty')}
        request={async (p) =>
          toTableResult(
            await listCicdPipelineRevisions(
              pipelineId,
              { page: p.current, pageSize: p.pageSize },
              { silent: true },
            ),
          )
        }
      />
      {opened && (
        <RevisionDrawer
          pipelineId={pipelineId}
          revision={opened.revision}
          mode={opened.mode}
          currentYaml={currentYaml}
          onClose={() => setOpened(undefined)}
        />
      )}
    </>
  );
};
