// 资源详情的「事件」「历史版本」页签
import { ReloadOutlined } from '@ant-design/icons';
import { useQuery } from '@umijs/max';
import { Alert, App, Button, Flex, Table, Tag, Typography } from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import SectionTitle from '@/components/SectionTitle';
import { AgeText, formatTime, TextList } from '@/features/k8s/cells';
import {
  listObjectEvents,
  listWorkloadRevisions,
  rollbackWorkload,
} from '@/services/k8s/resource';
import type { K8sEvent, ResourceRef, Revision } from '@/services/k8s/typings';
import { usePermissions } from '@/services/system/permissions';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';
import { useDangerConfirm } from './confirm';
import { useLoadError } from './useLoadError';
import { YamlDiff, YamlEditor } from './YamlEditor';

const NO_EVENTS: K8sEvent[] = [];
const NO_REVISIONS: Revision[] = [];

export const EventsTab: React.FC<{
  clusterId: string;
  target: ResourceRef;
}> = ({ clusterId, target }) => {
  const t = useT();
  const ref = useRef(target).current;

  // 刷新失败时保留已有事件，只显示错误
  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['k8s', 'object-events', clusterId, ref],
    queryFn: async () =>
      (await listObjectEvents(clusterId, ref, { silent: true })).items ?? [],
  });
  const { isFetching: loading, refetch } = query;
  const items = useLastDefined(query.data) ?? NO_EVENTS;
  const error = useLoadError(query);

  return (
    <>
      {error && (
        <Alert
          type="error"
          showIcon
          style={{ marginBottom: 12 }}
          title={error}
        />
      )}
      <Flex justify="end" style={{ marginBottom: 8 }}>
        <Button
          size="small"
          icon={<ReloadOutlined />}
          onClick={() => void refetch()}
        />
      </Flex>
      <Table<K8sEvent>
        size="small"
        loading={loading}
        rowKey={(event) =>
          `${event.object}/${event.reason}/${event.firstTime}/${event.message}`
        }
        dataSource={items}
        pagination={{ pageSize: 20, hideOnSinglePage: true }}
        columns={[
          {
            title: t('pages.k8s.event.type'),
            dataIndex: 'type',
            width: 90,
            render: (_, event) => (
              <Tag color={event.type === 'Warning' ? 'warning' : undefined}>
                {event.type}
              </Tag>
            ),
          },
          {
            title: t('pages.k8s.event.reason'),
            dataIndex: 'reason',
            width: 160,
          },
          {
            title: t('pages.k8s.event.object'),
            dataIndex: 'object',
            width: 200,
          },
          { title: t('pages.k8s.event.message'), dataIndex: 'message' },
          { title: t('pages.k8s.event.count'), dataIndex: 'count', width: 70 },
          {
            title: t('pages.k8s.event.lastTime'),
            dataIndex: 'lastTime',
            width: 100,
            render: (_, event) => <AgeText value={event.lastTime} />,
          },
        ]}
      />
    </>
  );
};

export const RevisionsTab: React.FC<{
  clusterId: string;
  target: ResourceRef;
  onChanged: () => void;
}> = ({ clusterId, target, onChanged }) => {
  const t = useT();
  const has = usePermissions();
  const { message } = App.useApp();
  const confirm = useDangerConfirm();
  const [selected, setSelected] = useState<number[]>([]);
  const ref = useRef(target).current;

  // 失败已由请求层提示；刷新失败时保留已有记录
  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['k8s', 'object-revisions', clusterId, ref],
    queryFn: async () =>
      (await listWorkloadRevisions(clusterId, ref)).items ?? [],
  });
  const { isFetching: loading, refetch } = query;
  const items = useLastDefined(query.data) ?? NO_REVISIONS;

  const picked = selected
    .map((revision) => items.find((item) => item.revision === revision))
    .filter((item): item is Revision => !!item)
    .sort((a, b) => a.revision - b.revision);

  return (
    <>
      <Typography.Paragraph type="secondary">
        {t('pages.k8s.revision.hint')}
      </Typography.Paragraph>
      <Table<Revision>
        size="small"
        loading={loading}
        rowKey="revision"
        dataSource={items}
        pagination={{ pageSize: 10, hideOnSinglePage: true }}
        rowSelection={{
          selectedRowKeys: selected,
          hideSelectAll: true,
          // 至多选两个：再选时顶掉最早选的
          onChange: (keys) => setSelected(keys.map(Number).slice(-2)),
        }}
        columns={[
          {
            title: t('pages.k8s.revision.revision'),
            dataIndex: 'revision',
            width: 120,
            render: (_, item) => (
              <span>
                #{item.revision}{' '}
                {item.current && (
                  <Tag color="success">{t('pages.k8s.revision.current')}</Tag>
                )}
              </span>
            ),
          },
          {
            title: t('pages.k8s.column.image'),
            dataIndex: 'images',
            render: (_, item) => <TextList value={item.images} max={3} />,
          },
          {
            title: t('pages.k8s.revision.changeCause'),
            dataIndex: 'changeCause',
          },
          {
            title: t('common.column.createTime'),
            dataIndex: 'createTime',
            width: 170,
            render: (_, item) => formatTime(item.createTime),
          },
          {
            title: t('common.column.action'),
            key: 'action',
            width: 90,
            render: (_, item) =>
              !item.current &&
              has('k8s.workload.rollback') && (
                <a
                  onClick={() =>
                    confirm({
                      title: t('pages.k8s.revision.rollback.title', {
                        name: ref.name ?? '',
                        revision: item.revision,
                      }),
                      content: t('pages.k8s.revision.rollback.content'),
                      name: ref.name,
                      namespace: ref.namespace,
                      onOk: () =>
                        rollbackWorkload(clusterId, ref, item.revision)
                          .then(() => {
                            message.success(
                              t('pages.k8s.revision.rollback.done'),
                            );
                            void refetch();
                            onChanged();
                          })
                          .catch(() => undefined),
                    })
                  }
                >
                  {t('pages.k8s.revision.rollback')}
                </a>
              ),
          },
        ]}
      />
      {picked.length === 1 && (
        <>
          <SectionTitle>
            {t('pages.k8s.revision.template', { revision: picked[0].revision })}
          </SectionTitle>
          <YamlEditor value={picked[0].templateYaml} readOnly height={360} />
        </>
      )}
      {picked.length === 2 && (
        <>
          <SectionTitle>
            {t('pages.k8s.revision.compare', {
              from: picked[0].revision,
              to: picked[1].revision,
            })}
          </SectionTitle>
          <YamlDiff
            before={picked[0].templateYaml}
            after={picked[1].templateYaml}
            maxHeight={420}
          />
        </>
      )}
    </>
  );
};
