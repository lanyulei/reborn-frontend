import {
  AlertOutlined,
  BookOutlined,
  ClusterOutlined,
  DatabaseOutlined,
  FileDoneOutlined,
  HistoryOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import type { GlobalToken } from 'antd';
import type React from 'react';
import { useT } from '@/utils/i18n';
import { useStyles } from './style';

/** 常用提问：分类名在 component.chat.prompt.<key>.label，问题在 component.chat.prompt.<key>；图标按领域取语义色 */
const PRESETS: {
  key: string;
  icon: React.ReactNode;
  tint: (token: GlobalToken) => React.CSSProperties;
}[] = [
  {
    key: 'alert',
    icon: <AlertOutlined />,
    tint: (token) => ({
      color: token.colorError,
      background: token.colorErrorBg,
    }),
  },
  {
    key: 'ticket',
    icon: <FileDoneOutlined />,
    tint: (token) => ({
      color: token.colorPrimary,
      background: token.colorPrimaryBg,
    }),
  },
  {
    key: 'k8s',
    icon: <ClusterOutlined />,
    tint: (token) => ({ color: token.cyan6, background: token.cyan1 }),
  },
  {
    key: 'incident',
    icon: <ThunderboltOutlined />,
    tint: (token) => ({
      color: token.colorWarning,
      background: token.colorWarningBg,
    }),
  },
  {
    key: 'knowledge',
    icon: <BookOutlined />,
    tint: (token) => ({ color: token.purple6, background: token.purple1 }),
  },
  {
    key: 'cmdb',
    icon: <DatabaseOutlined />,
    tint: (token) => ({
      color: token.colorSuccess,
      background: token.colorSuccessBg,
    }),
  },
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
  const { styles, theme } = useStyles();
  const t = useT();
  const recent = history.slice(-RECENT_COUNT).reverse();
  return (
    <div className={styles.prompts}>
      <div className={styles.promptGrid}>
        {PRESETS.map(({ key, icon, tint }) => {
          const question = t(`component.chat.prompt.${key}`);
          return (
            <button
              key={key}
              type="button"
              className={styles.promptCard}
              title={question}
              onClick={() => onPick(question)}
            >
              <span className={styles.promptIcon} style={tint(theme)}>
                {icon}
              </span>
              <span className={styles.promptBody}>
                <span className={styles.promptLabel}>
                  {t(`component.chat.prompt.${key}.label`)}
                </span>
                <span className={styles.promptText}>{question}</span>
              </span>
            </button>
          );
        })}
      </div>
      {recent.length > 0 && (
        <div className={styles.recentRow}>
          <span className={styles.recentTitle}>
            {t('component.chat.prompt.recent')}
          </span>
          {recent.map((text) => (
            <button
              key={text}
              type="button"
              className={styles.recentChip}
              title={text}
              onClick={() => onPick(text)}
            >
              <HistoryOutlined />
              <span>{text}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default QuickPrompts;
