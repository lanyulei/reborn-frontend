/**
 * 容器组的健康检查与启动命令：按容器列出就绪 / 存活 / 启动探针（方式、目标、各项参数），
 * 以及启动命令与参数。卡片样式与「调度信息」页签一致。
 */
import {
  ApiOutlined,
  ClusterOutlined,
  CodeOutlined,
  HeartOutlined,
  RocketOutlined,
  SafetyCertificateOutlined,
} from '@ant-design/icons';
import { Empty, Tooltip } from 'antd';
import { createStyles } from 'antd-style';
import type { ReactNode } from 'react';
import { type Translate, useT } from '@/utils/i18n';
import SubTitle from '../shared/SubTitle';
import type { ClusterNodePodContainerProbe, ClusterNodePodItem } from './types';

const useStyles = createStyles(({ token }) => ({
  wrap: {
    display: 'flex',
    flexDirection: 'column',
    gap: token.margin,
  },
  containerTitle: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: token.marginXS,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: token.marginSM,

    '@media (max-width: 1200px)': {
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    },
    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr',
    },
  },
  card: {
    display: 'flex',
    flexDirection: 'column',
    gap: token.marginSM,
    minWidth: 0,
    padding: `${token.paddingSM}px ${token.padding}px`,
    border: `1px solid ${token.colorBorderSecondary}`,
    borderRadius: token.borderRadiusLG,
    backgroundColor: token.colorFillQuaternary,
  },
  cardMuted: {
    backgroundColor: 'transparent',
    borderStyle: 'dashed',
  },
  head: {
    display: 'flex',
    alignItems: 'center',
    gap: token.marginMD,
    minWidth: 0,
  },
  icon: {
    flex: '0 0 auto',
    width: 38,
    height: 38,
    color: token.colorTextSecondary,
    fontSize: 30,
    lineHeight: '38px',
    textAlign: 'center',
  },
  iconMuted: {
    color: token.colorTextQuaternary,
  },
  content: {
    minWidth: 0,
  },
  title: {
    color: token.colorText,
    fontSize: token.fontSize,
    fontWeight: 500,
    lineHeight: 1.5,
  },
  description: {
    marginTop: 2,
    overflow: 'hidden',
    color: token.colorTextTertiary,
    fontSize: token.fontSizeSM,
    lineHeight: 1.5,
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  params: {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
    gap: token.marginXS,
    padding: `${token.paddingXS}px ${token.paddingSM}px`,
    border: `1px solid ${token.colorBorderSecondary}`,
    borderRadius: token.borderRadius,
    backgroundColor: token.colorBgContainer,
  },
  /* 未配置的探针在参数区的位置放一句作用说明：三张卡片的图标 / 标题 / 摘要始终排在同一行上，
     同行有已配置的探针而被拉高时，下半也不留空白 */
  paramsHint: {
    display: 'flex',
    flex: 1,
    alignItems: 'center',
    padding: `${token.paddingXS}px ${token.paddingSM}px`,
    border: `1px dashed ${token.colorBorderSecondary}`,
    borderRadius: token.borderRadius,
    color: token.colorTextTertiary,
    fontSize: token.fontSizeSM,
    lineHeight: 1.5,
  },
  paramValue: {
    color: token.colorText,
    fontSize: token.fontSize,
    fontWeight: 'normal',
    lineHeight: 1.5,
  },
  paramLabel: {
    color: token.colorTextTertiary,
    fontSize: token.fontSizeSM,
    lineHeight: 1.5,
    whiteSpace: 'nowrap',
  },
  /* 启动命令 / 启动参数：各占一行，左侧标题、右侧内容。两者行数往往相差很多（常见的是命令用镜像
     默认值、参数十几行），并排会把短的那张卡片拉得很高、留下大片空白 */
  command: {
    display: 'flex',
    flexDirection: 'column',
    gap: token.marginSM,
    marginTop: token.marginSM,
  },
  commandCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: token.margin,

    '@media (max-width: 768px)': {
      flexDirection: 'column',
      gap: token.marginSM,
    },
  },
  /* 标题列定宽：两行的内容左缘对齐 */
  commandHead: {
    flex: '0 0 200px',

    '@media (max-width: 768px)': {
      flex: 'none',
    },
  },
  code: {
    flex: 1,
    minWidth: 0,
    padding: `${token.paddingXS}px ${token.paddingSM}px`,
    border: `1px solid ${token.colorBorderSecondary}`,
    borderRadius: token.borderRadius,
    backgroundColor: token.colorBgContainer,
    color: token.colorText,
    fontFamily: token.fontFamilyCode,
    fontSize: token.fontSize,
    lineHeight: 1.6,
    whiteSpace: 'pre-wrap',
    wordBreak: 'break-all',
  },
}));

/** 探针类型与说明的 i18n 键；type 与 podHelpers 里生成的探针类型文案同源 */
const PROBES: { type: string; description: string; icon: ReactNode }[] = [
  {
    type: 'pages.k8s.form.readiness',
    description: 'pages.k8s.detail.probe.readiness.desc',
    icon: <SafetyCertificateOutlined />,
  },
  {
    type: 'pages.k8s.form.liveness',
    description: 'pages.k8s.detail.probe.liveness.desc',
    icon: <HeartOutlined />,
  },
  {
    type: 'pages.k8s.form.startup',
    description: 'pages.k8s.detail.probe.startup.desc',
    icon: <RocketOutlined />,
  },
];

const seconds = (t: Translate, value?: number) =>
  value === undefined ? t('common.empty') : `${value}s`;
const times = (t: Translate, value?: number) =>
  value === undefined
    ? t('common.empty')
    : t('pages.k8s.detail.probe.times', { value });

type PodHealthChecksProps = {
  pod?: ClusterNodePodItem;
};

const PodHealthChecks = ({ pod }: PodHealthChecksProps) => {
  const t = useT();
  const { styles, cx } = useStyles();
  const containers = pod?.containers ?? [];

  if (containers.length === 0) {
    return <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />;
  }

  const renderProbe = (
    item: (typeof PROBES)[number],
    probe: ClusterNodePodContainerProbe | undefined,
    /** 同一容器里有别的探针已配置（本卡片会被拉到同样高） */
    stretched: boolean,
  ) => {
    const target = probe
      ? `${probe.handler} · ${probe.detail}`
      : t('pages.k8s.detail.probe.notConfigured');
    return (
      <div
        className={cx(styles.card, !probe && styles.cardMuted)}
        key={item.type}
      >
        <div className={styles.head}>
          <div className={cx(styles.icon, !probe && styles.iconMuted)}>
            {item.icon}
          </div>
          <div className={styles.content}>
            <div className={styles.title}>{t(item.type)}</div>
            <Tooltip
              placement="topLeft"
              title={probe ? target : t(item.description)}
            >
              <div className={styles.description}>{target}</div>
            </Tooltip>
          </div>
        </div>
        {probe && (
          <div className={styles.params}>
            {[
              [
                t('pages.k8s.detail.probe.initialDelay'),
                seconds(t, probe.initial_delay_seconds ?? 0),
              ],
              [
                t('pages.k8s.detail.probe.timeout'),
                seconds(t, probe.timeout_seconds ?? 1),
              ],
              [
                t('pages.k8s.detail.probe.period'),
                seconds(t, probe.period_seconds ?? 10),
              ],
              [
                t('pages.k8s.form.probe.success'),
                times(t, probe.success_threshold ?? 1),
              ],
              [
                t('pages.k8s.form.probe.failure'),
                times(t, probe.failure_threshold ?? 3),
              ],
            ].map(([label, value]) => (
              <div key={label}>
                <div className={styles.paramValue}>{value}</div>
                <div className={styles.paramLabel}>{label}</div>
              </div>
            ))}
          </div>
        )}
        {!probe && stretched && (
          <div className={styles.paramsHint}>{t(item.description)}</div>
        )}
      </div>
    );
  };

  return (
    <div className={styles.wrap}>
      {containers.map((container) => (
        <div key={container.name}>
          <SubTitle>
            <span className={styles.containerTitle}>
              <ClusterOutlined />
              {t('pages.k8s.detail.containerName', {
                name: container.name || t('common.empty'),
              })}
            </span>
          </SubTitle>
          <div className={styles.grid}>
            {PROBES.map((item) =>
              renderProbe(
                item,
                container.probes?.find((probe) => probe.type === t(item.type)),
                (container.probes?.length ?? 0) > 0,
              ),
            )}
          </div>
          <div className={styles.command}>
            {(
              [
                [
                  t('pages.k8s.form.command'),
                  <CodeOutlined key="i" />,
                  container.command,
                ],
                [
                  t('pages.k8s.form.args'),
                  <ApiOutlined key="i" />,
                  container.args,
                ],
              ] as const
            ).map(([label, icon, list]) => (
              <div className={cx(styles.card, styles.commandCard)} key={label}>
                <div className={cx(styles.head, styles.commandHead)}>
                  <div className={styles.icon}>{icon}</div>
                  <div className={styles.content}>
                    <div className={styles.title}>{label}</div>
                    <div className={styles.description}>
                      {list?.length
                        ? t('pages.k8s.detail.probe.items', {
                            count: list.length,
                          })
                        : t('pages.k8s.detail.probe.imageDefault')}
                    </div>
                  </div>
                </div>
                {list?.length ? (
                  // 每个参数一行：保留原样（可含空格），不拼接成一条命令
                  <div className={styles.code}>{list.join('\n')}</div>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default PodHealthChecks;
