// 资源详情的「概览」页签：元数据摘要、所有者、标签与注解、容器、ConfigMap / Secret 键值、Conditions
import { Button, Descriptions, Flex, Table, Tag, Typography } from 'antd';
import type React from 'react';
import { useState } from 'react';
import SectionTitle from '@/components/SectionTitle';
import {
  AgeText,
  formatTime,
  LabelTags,
  StateBadge,
  TextList,
} from '@/features/k8s/cells';
import {
  GVRS,
  isNamespaced,
  isWorkloadGVR,
  KIND_GVR,
  sameGVR,
  useKindName,
} from '@/features/k8s/meta';
import { revealSecret } from '@/services/k8s/resource';
import type {
  GVR,
  K8sObject,
  ObjectResult,
  SecretReveal,
} from '@/services/k8s/typings';
import { usePermissions } from '@/services/system/permissions';
import { useT } from '@/utils/i18n';
import { isRbacGVR, RbacSection } from './RbacSection';
import { type DetailTarget, is } from './resourceDetailHelpers';
import { useK8sStyles } from './styles';
import { useTerminal } from './Terminal';

/** ConfigMap / Secret 的键值：Secret 的值掩码，持有权限时可查看明文（记入审计） */
export const DataSection: React.FC<{
  clusterId: string;
  object: K8sObject;
  secret: boolean;
}> = ({ clusterId, object, secret }) => {
  const t = useT();
  const has = usePermissions();
  const { styles } = useK8sStyles();
  const [revealed, setRevealed] = useState<SecretReveal>();
  const [loading, setLoading] = useState(false);
  const data = (object.data ?? {}) as Record<string, string>;
  const keys = Object.keys(data);
  if (keys.length === 0) return null;

  const reveal = async () => {
    setLoading(true);
    try {
      setRevealed(
        await revealSecret(
          clusterId,
          object.metadata?.namespace ?? '',
          object.metadata?.name ?? '',
        ),
      );
    } catch {
      // 已由请求层提示
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SectionTitle>{t('pages.k8s.detail.data')}</SectionTitle>
      {secret && has('k8s.config.secret_reveal') && (
        <Flex gap={12} align="center" style={{ marginBottom: 12 }}>
          {revealed ? (
            <Button size="small" onClick={() => setRevealed(undefined)}>
              {t('pages.k8s.secret.hide')}
            </Button>
          ) : (
            <Button size="small" loading={loading} onClick={reveal}>
              {t('pages.k8s.secret.reveal')}
            </Button>
          )}
          <span className={styles.secondary}>
            {t('pages.k8s.secret.reveal.hint')}
          </span>
        </Flex>
      )}
      {keys.map((key) => {
        const binary = revealed?.binary?.includes(key);
        const value = secret
          ? revealed
            ? (revealed.data?.[key] ?? '')
            : '******'
          : String(data[key]);
        return (
          <div key={key} style={{ marginBottom: 12 }}>
            <Typography.Text type="secondary">{key}</Typography.Text>
            {binary && (
              <Tag style={{ marginInlineStart: 8 }}>
                {t('pages.k8s.secret.binary')}
              </Tag>
            )}
            <Typography.Paragraph
              className={styles.codeBlock}
              copyable={!secret || revealed ? { text: value } : false}
              style={{ marginTop: 4, marginBottom: 0 }}
            >
              {value}
            </Typography.Paragraph>
          </div>
        );
      })}
    </>
  );
};

interface ContainerStatus {
  name: string;
  ready?: boolean;
  restartCount?: number;
  image?: string;
  state?: Record<
    string,
    { reason?: string; message?: string; exitCode?: number }
  >;
  lastState?: Record<
    string,
    {
      reason?: string;
      exitCode?: number;
      finishedAt?: string;
      message?: string;
    }
  >;
}

/** Pod 的容器状态：当前状态、重启次数、上次终止原因与退出码；可直接进终端 */
const PodContainers: React.FC<{ clusterId: string; object: K8sObject }> = ({
  clusterId,
  object,
}) => {
  const t = useT();
  const has = usePermissions();
  const terminal = useTerminal();
  const statuses: ContainerStatus[] = [
    ...(object.status?.initContainerStatuses ?? []),
    ...(object.status?.containerStatuses ?? []),
  ];
  if (statuses.length === 0) return null;
  return (
    <>
      <SectionTitle>{t('pages.k8s.detail.containers')}</SectionTitle>
      <Table<ContainerStatus>
        size="small"
        rowKey="name"
        pagination={false}
        dataSource={statuses}
        columns={[
          { title: t('pages.k8s.column.container'), dataIndex: 'name' },
          {
            title: t('common.column.status'),
            key: 'state',
            render: (_, item) => {
              const [kind, detail] = Object.entries(item.state ?? {})[0] ?? [];
              const state =
                kind === 'running'
                  ? item.ready
                    ? 'ok'
                    : 'pending'
                  : kind === 'terminated'
                    ? detail?.exitCode === 0
                      ? 'done'
                      : 'abnormal'
                    : kind === 'waiting' &&
                        detail?.reason &&
                        detail.reason !== 'ContainerCreating' &&
                        detail.reason !== 'PodInitializing'
                      ? 'abnormal'
                      : 'pending';
              return (
                <StateBadge
                  state={state}
                  text={detail?.reason || kind}
                  reason={detail?.message}
                />
              );
            },
          },
          {
            title: t('pages.k8s.detail.restarts'),
            dataIndex: 'restartCount',
            width: 90,
          },
          {
            title: t('pages.k8s.detail.lastTermination'),
            key: 'last',
            render: (_, item) => {
              const last = item.lastState?.terminated;
              return last
                ? `${last.reason ?? ''} (exit ${last.exitCode ?? '?'}) ${formatTime(last.finishedAt)}`
                : t('common.empty');
            },
          },
          {
            title: t('pages.k8s.column.image'),
            dataIndex: 'image',
            render: (_, item) => (
              <TextList value={item.image ? [item.image] : []} />
            ),
          },
          {
            title: t('common.column.action'),
            key: 'action',
            width: 80,
            render: (_, item) =>
              has('k8s.workload.exec') &&
              item.state?.running && (
                <a
                  onClick={() =>
                    terminal.open({
                      clusterId,
                      namespace: object.metadata?.namespace ?? '',
                      pod: object.metadata?.name ?? '',
                      container: item.name,
                    })
                  }
                >
                  {t('pages.k8s.action.terminal')}
                </a>
              ),
          },
        ]}
      />
    </>
  );
};

interface ContainerSpec {
  name: string;
  image?: string;
  ports?: { containerPort?: number; protocol?: string }[];
  resources?: {
    requests?: Record<string, string>;
    limits?: Record<string, string>;
  };
}

/** 工作负载 Pod 模板里的容器：镜像、端口、资源 */
const TemplateContainers: React.FC<{ gvr: GVR; object: K8sObject }> = ({
  gvr,
  object,
}) => {
  const t = useT();
  const spec = sameGVR(gvr, GVRS.cronJob)
    ? object.spec?.jobTemplate?.spec?.template?.spec
    : object.spec?.template?.spec;
  const containers: ContainerSpec[] = [
    ...(spec?.initContainers ?? []),
    ...(spec?.containers ?? []),
  ];
  if (containers.length === 0) return null;
  const quantity = (value?: Record<string, string>) =>
    value
      ? Object.entries(value)
          .map(([key, v]) => `${key}=${v}`)
          .join(' ')
      : t('common.empty');
  return (
    <>
      <SectionTitle>{t('pages.k8s.detail.containers')}</SectionTitle>
      <Table<ContainerSpec>
        size="small"
        rowKey="name"
        pagination={false}
        dataSource={containers}
        columns={[
          { title: t('pages.k8s.column.container'), dataIndex: 'name' },
          {
            title: t('pages.k8s.column.image'),
            dataIndex: 'image',
            render: (_, item) => (
              <TextList value={item.image ? [item.image] : []} />
            ),
          },
          {
            title: t('pages.k8s.detail.ports'),
            key: 'ports',
            render: (_, item) =>
              (item.ports ?? [])
                .map(
                  (port) => `${port.containerPort}/${port.protocol ?? 'TCP'}`,
                )
                .join(', ') || t('common.empty'),
          },
          {
            title: t('pages.k8s.detail.requests'),
            key: 'requests',
            render: (_, item) => quantity(item.resources?.requests),
          },
          {
            title: t('pages.k8s.detail.limits'),
            key: 'limits',
            render: (_, item) => quantity(item.resources?.limits),
          },
        ]}
      />
    </>
  );
};

interface Condition {
  type: string;
  status?: string;
  reason?: string;
  message?: string;
  lastTransitionTime?: string;
}

export const Overview: React.FC<{
  clusterId: string;
  gvr: GVR;
  data: ObjectResult;
  onOpen: (target: DetailTarget) => void;
}> = ({ clusterId, gvr, data, onOpen }) => {
  const t = useT();
  const kindName = useKindName();
  const { object } = data;
  const meta = object.metadata ?? {};
  const conditions: Condition[] = Array.isArray(object.status?.conditions)
    ? object.status.conditions
    : [];
  const summary: { key: string; label: string; children: React.ReactNode }[] = [
    { key: 'name', label: t('pages.k8s.column.name'), children: meta.name },
    ...(meta.namespace
      ? [
          {
            key: 'namespace',
            label: t('pages.k8s.column.namespace'),
            children: meta.namespace,
          },
        ]
      : []),
    {
      key: 'kind',
      label: 'Kind',
      children: `${object.apiVersion} / ${data.kind}`,
    },
    {
      key: 'created',
      label: t('common.column.createTime'),
      children: formatTime(meta.creationTimestamp),
    },
    { key: 'uid', label: 'UID', children: data.uid },
  ];
  if (meta.deletionTimestamp) {
    summary.push({
      key: 'deleting',
      label: t('pages.k8s.detail.deleting'),
      children: <Tag color="warning">{formatTime(meta.deletionTimestamp)}</Tag>,
    });
  }
  if (typeof object.spec?.replicas === 'number') {
    summary.push({
      key: 'replicas',
      label: t('pages.k8s.detail.replicas'),
      children: `${object.status?.readyReplicas ?? 0} / ${object.spec.replicas}`,
    });
  }
  if (object.spec?.strategy?.type || object.spec?.updateStrategy?.type) {
    summary.push({
      key: 'strategy',
      label: t('pages.k8s.detail.strategy'),
      children: object.spec.strategy?.type ?? object.spec.updateStrategy?.type,
    });
  }
  if (object.spec?.paused === true) {
    summary.push({
      key: 'paused',
      label: t('pages.k8s.detail.rollout'),
      children: <Tag color="warning">{t('pages.k8s.detail.paused')}</Tag>,
    });
  }
  if (sameGVR(gvr, GVRS.cronJob)) {
    summary.push(
      {
        key: 'schedule',
        label: t('pages.k8s.detail.schedule'),
        children: object.spec?.schedule,
      },
      {
        key: 'suspend',
        label: t('pages.k8s.detail.suspend'),
        children: object.spec?.suspend ? t('pages.k8s.yes') : t('pages.k8s.no'),
      },
    );
  }
  if (sameGVR(gvr, GVRS.pod)) {
    summary.push(
      {
        key: 'phase',
        label: t('pages.k8s.detail.phase'),
        children: object.status?.phase,
      },
      {
        key: 'node',
        label: t('pages.k8s.detail.node'),
        children: object.spec?.nodeName,
      },
      { key: 'podIP', label: 'Pod IP', children: object.status?.podIP },
    );
  }
  if (sameGVR(gvr, GVRS.node) && object.spec?.unschedulable) {
    summary.push({
      key: 'unschedulable',
      label: t('pages.k8s.detail.scheduling'),
      children: (
        <Tag color="warning">{t('pages.k8s.detail.unschedulable')}</Tag>
      ),
    });
  }
  const owners = meta.ownerReferences ?? [];

  return (
    <>
      <Descriptions
        bordered
        size="small"
        column={2}
        styles={{ label: { width: 130, whiteSpace: 'nowrap' } }}
        items={summary.map((item) => ({
          ...item,
          children: item.children || t('common.empty'),
        }))}
      />
      {owners.length > 0 && (
        <>
          <SectionTitle>{t('pages.k8s.detail.owners')}</SectionTitle>
          <Flex gap={8} wrap>
            {owners.map((owner) => {
              const target = KIND_GVR[owner.kind ?? ''];
              const text = `${kindName(owner.kind)}/${owner.name}`;
              return target && owner.name ? (
                <a
                  key={owner.uid}
                  onClick={() =>
                    onOpen({
                      gvr: target,
                      namespace: isNamespaced(target)
                        ? meta.namespace
                        : undefined,
                      name: owner.name ?? '',
                    })
                  }
                >
                  {text}
                </a>
              ) : (
                <span key={owner.uid}>{text}</span>
              );
            })}
          </Flex>
        </>
      )}
      <SectionTitle>{t('pages.k8s.detail.labels')}</SectionTitle>
      <LabelTags value={meta.labels} max={0} />
      <SectionTitle>{t('pages.k8s.detail.annotations')}</SectionTitle>
      <LabelTags value={meta.annotations} max={0} />
      {sameGVR(gvr, GVRS.pod) && (
        <PodContainers clusterId={clusterId} object={object} />
      )}
      {isWorkloadGVR(gvr) && !sameGVR(gvr, GVRS.pod) && (
        <TemplateContainers gvr={gvr} object={object} />
      )}
      {is(gvr, GVRS.configMap, GVRS.secret) && (
        <DataSection
          clusterId={clusterId}
          object={object}
          secret={sameGVR(gvr, GVRS.secret)}
        />
      )}
      {isRbacGVR(gvr) && (
        <RbacSection clusterId={clusterId} gvr={gvr} object={object} />
      )}
      {conditions.length > 0 && (
        <>
          <SectionTitle>Conditions</SectionTitle>
          <Table<Condition>
            size="small"
            rowKey="type"
            pagination={false}
            dataSource={conditions}
            columns={[
              { title: t('pages.k8s.event.type'), dataIndex: 'type' },
              {
                title: t('common.column.status'),
                dataIndex: 'status',
                width: 90,
              },
              { title: t('pages.k8s.event.reason'), dataIndex: 'reason' },
              { title: t('pages.k8s.event.message'), dataIndex: 'message' },
              {
                title: t('pages.k8s.event.lastTime'),
                dataIndex: 'lastTransitionTime',
                width: 100,
                render: (_, item) => (
                  <AgeText value={item.lastTransitionTime} />
                ),
              },
            ]}
          />
        </>
      )}
    </>
  );
};
