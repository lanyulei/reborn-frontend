import {
  ClusterOutlined,
  CodeOutlined,
  DatabaseOutlined,
  EditOutlined,
  FileTextOutlined,
  HddOutlined,
  RightOutlined,
} from '@ant-design/icons';
import { Button, Empty, Tooltip } from 'antd';
import { createStyles } from 'antd-style';
import { useState } from 'react';
import { statusLabel } from '@/features/k8s/statusText';
import { type Translate, useT } from '@/utils/i18n';
import SubTitle from '../shared/SubTitle';
import { formatValue } from './helpers';
import {
  getPodResizeDisabledReason,
  getResizePolicy,
  hasSameResourceValue,
} from './podResizeHelpers';
import type {
  ClusterNodePodContainer,
  ClusterNodePodContainerPort,
  ClusterNodePodContainerResources,
  ClusterNodePodItem,
  ClusterNodePodVolume,
} from './types';

const useStyles = createStyles(({ token }) => ({
  resourceStatus: {
    display: 'flex',
    flexDirection: 'column',
    gap: token.marginMD,
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: token.marginSM,
  },
  /* 一个容器一块：上面是概要行（名称 / 镜像 / 状态 / 重启 / 端口），下面是可折叠的资源明细 */
  containerBlock: {
    border: `1px solid ${token.colorBorderSecondary}`,
    borderRadius: token.borderRadiusLG,
    backgroundColor: token.colorFillQuaternary,
  },
  containerItem: {
    display: 'grid',
    gridTemplateColumns: 'minmax(280px, 1fr) 140px 140px 180px auto',
    gap: token.marginLG,
    alignItems: 'center',
    minHeight: 64,
    padding: `${token.paddingSM}px ${token.padding}px`,

    '@media (max-width: 992px)': {
      gridTemplateColumns: '1fr 1fr',
      alignItems: 'start',
    },

    '@media (max-width: 576px)': {
      gridTemplateColumns: '1fr',
    },
  },
  /* 四列：第一行 CPU（期望 / 实际 / 分配 / 策略），第二行内存，上下同列对应 */
  resourceGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
    gap: token.marginSM,
    margin: `0 ${token.padding}px ${token.paddingSM}px`,
    padding: `${token.paddingSM}px ${token.padding}px`,
    border: `1px solid ${token.colorBorderSecondary}`,
    borderRadius: token.borderRadius,
    backgroundColor: token.colorBgContainer,

    '@media (max-width: 992px)': {
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    },

    '@media (max-width: 576px)': {
      gridTemplateColumns: '1fr',
    },
  },
  resourceItem: {
    minWidth: 0,
  },
  resourceValue: {
    overflow: 'hidden',
    color: token.colorText,
    fontSize: token.fontSizeSM,
    fontWeight: 'normal',
    lineHeight: token.lineHeight,
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  resourceChanged: {
    color: token.colorWarning,
  },
  containerMain: {
    display: 'flex',
    alignItems: 'center',
    gap: token.marginMD,
    minWidth: 0,
  },
  iconWrap: {
    position: 'relative',
    flex: '0 0 auto',
    width: 36,
    height: 36,
    color: token.colorTextSecondary,
    fontSize: 28,
    lineHeight: '36px',
    textAlign: 'center',
  },
  statusBadge: {
    position: 'absolute',
    right: 1,
    bottom: 0,
    width: 8,
    height: 8,
    border: `2px solid ${token.colorBgContainer}`,
    borderRadius: '50%',
    backgroundColor: token.colorSuccess,
  },
  content: {
    minWidth: 0,
  },
  titleRow: {
    display: 'flex',
    alignItems: 'center',
    gap: token.marginXS,
    minWidth: 0,
  },
  name: {
    minWidth: 0,
    overflow: 'hidden',
    color: token.colorText,
    fontSize: token.fontSize,
    fontWeight: 500,
    lineHeight: 1.5,
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  trigger: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 20,
    height: 20,
    padding: 0,
    border: 0,
    backgroundColor: 'transparent',
    color: token.colorTextSecondary,
    cursor: 'default',
    fontSize: 13,
    lineHeight: 1,
  },
  triggerButton: {
    '&.ant-btn': {
      minWidth: 20,
      color: token.colorTextSecondary,
      boxShadow: 'none',
    },
    '&.ant-btn-icon-only': {
      width: 20,
    },
    '&:not(:disabled)': {
      cursor: 'pointer',
    },
  },
  toggleIcon: {
    fontSize: token.fontSizeSM,
    transition: `transform ${token.motionDurationMid}`,
  },
  toggleIconOpen: {
    transform: 'rotate(90deg)',
  },
  image: {
    marginTop: 2,
    overflow: 'hidden',
    color: token.colorTextTertiary,
    fontSize: token.fontSizeSM,
    lineHeight: 1.5,
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  metricValue: {
    overflow: 'hidden',
    color: token.colorText,
    fontSize: token.fontSize,
    fontWeight: 'normal',
    lineHeight: 1.5,
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  metricLabel: {
    marginTop: 2,
    color: token.colorTextTertiary,
    fontSize: token.fontSizeSM,
    lineHeight: 1.5,
  },
  /* 卷一节的名称 / 来源不加粗（容器一节的同名样式是加粗的） */
  regular: {
    fontWeight: 'normal',
  },
  volumeItem: {
    padding: `${token.paddingSM}px ${token.padding}px`,
    border: `1px solid ${token.colorBorderSecondary}`,
    borderRadius: token.borderRadiusLG,
    backgroundColor: token.colorBgContainer,
  },
  volumeHeader: {
    display: 'grid',
    gridTemplateColumns: 'minmax(260px, 1fr) minmax(260px, 1fr)',
    gap: token.marginLG,
    alignItems: 'center',

    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr',
      gap: token.marginSM,
    },
  },
  volumeMain: {
    display: 'flex',
    alignItems: 'center',
    gap: token.marginMD,
    minWidth: 0,
  },
  volumeIcon: {
    flex: '0 0 auto',
    color: token.colorTextSecondary,
    fontSize: 32,
  },
  volumeMounts: {
    display: 'flex',
    flexDirection: 'column',
    gap: 10,
    marginTop: token.marginSM,
  },
  mountItem: {
    display: 'grid',
    gridTemplateColumns: 'minmax(160px, 220px) minmax(0, 1fr)',
    gap: token.marginMD,
    alignItems: 'center',
    minHeight: 36,
    padding: `0 ${token.paddingSM}px`,
    border: `1px solid ${token.colorBorderSecondary}`,
    borderRadius: token.borderRadius,
    backgroundColor: token.colorFillQuaternary,

    '@media (max-width: 576px)': {
      gridTemplateColumns: '1fr',
      padding: `${token.paddingSM}px`,
    },
  },
  mountContainer: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: token.marginXS,
    minWidth: 0,
    color: token.colorText,
  },
  mountPath: {
    minWidth: 0,
    overflow: 'hidden',
    color: token.colorText,
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
}));

/** 容器数不超过这个值时，资源明细缺省全部展开；更多时只展开第一个 */
const EXPAND_ALL_MAX = 3;

type PodResourceStatusProps = {
  pod?: ClusterNodePodItem;
  onResize?: (container: ClusterNodePodContainer) => void;
  /** 查看某个容器的日志 / 进入终端；不传则不显示入口 */
  onLog?: (container: ClusterNodePodContainer) => void;
  onTerminal?: (container: ClusterNodePodContainer) => void;
};

const formatContainerPorts = (
  t: Translate,
  ports?: ClusterNodePodContainerPort[],
) => {
  if (!ports || ports.length === 0) {
    return t('common.empty');
  }

  return ports
    .map((port) =>
      port.container_port
        ? `${port.container_port}/${port.protocol || 'TCP'}`
        : undefined,
    )
    .filter(Boolean)
    .join('、');
};

const getVolumeSource = (t: Translate, volume: ClusterNodePodVolume) =>
  volume.source_path || volume.source_name || volume.type || t('common.empty');

const getVolumeMounts = (pod: ClusterNodePodItem, volumeName?: string) =>
  (pod.containers || []).flatMap((container) =>
    (container.volume_mounts || [])
      .filter((mount) => mount.name === volumeName)
      .map((mount) => ({
        container: container.name,
        mount,
      })),
  );

const getResourcePair = (
  t: Translate,
  resources: ClusterNodePodContainerResources | undefined,
  resourceName: 'cpu' | 'memory',
) => {
  const request = resources?.requests?.[resourceName];
  const limit = resources?.limits?.[resourceName];

  if (!request && !limit) {
    return t('common.empty');
  }

  return `${request || t('pages.k8s.detail.noRequest')} / ${
    limit || t('pages.k8s.detail.noLimit')
  }`;
};

const pickSingleResource = (
  resources: ClusterNodePodContainerResources | undefined,
  resourceName: 'cpu' | 'memory',
) => ({
  requests: {
    [resourceName]: resources?.requests?.[resourceName] || '',
  },
  limits: {
    [resourceName]: resources?.limits?.[resourceName] || '',
  },
});

const isResourceSynced = (
  container: ClusterNodePodContainer,
  resourceName: 'cpu' | 'memory',
) =>
  hasSameResourceValue(
    pickSingleResource(container.resources, resourceName),
    pickSingleResource(container.status_resources, resourceName),
  );

const PodResourceStatus = ({
  pod,
  onResize,
  onLog,
  onTerminal,
}: PodResourceStatusProps) => {
  const t = useT();
  const { styles, cx } = useStyles();
  // 用户手动展开 / 收起过的容器（按名称记）；没动过的按缺省：容器不多时全部展开，多了只展开第一个
  const [toggled, setToggled] = useState<Record<string, boolean>>({});

  if (!pod) {
    return <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />;
  }

  return (
    <div className={styles.resourceStatus}>
      <div>
        <SubTitle>{t('pages.k8s.detail.containers')}</SubTitle>
        {pod.containers && pod.containers.length > 0 ? (
          <div className={styles.list}>
            {pod.containers.map((container, index) => {
              const key = container.name ?? String(index);
              const expanded =
                toggled[key] ??
                ((pod.containers?.length ?? 0) <= EXPAND_ALL_MAX ||
                  index === 0);
              const toggleLabel = t(
                expanded
                  ? 'pages.k8s.detail.pod.collapseResources'
                  : 'pages.k8s.detail.pod.expandResources',
              );
              const resizeDisabledReason = getPodResizeDisabledReason(
                pod,
                container,
              );
              const resizeActionDisabled =
                Boolean(resizeDisabledReason) || !onResize;
              const cpuSynced = isResourceSynced(container, 'cpu');
              const memorySynced = isResourceSynced(container, 'memory');

              return (
                <div className={styles.containerBlock} key={container.name}>
                  <div className={styles.containerItem}>
                    <div className={styles.containerMain}>
                      <div className={styles.iconWrap}>
                        <ClusterOutlined />
                        <span className={styles.statusBadge} />
                      </div>
                      <div className={styles.content}>
                        <div className={styles.titleRow}>
                          <Tooltip title={container.name || t('common.empty')}>
                            <div className={styles.name}>
                              {container.name || t('common.empty')}
                            </div>
                          </Tooltip>
                          {onLog && (
                            <Tooltip
                              title={t('pages.k8s.detail.pod.containerLogs')}
                            >
                              <Button
                                aria-label={t(
                                  'pages.k8s.detail.pod.containerLogs',
                                )}
                                className={[
                                  styles.trigger,
                                  styles.triggerButton,
                                ].join(' ')}
                                icon={<FileTextOutlined />}
                                type="text"
                                onClick={() => onLog(container)}
                              />
                            </Tooltip>
                          )}
                          {onTerminal && (
                            <Tooltip title={t('pages.k8s.action.terminal')}>
                              <Button
                                aria-label={t('pages.k8s.action.terminal')}
                                className={[
                                  styles.trigger,
                                  styles.triggerButton,
                                ].join(' ')}
                                disabled={container.status !== 'Running'}
                                icon={<CodeOutlined />}
                                type="text"
                                onClick={() => onTerminal(container)}
                              />
                            </Tooltip>
                          )}
                          <Tooltip
                            title={
                              resizeDisabledReason ||
                              (onResize
                                ? t('pages.k8s.detail.resize.action')
                                : t('pages.k8s.detail.resize.noPermission'))
                            }
                          >
                            <Button
                              aria-label={t('pages.k8s.detail.resize.action')}
                              className={[
                                styles.trigger,
                                styles.triggerButton,
                              ].join(' ')}
                              disabled={resizeActionDisabled}
                              icon={<EditOutlined />}
                              type="text"
                              onClick={() => onResize?.(container)}
                            />
                          </Tooltip>
                        </div>
                        <Tooltip title={container.image || t('common.empty')}>
                          <div className={styles.image}>
                            {t('pages.k8s.detail.pod.image', {
                              image: container.image || t('common.empty'),
                            })}
                          </div>
                        </Tooltip>
                      </div>
                    </div>
                    <div>
                      <div className={styles.metricValue}>
                        {statusLabel(container.status) || t('common.empty')}
                      </div>
                      <div className={styles.metricLabel}>
                        {t('common.column.status')}
                      </div>
                    </div>
                    <div>
                      <div className={styles.metricValue}>
                        {container.restart_count || 0}
                      </div>
                      <div className={styles.metricLabel}>
                        {t('pages.k8s.detail.restarts')}
                      </div>
                    </div>
                    <div>
                      <Tooltip title={formatContainerPorts(t, container.ports)}>
                        <div className={styles.metricValue}>
                          {formatContainerPorts(t, container.ports)}
                        </div>
                      </Tooltip>
                      <div className={styles.metricLabel}>
                        {t('pages.k8s.detail.ports')}
                      </div>
                    </div>
                    <Tooltip title={toggleLabel}>
                      <Button
                        aria-expanded={expanded}
                        aria-label={toggleLabel}
                        icon={
                          <RightOutlined
                            className={cx(
                              styles.toggleIcon,
                              expanded && styles.toggleIconOpen,
                            )}
                          />
                        }
                        size="small"
                        type="text"
                        onClick={() =>
                          setToggled((all) => ({ ...all, [key]: !expanded }))
                        }
                      />
                    </Tooltip>
                  </div>
                  {expanded && (
                    <div className={styles.resourceGrid}>
                      <div className={styles.resourceItem}>
                        <div
                          className={[
                            styles.resourceValue,
                            cpuSynced ? '' : styles.resourceChanged,
                          ].join(' ')}
                        >
                          {getResourcePair(t, container.resources, 'cpu')}
                        </div>
                        <div className={styles.metricLabel}>
                          {t('pages.k8s.detail.pod.desiredCpu')}
                        </div>
                      </div>
                      <div className={styles.resourceItem}>
                        <div
                          className={[
                            styles.resourceValue,
                            cpuSynced ? '' : styles.resourceChanged,
                          ].join(' ')}
                        >
                          {getResourcePair(
                            t,
                            container.status_resources,
                            'cpu',
                          )}
                        </div>
                        <div className={styles.metricLabel}>
                          {t('pages.k8s.detail.pod.actualCpu')}
                        </div>
                      </div>
                      <div className={styles.resourceItem}>
                        <div className={styles.resourceValue}>
                          {container.allocated_resources?.cpu ||
                            t('common.empty')}
                        </div>
                        <div className={styles.metricLabel}>
                          {t('pages.k8s.detail.pod.allocatedCpu')}
                        </div>
                      </div>
                      <div className={styles.resourceItem}>
                        <div className={styles.resourceValue}>
                          {getResizePolicy(container, 'cpu') ||
                            t('common.empty')}
                        </div>
                        <div className={styles.metricLabel}>
                          {t('pages.k8s.detail.pod.cpuPolicy')}
                        </div>
                      </div>
                      <div className={styles.resourceItem}>
                        <div
                          className={[
                            styles.resourceValue,
                            memorySynced ? '' : styles.resourceChanged,
                          ].join(' ')}
                        >
                          {getResourcePair(t, container.resources, 'memory')}
                        </div>
                        <div className={styles.metricLabel}>
                          {t('pages.k8s.detail.pod.desiredMemory')}
                        </div>
                      </div>
                      <div className={styles.resourceItem}>
                        <div
                          className={[
                            styles.resourceValue,
                            memorySynced ? '' : styles.resourceChanged,
                          ].join(' ')}
                        >
                          {getResourcePair(
                            t,
                            container.status_resources,
                            'memory',
                          )}
                        </div>
                        <div className={styles.metricLabel}>
                          {t('pages.k8s.detail.pod.actualMemory')}
                        </div>
                      </div>
                      <div className={styles.resourceItem}>
                        <div className={styles.resourceValue}>
                          {container.allocated_resources?.memory ||
                            t('common.empty')}
                        </div>
                        <div className={styles.metricLabel}>
                          {t('pages.k8s.detail.pod.allocatedMemory')}
                        </div>
                      </div>
                      <div className={styles.resourceItem}>
                        <div className={styles.resourceValue}>
                          {getResizePolicy(container, 'memory') ||
                            t('common.empty')}
                        </div>
                        <div className={styles.metricLabel}>
                          {t('pages.k8s.detail.pod.memoryPolicy')}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={t('pages.k8s.detail.container.empty')}
          />
        )}
      </div>
      <div>
        <SubTitle>{t('pages.k8s.detail.pod.volumes')}</SubTitle>
        {pod.volumes && pod.volumes.length > 0 ? (
          <div className={styles.list}>
            {pod.volumes.map((volume) => {
              const mounts = getVolumeMounts(pod, volume.name);

              return (
                <div className={styles.volumeItem} key={volume.name}>
                  <div className={styles.volumeHeader}>
                    <div className={styles.volumeMain}>
                      <HddOutlined className={styles.volumeIcon} />
                      <div className={styles.content}>
                        <Tooltip title={volume.name || t('common.empty')}>
                          <div className={cx(styles.name, styles.regular)}>
                            {volume.name || t('common.empty')}
                          </div>
                        </Tooltip>
                        <div className={styles.image}>
                          {t('pages.k8s.detail.container.volumeType', {
                            type: formatValue(volume.type),
                          })}
                        </div>
                      </div>
                    </div>
                    <div>
                      <Tooltip title={getVolumeSource(t, volume)}>
                        <div className={cx(styles.metricValue, styles.regular)}>
                          {getVolumeSource(t, volume)}
                        </div>
                      </Tooltip>
                      <div className={styles.metricLabel}>
                        {volume.source_path
                          ? t('pages.k8s.detail.pod.path')
                          : t('pages.k8s.detail.source')}
                      </div>
                    </div>
                  </div>
                  {mounts.length > 0 ? (
                    <div className={styles.volumeMounts}>
                      {mounts.map(({ container, mount }) => (
                        <div
                          className={styles.mountItem}
                          key={`${container || '-'}-${mount.mount_path || '-'}`}
                        >
                          <span className={styles.mountContainer}>
                            <DatabaseOutlined />
                            <span>{container || t('common.empty')}</span>
                          </span>
                          <Tooltip
                            title={mount.mount_path || t('common.empty')}
                          >
                            <span className={styles.mountPath}>
                              {mount.mount_path || t('common.empty')}
                              {mount.read_only
                                ? t('pages.k8s.detail.container.readOnly')
                                : ''}
                            </span>
                          </Tooltip>
                        </div>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        ) : (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={t('pages.k8s.detail.pod.noVolumes')}
          />
        )}
      </div>
    </div>
  );
};

export default PodResourceStatus;
