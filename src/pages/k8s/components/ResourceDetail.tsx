/**
 * 通用资源详情（抽屉）：概览（元数据、标签与注解、所有者、Conditions，以及各类资源的要点）│ Pod │ 事件 │
 * 日志 │ YAML │ 历史版本。定制资源只是多出相应的页签与要点；其余资源（含 CRD）走同一套。
 * 详情以用户身份直接读自集群（不走缓存），能否查看由集群判定。
 */
import { ArrowLeftOutlined, ReloadOutlined } from '@ant-design/icons';
import { useQuery } from '@umijs/max';
import {
  Alert,
  Button,
  Drawer,
  Empty,
  Flex,
  Spin,
  Tabs,
  Typography,
} from 'antd';
import type React from 'react';
import { useCallback, useMemo, useState } from 'react';
import { GVRS, isNamespaced, sameGVR, useKindName } from '@/features/k8s/meta';
import type { MetricsTarget } from '@/services/k8s/insight';
import { getObject } from '@/services/k8s/resource';
import type {
  ListRow,
  ObjectResult,
  ResourceRef,
} from '@/services/k8s/typings';
import { usePermissions } from '@/services/system/permissions';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';
import { useResourceActions } from './actions';
import {
  AskAssistantButton,
  NodeHost,
  RelationsTab,
  usePodSelector,
} from './Insight';
import { LogViewer } from './LogViewer';
import { MetricsPanel } from './MetricsPanel';
import { EventsTab, RevisionsTab } from './ResourceDetailTabs';
import { Overview } from './ResourceOverview';
import { ResourceTable } from './ResourceTable';
import {
  containersOf,
  type DetailTarget,
  is,
  nodeInternalIP,
  selectorOf,
} from './resourceDetailHelpers';
import { useClusterName } from './scope';
import { useLoadError } from './useLoadError';
import { YamlEditor } from './YamlEditor';

// 其它页面仍从本文件引用这两个组件
export { RevisionsTab } from './ResourceDetailTabs';
export { DataSection } from './ResourceOverview';

export type { DetailTarget } from './resourceDetailHelpers';

export const ResourceDetail: React.FC<{
  clusterId: string;
  target: DetailTarget;
  onClose: () => void;
  /** 对象被修改或删除后调用（刷新列表） */
  onChanged?: () => void;
  /** 嵌套层级：从详情里再打开另一个对象的详情 */
  depth?: number;
  /** 整页模式：内容直接铺在页面里（带返回），而不是抽屉；从中打开的关联对象仍用抽屉 */
  page?: boolean;
}> = ({ clusterId, target, onClose, onChanged, depth = 0, page = false }) => {
  const t = useT();
  const kindName = useKindName();
  const has = usePermissions();
  const { gvr } = target;
  const [tab, setTab] = useState<string>(target.tab ?? 'overview');
  const [child, setChild] = useState<DetailTarget>();

  const ref = useMemo<ResourceRef>(
    () => ({
      ...gvr,
      namespace: isNamespaced(gvr) ? target.namespace : undefined,
      name: target.name,
    }),
    [],
  );

  // 刷新（手动或操作成功后）期间与失败时都保留已有对象，失败只显示错误
  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['k8s', 'object-detail', clusterId, ref],
    queryFn: (): Promise<ObjectResult> =>
      getObject(clusterId, ref, { silent: true }),
  });
  const { isFetching: loading, refetch: load } = query;
  const data = useLastDefined(query.data);
  const error = useLoadError(query);

  const changed = useCallback(() => {
    void load();
    onChanged?.();
  }, [load, onChanged]);

  const actions = useResourceActions({
    clusterId,
    gvr,
    onChanged: changed,
    onDeleted: onClose,
    onOpenTab: (_, next) => setTab(next),
  });
  const podActions = useResourceActions({
    clusterId,
    gvr: GVRS.pod,
    onChanged: changed,
    onOpenTab: (pod, next) =>
      setChild({
        gvr: GVRS.pod,
        namespace: pod.namespace,
        name: pod.name,
        tab: next,
      }),
  });

  const object = data?.object;
  // Pod 选择器由服务端解析（含 matchExpressions）；解析结果回来之前先用本地的 matchLabels
  const selectable = is(
    gvr,
    GVRS.deployment,
    GVRS.statefulSet,
    GVRS.daemonSet,
    GVRS.replicaSet,
    GVRS.job,
    GVRS.service,
  );
  const resolved = usePodSelector(clusterId, ref, selectable);
  const selector = resolved
    ? resolved.empty
      ? undefined
      : resolved.labelSelector
    : object
      ? selectorOf(gvr, object)
      : undefined;
  const clusterName = useClusterName();
  const workloadKind = is(gvr, GVRS.deployment)
    ? ('Deployment' as const)
    : is(gvr, GVRS.statefulSet)
      ? ('StatefulSet' as const)
      : is(gvr, GVRS.daemonSet)
        ? ('DaemonSet' as const)
        : undefined;
  const metricsTarget: MetricsTarget | undefined = sameGVR(gvr, GVRS.node)
    ? { kind: 'node', name: target.name }
    : sameGVR(gvr, GVRS.pod)
      ? { kind: 'pod', namespace: target.namespace ?? '', name: target.name }
      : workloadKind
        ? {
            kind: 'workload',
            namespace: target.namespace ?? '',
            name: target.name,
            workloadKind,
          }
        : undefined;
  const hasRelations = is(
    gvr,
    GVRS.ingress,
    GVRS.service,
    GVRS.configMap,
    GVRS.secret,
  );
  const containers = object ? containersOf(gvr, object) : [];
  const isPod = sameGVR(gvr, GVRS.pod);
  const hasPods =
    is(
      gvr,
      GVRS.deployment,
      GVRS.statefulSet,
      GVRS.daemonSet,
      GVRS.replicaSet,
      GVRS.job,
      GVRS.service,
    ) && !!selector;
  const canLog =
    has('k8s.workload.log') &&
    (isPod ||
      (is(gvr, GVRS.deployment, GVRS.statefulSet, GVRS.daemonSet, GVRS.job) &&
        !!selector));

  const openPod = (row: ListRow) =>
    setChild({ gvr: GVRS.pod, namespace: row.namespace, name: row.name });
  const podTable = (
    fixed: { node?: string; labelSelector?: string },
    ns?: string,
  ) => (
    <ResourceTable
      compact
      clusterId={clusterId}
      gvr={GVRS.pod}
      namespace={ns ?? ''}
      fixed={fixed}
      onOpen={openPod}
      rowActions={(row) => podActions.render(row, { inline: 1 })}
    />
  );

  const items = object
    ? [
        {
          key: 'overview',
          label: t('pages.k8s.detail.tab.overview'),
          children: (
            <>
              <Overview
                clusterId={clusterId}
                gvr={gvr}
                data={data}
                onOpen={setChild}
              />
              {sameGVR(gvr, GVRS.node) && (
                <NodeHost clusterId={clusterId} ip={nodeInternalIP(object)} />
              )}
            </>
          ),
        },
        ...(hasPods
          ? [
              {
                key: 'pods',
                label: 'Pod',
                children: podTable(
                  { labelSelector: selector },
                  target.namespace,
                ),
              },
            ]
          : []),
        ...(sameGVR(gvr, GVRS.node)
          ? [
              {
                key: 'pods',
                label: 'Pod',
                children: podTable({ node: target.name }),
              },
            ]
          : []),
        ...(hasRelations
          ? [
              {
                key: 'relations',
                label: t('pages.k8s.detail.tab.relations'),
                children: (
                  <RelationsTab
                    clusterId={clusterId}
                    target={ref}
                    onOpen={(g, name) =>
                      setChild({ gvr: g, namespace: target.namespace, name })
                    }
                  />
                ),
              },
            ]
          : []),
        {
          key: 'events',
          label: t('pages.k8s.detail.tab.events'),
          children: <EventsTab clusterId={clusterId} target={ref} />,
        },
        ...(metricsTarget
          ? [
              {
                key: 'metrics',
                label: t('pages.k8s.detail.tab.metrics'),
                children: (
                  <MetricsPanel clusterId={clusterId} target={metricsTarget} />
                ),
              },
            ]
          : []),
        ...(canLog
          ? [
              {
                key: 'logs',
                label: t('pages.k8s.detail.tab.logs'),
                children: (
                  <LogViewer
                    clusterId={clusterId}
                    height="calc(100vh - 300px)"
                    target={
                      isPod
                        ? {
                            mode: 'pod' as const,
                            namespace: target.namespace ?? '',
                            pod: target.name,
                            containers,
                          }
                        : { mode: 'workload' as const, ref, containers }
                    }
                  />
                ),
              },
            ]
          : []),
        {
          key: 'yaml',
          label: 'YAML',
          children: (
            <YamlEditor
              value={data.yaml}
              readOnly
              height="calc(100vh - 220px)"
            />
          ),
        },
        ...(is(gvr, GVRS.deployment, GVRS.statefulSet, GVRS.daemonSet)
          ? [
              {
                key: 'revisions',
                label: t('pages.k8s.detail.tab.revisions'),
                children: (
                  <RevisionsTab
                    clusterId={clusterId}
                    target={ref}
                    onChanged={changed}
                  />
                ),
              },
            ]
          : []),
      ]
    : [];

  // 标题里的资源名走本地化；未知类型（CRD 等）展示原始 Kind / 资源名
  const title = `${kindName(data?.kind) || gvr.resource} / ${target.name}`;
  const extra = (
    <Flex gap={16} align="center">
      {object && (isPod || workloadKind) && (
        <AskAssistantButton
          clusterName={clusterName}
          kind={data?.kind ?? ''}
          namespace={target.namespace}
          name={target.name}
        />
      )}
      {object &&
        actions.render(
          {
            namespace: target.namespace,
            name: target.name,
            uid: data?.uid,
          },
          { object, inline: 3 },
        )}
      <Button icon={<ReloadOutlined />} onClick={() => void load()} />
    </Flex>
  );
  const content = (
    <>
      {error && (
        <Alert
          type="error"
          showIcon
          style={{ marginBottom: 12 }}
          title={error}
        />
      )}
      {loading && !data ? (
        <Spin style={{ display: 'block', margin: '80px auto' }} />
      ) : object ? (
        <Tabs
          activeKey={items.some((item) => item.key === tab) ? tab : 'overview'}
          onChange={setTab}
          destroyOnHidden
          items={items}
        />
      ) : (
        !error && <Empty />
      )}
      {actions.holder}
      {podActions.holder}
      {child && (
        <ResourceDetail
          key={`${child.gvr.resource}/${child.namespace}/${child.name}`}
          clusterId={clusterId}
          target={child}
          depth={depth + 1}
          onClose={() => setChild(undefined)}
          onChanged={changed}
        />
      )}
    </>
  );

  if (page) {
    return (
      <>
        <Flex
          justify="space-between"
          align="center"
          gap={16}
          wrap
          style={{ marginBottom: 12 }}
        >
          <Flex align="center" gap={8} style={{ minWidth: 0 }}>
            <Button
              type="text"
              icon={<ArrowLeftOutlined />}
              onClick={onClose}
              aria-label={t('common.action.back')}
            />
            <Typography.Title level={5} style={{ margin: 0 }} ellipsis>
              {title}
            </Typography.Title>
            {target.namespace && (
              <Typography.Text type="secondary">
                {target.namespace}
              </Typography.Text>
            )}
          </Flex>
          {extra}
        </Flex>
        {content}
      </>
    );
  }

  return (
    <Drawer
      open
      size={Math.max(760, 1120 - depth * 60)}
      destroyOnHidden
      title={title}
      onClose={onClose}
      extra={extra}
    >
      {content}
    </Drawer>
  );
};
