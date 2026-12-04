// 资源详情用到的对象读取小工具：节点内网 IP、GVR 判定、标签选择器、容器列表
import { GVRS, sameGVR } from '@/features/k8s/meta';
import type { GVR, K8sObject } from '@/services/k8s/typings';
import type { DetailTab } from './actions';
import type { LogContainer } from './LogViewer';

/** 详情抽屉要打开的对象（可指定初始页签） */
export interface DetailTarget {
  gvr: GVR;
  namespace?: string;
  name: string;
  tab?: DetailTab;
}

/** 节点的内网 IP（status.addresses 里的 InternalIP） */
export const nodeInternalIP = (object: K8sObject): string | undefined => {
  const addresses = object.status?.addresses;
  if (!Array.isArray(addresses)) return undefined;
  return addresses.find(
    (a: { type?: string; address?: string }) => a.type === 'InternalIP',
  )?.address;
};

export const is = (gvr: GVR, ...list: GVR[]) =>
  list.some((item) => sameGVR(gvr, item));

/** matchLabels → 标签选择器；有 matchExpressions 时无法简单表达，返回 undefined */
export const selectorOf = (gvr: GVR, object: K8sObject): string | undefined => {
  const selector = sameGVR(gvr, GVRS.service)
    ? object.spec?.selector
    : object.spec?.selector?.matchLabels;
  if (!selector || typeof selector !== 'object') return undefined;
  const pairs = Object.entries(selector as Record<string, string>);
  return pairs.length > 0
    ? pairs.map(([key, value]) => `${key}=${value}`).join(',')
    : undefined;
};

export const containersOf = (gvr: GVR, object: K8sObject): LogContainer[] => {
  const spec = sameGVR(gvr, GVRS.pod)
    ? object.spec
    : sameGVR(gvr, GVRS.cronJob)
      ? object.spec?.jobTemplate?.spec?.template?.spec
      : object.spec?.template?.spec;
  const names = (list: unknown, init: boolean): LogContainer[] =>
    Array.isArray(list)
      ? list.map((item: { name: string }) => ({ name: item.name, init }))
      : [];
  return [
    ...names(spec?.containers, false),
    ...names(spec?.initContainers, true),
  ];
};
