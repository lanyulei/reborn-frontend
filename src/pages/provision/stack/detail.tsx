/**
 * 资源栈详情（/provision/stack/:id）：当前状态与提示、发起变更 / 核对 / 销毁，
 * 以及资源、配置、引用关系、输出、带外变更、变更计划、执行记录、修订、状态版本。
 * 栈上有在途的运行或计划时每 5 秒刷新（页面可见时）。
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
import { getProvisionErrorMessage } from '@/services/provision/request';
import {
  submitProvisionCheck,
  submitProvisionDestroyPlan,
  submitProvisionPlan,
} from '@/services/provision/run';
import {
  deleteProvisionStack,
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
import { formatTime } from '@/utils/format';
import { useEnumText, useFormRules, useT } from '@/utils/i18n';
import { fetchAllPages } from '@/utils/paging';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { usePageVisible } from '@/utils/usePageVisible';
import { DetailShell } from '../components/DetailShell';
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
import { StateVersionsTab } from './StateTab';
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
  | { kind: 'permit'; addresses?: string[]; wholeStack?: boolean };

const StackView: React.FC<{
  detail: ProvisionStackDetail;
  onChanged: () => void;
}> = ({ detail, onChanged }) => {
  const t = useT();
  const { message, modal } = App.useApp();
  const { styles } = useProvisionStyles();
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
  if (has('provision.stack.destroy') && !destroyed) {
    more.push(
      { type: 'divider' },
      {
        key: 'destroy',
        danger: true,
        disabled: busy || !plannable,
        label: t('pages.provision.stack.action.destroy'),
        onClick: () => setDialog({ kind: 'destroy' }),
      },
    );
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
    type: 'info' | 'warning' | 'error',
    title: React.ReactNode,
    key: string,
  ) => (
    <Alert
      key={key}
      className={styles.notice}
      type={type}
      showIcon
      title={title}
    />
  );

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

      <div style={{ marginTop: 12 }}>
        {control?.paused &&
          notice(
            'warning',
            t('pages.provision.control.pausedNotice', {
              reason: control.pauseReason ?? '',
            }),
            'paused',
          )}
        {stack.activeRunId &&
          notice(
            'info',
            <>
              {t('pages.provision.stack.notice.activeRun')}{' '}
              <Link to={`/provision/run/${stack.activeRunId}`}>
                {t('pages.provision.stack.notice.viewRun')}
              </Link>
            </>,
            'run',
          )}
        {stack.activePlanId &&
          notice(
            'info',
            <>
              {t('pages.provision.stack.notice.activePlan')}{' '}
              <Link to={`/provision/plan/${stack.activePlanId}`}>
                {t('pages.provision.stack.notice.viewPlan')}
              </Link>
            </>,
            'plan',
          )}
        {stack.recoveryPending &&
          notice(
            'error',
            t('pages.provision.stack.notice.recovery'),
            'recovery',
          )}
        {stack.status === 'needs_check' &&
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
          )}
        {fenced &&
          notice(
            'warning',
            t('pages.provision.stack.notice.fenced', {
              time: formatTime(stack.fenceUntil),
            }),
            'fenced',
          )}
        {stack.status === 'drifted' &&
          notice(
            'warning',
            <>
              {t('pages.provision.stack.notice.drifted')}{' '}
              <a onClick={() => setTab('drift')}>
                {t('pages.provision.stack.notice.viewDrift')}
              </a>
            </>,
            'drifted',
          )}
        {stack.status !== 'drifted' &&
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
          )}
        {!destroyed &&
          stack.accountAuditEnabled === false &&
          notice('info', t('pages.provision.stack.notice.noAudit'), 'noAudit')}
        {stack.checkRequestTime &&
          !busy &&
          notice(
            'info',
            t('pages.provision.stack.notice.checkRequested', {
              time: formatTime(stack.checkRequestTime),
            }),
            'checkRequested',
          )}
        {stack.status === 'partial' &&
          notice(
            'warning',
            t('pages.provision.stack.notice.partial'),
            'partial',
          )}
        {(detail.staleReferences ?? []).length > 0 &&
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
          )}
      </div>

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
            children: stack.accountName,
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
            children: formatTime(stack.lastCheckTime) || t('common.empty'),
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
              <DriftTab stack={stack} busy={busy} onChanged={onChanged} />
            ),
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
  const t = useT();
  const visible = usePageVisible();
  const { data, error, isLoading, refetch } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'stack', id],
    queryFn: () => getProvisionStack(id, { silent: true }),
    refetchInterval: (query) => {
      const stack = query.state.data?.stack;
      return visible && stack && isStackBusy(stack) ? 5000 : false;
    },
  });
  return (
    <DetailShell
      backTo="/provision/stack"
      backText={t('pages.provision.stack.backToList')}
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
