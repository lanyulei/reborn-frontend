/**
 * 持续交付页面共享的小展示件：运行 / 作业 / 发布状态标签、触发来源、环境类别、等宽文本、最近运行状态条。
 */
import {
  CheckCircleOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined,
  MinusCircleOutlined,
  PauseCircleOutlined,
  QuestionCircleOutlined,
  StopOutlined,
  SyncOutlined,
} from '@ant-design/icons';
import { Link } from '@umijs/max';
import { Tag, Tooltip, Typography, theme } from 'antd';
import type React from 'react';
import type {
  CicdRunBrief,
  EnvClass,
  FailureClass,
  JobStatus,
  ReleaseStatus,
  RunStatus,
  TriggerKind,
} from '@/services/cicd/typings';
import { useT } from '@/utils/i18n';
import { formatTime, shortSha } from './format';
import {
  ENV_CLASS_META,
  FAILURE_CLASS_META,
  JOB_STATUS_META,
  RELEASE_STATUS_META,
  RUN_STATUS_META,
  TRIGGER_META,
} from './meta';
import { useCicdStyles } from './styles';

const RUN_ICON: Record<RunStatus, React.ReactNode> = {
  1: <ClockCircleOutlined />,
  2: <ClockCircleOutlined />,
  3: <SyncOutlined spin />,
  4: <CheckCircleOutlined />,
  5: <CloseCircleOutlined />,
  6: <MinusCircleOutlined />,
  7: <QuestionCircleOutlined />,
};

/** 运行状态标签 */
export const RunStatusTag: React.FC<{ status?: RunStatus }> = ({ status }) => {
  const t = useT();
  const meta = status ? RUN_STATUS_META[status] : undefined;
  if (!status || !meta) return t('common.empty');
  return (
    <Tag
      color={meta.color}
      icon={RUN_ICON[status]}
      style={{ marginInlineEnd: 0 }}
    >
      {t(meta.textId)}
    </Tag>
  );
};

const JOB_ICON: Record<JobStatus, React.ReactNode> = {
  1: <PauseCircleOutlined />,
  2: <ClockCircleOutlined />,
  3: <SyncOutlined spin />,
  4: <ClockCircleOutlined />,
  5: <CheckCircleOutlined />,
  6: <CloseCircleOutlined />,
  7: <MinusCircleOutlined />,
  8: <StopOutlined />,
  9: <QuestionCircleOutlined />,
};

/** 作业状态标签 */
export const JobStatusTag: React.FC<{ status?: JobStatus }> = ({ status }) => {
  const t = useT();
  const meta = status ? JOB_STATUS_META[status] : undefined;
  if (!status || !meta) return t('common.empty');
  return (
    <Tag
      color={meta.color}
      icon={JOB_ICON[status]}
      style={{ marginInlineEnd: 0 }}
    >
      {t(meta.textId)}
    </Tag>
  );
};

/** 作业状态的主题色（图上的点 / 步骤条） */
export const useJobStatusColor = () => {
  const { token } = theme.useToken();
  return (status?: JobStatus | number): string => {
    switch (status) {
      case 3:
        return token.colorPrimary;
      case 4:
        return token.colorWarning;
      case 5:
        return token.colorSuccess;
      case 6:
        return token.colorError;
      case 9:
        return token.colorWarning;
      default:
        return token.colorFillSecondary;
    }
  };
};

/** 发布状态标签 */
export const ReleaseStatusTag: React.FC<{ status?: ReleaseStatus }> = ({
  status,
}) => {
  const t = useT();
  const meta = status ? RELEASE_STATUS_META[status] : undefined;
  if (!status || !meta) return t('common.empty');
  return (
    <Tag
      color={meta.color}
      icon={status === 3 ? <SyncOutlined spin /> : undefined}
      style={{ marginInlineEnd: 0 }}
    >
      {t(meta.textId)}
    </Tag>
  );
};

/** 触发来源标签 */
export const TriggerTag: React.FC<{ trigger?: TriggerKind }> = ({
  trigger,
}) => {
  const t = useT();
  const meta = trigger ? TRIGGER_META[trigger] : undefined;
  if (!trigger || !meta) return t('common.empty');
  return (
    <Tag color={meta.color} style={{ marginInlineEnd: 0 }}>
      {t(meta.textId)}
    </Tag>
  );
};

/** 环境类别标签 */
export const EnvClassTag: React.FC<{ envClass?: EnvClass }> = ({
  envClass,
}) => {
  const t = useT();
  const meta = envClass ? ENV_CLASS_META[envClass] : undefined;
  if (!envClass || !meta) return null;
  return (
    <Tag color={meta.color} style={{ marginInlineEnd: 0 }}>
      {t(meta.textId)}
    </Tag>
  );
};

/** 失败分类标签 */
export const FailureClassTag: React.FC<{ failureClass?: FailureClass }> = ({
  failureClass,
}) => {
  const t = useT();
  if (!failureClass) return null;
  const meta = FAILURE_CLASS_META[failureClass];
  return (
    <Tag color={meta.color} style={{ marginInlineEnd: 0 }}>
      {t(meta.textId)}
    </Tag>
  );
};

/** 等宽可复制文本（提交号、镜像、令牌片段） */
export const CodeText: React.FC<{
  value?: string;
  copyable?: boolean;
  short?: boolean;
}> = ({ value, copyable, short }) => {
  const t = useT();
  const { styles } = useCicdStyles();
  if (!value) return <>{t('common.empty')}</>;
  return (
    <Typography.Text
      className={styles.code}
      copyable={copyable ? { text: value } : false}
    >
      {short ? shortSha(value) : value}
    </Typography.Text>
  );
};

/** 最近 N 次运行的状态条（新在前）；每格可点进运行详情 */
export const RunHistory: React.FC<{ runs?: CicdRunBrief[]; max?: number }> = ({
  runs,
  max = 10,
}) => {
  const t = useT();
  const { styles } = useCicdStyles();
  const { token } = theme.useToken();
  const color = (status?: RunStatus): string => {
    switch (status) {
      case 3:
        return token.colorPrimary;
      case 4:
        return token.colorSuccess;
      case 5:
        return token.colorError;
      case 7:
        return token.colorWarning;
      default:
        return token.colorFillSecondary;
    }
  };
  const items = (runs ?? []).slice(0, max).reverse();
  if (items.length === 0)
    return <span className={styles.hint}>{t('common.empty')}</span>;
  return (
    <span className={styles.history}>
      {items.map((run) => (
        <Tooltip
          key={run.id}
          title={`#${run.number ?? ''} · ${run.branch ?? run.sha ?? ''} · ${formatTime(run.createTime)}`}
        >
          <Link to={`/cicd/run/${run.id}`}>
            <span
              className={styles.historyCell}
              style={{ background: color(run.status) }}
            />
          </Link>
        </Tooltip>
      ))}
    </span>
  );
};
