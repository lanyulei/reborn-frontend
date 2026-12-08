/**
 * 监控告警 → 容器平台的衔接（供 monitor 页面引用，改动留在 k8s 目录）：
 * K8sAlertLink：告警标签里带 cluster（及 namespace / pod / node）时，给出跳到对应资源页的链接。
 * K8s 的告警规则模板在监控告警的「从模板创建」里（Kubernetes 模板包），这里不再另给入口。
 */
import { Link, useAccess } from '@umijs/max';
import type React from 'react';
import { useMemo } from 'react';
import { useClusterOptions } from '@/services/k8s/useClusterOptions';
import { useT } from '@/utils/i18n';
import { kindPath } from './meta';

/** 集群名称 → ID 的投影：复用共享缓存（同 key 不同投影，不另立缓存） */
const useClusterNameIndex = (): Record<string, string> => {
  const { data: clusterItems } = useClusterOptions();
  return useMemo(
    () => Object.fromEntries((clusterItems ?? []).map((c) => [c.name, c.id])),
    [clusterItems],
  );
};

export const K8sAlertLink: React.FC<{
  labels?: Record<string, string>;
}> = ({ labels }) => {
  const t = useT();
  const access = useAccess() as Record<string, unknown>;
  const clusterIndex = useClusterNameIndex();
  const cluster = labels?.cluster;
  const allowed = Boolean(access.canK8sWorkload || access.canK8sCluster);
  const clusterId = cluster && allowed ? clusterIndex[cluster] : undefined;
  if (!clusterId || !labels) return null;

  const ns = labels.namespace;
  let to: string | undefined;
  if (labels.pod && ns && access.canK8sWorkload) {
    to = kindPath('Pod', clusterId, ns);
  } else if (labels.deployment && access.canK8sWorkload) {
    to = kindPath('Deployment', clusterId, ns);
  } else if (labels.statefulset && access.canK8sWorkload) {
    to = kindPath('StatefulSet', clusterId, ns);
  } else if (labels.daemonset && access.canK8sWorkload) {
    to = kindPath('DaemonSet', clusterId, ns);
  } else if (labels.node && access.canK8sCluster) {
    to = kindPath('Node', clusterId);
  } else if (ns && access.canK8sWorkload) {
    to = kindPath('Deployment', clusterId, ns);
  }
  if (!to) return null;
  return (
    <div style={{ marginTop: 8 }}>
      <Link to={to}>{t('pages.k8s.alertLink')}</Link>
    </div>
  );
};
