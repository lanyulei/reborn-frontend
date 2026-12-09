/**
 * 故障时间线：开启、等级 / 状态变更、指挥与成员、评论、关联告警、变更、公告、处置建议、工单、AI 摘要、
 * 升级 / 停滞提醒、复盘等，按时间升序；可按类型过滤、只看置顶；处理人可置顶 / 取消置顶；
 * 有「处置故障」权限的人都能评论（不要求是成员，已合并的故障除外）。
 * 后端新增的类型在旧前端上也要能看：不认识的类型按原样显示类型名与说明。
 */
import { PushpinFilled, PushpinOutlined } from '@ant-design/icons';
import { Link, useQuery } from '@umijs/max';
import {
  App,
  Button,
  Empty,
  Flex,
  Input,
  Pagination,
  Segmented,
  Select,
  Space,
  Spin,
  Tag,
  Timeline,
  Tooltip,
  Typography,
} from 'antd';
import type React from 'react';
import { useEffect, useMemo, useState } from 'react';
import {
  ACTOR_META,
  INCIDENT_LIMITS,
  incidentPath,
  RELATION_META,
  SEVERITY_META,
  STATUS_META,
  TIMELINE_COLOR,
  utf8Length,
} from '@/features/incident/meta';
import { useIncidentStyles } from '@/features/incident/styles';
import zhCN from '@/locales/zh-CN';
import {
  addComment,
  listTimeline,
  pinEvent,
} from '@/services/incident/incident';
import type {
  EventDetail,
  Incident,
  TimelineItem,
} from '@/services/incident/typings';
import { usePermissions } from '@/services/system/permissions';
import { formatTime } from '@/utils/format';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';

/** 词条是否存在：useT 缺键时返回键名本身，不能用 `||` 回退 */
const hasText = (id: string) => id in zhCN;

const PAGE_SIZE = 50;
const NO_ITEMS: TimelineItem[] = [];
const FILTER_TYPES = [
  'status',
  'severity',
  'comment',
  'alert_attach',
  'alert_resolved',
  'change',
  'update',
  'proposal',
  'proposal_result',
  'ticket',
  'notify',
] as const;

const refText = (ref?: { id: string; name?: string }) =>
  ref?.name || ref?.id || '';

/** 一条记录的正文（按类型拼装；细节字段缺失时只显示文字） */
const Body: React.FC<{ item: TimelineItem }> = ({ item }) => {
  const t = useT();
  const { styles } = useIncidentStyles();
  const d: EventDetail = item.detail ?? {};
  const sev = (v?: number) =>
    v && v >= 1 && v <= 4
      ? t(SEVERITY_META[v as 1 | 2 | 3 | 4].textId)
      : String(v ?? '');
  const st = (v?: number) =>
    v && v >= 1 && v <= 6
      ? t(STATUS_META[v as 1 | 2 | 3 | 4 | 5 | 6].textId)
      : String(v ?? '');
  let head: React.ReactNode = null;
  switch (item.type) {
    case 'severity':
      head = t('pages.incident.timeline.severity', {
        from: sev(d.from),
        to: sev(d.to),
      });
      break;
    case 'status':
      head = t('pages.incident.timeline.status', {
        from: st(d.from),
        to: st(d.to),
      });
      break;
    case 'commander':
      head = t('pages.incident.timeline.commander', { name: refText(d.user) });
      break;
    case 'member_add':
    case 'member_remove':
      head = t(`pages.incident.timeline.${item.type}`, {
        name: refText(d.user),
      });
      break;
    case 'alert_attach':
    case 'alert_detach':
    case 'alert_resolved':
      head = t(`pages.incident.timeline.${item.type}`, {
        n: d.alertCount ?? d.alertIds?.length ?? 0,
      });
      break;
    case 'merged':
    case 'merged_from':
      head = (
        <>
          {t(`pages.incident.timeline.${item.type}`)}{' '}
          {d.incident?.id ? (
            <Link to={incidentPath(d.incident.id)}>{refText(d.incident)}</Link>
          ) : (
            refText(d.incident)
          )}
        </>
      );
      break;
    case 'proposal':
    case 'proposal_decision':
    case 'proposal_result':
    case 'proposal_verify':
      head = (
        <>
          {t(`pages.incident.timeline.${item.type}`)}
          {d.proposal && (
            <Tag style={{ marginInlineStart: 6 }}>{refText(d.proposal)}</Tag>
          )}
        </>
      );
      break;
    case 'ticket':
      head = (
        <>
          {t('pages.incident.timeline.ticket')} {refText(d.ticket)}
        </>
      );
      break;
    case 'change':
      head = (
        <>
          {t('pages.incident.timeline.change')}
          {d.change?.relation !== undefined && (
            <Tag
              color={RELATION_META[d.change.relation]?.color}
              style={{ marginInlineStart: 6 }}
            >
              {t(
                RELATION_META[d.change.relation]?.textId ??
                  'enum.incident.relation.0',
              )}
            </Tag>
          )}
          {d.change?.summary && (
            <div className={styles.timelineBody}>{d.change.summary}</div>
          )}
        </>
      );
      break;
    case 'escalate':
      head = t('pages.incident.timeline.escalate', { level: d.level ?? 0 });
      break;
    case 'review':
      head = t('pages.incident.timeline.review', { version: d.version ?? 0 });
      break;
    default:
      head = hasText(`pages.incident.timeline.${item.type}`)
        ? t(`pages.incident.timeline.${item.type}`, {})
        : item.type;
  }
  return (
    <>
      <div>{head}</div>
      {d.text && item.type !== 'change' && (
        <div className={styles.timelineBody}>{d.text}</div>
      )}
      {d.error && (
        <Typography.Text type="danger" className={styles.timelineBody}>
          {d.error}
        </Typography.Text>
      )}
    </>
  );
};

export const TimelinePanel: React.FC<{
  incident: Incident;
  refreshKey: number;
  /** 有没有尚未发出的评论：父级据此在切页签时保留本面板 */
  onDraftChange?: (hasDraft: boolean) => void;
}> = ({ incident, refreshKey, onDraftChange }) => {
  const t = useT();
  const has = usePermissions();
  const { message } = App.useApp();
  const { styles, cx } = useIncidentStyles();
  const [page, setPage] = useState(1);
  const [types, setTypes] = useState<string[]>([]);
  const [pinnedOnly, setPinnedOnly] = useState(false);
  const [comment, setComment] = useState('');
  const [posting, setPosting] = useState(false);
  const hasDraft = comment.trim() !== '';
  useEffect(() => {
    onDraftChange?.(hasDraft);
  }, [hasDraft, onDraftChange]);
  // 卸载（换故障 / 离开页面）时草稿随之消失，告知父级
  useEffect(() => () => onDraftChange?.(false), [onDraftChange]);
  // refreshKey 在键里：父级刷新即重新取数；评论 / 置顶之后由 load 重取当前页
  const {
    data,
    isFetching: loading,
    refetch: load,
  } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: [
      'incident',
      'detail',
      'timeline',
      incident.id,
      page,
      types,
      pinnedOnly,
      refreshKey,
    ],
    // 失败返回 null（作为这次查询的结果，下一次加载期间沿用的也是它）
    queryFn: async () => {
      try {
        const result = await listTimeline(incident.id, {
          page,
          pageSize: PAGE_SIZE,
          types: types.length ? types : undefined,
          pinnedOnly: pinnedOnly || undefined,
        });
        return { items: result.items ?? [], total: Number(result.total ?? 0) };
      } catch {
        return null;
      }
    },
    placeholderData: (previous) => previous,
  });
  // 失败时列表清空；总数沿用最近一次成功的，分页条还在、可以翻回去
  const items = data?.items ?? NO_ITEMS;
  const total = useLastDefined(data ?? undefined)?.total ?? 0;

  const typeOptions = useMemo(
    () =>
      FILTER_TYPES.map((ty) => ({
        value: ty,
        label: t(`pages.incident.timeline.type.${ty}`),
      })),
    [t],
  );

  // 评论 / 置顶归元素权限「处置」（incident.list.handle）。置顶还要求是指挥官 / 处理人 / 管理员；
  // 评论不要求是成员（后端只拒绝已合并的故障），有这项权限就能发
  const canHandle = incident.canHandle === true && has('incident.list.handle');
  const canComment = has('incident.list.handle') && incident.status !== 6;
  // 后端按去掉首尾空白后的 UTF-8 字节数限制
  const commentTooLong =
    utf8Length(comment.trim()) > INCIDENT_LIMITS.commentMaxBytes;

  return (
    <div>
      <Flex gap={8} wrap align="center" style={{ marginBottom: 12 }}>
        <Select
          mode="multiple"
          allowClear
          value={types}
          onChange={(v) => {
            setTypes(v);
            setPage(1);
          }}
          options={typeOptions}
          placeholder={t('pages.incident.timeline.filterPlaceholder')}
          style={{ minWidth: 260 }}
          maxTagCount="responsive"
        />
        <Segmented
          value={pinnedOnly ? 'pinned' : 'all'}
          onChange={(v) => {
            setPinnedOnly(v === 'pinned');
            setPage(1);
          }}
          options={[
            { value: 'all', label: t('pages.incident.timeline.all') },
            { value: 'pinned', label: t('pages.incident.timeline.pinned') },
          ]}
        />
      </Flex>
      {canComment && (
        <Flex gap={8} style={{ marginBottom: 16 }} align="flex-start">
          <div style={{ flex: 1, minWidth: 0 }}>
            <Input.TextArea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              autoSize={{ minRows: 2, maxRows: 6 }}
              status={commentTooLong ? 'error' : undefined}
              placeholder={t('pages.incident.timeline.commentPlaceholder')}
            />
            {commentTooLong && (
              <Typography.Text type="danger">
                {t('pages.incident.validation.maxBytes', {
                  max: INCIDENT_LIMITS.commentMaxBytes,
                  size: utf8Length(comment.trim()),
                })}
              </Typography.Text>
            )}
          </div>
          <Button
            type="primary"
            loading={posting}
            disabled={!comment.trim() || commentTooLong}
            onClick={async () => {
              setPosting(true);
              try {
                await addComment(incident.id, comment.trim());
                setComment('');
                message.success(t('pages.incident.timeline.commented'));
                void load();
              } finally {
                setPosting(false);
              }
            }}
          >
            {t('pages.incident.timeline.commentButton')}
          </Button>
        </Flex>
      )}
      <Spin spinning={loading}>
        {items.length === 0 ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={t('pages.incident.timeline.empty')}
          />
        ) : (
          <Timeline
            items={items.map((item) => ({
              key: item.id,
              color: TIMELINE_COLOR[item.type] ?? 'gray',
              children: (
                <div className={cx(item.pinned && styles.pinned)}>
                  <div className={styles.timelineHead}>
                    <span className={styles.hint}>
                      {formatTime(item.createTime)}
                    </span>
                    <Tag style={{ marginInlineEnd: 0 }}>
                      {item.actorType && item.actorType !== 1
                        ? t(ACTOR_META[item.actorType].textId)
                        : refText(item.actor) || t('enum.incident.actor.1')}
                    </Tag>
                    <Space size={4}>
                      <Body item={item} />
                    </Space>
                    {canHandle && (
                      <Tooltip
                        title={t(
                          item.pinned
                            ? 'pages.incident.timeline.unpin'
                            : 'pages.incident.timeline.pin',
                        )}
                      >
                        <Button
                          type="text"
                          size="small"
                          icon={
                            item.pinned ? (
                              <PushpinFilled />
                            ) : (
                              <PushpinOutlined />
                            )
                          }
                          onClick={async () => {
                            await pinEvent(incident.id, item.id, !item.pinned);
                            void load();
                          }}
                        />
                      </Tooltip>
                    )}
                  </div>
                </div>
              ),
            }))}
          />
        )}
      </Spin>
      {total > PAGE_SIZE && (
        <Pagination
          size="small"
          current={page}
          pageSize={PAGE_SIZE}
          total={total}
          onChange={setPage}
          style={{ marginTop: 12 }}
        />
      )}
    </div>
  );
};
