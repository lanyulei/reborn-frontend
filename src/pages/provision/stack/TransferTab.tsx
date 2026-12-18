/**
 * 资源栈详情的「迁移」页签：栈的拆分 / 合并——把一组资源从一个栈迁到另一个栈。
 * 平台先在目标栈导入并确认没有差异，再从源栈移出并确认没有差异；只动状态，不改云上资源。
 * 进行中两个栈都不接受别的写操作；中途失败或被终止，两个栈都进入「需要核对」。
 * 有进行中的迁移时每 5 秒刷新（页面可见时）。
 */
import { DrawerForm, ProFormSelect } from '@ant-design/pro-components';
import { Link, useQuery } from '@umijs/max';
import {
  App,
  Button,
  Col,
  Flex,
  Form,
  Input,
  Spin,
  Steps,
  Table,
  Tag,
  Tooltip,
  Typography,
} from 'antd';
import type React from 'react';
import { useState } from 'react';
import { HintIcon } from '@/components/HintIcon';
import {
  getErrorReason,
  getProvisionErrorMessage,
} from '@/services/provision/request';
import { listProvisionStackResources } from '@/services/provision/stack';
import {
  abortProvisionTransfer,
  createProvisionTransfer,
  listProvisionTransfers,
} from '@/services/provision/transfer';
import {
  PROVISION_TRANSFER_STEPS,
  type ProvisionStack,
  type ProvisionStackResource,
  type ProvisionTransfer,
} from '@/services/provision/typings';
import { usePermissions } from '@/services/system/permissions';
import { formatTime } from '@/utils/format';
import { useEnumText, useFormRules, useT } from '@/utils/i18n';
import { fetchAllPages } from '@/utils/paging';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { usePageVisible } from '@/utils/usePageVisible';
import { CommentModal } from '../components/dialogs';
import { fetchStackOptions, useUserText } from '../components/hooks';
import {
  isActiveTransfer,
  isStackBusy,
  PROVISION_LIMITS,
  TRANSFER_STATUS_META,
  TRANSFER_STEP_META,
} from '../components/meta';
import { useProvisionStyles } from '../components/styles';
import { Code, EnumBadge } from '../components/tags';

const NO_TRANSFERS: ProvisionTransfer[] = [];
const NO_RESOURCES: ProvisionStackResource[] = [];
/** 页签里最多列这么多条迁移记录 */
const TRANSFER_LIMIT = 100;

/** 六个步骤的步骤条：失败的停在出错的那一步，完成的全部打勾 */
const TransferSteps: React.FC<{ transfer: ProvisionTransfer }> = ({
  transfer,
}) => {
  const stepText = useEnumText(TRANSFER_STEP_META);
  const index = transfer.step
    ? PROVISION_TRANSFER_STEPS.indexOf(transfer.step)
    : 0;
  return (
    <Steps
      size="small"
      current={
        transfer.status === 'done'
          ? PROVISION_TRANSFER_STEPS.length
          : Math.max(index, 0)
      }
      status={transfer.status === 'failed' ? 'error' : 'process'}
      items={PROVISION_TRANSFER_STEPS.map((step) => ({
        title: stepText(step),
      }))}
    />
  );
};

/** 展开行：步骤条与迁移的资源清单 */
const TransferDetail: React.FC<{ transfer: ProvisionTransfer }> = ({
  transfer,
}) => {
  const t = useT();
  return (
    <div>
      <TransferSteps transfer={transfer} />
      <Table
        style={{ marginTop: 12 }}
        size="small"
        rowKey="source"
        pagination={false}
        dataSource={transfer.items ?? []}
        columns={[
          {
            title: t('pages.provision.transfer.item.source'),
            render: (_, row) => <Code>{row.source}</Code>,
          },
          {
            title: t('pages.provision.transfer.item.target'),
            render: (_, row) => <Code>{row.target}</Code>,
          },
          {
            title: t('pages.provision.resource.type'),
            dataIndex: 'resourceType',
          },
          {
            title: t('pages.provision.resource.externalId'),
            render: (_, row) =>
              row.externalId ? (
                <Code copyable>{row.externalId}</Code>
              ) : (
                t('common.empty')
              ),
          },
        ]}
      />
    </div>
  );
};

/** 发起迁移：本栈是源栈，选目标栈与要迁的资源；目标地址缺省与源地址相同 */
const TransferDrawer: React.FC<{
  stack: ProvisionStack;
  onClose: () => void;
  onDone: () => void;
}> = ({ stack, onClose, onDone }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const { styles } = useProvisionStyles();
  const [selected, setSelected] = useState<string[]>([]);
  const [targets, setTargets] = useState<Record<string, string>>({});
  const { data: resources = NO_RESOURCES, isLoading } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'transfer-resources', stack.id],
    queryFn: () =>
      fetchAllPages((page, pageSize) =>
        listProvisionStackResources(stack.id, { page, pageSize }),
      ).catch(() => NO_RESOURCES),
  });
  const targetLabel = t('pages.provision.transfer.target');
  const chosen = new Set(selected);

  return (
    <DrawerForm<{ targetStackId: string }>
      title={t('pages.provision.transfer.create.title', { name: stack.name })}
      width={720}
      grid
      rowProps={{ gutter: 16 }}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      drawerProps={{ destroyOnHidden: true }}
      submitter={{
        searchConfig: { submitText: t('pages.provision.transfer.create') },
      }}
      onFinish={async (values) => {
        if (selected.length === 0) {
          message.warning(t('pages.provision.transfer.create.noItems'));
          return false;
        }
        try {
          await createProvisionTransfer({
            sourceStackId: stack.id,
            targetStackId: values.targetStackId,
            items: selected.map((source) => ({
              source,
              target: targets[source]?.trim() || source,
            })),
          });
          message.success(t('pages.provision.transfer.created'));
          onDone();
          return true;
        } catch {
          return false;
        }
      }}
    >
      <Col span={24}>
        <Typography.Paragraph type="secondary">
          {t('pages.provision.transfer.create.description')}
        </Typography.Paragraph>
        <ul className={styles.hint} style={{ paddingInlineStart: 18 }}>
          <li>{t('pages.provision.transfer.create.rule.revision')}</li>
          <li>{t('pages.provision.transfer.create.rule.locked')}</li>
          <li>{t('pages.provision.transfer.create.rule.clean')}</li>
          <li>{t('pages.provision.transfer.create.rule.production')}</li>
          <li>{t('pages.provision.transfer.create.rule.autoApprove')}</li>
        </ul>
      </Col>
      <ProFormSelect
        name="targetStackId"
        label={targetLabel}
        colProps={{ span: 24 }}
        showSearch
        debounceTime={300}
        params={{ exclude: stack.id }}
        request={fetchStackOptions}
        rules={[rules.select(targetLabel)]}
      />
      <Col span={24}>
        <Form.Item
          label={t('pages.provision.transfer.items')}
          tooltip={t('pages.provision.transfer.items.tip', {
            max: PROVISION_LIMITS.transferItems,
          })}
          required
        >
          <Table<ProvisionStackResource>
            size="small"
            rowKey="address"
            loading={isLoading}
            pagination={
              resources.length > 50
                ? { pageSize: 50, showSizeChanger: false }
                : false
            }
            dataSource={resources}
            rowSelection={{
              selectedRowKeys: selected,
              onChange: (keys) =>
                setSelected(
                  keys.map(String).slice(0, PROVISION_LIMITS.transferItems),
                ),
            }}
            columns={[
              {
                title: t('pages.provision.transfer.item.source'),
                render: (_, row) => (
                  <div>
                    <Code>{row.address}</Code>
                    {row.type && <div className={styles.sub}>{row.type}</div>}
                  </div>
                ),
              },
              {
                title: t('pages.provision.transfer.item.target'),
                width: 300,
                render: (_, row) => (
                  <Input
                    className={styles.codeInput}
                    size="small"
                    disabled={!chosen.has(row.address)}
                    maxLength={PROVISION_LIMITS.addressMax}
                    placeholder={row.address}
                    value={targets[row.address] ?? ''}
                    onChange={(event) =>
                      setTargets((prev) => ({
                        ...prev,
                        [row.address]: event.target.value,
                      }))
                    }
                  />
                ),
              },
            ]}
          />
          <div className={styles.hint} style={{ marginTop: 8 }}>
            {t('pages.provision.transfer.items.selected', {
              count: selected.length,
            })}
          </div>
        </Form.Item>
      </Col>
    </DrawerForm>
  );
};

export const TransferTab: React.FC<{
  stack: ProvisionStack;
  /** 发起、终止之后刷新栈详情（两个栈的状态都会变） */
  onChanged: () => void;
}> = ({ stack, onChanged }) => {
  const t = useT();
  const { message } = App.useApp();
  const { styles } = useProvisionStyles();
  const has = usePermissions();
  const userText = useUserText();
  const stepText = useEnumText(TRANSFER_STEP_META);
  const visible = usePageVisible();
  const [creating, setCreating] = useState(false);
  const [aborting, setAborting] = useState<ProvisionTransfer>();
  const canTransfer = has('provision.stack.transfer');

  const {
    data: transfers = NO_TRANSFERS,
    isLoading,
    refetch,
  } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'transfers', stack.id],
    queryFn: () =>
      listProvisionTransfers(
        { stackId: stack.id, limit: TRANSFER_LIMIT },
        { silent: true },
      )
        .then((res) => res.items ?? NO_TRANSFERS)
        .catch(() => NO_TRANSFERS),
    refetchInterval: (query) =>
      visible && (query.state.data ?? NO_TRANSFERS).some(isActiveTransfer)
        ? 5000
        : false,
  });

  // 为什么此刻不能从本栈发起迁移（后端同一口径）；能发起为 undefined
  const blocker =
    stack.status === 'destroyed' || !(stack.resourceCount ?? 0)
      ? 'pages.provision.transfer.blocked.empty'
      : stack.transfer
        ? 'pages.provision.transfer.blocked.transfer'
        : isStackBusy(stack)
          ? 'pages.provision.transfer.blocked.busy'
          : stack.hasStateOps
            ? 'pages.provision.transfer.blocked.stateOps'
            : undefined;

  const changed = () => {
    void refetch();
    onChanged();
  };

  return (
    <div>
      <Flex align="center" gap={8} style={{ marginBottom: 12 }}>
        {canTransfer && (
          <Tooltip title={blocker ? t(blocker) : undefined}>
            <Button
              type="primary"
              disabled={Boolean(blocker)}
              onClick={() => setCreating(true)}
            >
              {t('pages.provision.transfer.create')}
            </Button>
          </Tooltip>
        )}
        <HintIcon>{t('pages.provision.transfer.hint')}</HintIcon>
      </Flex>
      {/* 取到数据再挂表格：进行中的迁移缺省展开（defaultExpandedRowKeys 只在挂载时生效） */}
      {isLoading ? (
        <Spin />
      ) : (
        <Table<ProvisionTransfer>
          size="small"
          rowKey="id"
          pagination={false}
          dataSource={transfers}
          scroll={{ x: 'max-content' }}
          locale={{ emptyText: t('pages.provision.transfer.empty') }}
          expandable={{
            expandedRowRender: (row) => <TransferDetail transfer={row} />,
            defaultExpandedRowKeys: transfers
              .filter(isActiveTransfer)
              .map((row) => row.id),
          }}
          columns={[
            {
              title: t('pages.provision.transfer.column.direction'),
              width: 100,
              render: (_, row) => (
                <Tag>
                  {t(
                    row.sourceStackId === stack.id
                      ? 'pages.provision.transfer.direction.out'
                      : 'pages.provision.transfer.direction.in',
                  )}
                </Tag>
              ),
            },
            {
              title: t('pages.provision.transfer.column.peer'),
              render: (_, row) => {
                const out = row.sourceStackId === stack.id;
                const id = out ? row.targetStackId : row.sourceStackId;
                const name = out ? row.targetStackName : row.sourceStackName;
                return (
                  <Link to={`/provision/stack/${id}`}>
                    {name || id.slice(0, 8)}
                  </Link>
                );
              },
            },
            {
              title: t('pages.provision.stack.column.resources'),
              align: 'right',
              width: 80,
              render: (_, row) => row.items?.length ?? 0,
            },
            {
              title: t('common.column.status'),
              width: 140,
              render: (_, row) => (
                <EnumBadge meta={TRANSFER_STATUS_META} value={row.status} />
              ),
            },
            {
              title: t('pages.provision.transfer.column.step'),
              width: 130,
              render: (_, row) =>
                row.step && row.status !== 'done'
                  ? stepText(row.step)
                  : t('common.empty'),
            },
            {
              title: t('pages.provision.transfer.column.current'),
              width: 150,
              render: (_, row) =>
                row.currentPlanId || row.currentRunId ? (
                  <Flex gap={8}>
                    {row.currentPlanId && (
                      <Link to={`/provision/plan/${row.currentPlanId}`}>
                        {t('pages.provision.stack.notice.viewPlan')}
                      </Link>
                    )}
                    {row.currentRunId && (
                      <Link to={`/provision/run/${row.currentRunId}`}>
                        {t('pages.provision.stack.notice.viewRun')}
                      </Link>
                    )}
                  </Flex>
                ) : (
                  t('common.empty')
                ),
            },
            {
              title: t('pages.provision.transfer.column.failReason'),
              render: (_, row) => row.failReason || t('common.empty'),
            },
            {
              title: t('pages.provision.common.creator'),
              width: 120,
              render: (_, row) => userText(row.createUser) || t('common.empty'),
            },
            {
              title: t('common.column.createTime'),
              width: 170,
              render: (_, row) => (
                <div>
                  {formatTime(row.createTime)}
                  {row.doneTime && (
                    <div className={styles.sub}>
                      {t('pages.provision.transfer.doneTime', {
                        time: formatTime(row.doneTime),
                      })}
                    </div>
                  )}
                </div>
              ),
            },
            ...(canTransfer
              ? [
                  {
                    title: t('common.column.action'),
                    width: 100,
                    render: (_: unknown, row: ProvisionTransfer) =>
                      isActiveTransfer(row) ? (
                        <Typography.Link
                          type="danger"
                          onClick={() => setAborting(row)}
                        >
                          {t('pages.provision.transfer.abort')}
                        </Typography.Link>
                      ) : null,
                  },
                ]
              : []),
          ]}
        />
      )}
      {creating && (
        <TransferDrawer
          stack={stack}
          onClose={() => setCreating(false)}
          onDone={changed}
        />
      )}
      {aborting && (
        <CommentModal
          required
          danger
          max={PROVISION_LIMITS.abortReasonMax}
          title={t('pages.provision.transfer.abort.title')}
          description={t('pages.provision.transfer.abort.description')}
          label={t('pages.provision.transfer.abort.reason')}
          onClose={() => setAborting(undefined)}
          onSubmit={async (reason) => {
            try {
              await abortProvisionTransfer(aborting.id, reason, {
                silent: true,
              });
            } catch (error) {
              // 迁移引出的运行还在进行：通用的「栈有在途运行」说不清该怎么办，这里给出具体的处理办法
              message.error(
                getErrorReason(error) === 'PROVISION_STACK_BUSY'
                  ? t('pages.provision.transfer.abort.busy')
                  : getProvisionErrorMessage(error),
              );
              throw error;
            }
            message.success(t('pages.provision.transfer.aborted'));
            changed();
          }}
        />
      )}
    </div>
  );
};
