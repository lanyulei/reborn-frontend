/**
 * 资源栈详情的「状态操作」页签：导入云上已有的资源、把资源移出状态而不销毁。
 * 两种操作都只是登记：随下一次变更计划带上，计划审批执行后才真正改状态，云上资源不动。
 * 栈有在途的运行、未结束的计划或正在拆分合并时不能登记与删除（后端同一口径）。
 */
import {
  ModalForm,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { Link, useQuery } from '@umijs/max';
import { App, Button, Flex, Table, Tag, Tooltip, Typography } from 'antd';
import type React from 'react';
import { useState } from 'react';
import { HintIcon } from '@/components/HintIcon';
import { DeleteConfirmLink } from '@/components/TableActions';
import {
  deleteProvisionStateOp,
  forgetProvisionResource,
  importProvisionResource,
  listProvisionStateOps,
} from '@/services/provision/stack';
import type {
  ProvisionStack,
  ProvisionStateOp,
} from '@/services/provision/typings';
import { usePermissions } from '@/services/system/permissions';
import { formatTime } from '@/utils/format';
import { useEnumText, useFormRules, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { useUserText } from '../components/hooks';
import {
  PROVISION_LIMITS,
  STATE_OP_KIND_META,
  STATE_OP_STATUS_META,
  stateOpRegisterBlocker,
  stateOpsBlocker,
} from '../components/meta';
import { useProvisionStyles } from '../components/styles';
import { Code, EnumBadge } from '../components/tags';

const NO_OPS: ProvisionStateOp[] = [];

/** 还没进计划的可以删除：待处理、失败、已取消；已进计划、已完成的留作记录 */
const deletable = (op: ProvisionStateOp): boolean =>
  op.status === 'pending' ||
  op.status === 'failed' ||
  op.status === 'cancelled';

/** 登记导入一个云上已有的资源 */
export const ImportResourceModal: React.FC<{
  stackId: string;
  onClose: () => void;
  onDone: () => void;
}> = ({ stackId, onClose, onDone }) => {
  const t = useT();
  const rules = useFormRules();
  const { styles } = useProvisionStyles();
  const addressLabel = t('pages.provision.resource.address');
  const externalIdLabel = t('pages.provision.resource.externalId');
  return (
    <ModalForm<{ address: string; externalId: string; note?: string }>
      title={t('pages.provision.stateOp.import.title')}
      width={560}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      modalProps={{ destroyOnHidden: true }}
      onFinish={async (values) => {
        try {
          await importProvisionResource(stackId, {
            address: values.address.trim(),
            externalId: values.externalId.trim(),
            note: values.note?.trim() || undefined,
          });
          onDone();
          return true;
        } catch {
          return false;
        }
      }}
    >
      <Typography.Paragraph type="secondary">
        {t('pages.provision.stateOp.import.description')}
      </Typography.Paragraph>
      <ProFormText
        name="address"
        label={addressLabel}
        tooltip={t('pages.provision.stateOp.import.address.tip')}
        placeholder="alicloud_instance.web"
        fieldProps={{
          className: styles.codeInput,
          autoComplete: 'off',
          maxLength: PROVISION_LIMITS.addressMax,
        }}
        rules={[
          rules.required(addressLabel),
          rules.max(PROVISION_LIMITS.addressMax),
        ]}
      />
      <ProFormText
        name="externalId"
        label={externalIdLabel}
        tooltip={t('pages.provision.stateOp.import.externalId.tip')}
        fieldProps={{
          className: styles.codeInput,
          autoComplete: 'off',
          maxLength: PROVISION_LIMITS.addressMax,
        }}
        rules={[
          rules.required(externalIdLabel),
          rules.max(PROVISION_LIMITS.addressMax),
        ]}
      />
      <ProFormTextArea
        name="note"
        label={t('pages.provision.stateOp.note')}
        fieldProps={{
          autoSize: { minRows: 2, maxRows: 4 },
          maxLength: PROVISION_LIMITS.noteMax,
        }}
        rules={[rules.max(PROVISION_LIMITS.noteMax)]}
      />
    </ModalForm>
  );
};

/** 登记把一个资源移出状态而不销毁：须原样输入栈名称 */
export const ForgetResourceModal: React.FC<{
  stack: Pick<ProvisionStack, 'id' | 'name'>;
  /** 从资源列表的行上发起时带入地址；不给就让人填 */
  address?: string;
  onClose: () => void;
  onDone: () => void;
}> = ({ stack, address, onClose, onDone }) => {
  const t = useT();
  const rules = useFormRules();
  const { styles } = useProvisionStyles();
  const addressLabel = t('pages.provision.resource.address');
  const confirmLabel = t('pages.provision.common.confirmName', {
    name: stack.name,
  });
  return (
    <ModalForm<{ address?: string; note?: string; confirmName: string }>
      title={t('pages.provision.stateOp.forget.title')}
      width={560}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      modalProps={{ destroyOnHidden: true }}
      submitter={{ submitButtonProps: { danger: true } }}
      onFinish={async (values) => {
        try {
          await forgetProvisionResource(stack.id, {
            address: address ?? values.address?.trim() ?? '',
            confirmName: values.confirmName.trim(),
            note: values.note?.trim() || undefined,
          });
          onDone();
          return true;
        } catch {
          return false;
        }
      }}
    >
      <Typography.Paragraph type="secondary">
        {t('pages.provision.stateOp.forget.description')}
      </Typography.Paragraph>
      {address ? (
        <Typography.Paragraph>
          {addressLabel}：<Code>{address}</Code>
        </Typography.Paragraph>
      ) : (
        <ProFormText
          name="address"
          label={addressLabel}
          tooltip={t('pages.provision.stateOp.forget.address.tip')}
          fieldProps={{
            className: styles.codeInput,
            autoComplete: 'off',
            maxLength: PROVISION_LIMITS.addressMax,
          }}
          rules={[
            rules.required(addressLabel),
            rules.max(PROVISION_LIMITS.addressMax),
          ]}
        />
      )}
      <ProFormTextArea
        name="note"
        label={t('pages.provision.stateOp.note')}
        fieldProps={{
          autoSize: { minRows: 2, maxRows: 4 },
          maxLength: PROVISION_LIMITS.noteMax,
        }}
        rules={[rules.max(PROVISION_LIMITS.noteMax)]}
      />
      <ProFormText
        name="confirmName"
        label={confirmLabel}
        fieldProps={{ autoComplete: 'off' }}
        rules={[
          rules.required(confirmLabel),
          {
            validator: async (_, value?: string) => {
              if (!value || value === stack.name) return;
              throw new Error(t('pages.provision.common.confirmName.mismatch'));
            },
          },
        ]}
      />
    </ModalForm>
  );
};

export const StateOpsTab: React.FC<{
  stack: ProvisionStack;
  /** 登记成功之后：刷新栈详情，并提示「生成变更计划后生效」 */
  onRegistered: () => void;
  /** 删除之后刷新栈详情 */
  onChanged: () => void;
}> = ({ stack, onRegistered, onChanged }) => {
  const t = useT();
  const { message } = App.useApp();
  const { styles } = useProvisionStyles();
  const has = usePermissions();
  const userText = useUserText();
  const kindText = useEnumText(STATE_OP_KIND_META);
  const [dialog, setDialog] = useState<'import' | 'forget'>();
  const destroyed = stack.status === 'destroyed';
  const canImport = has('provision.stack.import') && !destroyed;
  const canForget = has('provision.stack.forget') && !destroyed;
  const registerBlocker = stateOpRegisterBlocker(stack);
  const editBlocker = stateOpsBlocker(stack);

  const {
    data: ops = NO_OPS,
    isLoading,
    refetch,
  } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'state-ops', stack.id, stack.updateTime],
    queryFn: () =>
      listProvisionStateOps(stack.id, undefined, { silent: true })
        .then((res) => res.items ?? NO_OPS)
        .catch(() => NO_OPS),
  });

  const registered = () => {
    void refetch();
    onRegistered();
  };

  const guarded = (button: React.ReactElement) =>
    registerBlocker ? (
      <Tooltip title={t(registerBlocker)}>{button}</Tooltip>
    ) : (
      button
    );

  return (
    <div>
      <Flex align="center" gap={8} style={{ marginBottom: 12 }}>
        {canImport &&
          guarded(
            <Button
              type="primary"
              disabled={Boolean(registerBlocker)}
              onClick={() => setDialog('import')}
            >
              {t('pages.provision.stateOp.import')}
            </Button>,
          )}
        {canForget &&
          guarded(
            <Button
              disabled={Boolean(registerBlocker)}
              onClick={() => setDialog('forget')}
            >
              {t('pages.provision.stateOp.forget')}
            </Button>,
          )}
        <HintIcon>{t('pages.provision.stateOp.hint')}</HintIcon>
      </Flex>
      <Table<ProvisionStateOp>
        size="small"
        rowKey="id"
        loading={isLoading}
        pagination={
          ops.length > 50 ? { pageSize: 50, showSizeChanger: false } : false
        }
        dataSource={ops}
        scroll={{ x: 'max-content' }}
        locale={{ emptyText: t('pages.provision.stateOp.empty') }}
        columns={[
          {
            title: t('pages.provision.stateOp.column.kind'),
            width: 90,
            render: (_, row) => <Tag>{kindText(row.kind)}</Tag>,
          },
          {
            title: t('pages.provision.resource.address'),
            render: (_, row) => (
              <div>
                <Code>{row.address}</Code>
                {row.resourceType && (
                  <div className={styles.sub}>{row.resourceType}</div>
                )}
              </div>
            ),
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
          {
            title: t('common.column.status'),
            width: 120,
            render: (_, row) => (
              <EnumBadge meta={STATE_OP_STATUS_META} value={row.status} />
            ),
          },
          {
            title: t('pages.provision.stateOp.column.plan'),
            width: 110,
            render: (_, row) =>
              row.planId ? (
                <Link to={`/provision/plan/${row.planId}`}>
                  {row.planId.slice(0, 8)}
                </Link>
              ) : (
                t('common.empty')
              ),
          },
          {
            title: t('pages.provision.stateOp.note'),
            render: (_, row) =>
              row.failReason || row.note || row.source === 'transfer' ? (
                <>
                  {row.source === 'transfer' && (
                    <div>{t('pages.provision.stateOp.source.transfer')}</div>
                  )}
                  {row.note}
                  {row.failReason && (
                    <div className={styles.hint}>
                      {t('pages.provision.stateOp.failReason', {
                        reason: row.failReason,
                      })}
                    </div>
                  )}
                </>
              ) : (
                t('common.empty')
              ),
          },
          {
            title: t('pages.provision.common.creator'),
            width: 120,
            render: (_, row) => userText(row.createUser) || t('common.empty'),
          },
          {
            title: t('common.column.createTime'),
            width: 170,
            render: (_, row) => formatTime(row.createTime),
          },
          ...(canImport
            ? [
                {
                  title: t('common.column.action'),
                  width: 90,
                  render: (_: unknown, row: ProvisionStateOp) =>
                    deletable(row) ? (
                      <Tooltip title={editBlocker ? t(editBlocker) : undefined}>
                        <span>
                          <DeleteConfirmLink
                            disabled={Boolean(editBlocker)}
                            title={t('pages.provision.stateOp.delete.title')}
                            description={t(
                              'pages.provision.stateOp.delete.description',
                            )}
                            onConfirm={async () => {
                              await deleteProvisionStateOp(stack.id, row.id);
                              message.success(t('common.msg.deleted'));
                              void refetch();
                              onChanged();
                            }}
                          />
                        </span>
                      </Tooltip>
                    ) : null,
                },
              ]
            : []),
        ]}
      />
      {dialog === 'import' && (
        <ImportResourceModal
          stackId={stack.id}
          onClose={() => setDialog(undefined)}
          onDone={registered}
        />
      )}
      {dialog === 'forget' && (
        <ForgetResourceModal
          stack={stack}
          onClose={() => setDialog(undefined)}
          onDone={registered}
        />
      )}
    </div>
  );
};
