import {
  AlertOutlined,
  BookOutlined,
  ClusterOutlined,
  DatabaseOutlined,
  FileDoneOutlined,
  HistoryOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import { Prompts } from '@ant-design/x';
import type React from 'react';
import { useMemo } from 'react';
import { useT } from '@/utils/i18n';
import { useStyles } from './style';

/** 常用提问：文案在 component.chat.prompt.<key> */
const PRESETS: { key: string; icon: React.ReactNode }[] = [
  { key: 'alert', icon: <AlertOutlined /> },
  { key: 'ticket', icon: <FileDoneOutlined /> },
  { key: 'k8s', icon: <ClusterOutlined /> },
  { key: 'incident', icon: <ThunderboltOutlined /> },
  { key: 'knowledge', icon: <BookOutlined /> },
  { key: 'cmdb', icon: <DatabaseOutlined /> },
];

/** 欢迎页展示的最近提问条数 */
const RECENT_COUNT = 3;

/**
 * 欢迎页的快捷提问：常用提问（预置）+ 最近提问（本人输入历史）。
 * 点击只把问题填进输入框，由用户确认或修改后发送。
 */
const QuickPrompts: React.FC<{
  /** 输入历史，从旧到新 */
  history: string[];
  onPick: (text: string) => void;
}> = ({ history, onPick }) => {
  const { styles } = useStyles();
  const t = useT();
  const presets = useMemo(
    () =>
      PRESETS.map(({ key, icon }) => ({
        key,
        icon,
        label: t(`component.chat.prompt.${key}`),
      })),
    [t],
  );
  const recent = useMemo(
    () =>
      history
        .slice(-RECENT_COUNT)
        .reverse()
        .map((text) => ({
          key: text,
          icon: <HistoryOutlined />,
          label: <span className={styles.promptRecent}>{text}</span>,
        })),
    [history, styles.promptRecent],
  );
  return (
    <div className={styles.prompts}>
      <Prompts
        title={t('component.chat.prompt.title')}
        items={presets}
        wrap
        onItemClick={({ data }) =>
          onPick(t(`component.chat.prompt.${data.key}`))
        }
      />
      {recent.length > 0 && (
        <Prompts
          title={t('component.chat.prompt.recent')}
          items={recent}
          wrap
          onItemClick={({ data }) => onPick(data.key)}
        />
      )}
    </div>
  );
};

export default QuickPrompts;
