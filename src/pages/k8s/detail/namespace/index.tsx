/**
 * 命名空间详情：基本信息 │ 概览（各类资源数量）│ 容器组 │ 配额 │ 元数据 │ 事件 │ YAML。
 * 「操作」：配额与默认容器配额、编辑 YAML、删除。
 */
import { ProDescriptions } from '@ant-design/pro-components';
import { useQuery } from '@umijs/max';
import { useMemo, useState } from 'react';
import { formatTime } from '@/features/k8s/cells';
import { GVRS } from '@/features/k8s/meta';
import { TelemetryLink } from '@/features/telemetry/TelemetryLink';
import { listResources } from '@/services/k8s/resource';
import type { GVR, ResourceRef } from '@/services/k8s/typings';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { useClusterName } from '../../components/scope';
import { useLoadError } from '../../components/useLoadError';
import { fetchObject, listRowsStrict } from '../../forms/shared/kube';
import DetailShell from '../shared/DetailShell';
import EventTable from '../shared/EventTable';
import Metadata from '../shared/Metadata';
import PodList from '../shared/PodList';
import StatusDot from '../shared/StatusDot';
import useObject from '../shared/useObject';
import {
  buildQuotaSummary,
  EMPTY_QUOTA_SUMMARY,
  getNamespaceStatusLabel,
  getNamespaceStatusType,
  type NamespaceResourceStatus,
} from './helpers';
import QuotaOverview from './QuotaOverview';
import ResourceOverview from './ResourceOverview';

type NamespaceDetailProps = {
  clusterId: string;
  name: string;
  tab?: string;
};

const QUOTA: GVR = { group: '', version: 'v1', resource: 'resourcequotas' };
const LIMIT_RANGE: GVR = { group: '', version: 'v1', resource: 'limitranges' };

const COUNTED: [keyof NamespaceResourceStatus, GVR][] = [
  ['pods', GVRS.pod],
  ['deployments', GVRS.deployment],
  ['statefulsets', GVRS.statefulSet],
  ['daemonsets', GVRS.daemonSet],
  ['jobs', GVRS.job],
  ['cronjobs', GVRS.cronJob],
  ['persistentVolumeClaims', GVRS.pvc],
  ['services', GVRS.service],
  ['ingresses', GVRS.ingress],
];

/** 某类资源在命名空间里的数量；取不到（无权限、未缓存的类型）为 undefined */
const countOf = async (clusterId: string, gvr: GVR, namespace: string) => {
  try {
    const res = await listResources(
      clusterId,
      { ...gvr, namespace, pageSize: 1 },
      { silent: true },
    );
    return res.total >= 0 ? res.total : undefined;
  } catch {
    return undefined;
  }
};

const NO_RESOURCE_STATUS: NamespaceResourceStatus = {};

/** 概览页签：命名空间里各类资源的数量 */
const fetchResourceStatus = async (
  clusterId: string,
  name: string,
): Promise<NamespaceResourceStatus> => {
  const counts = await Promise.all(
    COUNTED.map(([, gvr]) => countOf(clusterId, gvr, name)),
  );
  return Object.fromEntries(
    COUNTED.map(([key], index) => [key, counts[index]]),
  );
};

/** 配额页签：命名空间的资源配额与默认容器配额 */
const fetchQuotaSummary = async (clusterId: string, name: string) => {
  const objectsOf = async (gvr: GVR) => {
    // 列不出来（无权限等）时抛出：页签显示错误，而不是「未设置配额」
    const { rows } = await listRowsStrict(clusterId, gvr, name);
    const objects = await Promise.all(
      rows.map((row) => fetchObject(clusterId, gvr, row.name, name)),
    );
    return objects.filter((item) => item !== undefined);
  };
  const [quotas, limitRanges] = await Promise.all([
    objectsOf(QUOTA),
    objectsOf(LIMIT_RANGE),
  ]);
  return buildQuotaSummary(quotas, limitRanges);
};

const NamespaceDetail = ({
  clusterId,
  name,
  tab: initialTab,
}: NamespaceDetailProps) => {
  const t = useT();
  const clusterName = useClusterName();
  const ref = useMemo<ResourceRef>(() => ({ ...GVRS.namespace, name }), [name]);
  const { data, loading, error } = useObject(clusterId, ref);
  const [tab, setTab] = useState(initialTab ?? 'overview');
  // 两个页签的数据随页面一起取；换集群重新取数期间保留已有内容
  const {
    data: resourceStatus = NO_RESOURCE_STATUS,
    isFetching: statusLoading,
  } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['k8s', 'detail', 'namespace', 'resourceStatus', clusterId, name],
    queryFn: () => fetchResourceStatus(clusterId, name),
    placeholderData: (previous) => previous,
  });
  const quotaQuery = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['k8s', 'detail', 'namespace', 'quotaSummary', clusterId, name],
    queryFn: () => fetchQuotaSummary(clusterId, name),
    placeholderData: (previous) => previous,
  });
  const quotaSummary = quotaQuery.data ?? EMPTY_QUOTA_SUMMARY;
  const quotaLoading = quotaQuery.isFetching;
  const quotaError = useLoadError(quotaQuery);
  const object = data?.object;

  const phase = object?.metadata?.deletionTimestamp
    ? 'Terminating'
    : (object?.status?.phase as string | undefined);

  return (
    <DetailShell
      loading={loading}
      error={error}
      ready={Boolean(object)}
      emptyText={t('pages.k8s.detail.namespace.notFound')}
      activeTab={tab}
      onTabChange={setTab}
      basicInfo={
        <ProDescriptions
          column={2}
          emptyText={t('common.empty')}
          style={{ flex: 1, minWidth: 420 }}
          dataSource={{ name }}
          columns={[
            {
              title: t('pages.k8s.column.name'),
              dataIndex: 'name',
              copyable: true,
            },
            {
              title: t('common.column.status'),
              key: 'status',
              render: () => (
                <StatusDot
                  label={getNamespaceStatusLabel(phase)}
                  type={getNamespaceStatusType(phase)}
                />
              ),
            },
            {
              title: 'UID',
              key: 'uid',
              render: () => data?.uid || t('common.empty'),
            },
            {
              title: t('common.column.createTime'),
              key: 'createTime',
              render: () =>
                formatTime(object?.metadata?.creationTimestamp) ||
                t('common.empty'),
            },
          ]}
        />
      }
      tabs={[
        {
          key: 'overview',
          label: t('pages.k8s.detail.tab.overview'),
          children: (
            <ResourceOverview
              loading={statusLoading}
              resourceStatus={resourceStatus}
            />
          ),
        },
        {
          key: 'pods',
          label: t('pages.k8s.kind.Pod'),
          children: (
            <>
              {clusterName && (
                <TelemetryLink
                  signal="log"
                  className="mb-2 inline-block"
                  ctx={{ cluster: clusterName, namespace: name }}
                >
                  {t('pages.telemetry.link.historyLogs')}
                </TelemetryLink>
              )}
              <PodList clusterId={clusterId} namespace={name} />
            </>
          ),
        },
        {
          key: 'quota',
          label: t('pages.k8s.action.quota'),
          children: (
            <QuotaOverview
              loading={quotaLoading}
              quotaSummary={quotaSummary}
              error={quotaError}
              onRetry={() => void quotaQuery.refetch()}
            />
          ),
        },
        {
          key: 'metadata',
          label: t('pages.k8s.detail.tab.metadata'),
          children: (
            <Metadata
              labels={object?.metadata?.labels}
              annotations={object?.metadata?.annotations}
            />
          ),
        },
        {
          key: 'events',
          label: t('pages.k8s.detail.tab.events'),
          children: <EventTable clusterId={clusterId} compact target={ref} />,
        },
      ]}
    ></DetailShell>
  );
};

export default NamespaceDetail;
