/**
 * 告警事件详情（列表抽屉与 /monitor/alert/:id 深链页共用）：基本信息、处理状态、标签、附加信息、
 * AI 摘要、关联资源与影响面、关联工单、触发表达式（可带到即时查询复算）、事件时间线（触发、每次
 * 通知、升级、认领、屏蔽、备注、恢复……）。事件操作（认领 / 转交 / 备注 / 转工单 / 手动关闭）
 * 与「屏蔽」「订阅同类告警」两个快捷入口统一放在吸底操作条（居中，按该事件预填）。
 * 本组件除事件详情、变更标注（只在能看规则时取，失败静默）外不主动请求任何接口：仅作为通知对象打开的
 * 用户别的接口一概调不通。
 */
import { HistoryOutlined, LineChartOutlined } from '@ant-design/icons';
import { history, Link, useAccess, useQuery } from '@umijs/max';
import {
  Alert,
  Badge,
  Button,
  Empty,
  Flex,
  Spin,
  Tag,
  Timeline,
  Tooltip,
  Typography,
} from 'antd';
import dayjs from 'dayjs';
import type React from 'react';
import { useState } from 'react';
import { KnowledgeSidebar } from '@/components/KnowledgeSidebar';
import { SectionTitle } from '@/components/SectionTitle';
import { AlertIncidentBlock } from '@/features/incident/AlertIncidentBlock';
import { K8sAlertLink } from '@/features/k8s/monitorLink';
import {
  explorePath,
  formatDuration,
  formatTime,
  formatValue,
  labelEntries,
} from '@/features/monitor/format';
import type { DatasourceOptionsState } from '@/features/monitor/hooks';
import { labelsToMatchers } from '@/features/monitor/MatchersEditor';
import { ALERT_STATUS_META, SEVERITY_ORDER } from '@/features/monitor/meta';
import { useMonitorStyles } from '@/features/monitor/styles';
import { LabelTags, SeverityTag } from '@/features/monitor/tags';
import {
  AlertLogLink,
  AlertTraceLink,
} from '@/features/telemetry/AlertLogLink';
import {
  type AlertDetail,
  getAlert,
  isFirstNotifyUndelivered,
} from '@/services/monitor/alert';
import { listMonitorChangeMarks } from '@/services/monitor/changeMark';
import {
  getErrorReason,
  getMonitorErrorMessage,
} from '@/services/monitor/request';
import type { MonitorAlert, RuleGroup } from '@/services/monitor/typings';
import { usePermissions } from '@/services/system/permissions';
import { useEnumText, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { FieldList } from '../components/FieldList';
import { MuteDrawer } from '../mute/MuteDrawer';
import { SubscriptionDrawer } from '../subscription/SubscriptionDrawer';
import { type AlertOp, alertOpStates } from './meta';
import { OpButton, useAlertOps } from './OpDialogs';
import { CIBlock, HandleBlock, TicketBlock } from './Related';
import { AlertTimeline, NotifyLogBody, notifyLogColor } from './Timeline';

const STATUS_BADGE = { 1: 'error', 2: 'success', 3: 'default' } as const;
const isHttpUrl = (text: string) => /^https?:\/\/\S+$/.test(text);
/** 头部按钮的顺序（手动关闭在最后） */
const HEADER_OPS: readonly AlertOp[] = [
  'ack',
  'unack',
  'transfer',
  'comment',
  'ticket',
  'close',
];

type Access = ReturnType<typeof useAccess>;
type Has = ReturnType<typeof usePermissions>;

/** 有「屏蔽规则」菜单与新建权限（另须对事件所在分组可管理，见组件内） */
export const canQuickMute = (access: Access, has: Has): boolean =>
  Boolean(access.canMonitorMute) && has('monitor.mute.create');
/** 有「告警订阅」菜单与新建权限 */
export const canQuickSubscribe = (access: Access, has: Has): boolean =>
  Boolean(access.canMonitorSubscription) && has('monitor.subscription.create');

/** 该事件所在规则的候选显示名（预填屏蔽 / 订阅的「指定规则」） */
const ruleKnown = (alert: MonitorAlert) =>
  alert.ruleId && alert.ruleExists
    ? [{ id: alert.ruleId, label: alert.ruleName || alert.ruleId }]
    : [];

export const AlertDetailView: React.FC<{
  id: string;
  /** 规则分组、是否超级管理员、数据源选项：页面取一次下传（快捷入口的权限判断与表单用） */
  groups: readonly RuleGroup[];
  isAdmin: boolean;
  datasources: DatasourceOptionsState;
  /** 查看同一对象（指纹）的历次告警；不传则不显示该入口 */
  onShowHistory?: (fingerprint: string) => void;
  /** 查看某个关联资源的全部告警；不传时有告警事件菜单则给列表页的链接 */
  onShowCi?: (ci: { id: string; name: string }) => void;
}> = ({ id, groups, isAdmin, datasources, onShowHistory, onShowCi }) => {
  const t = useT();
  const has = usePermissions();
  const access = useAccess();
  const { styles } = useMonitorStyles();
  const statusText = useEnumText(ALERT_STATUS_META);
  const [quick, setQuick] = useState<'mute' | 'subscribe'>();

  // 展示的始终是最近一次取数的结果（成功的详情或失败原因）：换事件、操作后重新取、重试期间都先
  // 留着上一次的，新结果回来再换。所以失败也作为结果返回，而不是抛给 react-query
  const {
    data: result,
    isFetching: loading,
    refetch: load,
  } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['monitor', 'alert', 'detail', id],
    placeholderData: (previous) => previous,
    queryFn: async (): Promise<{ detail?: AlertDetail; failure?: unknown }> => {
      try {
        return { detail: await getAlert(id) };
      } catch (e) {
        return { failure: e };
      }
    },
  });
  const detail = result?.detail;
  // 加载失败：retryable = 网络 / 服务端错误（可重试）；否则是事件不存在或无权查看
  const error = ((): { text: string; retryable: boolean } | undefined => {
    if (!result || result.detail) return undefined;
    const e = result.failure;
    const status = (e as { response?: { status?: number } })?.response?.status;
    // 不存在与无权查看后端同样返回 404（不泄露事件是否存在）；403 是账号层面的无权
    const gone =
      status === 404 ||
      status === 403 ||
      getErrorReason(e) === 'MONITOR_ALERT_NOT_FOUND';
    return gone
      ? { text: t('pages.monitor.alert.notFound'), retryable: false }
      : {
          text: t('pages.monitor.error.withDetail', {
            text: t('pages.monitor.alert.loadFailed'),
            detail: getMonitorErrorMessage(e),
          }),
          retryable: true,
        };
  })();
  // 事件操作成功（或因状态已变而失败）后重新取详情
  const ops = useAlertOps(() => void load());
  // 变更标注（发布 / 回滚）：触发前 24 小时到恢复时间（仍在告警中则到现在），并入时间线辅助定位原因；
  // 仅作为通知对象查看时不取，失败静默为空
  const marksAlert = result?.detail?.canViewRule
    ? result.detail.alert
    : undefined;
  const marksFrom = marksAlert?.firstFireTime
    ? dayjs(marksAlert.firstFireTime).subtract(24, 'hour').toISOString()
    : undefined;
  const marksTo = marksAlert?.resolveTime;
  const { data: marks } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: [
      'monitor',
      'alert',
      'change-marks',
      id,
      marksFrom ?? '',
      marksTo ?? '',
    ],
    enabled: Boolean(marksFrom),
    queryFn: async () => {
      try {
        return (
          (
            await listMonitorChangeMarks(
              {
                from: marksFrom ?? '',
                to: marksTo ?? new Date().toISOString(),
                limit: 100,
              },
              { silent: true },
            )
          ).items ?? []
        );
      } catch {
        return [];
      }
    },
  });

  if (loading && !detail) {
    return (
      <div style={{ padding: 64, textAlign: 'center' }}>
        <Spin />
      </div>
    );
  }
  if (!detail?.alert) {
    return (
      <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        description={error?.text ?? t('pages.monitor.alert.notFound')}
      >
        {error?.retryable && (
          <Button loading={loading} onClick={() => void load()}>
            {t('pages.monitor.retry')}
          </Button>
        )}
      </Empty>
    );
  }

  const { alert, canViewRule } = detail;
  const notifyLogs = detail.notifyLogs ?? [];
  const timeline = detail.timeline ?? [];
  // 仅作为通知对象查看时 canViewRule=false：没有任何操作
  const opStates = alertOpStates(
    // 详情另带关联工单：已有工单就不再提供转工单
    detail.ticket ? { ...alert, ticketId: detail.ticket.id } : alert,
    has,
    canViewRule === true,
  );
  const status = alert.status ?? 1;
  const annotations = labelEntries(alert.annotations);
  // 快捷入口要在分组里建屏蔽 / 订阅：仅作为通知对象查看（不在数据范围内）或没有相应菜单与
  // 元素权限时不提供。屏蔽另要求对事件所在分组「可管理」（为自己订阅只读即可）
  const canManageGroup =
    isAdmin ||
    (groups.find((group) => group.id === alert.groupId)?.level ?? 0) >= 2;
  const canMute =
    canViewRule && status === 1 && canQuickMute(access, has) && canManageGroup;
  const canSubscribe = canViewRule && canQuickSubscribe(access, has);

  // 操作区（吸底操作条）：与头部状态行分离，统一放页脚居中
  const visibleOps = HEADER_OPS.filter((op) => opStates[op].show);
  const hasOps = visibleOps.length > 0 || canMute || canSubscribe;

  return (
    <div>
      <Flex gap={8} align="center" wrap style={{ minWidth: 0 }}>
        <SeverityTag severity={alert.severity} />
        <Typography.Text ellipsis>{alert.ruleName}</Typography.Text>
        <Badge status={STATUS_BADGE[status]} text={statusText(status)} />
        {alert.muted && (
          <Tag>
            {t('pages.monitor.alert.muted')}
            {alert.muteName ? ` · ${alert.muteName}` : ''}
          </Tag>
        )}
        {alert.closing && (
          <Tag color="warning">{t('pages.monitor.alert.closing')}</Tag>
        )}
      </Flex>

      <SectionTitle style={{ margin: '24px 0 12px' }}>
        {t('pages.monitor.alert.section.basic')}
      </SectionTitle>
      <FieldList
        items={[
          {
            label: t('pages.monitor.alert.column.rule'),
            value:
              canViewRule && alert.ruleExists && access.canMonitorRule ? (
                <Link to={`/monitor/rule?ruleId=${alert.ruleId}`}>
                  {alert.ruleName}
                </Link>
              ) : (
                <>
                  {alert.ruleName}
                  {!alert.ruleExists && (
                    <Tag style={{ marginInlineStart: 8 }}>
                      {t('pages.monitor.alert.ruleDeleted')}
                    </Tag>
                  )}
                </>
              ),
          },
          {
            label: t('pages.monitor.common.group'),
            value: alert.groupName || t('common.empty'),
          },
          {
            label: t('pages.monitor.common.datasource'),
            value: alert.datasourceName || t('common.empty'),
          },
          {
            label: t('pages.monitor.alert.column.duration'),
            value: formatDuration(alert.durationS, t),
          },
          {
            label: t('pages.monitor.alert.column.value'),
            value: formatValue(alert.value) || t('common.empty'),
          },
          {
            label: t('pages.monitor.alert.recoveryValue'),
            value: formatValue(alert.recoveryValue) || t('common.empty'),
          },
          {
            label: t('pages.monitor.alert.column.firstFireTime'),
            value: formatTime(alert.firstFireTime) || t('common.empty'),
          },
          {
            label: t('pages.monitor.alert.lastFireTime'),
            value: formatTime(alert.lastFireTime) || t('common.empty'),
          },
          {
            label: t('pages.monitor.alert.column.resolveTime'),
            value: formatTime(alert.resolveTime) || t('common.empty'),
          },
          {
            label: t('pages.monitor.alert.column.notifyCount'),
            value: `${alert.notifyCount ?? 0}${
              alert.lastNotifyTime
                ? ` · ${formatTime(alert.lastNotifyTime)}`
                : ''
            }`,
          },
          {
            label: t('pages.monitor.alert.fingerprint'),
            full: true,
            value: (
              <>
                <Typography.Text copyable className={styles.code}>
                  {alert.fingerprint}
                </Typography.Text>
                {onShowHistory && alert.fingerprint && (
                  <Tooltip title={t('pages.monitor.alert.sameObject')}>
                    {/* 与 Typography 复制图标同款形态：裸图标按钮（主题蓝、悬停变色，无背景块） */}
                    <button
                      type="button"
                      aria-label={t('pages.monitor.alert.sameObject')}
                      className={styles.iconAction}
                      onClick={() => onShowHistory(alert.fingerprint as string)}
                    >
                      <HistoryOutlined />
                    </button>
                  </Tooltip>
                )}
              </>
            ),
          },
        ]}
      />

      <HandleBlock alert={alert} canViewRule={canViewRule === true} />

      <SectionTitle style={{ margin: '24px 0 12px' }}>
        {t('pages.monitor.alert.column.labels')}
      </SectionTitle>
      <LabelTags labels={alert.labels} />
      <K8sAlertLink labels={alert.labels} />
      <Flex gap={16} wrap className="mt-2">
        <AlertLogLink
          labels={alert.labels}
          fireTime={alert.firstFireTime}
          resolveTime={alert.resolveTime}
        />
        <AlertTraceLink
          labels={alert.labels}
          fireTime={alert.firstFireTime}
          resolveTime={alert.resolveTime}
        />
      </Flex>

      {annotations.length > 0 && (
        <>
          <SectionTitle style={{ margin: '24px 0 12px' }}>
            {t('pages.monitor.rule.form.annotations')}
          </SectionTitle>
          <FieldList
            column={1}
            items={annotations.map(([key, value]) => ({
              label: key,
              value: isHttpUrl(value) ? (
                <a href={value} target="_blank" rel="noopener noreferrer">
                  {value}
                </a>
              ) : (
                <span style={{ whiteSpace: 'pre-wrap' }}>{value}</span>
              ),
            }))}
          />
        </>
      )}

      {alert.aiSummary && (
        <>
          <SectionTitle style={{ margin: '24px 0 12px' }}>
            {t('pages.monitor.alert.section.ai')}
          </SectionTitle>
          <div style={{ whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
            {alert.aiSummary}
          </div>
        </>
      )}

      <CIBlock detail={detail} onShowCi={onShowCi} />
      <TicketBlock
        ticket={detail.ticket}
        workflowInstanceId={alert.workflowInstanceId}
      />
      {/* 所属故障：由故障域提供，仅有故障列表菜单的用户可见 */}
      {canViewRule && <AlertIncidentBlock alert={alert} />}
      {access.canKnowledge && (
        <KnowledgeSidebar
          targetType="monitor_alert"
          targetId={alert.id}
          query={alert.ruleName}
        />
      )}

      <SectionTitle style={{ margin: '24px 0 12px' }}>
        {t('pages.monitor.alert.section.expr')}
      </SectionTitle>
      {/* 表达式与「在即时查询中打开」图标同行：图标贴在语句行尾（多行表达式时贴块右上角） */}
      <div className={styles.codeBlock}>
        <Flex gap={8} align="center">
          <span style={{ flex: 1, minWidth: 0 }}>{alert.expr}</span>
          {access.canMonitorExplore && alert.expr && alert.datasourceId && (
            <Tooltip title={t('pages.monitor.alert.openExplore')}>
              <button
                type="button"
                aria-label={t('pages.monitor.alert.openExplore')}
                className={styles.iconAction}
                onClick={() =>
                  history.push(explorePath(alert.datasourceId, alert.expr))
                }
              >
                <LineChartOutlined />
              </button>
            </Tooltip>
          )}
        </Flex>
      </div>

      {timeline.length > 0 ? (
        <>
          <SectionTitle style={{ margin: '24px 0 12px' }}>
            {t('pages.monitor.alert.section.events')}
          </SectionTitle>
          {isFirstNotifyUndelivered(detail) && (
            <Alert
              type="warning"
              showIcon
              title={t('pages.monitor.alert.notify.undelivered')}
              style={{ marginBottom: 16 }}
            />
          )}
          <AlertTimeline
            items={timeline}
            ticket={detail.ticket}
            marks={marks}
          />
        </>
      ) : (
        // 旧版后端没有事件时间线：退回只有通知记录的时间线
        <>
          <SectionTitle style={{ margin: '24px 0 12px' }}>
            {t('pages.monitor.alert.section.timeline')}
          </SectionTitle>
          {isFirstNotifyUndelivered(detail) ? (
            <Alert
              type="warning"
              showIcon
              title={t('pages.monitor.alert.notify.undelivered')}
            />
          ) : notifyLogs.length === 0 ? (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={t('pages.monitor.alert.notify.empty')}
            />
          ) : (
            <Timeline
              items={notifyLogs.map((log) => ({
                key: log.id,
                color: notifyLogColor(log),
                content: <NotifyLogBody log={log} />,
              }))}
            />
          )}
        </>
      )}

      {/* ---------- 操作区：吸底、居中（与分组内容分离，滚到底部时贴合抽屉底缘） ---------- */}
      {hasOps && (
        <Flex className={styles.opsFooter}>
          {visibleOps.map((op) => (
            <OpButton
              key={op}
              op={op}
              state={opStates[op]}
              loading={ops.pending === `${op}:${alert.id}`}
              onClick={() => void ops.run(op, alert)}
            />
          ))}
          {canMute && (
            <Button onClick={() => setQuick('mute')}>
              {t('pages.monitor.alert.action.mute')}
            </Button>
          )}
          {canSubscribe && (
            <Button onClick={() => setQuick('subscribe')}>
              {t('pages.monitor.alert.action.subscribe')}
            </Button>
          )}
        </Flex>
      )}

      {ops.dialogs}
      {quick === 'mute' && (
        <MuteDrawer
          prefill={{
            name: t('pages.monitor.alert.mute.prefillName', {
              name: alert.ruleName ?? '',
            }),
            groupId: alert.groupId,
            ruleIds: ruleKnown(alert).map((rule) => rule.id),
            datasourceIds: alert.datasourceId ? [alert.datasourceId] : [],
            matchers: labelsToMatchers(alert.labels),
            mode: 1,
            timeType: 1,
            // 缺省屏蔽两小时，表单里可用快捷时长调整
            startTime: dayjs().toISOString(),
            endTime: dayjs().add(2, 'hour').toISOString(),
          }}
          prefillRules={ruleKnown(alert)}
          groups={groups}
          isAdmin={isAdmin}
          datasources={datasources}
          onClose={() => setQuick(undefined)}
          onSaved={() => void load()}
        />
      )}
      {quick === 'subscribe' && (
        <SubscriptionDrawer
          prefill={{
            name: t('pages.monitor.alert.subscribe.prefillName', {
              name: alert.ruleName ?? '',
            }),
            groupIds: alert.groupId ? [alert.groupId] : [],
            ruleIds: ruleKnown(alert).map((rule) => rule.id),
            severities: [...SEVERITY_ORDER],
            matchers: labelsToMatchers(alert.labels),
          }}
          prefillRules={ruleKnown(alert)}
          groups={groups}
          datasources={datasources}
          onClose={() => setQuick(undefined)}
        />
      )}
    </div>
  );
};

export default AlertDetailView;
