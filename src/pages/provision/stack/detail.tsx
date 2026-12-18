/**
 * 资源栈详情（/provision/stack/:id）：当前状态与提示、发起变更 / 核对 / 销毁，
 * 以及资源、配置、引用关系、输出、带外变更、状态操作、迁移、变更计划、执行记录、修订、状态版本。
 * 「更多」里还有导出资源栈、迁入状态文件（空栈）、迁出平台。
 * 栈上有在途的运行或计划、正在拆分合并时每 5 秒刷新（页面可见时）。
 */
import { DownOutlined } from '@ant-design/icons';
import { ModalForm, ProFormText } from '@ant-design/pro-components';
import {
  history,
  Link,
  useParams,
  useQuery,
  useSearchParams,
} from '@umijs/max';
import {
  Alert,
  App,
  Button,
  Descriptions,
  Dropdown,
  Flex,
  type MenuProps,
  Tabs,
  Tag,
  Typography,
} from 'antd';
import type React from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { HintIcon } from '@/components/HintIcon';
import { getProvisionErrorMessage } from '@/services/provision/request';
import {
  listProvisionRuns,
  submitProvisionCheck,
  submitProvisionDestroyPlan,
  submitProvisionDetach,
  submitProvisionPlan,
} from '@/services/provision/run';
import {
  deleteProvisionStack,
  exportProvisionStack,
  getProvisionStack,
  listProvisionStacks,
} from '@/services/provision/stack';
import { listProvisionTemplateVersions } from '@/services/provision/template';
import type {
  ProvisionRun,
  ProvisionStack,
  ProvisionStackDetail,
  ProvisionTemplateVersion,
} from '@/services/provision/typings';
import { usePermissions } from '@/services/system/permissions';
import { saveBlob } from '@/utils/download';
import { formatTime } from '@/utils/format';
import { useEnumText, useFormRules, useT } from '@/utils/i18n';
import { fetchAllPages } from '@/utils/paging';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { usePageVisible } from '@/utils/usePageVisible';
import { DetailShell } from '../components/DetailShell';
import { CommentModal } from '../components/dialogs';
import {
  useNow,
  useProvisionControl,
  useProvisionTemplates,
  useUserText,
} from '../components/hooks';
import {
  canReference,
  isFenced,
  isStackBusy,
  STACK_STATUS_META,
  stateOpRegisterBlocker,
  TIER_META,
} from '../components/meta';
import { PlanTable } from '../components/PlanTable';
import { RunTable } from '../components/RunTable';
import { useProvisionStyles } from '../components/styles';
import { Code, EnumBadge } from '../components/tags';
import { PermitForm } from '../permit/PermitForm';
import { DriftTab } from './DriftTab';
import { RevisionDrawer } from './RevisionDrawer';
import { StackDrawer } from './StackDrawer';
import { StateImportModal } from './StateImportModal';
import { ForgetResourceModal, StateOpsTab } from './StateOpsTab';
import { StateVersionsTab } from './StateTab';
import { TransferTab } from './TransferTab';
import {
  ConfigTab,
  OutputsTab,
  ReferencesTab,
  ResourcesTab,
  RevisionsTab,
} from './tabs';

const NO_VERSIONS: ProvisionTemplateVersion[] = [];
const NO_SOURCES: Record<string, ProvisionStack> = {};

type Dialog =
  | { kind: 'revision' }
  | { kind: 'edit' }
  | { kind: 'destroy' }
  | { kind: 'permit'; addresses?: string[]; wholeStack?: boolean }
  | { kind: 'forget'; address: string }
  | { kind: 'importState' }
  | { kind: 'detach' };

/** 判断「状态可能没有完整写入」时看最近的几条运行 */
const RECENT_RUNS = 5;

interface NoticeItem {
  type: 'info' | 'warning' | 'error';
  title: React.ReactNode;
  key: string;
}

const SEVERITY = { error: 0, warning: 1, info: 2 } as const;

/** 标题行下面的状态提示：只出一条提示条，颜色取最重的一项；多项时最重的排前面，逐行列出 */
const Notices: React.FC<{ items: NoticeItem[] }> = ({ items }) => {
  const { styles } = useProvisionStyles();
  if (!items.length) return <div className={styles.notices} />;
  const sorted = [...items].sort((a, b) => SEVERITY[a.type] - SEVERITY[b.type]);
  return (
    <div className={styles.notices}>
      <Alert
        className={styles.notice}
        type={sorted[0].type}
        showIcon
        title={
          sorted.length === 1 ? (
            sorted[0].title
          ) : (
            <ul className={styles.noticeList}>
              {sorted.map((item) => (
                <li key={item.key}>{item.title}</li>
              ))}
            </ul>
          )
        }
      />
    </div>
  );
};

const StackView: React.FC<{
  detail: ProvisionStackDetail;
  onChanged: () => void;
}> = ({ detail, onChanged }) => {
  const t = useT();
  const { message, modal } = App.useApp();
  const has = usePermissions();
  const rules = useFormRules();
  const userText = useUserText();
  const tierText = useEnumText(TIER_META);
  const { control } = useProvisionControl();
  const [dialog, setDialog] = useState<Dialog>();
  // 页签可由地址带入（通知里的链接用 ?tab=drift 直接打开「带外变更」）
  const [searchParams] = useSearchParams();
  const [tab, setTab] = useState(searchParams.get('tab') || 'resources');
  const { stack } = detail;
  const busy = isStackBusy(stack);
  const destroyed = stack.status === 'destroyed';
  // 只有空、已同步、部分完成的栈可以生成计划；漂移 / 需要核对的要先处理
  const plannable =
    stack.status === 'empty' ||
    stack.status === 'synced' ||
    stack.status === 'partial';
  // 围栏等待期：到点前每 5 秒看一次，过了就重新取一次栈（横幅消失、按钮放开），不用等人手动刷新
  const fenceEnd = stack.fenceUntil ? new Date(stack.fenceUntil).getTime() : 0;
  const now = useNow(fenceEnd > Date.now(), 5000);
  const fenced = isFenced(stack, now);
  // 平台里有没有这个栈的状态（状态序号 0 = 从未写过）
  const hasState = Number(stack.stateSerial ?? 0) > 0;
  // 正在拆分 / 合并：迁移之外的写操作一律不接受
  const transferring = Boolean(stack.transfer);
  const registerBlocker = stateOpRegisterBlocker(stack);
  const wasFenced = useRef(fenced);
  useEffect(() => {
    if (wasFenced.current && !fenced) onChanged();
    wasFenced.current = fenced;
  }, [fenced, onChanged]);

  const { data: versions = NO_VERSIONS } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'template-versions', stack.templateId],
    queryFn: () =>
      fetchAllPages((page, pageSize) =>
        listProvisionTemplateVersions(
          stack.templateId,
          { page, pageSize },
          { silent: true },
        ),
      ).catch(() => NO_VERSIONS),
  });

  // 需要核对的栈：最近一次失败的运行如果报告「状态可能没有完整写入」，提示先处理未采纳的状态
  const { data: stateAtRisk = false } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'stack-state-at-risk', stack.id, stack.updateTime],
    enabled: stack.status === 'needs_check',
    queryFn: () =>
      listProvisionRuns(
        { stackId: stack.id, page: 1, pageSize: RECENT_RUNS },
        { silent: true },
      )
        .then(
          (res) =>
            (res.items ?? []).find((run) => run.status === 'failed')
              ?.stateAtRisk === true,
        )
        .catch(() => false),
  });

  // 被引用的栈（引用不多，取全量名单即可覆盖）：回显名称，并按它的模板分层判断引用方向。
  // 模板清单只在有引用时才取（判断方向要拿被引用栈所属模板的分层）。
  const references = detail.references ?? [];
  const templates = useProvisionTemplates(references.length > 0);
  const refIds = useMemo(
    () => [...new Set(references.map((r) => r.sourceStackId))],
    [references],
  );
  const { data: sources = NO_SOURCES } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'stack-names', refIds.join(',')],
    enabled: refIds.length > 0,
    queryFn: () =>
      fetchAllPages((page, pageSize) =>
        listProvisionStacks({ page, pageSize }, { silent: true }),
      )
        .then((items) => Object.fromEntries(items.map((s) => [s.id, s])))
        .catch(() => NO_SOURCES),
  });
  const stackNames = useMemo(
    () =>
      Object.fromEntries(
        Object.entries(sources).map(([id, source]) => [id, source.name]),
      ),
    [sources],
  );
  // 引用方向（只能上层引用下层）：规则强制之前登记的引用可以原样保留，但在页面上注明
  const fromLayer =
    templates.find((tpl) => tpl.id === stack.templateId)?.spec.layer ?? '';
  const layerOf = (source?: ProvisionStack) =>
    templates.find((tpl) => tpl.id === source?.templateId)?.spec.layer ?? '';
  const misplaced = references
    .filter(
      (r) =>
        sources[r.sourceStackId] &&
        !canReference(fromLayer, layerOf(sources[r.sourceStackId])),
    )
    .map((r) => r.variable);
  const knownStacks = refIds.map((id) => {
    const name = stackNames[id] ?? id.slice(0, 8);
    return {
      value: id,
      label:
        sources[id] && !canReference(fromLayer, layerOf(sources[id]))
          ? t('pages.provision.reference.stackMisplaced', { name })
          : name,
    };
  });

  /** 发起一次运行，成功后进运行详情看进度 */
  const launch = async (submit: () => Promise<{ run: ProvisionRun }>) => {
    try {
      const { run } = await submit();
      history.push(`/provision/run/${run.id}`);
    } catch {
      // 失败由请求层提示
      onChanged();
    }
  };

  const confirmLaunch = (
    kind: 'plan' | 'check',
    submit: () => Promise<{ run: ProvisionRun }>,
  ) =>
    modal.confirm({
      title: t(`pages.provision.stack.${kind}.title`),
      content: t(`pages.provision.stack.${kind}.description`),
      onOk: () => launch(submit),
    });

  /** 状态操作登记成功：能马上生成计划就问一句，否则只提示 */
  const stateOpRegistered = () => {
    onChanged();
    if (has('provision.stack.plan') && plannable && !busy) {
      modal.confirm({
        title: t('pages.provision.stateOp.registered'),
        content: t('pages.provision.stateOp.registered.planNow'),
        okText: t('pages.provision.stack.action.plan'),
        cancelText: t('pages.provision.stateOp.registered.later'),
        onOk: () => launch(() => submitProvisionPlan(stack.id)),
      });
    } else {
      message.success(t('pages.provision.stateOp.registered'));
    }
  };

  /** 导出资源栈：压缩包里有状态文件明文，先确认再下载 */
  const exportStack = () =>
    modal.confirm({
      title: t('pages.provision.stateIo.export.title', { name: stack.name }),
      content: (
        <>
          <Typography.Paragraph>
            {t('pages.provision.stateIo.export.description')}
          </Typography.Paragraph>
          <Typography.Paragraph type="secondary" style={{ marginBottom: 0 }}>
            {t('pages.provision.stateIo.export.limit')}
          </Typography.Paragraph>
        </>
      ),
      okText: t('pages.provision.stateIo.export.ok'),
      onOk: async () => {
        try {
          const { blob, filename } = await exportProvisionStack(stack.id);
          saveBlob(blob, filename);
        } catch {
          // 失败由请求层提示
        }
      },
    });

  const remove = () =>
    modal.confirm({
      title: t('pages.provision.stack.delete.title', { name: stack.name }),
      content: t('pages.provision.stack.delete.description'),
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await deleteProvisionStack(stack.id);
          message.success(t('common.msg.deleted'));
          history.push('/provision/stack');
        } catch {
          // 失败由请求层提示
        }
      },
    });

  const more: NonNullable<MenuProps['items']> = [];
  if (has('provision.stack.resolve_drift') && !destroyed) {
    more.push({
      key: 'drift',
      // 漂移中的栈不能直接让状态跟随实际：到「带外变更」页签申请采纳、回滚、豁免或关闭
      disabled: stack.status !== 'drifted' && !stack.openDrifts,
      label: t('pages.provision.stack.action.drift'),
      onClick: () => setTab('drift'),
    });
  }
  if (has('provision.stack.update')) {
    more.push({
      key: 'edit',
      label: t('pages.provision.stack.action.edit'),
      onClick: () => setDialog({ kind: 'edit' }),
    });
  }
  if (has('provision.permit.create') && !destroyed) {
    more.push({
      key: 'permit',
      label: t('pages.provision.permit.create.title'),
      onClick: () => setDialog({ kind: 'permit' }),
    });
  }
  if (has('provision.stack.export_state') && hasState) {
    more.push({
      key: 'export',
      label: t('pages.provision.stateIo.export'),
      onClick: exportStack,
    });
  }
  // 迁入状态文件：只对还没有任何状态的空栈
  if (
    has('provision.stack.import_state') &&
    stack.status === 'empty' &&
    !hasState
  ) {
    more.push({
      key: 'importState',
      disabled: busy || transferring,
      label: t('pages.provision.stateIo.import'),
      onClick: () => setDialog({ kind: 'importState' }),
    });
  }
  // 迁出平台与销毁都是不可逆的收尾操作：放在同一条分隔线之后
  const canDetach = has('provision.stack.detach') && !destroyed && hasState;
  if (canDetach) {
    more.push(
      { type: 'divider' },
      {
        key: 'detach',
        danger: true,
        disabled: busy || transferring,
        label: t('pages.provision.detach'),
        onClick: () => setDialog({ kind: 'detach' }),
      },
    );
  }
  if (has('provision.stack.destroy') && !destroyed) {
    more.push(...(canDetach ? [] : [{ type: 'divider' as const }]), {
      key: 'destroy',
      danger: true,
      disabled: busy || !plannable,
      label: t('pages.provision.stack.action.destroy'),
      onClick: () => setDialog({ kind: 'destroy' }),
    });
  }
  if (has('provision.stack.delete')) {
    more.push({
      key: 'delete',
      danger: true,
      // 只有空栈与已销毁的栈能删（后端同一口径），其余状态点了也只会被拒绝
      disabled: busy || (stack.status !== 'empty' && !destroyed),
      label: t('pages.provision.stack.action.delete'),
      onClick: remove,
    });
  }

  const notice = (
    type: NoticeItem['type'],
    title: React.ReactNode,
    key: string,
  ): NoticeItem => ({ type, title, key });
  // 需要当下处理或知道的状态提示：合成一条提示条（见 Notices）
  const notices = [
    control?.paused &&
      notice(
        'warning',
        t('pages.provision.control.pausedNotice', {
          reason: control.pauseReason ?? '',
        }),
        'paused',
      ),
    stack.transfer &&
      notice(
        'warning',
        <>
          {t('pages.provision.transfer.notice', {
            peer:
              stack.transfer.sourceStackId === stack.id
                ? stack.transfer.targetStackName
                : stack.transfer.sourceStackName,
          })}{' '}
          <a onClick={() => setTab('transfer')}>
            {t('pages.provision.transfer.notice.view')}
          </a>
        </>,
        'transfer',
      ),
    stack.activeRunId &&
      notice(
        'info',
        <>
          {t('pages.provision.stack.notice.activeRun')}{' '}
          <Link to={`/provision/run/${stack.activeRunId}`}>
            {t('pages.provision.stack.notice.viewRun')}
          </Link>
        </>,
        'run',
      ),
    stack.activePlanId &&
      notice(
        'info',
        <>
          {t('pages.provision.stack.notice.activePlan')}{' '}
          <Link to={`/provision/plan/${stack.activePlanId}`}>
            {t('pages.provision.stack.notice.viewPlan')}
          </Link>
        </>,
        'plan',
      ),
    stack.recoveryPending &&
      notice('error', t('pages.provision.stack.notice.recovery'), 'recovery'),
    stack.status === 'needs_check' &&
      notice(
        'error',
        <>
          {t('pages.provision.stack.notice.needsCheck')}
          {stack.unknownRunId && (
            <>
              {' '}
              <Link to={`/provision/run/${stack.unknownRunId}`}>
                {t('pages.provision.stack.notice.viewRun')}
              </Link>
            </>
          )}
        </>,
        'needsCheck',
      ),
    stack.status === 'needs_check' &&
      stateAtRisk &&
      notice(
        'warning',
        <>
          {t('pages.provision.stack.notice.stateAtRisk')}{' '}
          <Link to="/provision/pending-state">
            {t('pages.provision.pendingState.goto')}
          </Link>
        </>,
        'stateAtRisk',
      ),
    fenced &&
      notice(
        'warning',
        t('pages.provision.stack.notice.fenced', {
          time: formatTime(stack.fenceUntil),
        }),
        'fenced',
      ),
    stack.status === 'drifted' &&
      notice(
        'warning',
        <>
          {t('pages.provision.stack.notice.drifted')}{' '}
          <a onClick={() => setTab('drift')}>
            {t('pages.provision.stack.notice.viewDrift')}
          </a>
        </>,
        'drifted',
      ),
    stack.status !== 'drifted' &&
      !destroyed &&
      (stack.openDrifts ?? 0) > 0 &&
      notice(
        'info',
        <>
          {t('pages.provision.stack.notice.openDrifts', {
            count: stack.openDrifts,
          })}{' '}
          <a onClick={() => setTab('drift')}>
            {t('pages.provision.stack.notice.viewDrift')}
          </a>
        </>,
        'openDrifts',
      ),
    stack.status === 'partial' &&
      notice('warning', t('pages.provision.stack.notice.partial'), 'partial'),
    (detail.staleReferences ?? []).length > 0 &&
      notice(
        'warning',
        <>
          {t('pages.provision.stack.notice.staleReferences')}{' '}
          {has('provision.stack.plan') && !destroyed && (
            <a onClick={() => setDialog({ kind: 'revision' })}>
              {t('pages.provision.stack.action.revise')}
            </a>
          )}
        </>,
        'stale',
      ),
  ].filter((item): item is NoticeItem => Boolean(item));

  return (
    <div>
      <Flex justify="space-between" align="center" wrap gap={8}>
        <Flex align="center" gap={12} wrap>
          <Typography.Title level={4} style={{ margin: 0 }}>
            {stack.name}
          </Typography.Title>
          {stack.production && (
            <Tag color="error">{t('pages.provision.stack.production')}</Tag>
          )}
          <EnumBadge meta={STACK_STATUS_META} value={stack.status} />
          {stack.detachedTime && (
            <Tag>
              {t('pages.provision.detach.detachedAt', {
                time: formatTime(stack.detachedTime),
              })}
            </Tag>
          )}
        </Flex>
        <Flex gap={8} wrap>
          {has('provision.stack.plan') && !destroyed && (
            <>
              <Button onClick={() => setDialog({ kind: 'revision' })}>
                {t('pages.provision.stack.action.revise')}
              </Button>
              <Button
                type="primary"
                disabled={busy || !plannable}
                onClick={() =>
                  confirmLaunch('plan', () => submitProvisionPlan(stack.id))
                }
              >
                {t('pages.provision.stack.action.plan')}
              </Button>
            </>
          )}
          {has('provision.stack.check') && !destroyed && (
            <Button
              disabled={busy}
              onClick={() =>
                confirmLaunch('check', () => submitProvisionCheck(stack.id))
              }
            >
              {t('pages.provision.stack.action.check')}
            </Button>
          )}
          {more.length > 0 && (
            <Dropdown menu={{ items: more }}>
              <Button>
                {t('common.action.more')} <DownOutlined />
              </Button>
            </Dropdown>
          )}
        </Flex>
      </Flex>

      <Notices items={notices} />

      <Descriptions
        size="small"
        column={{ xs: 1, md: 2, xl: 4 }}
        items={[
          {
            key: 'template',
            label: t('pages.provision.stack.column.template'),
            children: stack.templateName,
          },
          {
            key: 'account',
            label: t('pages.provision.stack.column.account'),
            children: (
              <Flex align="center" gap={6}>
                {stack.accountName}
                {!destroyed && stack.accountAuditEnabled === false && (
                  <HintIcon>
                    {t('pages.provision.stack.notice.noAudit')}
                  </HintIcon>
                )}
              </Flex>
            ),
          },
          {
            key: 'region',
            label: t('pages.provision.stack.column.region'),
            children: stack.region,
          },
          {
            key: 'project',
            label: t('pages.provision.stack.column.project'),
            children: stack.projectName || t('common.empty'),
          },
          {
            key: 'env',
            label: t('pages.provision.stack.column.env'),
            children: stack.env || t('common.empty'),
          },
          {
            key: 'tier',
            label: t('pages.provision.stack.tier'),
            children: tierText(stack.tier),
          },
          {
            key: 'owner',
            label: t('pages.provision.stack.column.owner'),
            children: userText(stack.ownerUser) || t('common.empty'),
          },
          {
            key: 'protect',
            label: t('pages.provision.stack.column.destroyProtect'),
            children: stack.destroyProtect ? (
              <Tag color="success">{t('pages.provision.stack.protected')}</Tag>
            ) : (
              <>
                <Tag>{t('pages.provision.stack.unprotected')}</Tag>
                {stack.protectOffUser &&
                  t('pages.provision.stack.protectOffBy', {
                    user: userText(stack.protectOffUser),
                  })}
              </>
            ),
          },
          {
            key: 'resources',
            label: t('pages.provision.stack.column.resources'),
            children: stack.resourceCount ?? 0,
          },
          {
            key: 'lastCheck',
            label: t('pages.provision.stack.lastCheck'),
            children: (
              <Flex align="center" gap={6}>
                {formatTime(stack.lastCheckTime) || t('common.empty')}
                {stack.checkRequestTime && !busy && (
                  <HintIcon>
                    {t('pages.provision.stack.notice.checkRequested', {
                      time: formatTime(stack.checkRequestTime),
                    })}
                  </HintIcon>
                )}
              </Flex>
            ),
          },
          {
            key: 'id',
            label: t('pages.provision.stack.id'),
            span: 2,
            children: <Code copyable>{stack.id}</Code>,
          },
          {
            key: 'serial',
            label: t('pages.provision.state.serial'),
            children: stack.stateSerial ?? '0',
          },
          ...(stack.description
            ? [
                {
                  key: 'description',
                  label: t('pages.provision.common.description'),
                  span: 3,
                  children: stack.description,
                },
              ]
            : []),
        ]}
      />

      <Tabs
        style={{ marginTop: 8 }}
        destroyOnHidden
        activeKey={tab}
        onChange={setTab}
        items={[
          {
            key: 'resources',
            label: t('pages.provision.stack.tab.resources'),
            children: (
              <ResourcesTab
                stackId={stack.id}
                permitText={t('pages.provision.permit.create.title')}
                onPermit={
                  has('provision.permit.create')
                    ? (addresses) => setDialog({ kind: 'permit', addresses })
                    : undefined
                }
                onForget={
                  has('provision.stack.forget') && !destroyed
                    ? (address) => setDialog({ kind: 'forget', address })
                    : undefined
                }
                forgetBlocker={registerBlocker ? t(registerBlocker) : undefined}
              />
            ),
          },
          {
            key: 'config',
            label: t('pages.provision.stack.tab.config'),
            children: (
              <ConfigTab
                detail={detail}
                versions={versions}
                stackNames={stackNames}
              />
            ),
          },
          {
            key: 'references',
            label: t('pages.provision.stack.tab.references'),
            children: (
              <ReferencesTab
                stackName={stack.name}
                references={detail.references ?? []}
                referencedBy={detail.referencedBy ?? []}
                staleReferences={detail.staleReferences}
                misplaced={misplaced}
                stackNames={stackNames}
              />
            ),
          },
          ...(has('provision.stack.outputs')
            ? [
                {
                  key: 'outputs',
                  label: t('pages.provision.stack.tab.outputs'),
                  children: <OutputsTab stackId={stack.id} />,
                },
              ]
            : []),
          {
            key: 'drift',
            label: (
              <>
                {t('pages.provision.stack.tab.drift')}
                {(stack.openDrifts ?? 0) > 0 && (
                  <Tag color="warning" style={{ marginInlineStart: 6 }}>
                    {stack.openDrifts}
                  </Tag>
                )}
              </>
            ),
            children: (
              <DriftTab
                stack={stack}
                busy={busy}
                onChanged={onChanged}
                onRegistered={stateOpRegistered}
              />
            ),
          },
          {
            key: 'stateOps',
            label: t('pages.provision.stack.tab.stateOps'),
            children: (
              <StateOpsTab
                stack={stack}
                onRegistered={stateOpRegistered}
                onChanged={onChanged}
              />
            ),
          },
          {
            key: 'transfer',
            label: t('pages.provision.stack.tab.transfer'),
            children: <TransferTab stack={stack} onChanged={onChanged} />,
          },
          {
            key: 'plans',
            label: t('menu.provision.plan'),
            children: <PlanTable stackId={stack.id} />,
          },
          {
            key: 'runs',
            label: t('menu.provision.run'),
            children: <RunTable stackId={stack.id} />,
          },
          {
            key: 'revisions',
            label: t('pages.provision.stack.tab.revisions'),
            children: (
              <RevisionsTab
                stackId={stack.id}
                currentRevisionId={stack.currentRevisionId}
                versions={versions}
              />
            ),
          },
          {
            key: 'states',
            label: t('pages.provision.stack.tab.states'),
            children: (
              <StateVersionsTab
                stackId={stack.id}
                stackName={stack.name}
                currentSerial={Number(stack.stateSerial ?? 0)}
                destroyed={destroyed}
                onChanged={onChanged}
              />
            ),
          },
        ]}
      />

      {dialog?.kind === 'revision' && (
        <RevisionDrawer
          detail={detail}
          versions={versions}
          knownStacks={knownStacks}
          onClose={() => setDialog(undefined)}
          canPlanNow={plannable && !busy}
          onSaved={onChanged}
        />
      )}
      {dialog?.kind === 'edit' && (
        <StackDrawer
          stack={stack}
          onClose={() => setDialog(undefined)}
          onSaved={onChanged}
        />
      )}
      {dialog?.kind === 'permit' && (
        <PermitForm
          stack={{ id: stack.id, name: stack.name }}
          addresses={dialog.addresses}
          wholeStack={dialog.wholeStack}
          onClose={() => setDialog(undefined)}
          onSaved={() => history.push('/provision/permit')}
        />
      )}
      {dialog?.kind === 'forget' && (
        <ForgetResourceModal
          stack={stack}
          address={dialog.address}
          onClose={() => setDialog(undefined)}
          onDone={stateOpRegistered}
        />
      )}
      {dialog?.kind === 'importState' && (
        <StateImportModal
          stack={stack}
          onClose={() => setDialog(undefined)}
          onImported={onChanged}
        />
      )}
      {dialog?.kind === 'detach' && (
        <CommentModal
          danger
          hideComment
          confirmName={stack.name}
          title={t('pages.provision.detach.title', { name: stack.name })}
          description={
            <>
              {t('pages.provision.detach.description', {
                n: stack.resourceCount ?? 0,
              })}
              {has('provision.stack.export_state') && (
                <>
                  {' '}
                  <a onClick={exportStack}>
                    {t('pages.provision.stateIo.export')}
                  </a>
                </>
              )}
            </>
          }
          label=""
          onClose={() => setDialog(undefined)}
          onSubmit={async (_, confirmName) => {
            const { run } = await submitProvisionDetach(stack.id, confirmName);
            history.push(`/provision/run/${run.id}`);
          }}
        />
      )}
      {dialog?.kind === 'destroy' && (
        <ModalForm<{ confirmName: string }>
          title={t('pages.provision.stack.destroy.title', { name: stack.name })}
          width={560}
          open
          onOpenChange={(open) => {
            if (!open) setDialog(undefined);
          }}
          modalProps={{ destroyOnHidden: true }}
          submitter={{ submitButtonProps: { danger: true } }}
          onFinish={async (values) => {
            try {
              const { run } = await submitProvisionDestroyPlan(
                stack.id,
                values.confirmName,
              );
              history.push(`/provision/run/${run.id}`);
              return true;
            } catch {
              return false;
            }
          }}
        >
          <Typography.Paragraph>
            {t('pages.provision.stack.destroy.description', {
              n: stack.resourceCount ?? 0,
            })}
          </Typography.Paragraph>
          <Typography.Paragraph type="secondary">
            {t('pages.provision.stack.destroy.permitHint')}{' '}
            <a onClick={() => setDialog({ kind: 'permit', wholeStack: true })}>
              {t('pages.provision.permit.create.title')}
            </a>
          </Typography.Paragraph>
          <ProFormText
            name="confirmName"
            label={t('pages.provision.stack.destroy.confirm', {
              name: stack.name,
            })}
            fieldProps={{ autoComplete: 'off' }}
            rules={[
              rules.required(t('pages.provision.common.name')),
              {
                validator: async (_, value?: string) => {
                  if (!value || value === stack.name) return;
                  throw new Error(t('pages.provision.stack.destroy.mismatch'));
                },
              },
            ]}
          />
        </ModalForm>
      )}
    </div>
  );
};

const ProvisionStackDetailPage: React.FC = () => {
  const { id = '' } = useParams<{ id: string }>();
  const visible = usePageVisible();
  const { data, error, isLoading, refetch } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'stack', id],
    queryFn: () => getProvisionStack(id, { silent: true }),
    refetchInterval: (query) => {
      const stack = query.state.data?.stack;
      return visible && stack && (isStackBusy(stack) || stack.transfer)
        ? 5000
        : false;
    },
  });
  return (
    <DetailShell
      loading={isLoading}
      error={!data && error ? getProvisionErrorMessage(error) : undefined}
      onRetry={() => void refetch()}
    >
      {data && (
        <StackView key={id} detail={data} onChanged={() => void refetch()} />
      )}
    </DetailShell>
  );
};

export default ProvisionStackDetailPage;
