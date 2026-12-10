/**
 * 首页：个人工作台。只放「我的」数据——待我处理、我提交的工单、我的值班、我参与的故障、我可见的资源数，
 * 加上按权限给出的常用入口。
 *
 * 权限口径：每一块对应一个已有页面，用那个页面的路由级权限把关——没有权限的块不渲染、也不发请求，
 * 所以首页不会让人看到本来看不到的东西。数据全部来自各模块已有的「我的」查询（见 @/services/home），
 * 某一块取数失败只显示为空，不影响其它块。
 */
import {
  AlertOutlined,
  CalendarOutlined,
  CodeOutlined,
  DatabaseOutlined,
  DesktopOutlined,
  FireOutlined,
  FormOutlined,
  QuestionCircleOutlined,
  ReadOutlined,
  RobotOutlined,
  RocketOutlined,
  SearchOutlined,
  SettingOutlined,
  SolutionOutlined,
} from '@ant-design/icons';
import { PageContainer } from '@ant-design/pro-components';
import { Link, useAccess, useIntl, useModel, useQuery } from '@umijs/max';
import { Badge, Card, Col, Row as GridRow, Tag } from 'antd';
import dayjs from 'dayjs';
import type React from 'react';
import { useState } from 'react';
import { SeverityTag, StatusBadge } from '@/features/incident/tags';
import { ONCALL_SHIFT_ROLE_META } from '@/features/oncall/meta';
import { TICKET_STATUS_META } from '@/features/ticket/meta';
import {
  getMyResourceOverview,
  listMyActiveIncidents,
  listMyShifts,
  listMySubmittedTickets,
  listMyTodoTasks,
} from '@/services/home';
import { formatTime } from '@/utils/format';
import { useEnumText, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { Panel, Row } from './panels';
import { useStyles } from './style';

/** 每个列表显示的条数 */
const LIST_SIZE = 5;
/** 值班往后看的天数 */
const SHIFT_DAYS = 30;
const SHIFT_TIME_FORMAT = 'MM-DD HH:mm';

/** 取数失败按「没有数据」处理（请求本身是静默的）：这一块显示空态，不影响其它块 */
const orEmpty = <T,>(request: Promise<T>): Promise<T | null> =>
  request.catch(() => null);

const greetingKey = (hour: number) => {
  if (hour < 6) return 'pages.home.greeting.night';
  if (hour < 12) return 'pages.home.greeting.morning';
  if (hour < 14) return 'pages.home.greeting.noon';
  if (hour < 18) return 'pages.home.greeting.afternoon';
  return 'pages.home.greeting.evening';
};

const Home: React.FC = () => {
  const t = useT();
  const access = useAccess();
  const { styles, cx } = useStyles();
  const { locale } = useIntl();
  const { initialState } = useModel('@@initialState');
  const user = initialState?.currentUser;
  const ticketStatusText = useEnumText(TICKET_STATUS_META);
  const shiftRoleText = useEnumText(ONCALL_SHIFT_ROLE_META);
  // 进入页面时的时刻：值班的查询范围与「值班中」的判断都以它为准
  const [now] = useState(() => dayjs());

  const canTicket = !!access.canTicketMine;
  const canOncall = !!access.canOncallCalendar;
  const canIncident = !!access.canIncidentList;
  const canResource = !!access.canCmdbCI;

  const todo = useQuery({
    queryKey: ['home', 'todo'],
    queryFn: () => orEmpty(listMyTodoTasks(LIST_SIZE)),
    enabled: canTicket,
    ...PAGE_QUERY_OPTIONS,
  });
  const submitted = useQuery({
    queryKey: ['home', 'submitted'],
    queryFn: () => orEmpty(listMySubmittedTickets(LIST_SIZE)),
    enabled: canTicket,
    ...PAGE_QUERY_OPTIONS,
  });
  // 我提交的、仍在处理中的工单数（状态 1 = 处理中）
  const processing = useQuery({
    queryKey: ['home', 'processing'],
    queryFn: () => orEmpty(listMySubmittedTickets(1, 1)),
    enabled: canTicket,
    ...PAGE_QUERY_OPTIONS,
  });
  const shifts = useQuery({
    queryKey: ['home', 'shifts'],
    queryFn: () =>
      orEmpty(
        listMyShifts(
          now.toISOString(),
          now.add(SHIFT_DAYS, 'day').toISOString(),
        ),
      ),
    enabled: canOncall,
    ...PAGE_QUERY_OPTIONS,
  });
  const incidents = useQuery({
    queryKey: ['home', 'incidents'],
    queryFn: () => orEmpty(listMyActiveIncidents(LIST_SIZE)),
    enabled: canIncident,
    ...PAGE_QUERY_OPTIONS,
  });
  const resources = useQuery({
    queryKey: ['home', 'resources'],
    queryFn: () => orEmpty(getMyResourceOverview()),
    enabled: canResource,
    ...PAGE_QUERY_OPTIONS,
  });

  /** 顶部的数字：只列有权限的；还没取到或取数失败时显示占位符 */
  const count = (value?: string | number | null) =>
    value === undefined || value === null || value === ''
      ? t('common.dash')
      : Number(value).toLocaleString();
  const stats = [
    canTicket && {
      key: 'todo',
      label: t('pages.home.stat.todo'),
      value: count(todo.data?.total),
      to: '/ticket/mine?view=todo',
    },
    canTicket && {
      key: 'processing',
      label: t('pages.home.stat.processing'),
      value: count(processing.data?.total),
      to: '/ticket/mine?view=mine',
    },
    canIncident && {
      key: 'incidents',
      label: t('pages.home.stat.incidents'),
      value: count(incidents.data?.total),
      to: '/incident/list',
    },
    canResource && {
      key: 'resources',
      label: t('pages.home.stat.resources'),
      value: count(resources.data?.ciCount),
      to: '/cmdb/ci',
    },
  ].filter((item) => !!item);

  /** 常用入口：有那一页的权限才出现；帮助文档与个人设置人人可用 */
  const links = [
    access.canTicketCreate && {
      to: '/ticket/create',
      label: t('menu.ticket.create'),
      icon: <FormOutlined />,
    },
    canTicket && {
      to: '/ticket/mine',
      label: t('menu.ticket.mine'),
      icon: <SolutionOutlined />,
    },
    canResource && {
      to: '/cmdb/search',
      label: t('pages.home.link.resourceSearch'),
      icon: <SearchOutlined />,
    },
    access.canMonitorAlert && {
      to: '/monitor/alert',
      label: t('menu.monitor.alert'),
      icon: <AlertOutlined />,
    },
    canIncident && {
      to: '/incident/list',
      label: t('menu.incident.list'),
      icon: <FireOutlined />,
    },
    canOncall && {
      to: '/oncall/calendar',
      label: t('menu.oncall.calendar'),
      icon: <CalendarOutlined />,
    },
    access.canJobAdhoc && {
      to: '/job/adhoc',
      label: t('menu.job.adhoc'),
      icon: <CodeOutlined />,
    },
    access.canCicdWorkbench && {
      to: '/cicd/workbench',
      label: t('menu.cicd.workbench'),
      icon: <RocketOutlined />,
    },
    access.canKnowledge && {
      to: '/knowledge/search',
      label: t('menu.knowledge.search'),
      icon: <ReadOutlined />,
    },
    access.canAssistant && {
      to: '/assistant',
      label: t('menu.assistant'),
      icon: <RobotOutlined />,
    },
    {
      to: '/help',
      label: t('menu.help'),
      icon: <QuestionCircleOutlined />,
    },
    {
      to: '/account/settings',
      label: t('menu.account.settings'),
      icon: <SettingOutlined />,
    },
  ].filter((item) => !!item);

  const name = user?.nickname || user?.username || '';
  // 身份说明：主部门在前的部门名；没有部门时给登录名
  const depts = [...(user?.depts ?? [])]
    .sort((a, b) => Number(!!b.isPrimary) - Number(!!a.isPrimary))
    .map((dept) => dept.name)
    .join(' / ');

  // 尚未结束的班次，最近的在前
  const upcoming = (shifts.data?.items ?? [])
    .filter((shift) => dayjs(shift.endTime).isAfter(now))
    .slice(0, LIST_SIZE);
  // 同一任务上可能有本人的两个席位（自己的 + 代他人的），任务 ID 会重复：按出现次数编出唯一的 key
  const seen = new Map<string, number>();
  const todoItems = (todo.data?.items ?? []).map((task) => {
    const n = seen.get(task.taskId) ?? 0;
    seen.set(task.taskId, n + 1);
    return { ...task, key: `${task.taskId}-${n}` };
  });
  const submittedItems = submitted.data?.items ?? [];
  const incidentItems = incidents.data?.items ?? [];

  const hasSide = canOncall || canIncident;

  // 「我的值班」顶部的本周条：周日起的七天，今天高亮，有我的班次的日子下面带一个点
  const weekStart = now.startOf('day').subtract(now.day(), 'day');
  const weekdayName = new Intl.DateTimeFormat(locale, { weekday: 'narrow' });
  const week = Array.from({ length: 7 }, (_, index) => {
    const day = weekStart.add(index, 'day');
    const next = day.add(1, 'day');
    return {
      key: day.format('YYYY-MM-DD'),
      weekday: weekdayName.format(day.toDate()),
      date: day.date(),
      today: day.isSame(now, 'day'),
      onShift: (shifts.data?.items ?? []).some(
        (shift) =>
          dayjs(shift.startTime).isBefore(next) &&
          dayjs(shift.endTime).isAfter(day),
      ),
    };
  });

  return (
    <PageContainer title={false} breadcrumb={undefined}>
      <GridRow gutter={16}>
        <Col xs={24} xl={hasSide ? 17 : 24}>
          <div className={styles.hero}>
            {/* 纯装饰：一组光环与浮起的图标块，窄屏不显示 */}
            <div className={styles.art} aria-hidden="true">
              <span className={cx(styles.ring, styles.ringOuter)} />
              <span className={cx(styles.ring, styles.ringMiddle)} />
              <span className={cx(styles.ring, styles.ringInner)} />
              <span className={styles.core}>
                <DesktopOutlined />
              </span>
              <span className={cx(styles.chip, styles.chipA)}>
                <SolutionOutlined />
              </span>
              <span className={cx(styles.chip, styles.chipB)}>
                <CalendarOutlined />
              </span>
              <span className={cx(styles.chip, styles.chipC)}>
                <AlertOutlined />
              </span>
              <span className={cx(styles.chip, styles.chipD)}>
                <DatabaseOutlined />
              </span>
            </div>
            <div className={styles.greeting}>
              {t('pages.home.hello', {
                greeting: t(greetingKey(now.hour())),
                name,
              })}
            </div>
            <div className={styles.sub}>
              {depts || user?.username || t('pages.home.welcome')}
            </div>
            {stats.length > 0 && (
              <div className={styles.stats}>
                {stats.map((stat) => (
                  <Link key={stat.key} to={stat.to} className={styles.stat}>
                    <div className={styles.statLabel}>{stat.label}</div>
                    <div className={`${styles.statValue} home-stat-value`}>
                      {stat.value}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Card className={styles.panel} title={t('pages.home.links')}>
            <div className={styles.links}>
              {links.map((link) => (
                <Link key={link.to} to={link.to} className={styles.link}>
                  <span className={`${styles.linkIcon} home-link-icon`}>
                    {link.icon}
                  </span>
                  <span className={styles.linkLabel}>{link.label}</span>
                </Link>
              ))}
            </div>
          </Card>

          {canTicket && (
            <GridRow gutter={16}>
              <Col xs={24} lg={12}>
                <Panel
                  title={t('pages.home.todo')}
                  more="/ticket/mine?view=todo"
                  loading={todo.isLoading}
                  empty={t('pages.home.todo.empty')}
                >
                  {todoItems.length > 0 &&
                    todoItems.map((task) => (
                      <Row
                        key={task.key}
                        prefix={
                          <span className={styles.rowIcon}>
                            <SolutionOutlined />
                          </span>
                        }
                        title={task.title}
                        to={
                          task.businessId
                            ? `/ticket/detail/${task.businessId}`
                            : '/ticket/mine?view=todo'
                        }
                        meta={[
                          task.definitionName,
                          task.nodeName,
                          task.initiatorName || task.initiator,
                        ]
                          .filter(Boolean)
                          .join(' · ')}
                        side={formatTime(task.createTime)}
                      />
                    ))}
                </Panel>
              </Col>
              <Col xs={24} lg={12}>
                <Panel
                  title={t('pages.home.submitted')}
                  more="/ticket/mine?view=mine"
                  loading={submitted.isLoading}
                  empty={t('pages.home.submitted.empty')}
                >
                  {submittedItems.length > 0 &&
                    submittedItems.map((ticket) => (
                      <Row
                        key={ticket.id}
                        prefix={
                          <span className={styles.rowIcon}>
                            <FormOutlined />
                          </span>
                        }
                        title={ticket.title}
                        to={`/ticket/detail/${ticket.id}`}
                        meta={[ticket.number, ticket.templateName]
                          .filter(Boolean)
                          .join(' · ')}
                        side={
                          <>
                            <Badge
                              status={
                                TICKET_STATUS_META[
                                  ticket.status
                                ]?.status?.toLowerCase() as
                                  | 'success'
                                  | 'processing'
                                  | 'error'
                                  | 'default'
                                  | 'warning'
                              }
                              text={ticketStatusText(ticket.status)}
                            />
                            <span>{formatTime(ticket.createTime)}</span>
                          </>
                        }
                      />
                    ))}
                </Panel>
              </Col>
            </GridRow>
          )}
        </Col>

        {hasSide && (
          <Col xs={24} xl={7}>
            {canOncall && (
              <Panel
                title={t('pages.home.shifts')}
                more="/oncall/calendar"
                loading={shifts.isLoading}
                empty={t('pages.home.shifts.empty', { days: SHIFT_DAYS })}
                header={
                  <>
                    <div className={styles.today}>
                      {new Intl.DateTimeFormat(locale, {
                        dateStyle: 'full',
                      }).format(now.toDate())}
                    </div>
                    <div className={styles.week}>
                      {week.map((day) => (
                        <div key={day.key} className={styles.weekDay}>
                          <span className={styles.weekName}>{day.weekday}</span>
                          <span
                            className={cx(
                              styles.weekDate,
                              day.today && styles.weekToday,
                            )}
                          >
                            {day.date}
                          </span>
                          <span
                            className={cx(
                              styles.weekDot,
                              day.onShift && styles.weekDotOn,
                            )}
                          />
                        </div>
                      ))}
                    </div>
                  </>
                }
              >
                {upcoming.length > 0 &&
                  upcoming.map((shift) => {
                    const onDuty = !dayjs(shift.startTime).isAfter(now);
                    return (
                      <div
                        key={`${shift.id ?? shift.scheduleId}-${shift.startTime}-${shift.role}`}
                        className={cx(styles.shift, onDuty && styles.shiftOn)}
                      >
                        <div className={styles.rowMain}>
                          <span className={styles.rowTitle}>
                            {shift.scheduleName || t('common.empty')}
                            <span className={styles.shiftRole}>
                              {shiftRoleText(shift.role)}
                            </span>
                          </span>
                          <div className={styles.rowMeta}>
                            {`${dayjs(shift.startTime).format(SHIFT_TIME_FORMAT)} ~ ${dayjs(shift.endTime).format(SHIFT_TIME_FORMAT)}`}
                          </div>
                        </div>
                        {onDuty && (
                          <Tag
                            color="processing"
                            style={{ marginInlineEnd: 0 }}
                          >
                            {t('pages.home.shifts.onDuty')}
                          </Tag>
                        )}
                      </div>
                    );
                  })}
              </Panel>
            )}
            {canIncident && (
              <Panel
                title={t('pages.home.incidents')}
                more="/incident/list"
                loading={incidents.isLoading}
                empty={t('pages.home.incidents.empty')}
              >
                {incidentItems.length > 0 &&
                  incidentItems.map((incident) => (
                    <Row
                      key={incident.id}
                      prefix={<SeverityTag severity={incident.severity} />}
                      title={incident.title}
                      to={`/incident/detail/${incident.id}`}
                      meta={incident.number}
                      side={<StatusBadge status={incident.status} />}
                    />
                  ))}
              </Panel>
            )}
          </Col>
        )}
      </GridRow>
    </PageContainer>
  );
};

export default Home;
