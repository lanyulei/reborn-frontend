/**
 * 流水线详情（/cicd/pipeline/:id）：头部（名称、项目、应用、负责人、触发规则、统计）+ 定义编辑器
 * （YAML 与结构图同源；保存前校验，问题按行号列出）+ 运行记录 + API 触发令牌。
 */
import {
  ApiOutlined,
  CopyOutlined,
  EditOutlined,
  MoreOutlined,
  PlayCircleOutlined,
  SaveOutlined,
  StarFilled,
  StarOutlined,
} from '@ant-design/icons';
import type { ProColumns } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { Link, useParams, useQuery, useSearchParams } from '@umijs/max';
import {
  Alert,
  App,
  Button,
  Card,
  Descriptions,
  Dropdown,
  Flex,
  Result,
  Segmented,
  Skeleton,
  Space,
  Tabs,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import type React from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { YamlEditor } from '@/components/YamlEditor';
import { fromYaml, StageEditor } from '@/features/cicd/editor';
import {
  formatDuration,
  formatTime,
  num,
  percent,
  shortSha,
} from '@/features/cicd/format';
import { usePolledRequest } from '@/features/cicd/hooks';
import { PipelineGraph } from '@/features/cicd/PipelineGraph';
import { useCicdStyles } from '@/features/cicd/styles';
import { TokenModal } from '@/features/cicd/TokenModal';
import { RunStatusTag, TriggerTag } from '@/features/cicd/tags';
import { getCicdApplication } from '@/services/cicd/application';
import {
  favoriteCicdPipeline,
  getCicdPipeline,
  lintCicdPipeline,
  resetCicdPipelineToken,
  updateCicdPipeline,
  upgradeCicdPipelineTemplate,
} from '@/services/cicd/pipeline';
import { getCicdErrorMessage, getErrorStatus } from '@/services/cicd/request';
import { listCicdRuns } from '@/services/cicd/run';
import type {
  CicdRun,
  LintIssue,
  PipelineSpecJson,
} from '@/services/cicd/typings';
import { usePermissions } from '@/services/system/permissions';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';
import { PipelineDrawer } from './PipelineDrawer';
import { RevisionTab } from './RevisionTab';
import { RunModal } from './RunModal';

const triggerSummary = (
  spec: PipelineSpecJson | undefined,
  t: ReturnType<typeof useT>,
): string[] => {
  const out: string[] = [];
  const on = spec?.on;
  if (!on) return out;
  if (on.push)
    out.push(
      t('pages.cicd.pipeline.trigger.push', {
        branches: on.push.branches?.join(', ') || '*',
      }),
    );
  if (on.tag)
    out.push(
      t('pages.cicd.pipeline.trigger.tag', {
        tags: on.tag.tags?.join(', ') || '*',
      }),
    );
  if (on.merge_request)
    out.push(
      t('pages.cicd.pipeline.trigger.mr', {
        targets: on.merge_request.targets?.join(', ') || '*',
      }),
    );
  for (const s of on.schedule ?? [])
    out.push(
      t('pages.cicd.pipeline.trigger.schedule', {
        cron: s.cron,
        branch: s.branch ?? '',
      }),
    );
  if (on.manual) out.push(t('pages.cicd.pipeline.trigger.manual'));
  return out;
};

const PipelineDetailView: React.FC<{ id: string }> = ({ id }) => {
  const t = useT();
  const { message, modal } = App.useApp();
  const has = usePermissions();
  const { styles } = useCicdStyles();
  const polled = usePolledRequest();
  // 页签与编辑器形态（画布 / YAML）记在 URL 里
  const [params, setParams] = useSearchParams();
  const setParam = (key: string, value?: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };
  const tab = params.get('tab') ?? 'definition';
  const editorParam = params.get('editor');
  const [editing, setEditing] = useState(false);
  const [running, setRunning] = useState(false);
  const [token, setToken] = useState<{ token: string; url?: string }>();
  const [yaml, setYaml] = useState('');
  const canvas = useMemo(() => fromYaml(yaml), [yaml]);
  const [dirty, setDirty] = useState(false);
  const [issues, setIssues] = useState<LintIssue[]>([]);
  const [preview, setPreview] = useState<PipelineSpecJson>();
  const [saving, setSaving] = useState(false);
  const lintTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  // 每次编辑递增；校验回来时序号已变（又改了 / 放弃了）就忽略结果
  const lintSeq = useRef(0);
  // 保存成功后的那次重新加载要用服务端内容重置编辑器（其它重新加载不动未保存的编辑）
  const seedAfterSave = useRef(false);
  // 草稿所基于的服务端定义（版本号 + YAML）：保存时发这个版本号，而不是最近一次刷新拿到的版本号
  const [base, setBase] = useState<{ version: number; yaml: string }>();

  const cancelLint = () => {
    lintSeq.current += 1;
    if (lintTimer.current) clearTimeout(lintTimer.current);
    lintTimer.current = undefined;
  };
  useEffect(() => cancelLint, []);

  const query = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'pipeline', id],
    queryFn: () => getCicdPipeline(id, { silent: true }),
    structuralSharing: false,
  });
  const data = useLastDefined(query.data);
  const pipeline = data?.pipeline;
  const appQuery = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'pipeline', id, 'app', pipeline?.spec.appId ?? ''],
    queryFn: () =>
      getCicdApplication(pipeline?.spec.appId ?? '', { silent: true }),
    enabled: Boolean(pipeline?.spec.appId),
  });

  // 首次加载、保存后重新加载时以服务端内容重置编辑器；有未保存编辑的其它刷新（收藏、令牌、改信息）不覆盖
  useEffect(() => {
    if (!query.data) return;
    const serverVersion = query.data.pipeline.version;
    const serverYaml = query.data.pipeline.spec.yaml ?? '';
    if (dirty && !seedAfterSave.current) {
      // 服务端定义没变（只是改了基本信息、收藏等）时草稿跟到新版本号；定义被别人改过则保留旧版本号，
      // 保存会被乐观锁拒绝，页面同时提示
      setBase((prev) =>
        prev && prev.yaml === serverYaml
          ? { version: serverVersion, yaml: serverYaml }
          : prev,
      );
      return;
    }
    seedAfterSave.current = false;
    cancelLint();
    setBase({ version: serverVersion, yaml: serverYaml });
    setYaml(serverYaml);
    setPreview(query.data.pipeline.specJson);
    setIssues(
      query.data.pipeline.lintError
        ? [{ message: query.data.pipeline.lintError }]
        : [],
    );
    setDirty(false);
  }, [query.data]);

  // 编辑停顿 600ms 后校验
  const onYamlChange = (value: string) => {
    setYaml(value);
    setDirty(true);
    if (lintTimer.current) clearTimeout(lintTimer.current);
    lintSeq.current += 1;
    const seq = lintSeq.current;
    lintTimer.current = setTimeout(async () => {
      lintTimer.current = undefined;
      try {
        const res = await lintCicdPipeline(value);
        if (seq !== lintSeq.current) return;
        setIssues(res.issues ?? []);
        if (res.ok && res.specJson) setPreview(res.specJson);
      } catch (error) {
        if (seq !== lintSeq.current) return;
        setIssues([{ message: getCicdErrorMessage(error) }]);
      }
    }, 600);
  };

  if (!pipeline) {
    if (query.isError) {
      const status = getErrorStatus(query.error);
      return (
        <Result
          status={status === 404 ? '404' : status === 403 ? '403' : 'warning'}
          title={t('pages.cicd.pipeline.loadFailed')}
          subTitle={getCicdErrorMessage(query.error)}
          extra={
            <Button onClick={() => void query.refetch()}>
              {t('common.action.retry')}
            </Button>
          }
        />
      );
    }
    return <Skeleton active paragraph={{ rows: 8 }} />;
  }
  const stats = data?.stats;
  const canEdit = has('cicd.pipeline.edit') && !pipeline.isRelease;
  const platformEdited = pipeline.spec.source === 1;
  // 画布按 YAML 文本建模：读不懂的写法（语法错误、不认识的键）只能在 YAML 里改；仓库文件来源只读
  const canvasOk = platformEdited && Boolean(canvas.model);
  const editorMode: 'canvas' | 'yaml' =
    editorParam === 'yaml' || (editorParam !== 'canvas' && !canvasOk)
      ? 'yaml'
      : canvasOk
        ? 'canvas'
        : 'yaml';

  // 页头「更多」：不常用的操作
  const moreItems = [
    ...(has('cicd.pipeline.token')
      ? [
          {
            key: 'token',
            icon: <ApiOutlined />,
            label: (
              <Tooltip
                placement="left"
                title={t('pages.cicd.pipeline.token.tooltip')}
              >
                {t(
                  pipeline.hasToken
                    ? 'pages.cicd.pipeline.token.reset'
                    : 'pages.cicd.pipeline.token.enable',
                )}
              </Tooltip>
            ),
            onClick: () => resetToken(),
          },
        ]
      : []),
    ...(pipeline.badgeUrl && has('cicd.pipeline.edit')
      ? [
          {
            key: 'badge',
            icon: <CopyOutlined />,
            label: `${t('pages.cicd.pipeline.badge')} · ${t('pages.cicd.pipeline.badge.copy')}`,
            onClick: () => void copyBadge(),
          },
        ]
      : []),
  ];
  const hasStats = Boolean(stats && num(stats.total) > 0);

  const copyBadge = async () => {
    await navigator.clipboard.writeText(`![pipeline](${pipeline.badgeUrl})`);
    message.success(t('common.action.copied'));
  };

  const discard = () => {
    cancelLint();
    setBase({ version: pipeline.version, yaml: pipeline.spec.yaml ?? '' });
    setYaml(pipeline.spec.yaml ?? '');
    setPreview(pipeline.specJson);
    setIssues([]);
    setDirty(false);
  };
  // 有未保存编辑期间，服务端定义被别人更新过
  const stale = dirty && !!base && base.version !== pipeline.version;

  const save = async () => {
    setSaving(true);
    try {
      const res = await lintCicdPipeline(yaml);
      if (!res.ok) {
        setIssues(res.issues ?? []);
        message.error(t('pages.cicd.pipeline.saveBlocked'));
        return;
      }
      const saved = await updateCicdPipeline(id, {
        spec: { ...pipeline.spec, yaml },
        version: base?.version ?? pipeline.version,
      });
      // 基线立刻跟到刚保存的版本：紧接着的重新加载即使失败，下一次保存也不会带着旧版本号被拒绝
      setBase({ version: saved.pipeline.version, yaml });
      message.success(t('common.msg.saved'));
      // 重新加载失败时放弃“用服务端内容重置”的标记，否则下一次无关刷新会覆盖未保存的编辑
      seedAfterSave.current = true;
      const result = await query.refetch();
      if (result.status === 'error') seedAfterSave.current = false;
    } catch {
      seedAfterSave.current = false;
      // 已由请求层提示；重新读取服务端版本，被别人更新过时页面会给出提示
      void query.refetch();
    } finally {
      setSaving(false);
    }
  };

  const toggleFavorite = async () => {
    await favoriteCicdPipeline(id, !pipeline.favorite);
    void query.refetch();
  };

  const confirmUpgrade = () =>
    modal.confirm({
      title: t('pages.cicd.pipeline.template.upgrade.confirm.title'),
      content: t('pages.cicd.pipeline.template.upgrade.confirm.description'),
      onOk: async () => {
        try {
          await upgradeCicdPipelineTemplate(id);
          message.success(t('pages.cicd.pipeline.template.upgraded'));
          // 升级写入了新定义：用服务端内容重置编辑器（同保存后的重新加载）
          seedAfterSave.current = true;
          const result = await query.refetch();
          if (result.status === 'error') seedAfterSave.current = false;
        } catch {
          seedAfterSave.current = false;
          // 已由请求层提示
        }
      },
    });

  const issueToken = async () => {
    try {
      const res = await resetCicdPipelineToken(id);
      setToken(res);
    } catch {
      // 已由请求层提示
    }
  };
  // 已有令牌时重置会让旧令牌立即失效，先确认；首次启用直接签发
  const resetToken = () => {
    if (!pipeline.hasToken) {
      void issueToken();
      return;
    }
    modal.confirm({
      title: t('pages.cicd.pipeline.token.reset.confirm.title'),
      content: t('pages.cicd.pipeline.token.reset.confirm.description'),
      okButtonProps: { danger: true },
      onOk: issueToken,
    });
  };

  const runColumns: ProColumns<CicdRun>[] = [
    {
      title: t('pages.cicd.run.column.number'),
      dataIndex: 'number',
      width: 90,
      render: (_, r) => (
        <Link to={`/cicd/run/${r.id}`} className={styles.code}>
          #{r.number}
        </Link>
      ),
    },
    {
      title: t('common.column.status'),
      dataIndex: 'status',
      width: 110,
      render: (_, r) => <RunStatusTag status={r.status} />,
    },
    {
      title: t('pages.cicd.run.column.ref'),
      dataIndex: ['event', 'branch'],
      render: (_, r) => (
        <div>
          <span className={styles.code}>
            {r.event?.tag ??
              r.event?.branch ??
              r.event?.ref ??
              t('common.empty')}
          </span>
          <div className={styles.cellSub}>
            {shortSha(r.event?.sha)} {r.event?.message?.split('\n')[0]}
          </div>
        </div>
      ),
    },
    {
      title: t('pages.cicd.run.column.trigger'),
      dataIndex: 'trigger',
      width: 100,
      render: (_, r) => <TriggerTag trigger={r.trigger} />,
    },
    {
      title: t('pages.cicd.run.column.actor'),
      dataIndex: 'actorName',
      width: 110,
    },
    {
      title: t('pages.cicd.run.column.duration'),
      dataIndex: 'startTime',
      width: 120,
      render: (_, r) =>
        r.startTime && r.finishTime
          ? formatDuration(
              (new Date(r.finishTime).getTime() -
                new Date(r.startTime).getTime()) /
                1000,
              t,
            )
          : t('common.empty'),
    },
    {
      title: t('common.column.createTime'),
      dataIndex: 'createTime',
      width: 170,
      render: (_, r) => formatTime(r.createTime),
    },
  ];

  return (
    <>
      <Card variant="outlined">
        <Flex justify="space-between" align="flex-start" gap={16} wrap>
          <div className={styles.headMain}>
            <Space align="center">
              <Typography.Title level={4} className={styles.headTitle}>
                {pipeline.spec.name}
              </Typography.Title>
              <a
                onClick={() => void toggleFavorite()}
                style={{ display: 'inline-flex', fontSize: 16 }}
              >
                {pipeline.favorite ? (
                  <StarFilled className={styles.favorite} />
                ) : (
                  <StarOutlined className={styles.hint} />
                )}
              </a>
            </Space>
            <Space size={6} wrap>
              <Tag>{pipeline.projectName}</Tag>
              {pipeline.appName && pipeline.spec.appId && (
                <Link to={`/cicd/app/${pipeline.spec.appId}`}>
                  <Tag color="blue">{pipeline.appName}</Tag>
                </Link>
              )}
              {pipeline.spec.isMain && (
                <Tag color="blue">{t('pages.cicd.pipeline.main')}</Tag>
              )}
              {pipeline.isRelease && (
                <Tag color="magenta">
                  {t('pages.cicd.pipeline.releasePipeline')}
                </Tag>
              )}
              {pipeline.spec.enabled === false && (
                <Tag>{t('enum.enabled.false')}</Tag>
              )}
              {pipeline.spec.source === 2 && (
                <Tooltip title={pipeline.spec.repoPath}>
                  <Tag>{t('enum.cicd.pipelineSource.2')}</Tag>
                </Tooltip>
              )}
            </Space>
          </div>
          <Space>
            {has('cicd.pipeline.run') &&
              !pipeline.isRelease &&
              pipeline.spec.enabled !== false &&
              !pipeline.lintError && (
                <Button
                  type="primary"
                  icon={<PlayCircleOutlined />}
                  onClick={() => setRunning(true)}
                >
                  {t('pages.cicd.pipeline.action.run')}
                </Button>
              )}
            {canEdit && (
              <Button icon={<EditOutlined />} onClick={() => setEditing(true)}>
                {t('pages.cicd.pipeline.editInfo')}
              </Button>
            )}
            {moreItems.length > 0 && (
              <Dropdown trigger={['click']} menu={{ items: moreItems }}>
                <Button
                  icon={<MoreOutlined />}
                  title={t('common.action.more')}
                />
              </Dropdown>
            )}
          </Space>
        </Flex>
        <Descriptions
          size="small"
          column={{ xs: 1, md: 2, xl: 4 }}
          className={styles.headMeta}
        >
          <Descriptions.Item label={t('pages.cicd.pipeline.column.owner')}>
            {pipeline.ownerName || t('common.empty')}
          </Descriptions.Item>
          <Descriptions.Item label={t('pages.cicd.pipeline.triggers')}>
            <Typography.Text ellipsis={{ tooltip: true }}>
              {triggerSummary(pipeline.specJson, t).join('；') ||
                t('pages.cicd.pipeline.trigger.none')}
            </Typography.Text>
          </Descriptions.Item>
          <Descriptions.Item label={t('pages.cicd.pipeline.stats.title')}>
            {hasStats && stats ? (
              <Tooltip
                title={t('pages.cicd.pipeline.stats.summary', {
                  total: num(stats.total),
                  rate: percent(num(stats.succeeded), num(stats.total)),
                  p50: formatDuration(num(stats.p50Seconds), t),
                  queue: formatDuration(num(stats.avgQueueSeconds), t),
                })}
              >
                <span>
                  {t('pages.cicd.pipeline.stats.brief', {
                    total: num(stats.total),
                    rate: percent(num(stats.succeeded), num(stats.total)),
                  })}
                </span>
              </Tooltip>
            ) : (
              t('pages.cicd.pipeline.stats.none')
            )}
          </Descriptions.Item>
          <Descriptions.Item label={t('common.column.updateTime')}>
            {formatTime(pipeline.updateTime)}
          </Descriptions.Item>
          {pipeline.spec.groupName && (
            <Descriptions.Item label={t('pages.cicd.pipeline.column.group')}>
              {pipeline.spec.groupName}
            </Descriptions.Item>
          )}
          {pipeline.nextTime && (
            <Descriptions.Item label={t('pages.cicd.pipeline.column.nextTime')}>
              {formatTime(pipeline.nextTime)}
            </Descriptions.Item>
          )}
          {pipeline.spec.templateRef && (
            <Descriptions.Item label={t('pages.cicd.pipeline.template')}>
              <span className={styles.code}>{pipeline.spec.templateRef}</span>
            </Descriptions.Item>
          )}
        </Descriptions>
        {pipeline.templateUpgradeAvailable && (
          <Alert
            type="info"
            showIcon
            style={{ marginTop: 12 }}
            title={t('pages.cicd.pipeline.template.upgrade.available', {
              ref: pipeline.spec.templateRef ?? '',
            })}
            action={
              canEdit ? (
                <Button size="small" type="primary" onClick={confirmUpgrade}>
                  {t('pages.cicd.pipeline.template.upgrade.action')}
                </Button>
              ) : undefined
            }
          />
        )}
      </Card>

      <Card
        variant="outlined"
        style={{ marginTop: 16 }}
        styles={{ body: { paddingTop: 0 } }}
      >
        <Tabs
          activeKey={tab}
          onChange={(key) =>
            setParam('tab', key === 'definition' ? undefined : key)
          }
          items={[
            {
              key: 'definition',
              label: t('pages.cicd.pipeline.tab.definition'),
              children: (
                <div>
                  {pipeline.lintError && !dirty && (
                    <Alert
                      type="error"
                      showIcon
                      style={{ marginBottom: 12 }}
                      title={t('pages.cicd.pipeline.lintError')}
                      description={pipeline.lintError}
                    />
                  )}
                  {stale && (
                    <Alert
                      type="warning"
                      showIcon
                      style={{ marginBottom: 12 }}
                      title={t('pages.cicd.pipeline.stale.title')}
                      description={t('pages.cicd.pipeline.stale.description')}
                    />
                  )}
                  {platformEdited ? (
                    <>
                      <Flex
                        justify="space-between"
                        align="center"
                        gap={12}
                        wrap
                        style={{ marginBottom: 12 }}
                      >
                        <Space>
                          <Segmented
                            value={editorMode}
                            onChange={(value) =>
                              setParam('editor', String(value))
                            }
                            options={[
                              {
                                value: 'canvas',
                                label: t('pages.cicd.pipeline.editor.canvas'),
                                disabled: !canvasOk,
                              },
                              {
                                value: 'yaml',
                                label: t('pages.cicd.pipeline.editor.yaml'),
                              },
                            ]}
                          />
                          <span className={styles.secondary}>
                            {canvasOk
                              ? t('pages.cicd.pipeline.yaml.hint')
                              : platformEdited && canvas.reason
                                ? t(
                                    `pages.cicd.pipeline.editor.unavailable.${canvas.reason}`,
                                    { at: canvas.detail || t('common.empty') },
                                  )
                                : t(
                                    'pages.cicd.pipeline.editor.canvasUnavailable',
                                  )}
                          </span>
                        </Space>
                        {canEdit && (
                          <Space>
                            {dirty && (
                              <Button onClick={discard}>
                                {t('pages.cicd.pipeline.yaml.discard')}
                              </Button>
                            )}
                            <Button
                              type="primary"
                              icon={<SaveOutlined />}
                              disabled={!dirty || issues.length > 0}
                              loading={saving}
                              onClick={() => void save()}
                            >
                              {t('common.action.save')}
                            </Button>
                          </Space>
                        )}
                      </Flex>
                      {editorMode === 'canvas' ? (
                        <StageEditor
                          yaml={yaml}
                          readOnly={!canEdit}
                          onYamlChange={onYamlChange}
                        />
                      ) : (
                        <YamlEditor
                          value={yaml}
                          onChange={canEdit ? onYamlChange : undefined}
                          readOnly={!canEdit}
                          height={520}
                        />
                      )}
                      {issues.length > 0 && (
                        <Alert
                          type="error"
                          showIcon
                          style={{ marginTop: 12 }}
                          title={t('pages.cicd.pipeline.lint.issues', {
                            n: issues.length,
                          })}
                          description={
                            <ul style={{ margin: 0, paddingInlineStart: 20 }}>
                              {issues.map((issue, index) => (
                                // biome-ignore lint/suspicious/noArrayIndexKey: 校验结果无稳定标识
                                <li key={index}>
                                  {issue.line ? (
                                    <span className={styles.code}>
                                      L{issue.line}{' '}
                                    </span>
                                  ) : null}
                                  {issue.message}
                                </li>
                              ))}
                            </ul>
                          }
                        />
                      )}
                    </>
                  ) : (
                    <>
                      <Card
                        size="small"
                        title={t('pages.cicd.pipeline.graph')}
                        style={{ marginBottom: 12 }}
                      >
                        <PipelineGraph spec={preview} />
                      </Card>
                      <Alert
                        type="info"
                        showIcon
                        title={t('pages.cicd.pipeline.repoSource.hint', {
                          path: pipeline.spec.repoPath ?? '',
                        })}
                      />
                    </>
                  )}
                </div>
              ),
            },
            {
              key: 'runs',
              label: t('pages.cicd.pipeline.tab.runs'),
              children: (
                <ProTable<CicdRun>
                  rowKey="id"
                  search={false}
                  options={false}
                  size="small"
                  columns={runColumns}
                  columnEmptyText={t('common.empty')}
                  request={(p) =>
                    polled(() =>
                      listCicdRuns(
                        {
                          page: p.current,
                          pageSize: p.pageSize,
                          pipelineId: id,
                        },
                        { silent: true },
                      ),
                    )
                  }
                />
              ),
            },
            ...(platformEdited
              ? [
                  {
                    key: 'revisions',
                    label: t('pages.cicd.pipeline.tab.revisions'),
                    children: (
                      <RevisionTab
                        pipelineId={id}
                        currentYaml={yaml}
                        dirty={dirty}
                        canRestore={canEdit}
                        onRestore={(value) => {
                          onYamlChange(value);
                          setParam('tab', undefined);
                        }}
                      />
                    ),
                  },
                ]
              : []),
          ]}
        />
      </Card>

      {editing && (
        <PipelineDrawer
          row={pipeline}
          onClose={() => setEditing(false)}
          onSaved={() => {
            setEditing(false);
            void query.refetch();
          }}
        />
      )}
      {running && (
        <RunModal
          pipeline={pipeline}
          app={appQuery.data?.app}
          onClose={() => setRunning(false)}
        />
      )}
      {token && (
        <TokenModal
          title={t('pages.cicd.pipeline.token.title', {
            name: pipeline.spec.name,
          })}
          token={token.token}
          label={t('pages.cicd.pipeline.token.label')}
          description={
            pipeline.hasToken
              ? t('pages.cicd.pipeline.token.resetWarning')
              : undefined
          }
          onClose={() => {
            setToken(undefined);
            void query.refetch();
          }}
        >
          <div className={styles.secondary} style={{ marginTop: 12 }}>
            {t('pages.cicd.pipeline.token.usage')}
          </div>
          <Typography.Paragraph
            className={styles.codeBlock}
            copyable
            style={{ marginBottom: 0 }}
          >
            {`curl -X POST '${token.url ?? `/api/v1/open/cicd/pipeline/${id}/run`}' \\\n  -H 'Authorization: Bearer ${token.token}' \\\n  -H 'Content-Type: application/json' \\\n  -d '{"ref":"main","inputs":{}}'`}
          </Typography.Paragraph>
        </TokenModal>
      )}
    </>
  );
};

const PipelineDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  return (
    <PageContainer title={false}>
      {id && <PipelineDetailView key={id} id={id} />}
    </PageContainer>
  );
};

export default PipelineDetail;
