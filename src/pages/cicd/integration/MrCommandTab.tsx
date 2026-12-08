/**
 * 合并请求评论命令（ListCicdMrCommands）：谁在哪个合并请求下发了 /retest、/cancel、/deploy，结果如何。
 * 命令说明与规则（只认手动绑定的账号、/deploy 只到开发 / 测试类环境、派生仓库不能发布、旧 webhook 要补勾评论事件）
 * 内容较多，收在页签标题旁的问号里（MrCommandHelp），不占表格上方的位置。
 */
import { QuestionCircleOutlined } from '@ant-design/icons';
import type { ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { Link } from '@umijs/max';
import { Popover, Space, Tag } from 'antd';
import type React from 'react';
import { formatTime } from '@/features/cicd/format';
import { useCicdStyles } from '@/features/cicd/styles';
import { listCicdMrCommands } from '@/services/cicd/dora';
import type {
  CicdMrCommand,
  MrCommandResult,
} from '@/services/cicd/typingsP3Pipeline';
import { useT } from '@/utils/i18n';
import { toTableResult } from '@/utils/table';

const RESULT_COLOR: Record<MrCommandResult, string> = {
  accepted: 'success',
  rejected: 'error',
  ignored: 'default',
};
const RESULTS = Object.keys(RESULT_COLOR) as MrCommandResult[];
const COMMANDS = ['retest', 'cancel', 'deploy', 'help'];
const RULES = ['bind', 'deploy', 'fork', 'webhook'];

/** 页签标题旁的问号：悬停看可用命令与规则 */
export const MrCommandHelp: React.FC = () => {
  const t = useT();
  const { styles } = useCicdStyles();
  return (
    <Popover
      placement="bottomLeft"
      title={t('pages.cicd.mrCommand.help.title')}
      content={
        <div style={{ maxWidth: 520 }}>
          <ul style={{ margin: 0, paddingInlineStart: 20, listStyle: 'disc' }}>
            {COMMANDS.map((c) => (
              <li key={c}>
                <span className={styles.code}>
                  {c === 'deploy'
                    ? `/deploy <${t('pages.cicd.mrCommand.arg.env')}> [${t('pages.cicd.mrCommand.arg.app')}]`
                    : `/${c}`}
                </span>
                {' — '}
                {t(`pages.cicd.mrCommand.help.${c}`)}
              </li>
            ))}
          </ul>
          <ul
            className={styles.secondary}
            style={{
              margin: '8px 0 0',
              paddingInlineStart: 20,
              listStyle: 'disc',
            }}
          >
            {RULES.map((r) => (
              <li key={r}>{t(`pages.cicd.mrCommand.rule.${r}`)}</li>
            ))}
          </ul>
        </div>
      }
    >
      <QuestionCircleOutlined
        className={styles.hint}
        style={{ marginInlineStart: 6, marginInlineEnd: 0 }}
      />
    </Popover>
  );
};

export const MrCommandTab: React.FC = () => {
  const t = useT();
  const { styles } = useCicdStyles();

  const columns: ProColumns<CicdMrCommand>[] = [
    {
      title: t('pages.cicd.app.column.repo'),
      dataIndex: 'repo',
      hideInTable: true,
    },
    {
      title: t('pages.cicd.webhook.column.result'),
      dataIndex: 'result',
      hideInTable: true,
      valueType: 'select',
      fieldProps: {
        options: RESULTS.map((r) => ({
          value: r,
          label: t(`pages.cicd.mrCommand.result.${r}`),
        })),
      },
    },
    {
      title: t('common.column.createTime'),
      dataIndex: 'createTime',
      search: false,
      width: 170,
      render: (_, c) => formatTime(c.createTime),
    },
    {
      title: t('pages.cicd.webhook.column.result'),
      dataIndex: 'result',
      search: false,
      width: 100,
      render: (_, c) =>
        c.result ? (
          <Tag color={RESULT_COLOR[c.result]} style={{ marginInlineEnd: 0 }}>
            {t(`pages.cicd.mrCommand.result.${c.result}`)}
          </Tag>
        ) : (
          t('common.empty')
        ),
    },
    {
      title: t('pages.cicd.wizard.scm'),
      dataIndex: 'sourceName',
      search: false,
      width: 140,
    },
    {
      title: t('pages.cicd.app.column.repo'),
      dataIndex: 'repo',
      search: false,
      render: (_, c) => (
        <span className={styles.code}>
          {c.repo} !{c.mrIid}
        </span>
      ),
    },
    {
      title: t('pages.cicd.mrCommand.column.command'),
      dataIndex: 'command',
      search: false,
      render: (_, c) => (
        <span className={styles.code}>
          /{c.command}
          {c.args ? ` ${c.args}` : ''}
        </span>
      ),
    },
    {
      title: t('pages.cicd.mrCommand.column.author'),
      dataIndex: 'author',
      search: false,
      render: (_, c) => (
        <div>
          <span className={styles.code}>{c.author}</span>
          <div className={styles.cellSub}>
            {c.userName ? `→ ${c.userName}` : t('pages.cicd.mrCommand.unbound')}
          </div>
        </div>
      ),
    },
    {
      title: t('pages.cicd.mrCommand.column.message'),
      dataIndex: 'message',
      search: false,
      width: 320,
      render: (_, c) => (
        <span className={styles.cellSub} style={{ whiteSpace: 'pre-wrap' }}>
          {c.message || t('common.empty')}
        </span>
      ),
    },
    {
      title: t('pages.cicd.mrCommand.column.links'),
      dataIndex: 'runId',
      search: false,
      width: 120,
      render: (_, c) =>
        c.runId || c.releaseId ? (
          <Space size={8}>
            {c.runId && (
              <Link to={`/cicd/run/${c.runId}`}>
                {t('pages.cicd.policy.hit.run')}
              </Link>
            )}
            {c.releaseId && (
              <Link to={`/cicd/release/${c.releaseId}`}>
                {t('pages.cicd.run.release')}
              </Link>
            )}
          </Space>
        ) : (
          t('common.empty')
        ),
    },
  ];

  return (
    <ProTable<CicdMrCommand>
      cardBordered
      rowKey="id"
      search={{ labelWidth: 'auto' }}
      columns={columns}
      columnEmptyText={t('common.empty')}
      scroll={{ x: 'max-content' }}
      request={async (p) =>
        toTableResult(
          await listCicdMrCommands({
            page: p.current,
            pageSize: p.pageSize,
            repo: p.repo || undefined,
            result: (p.result as MrCommandResult) || undefined,
          }),
        )
      }
    />
  );
};
