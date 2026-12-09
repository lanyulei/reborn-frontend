/**
 * 故障详情「复盘」：复盘文档（概述 / 影响 / 时间线 / 根因 / 触发 / 发现方式 / 处理 / 做得好 / 待改进）编辑与完成，
 * 各段长度按后端的字节上限校验，
 * AI 起草初稿、按时间线生成时间线段、完成后只读并可修订（生成新版本）、版本历史；改进项列表（新建 / 编辑 /
 * 删除 / 转工单）。
 */
import { HistoryOutlined, RobotOutlined } from '@ant-design/icons';
import {
  ModalForm,
  ProFormDatePicker,
  ProFormSelect,
  ProFormText,
} from '@ant-design/pro-components';
import { Link, useAccess, useQuery, useQueryClient } from '@umijs/max';
import {
  Alert,
  App,
  Badge,
  Button,
  Drawer,
  Empty,
  Flex,
  Form,
  Input,
  Select,
  Space,
  Spin,
  Table,
  Tag,
  Typography,
} from 'antd';
import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import { EditConflictModal } from '@/components/EditConflictModal';
import { SectionTitle } from '@/components/SectionTitle';
import { ConfirmLink, DeleteConfirmLink } from '@/components/TableActions';
import { UserSelect } from '@/components/UserSelect';
import {
  fetchIncidentUsers,
  refsToKnown,
  useIncidentOptions,
} from '@/features/incident/hooks';
import {
  DETECTION_CODES,
  INCIDENT_LIMITS,
  ITEM_KIND_META,
  ITEM_KIND_ORDER,
  ITEM_STATUS_META,
  ITEM_STATUS_ORDER,
  POSTMORTEM_SECTION_MAX_BYTES,
  utf8Length,
} from '@/features/incident/meta';
import { useIncidentStyles } from '@/features/incident/styles';
import { RefName, ReviewBadge } from '@/features/incident/tags';
import {
  completePostmortem,
  createActionItemTicket,
  deleteActionItem,
  draftPostmortem,
  generateTimeline,
  getPostmortem,
  listPostmortemVersions,
  POSTMORTEM_CONFLICT,
  POSTMORTEM_NO_RECORD,
  revisePostmortem,
  saveActionItem,
  savePostmortem,
} from '@/services/incident/postmortem';
import {
  getErrorReason,
  getIncidentErrorMessage,
} from '@/services/incident/request';
import type {
  ActionItem,
  ActionItemKind,
  ActionItemStatus,
  Incident,
  Postmortem,
  PostmortemDoc,
  PostmortemVersion,
} from '@/services/incident/typings';
import { usePermissions } from '@/services/system/permissions';
import { formatTime } from '@/utils/format';
import { useFormRules, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

/** 页面上的章节顺序。「发现方式」是选项（后端只接受固定取值），其余是文本 */
const SECTIONS = [
  'summary',
  'impact',
  'timeline',
  'rootCause',
  'trigger',
  'detection',
  'handling',
  'wentWell',
  'wentWrong',
] as const;
type TextSection = keyof typeof POSTMORTEM_SECTION_MAX_BYTES;

const badge = (status?: string) =>
  (status?.toLowerCase() ?? 'default') as
    | 'success'
    | 'processing'
    | 'error'
    | 'default'
    | 'warning';

const ActionItemModal: React.FC<{
  incident: Incident;
  item?: ActionItem | null;
  onClose: () => void;
  onDone: () => void;
}> = ({ incident, item, onClose, onDone }) => {
  const t = useT();
  const rules = useFormRules();
  const { message } = App.useApp();
  return (
    <ModalForm<{
      title: string;
      kind: ActionItemKind;
      ownerId?: string;
      dueDate?: string;
      status: ActionItemStatus;
    }>
      title={t(
        item ? 'pages.incident.item.edit' : 'pages.incident.item.create',
      )}
      width={520}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      modalProps={{ destroyOnHidden: true }}
      initialValues={{
        title: item?.title,
        kind: item?.kind ?? 2,
        ownerId: item?.owner?.id,
        dueDate: item?.dueDate,
        status: item?.status ?? 1,
      }}
      onFinish={async (values) => {
        await saveActionItem(incident.id, {
          itemId: item?.id,
          title: values.title.trim(),
          kind: values.kind,
          ownerId: values.ownerId,
          dueDate: values.dueDate,
          status: values.status,
        });
        message.success(t('common.msg.saved'));
        onDone();
        return true;
      }}
    >
      <ProFormText
        name="title"
        label={t('pages.incident.item.title')}
        rules={[
          rules.required(t('pages.incident.item.title')),
          rules.maxChars(INCIDENT_LIMITS.titleMax),
        ]}
      />
      <ProFormSelect
        name="kind"
        label={t('pages.incident.item.kind')}
        options={ITEM_KIND_ORDER.map((k) => ({
          value: k,
          label: t(ITEM_KIND_META[k].textId),
        }))}
      />
      <Form.Item name="ownerId" label={t('pages.incident.item.owner')}>
        <UserSelect
          fetchUsers={fetchIncidentUsers}
          knownUsers={refsToKnown(item?.owner ? [item.owner] : [])}
          placeholder={t('pages.incident.field.userPlaceholder')}
        />
      </Form.Item>
      <ProFormDatePicker
        name="dueDate"
        label={t('pages.incident.item.dueDate')}
        fieldProps={{ style: { width: '100%' } }}
      />
      <ProFormSelect
        name="status"
        label={t('common.column.status')}
        options={ITEM_STATUS_ORDER.map((s) => ({
          value: s,
          label: t(ITEM_STATUS_META[s].textId),
        }))}
      />
    </ModalForm>
  );
};

const ItemTicketModal: React.FC<{
  incident: Incident;
  item: ActionItem;
  onClose: () => void;
  onDone: () => void;
}> = ({ incident, item, onClose, onDone }) => {
  const t = useT();
  const rules = useFormRules();
  const { message } = App.useApp();
  const { options } = useIncidentOptions(['templates']);
  return (
    <ModalForm<{ templateId: string }>
      title={t('pages.incident.item.ticket')}
      width={480}
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      modalProps={{ destroyOnHidden: true }}
      onFinish={async (values) => {
        const saved = await createActionItemTicket(
          incident.id,
          item.id,
          values.templateId,
        );
        message.success(
          t('pages.incident.ticket.done', { n: saved.ticketNumber ?? '' }),
        );
        onDone();
        return true;
      }}
    >
      <ProFormSelect
        name="templateId"
        label={t('pages.incident.ticket.template')}
        rules={[rules.select(t('pages.incident.ticket.template'))]}
        showSearch
        options={(options.ticketTemplates ?? []).map((x) => ({
          value: x.id,
          label: x.name || x.id,
        }))}
      />
    </ModalForm>
  );
};

export const PostmortemPanel: React.FC<{
  incident: Incident;
  refreshKey: number;
  onChanged: () => void;
  /** 正文有未保存的修改与否：父级据此在切页签时保留本面板、在离开页面时提醒 */
  onDirtyChange?: (dirty: boolean) => void;
}> = ({ incident, refreshKey, onChanged, onDirtyChange }) => {
  const t = useT();
  const has = usePermissions();
  const access = useAccess();
  const { message, modal } = App.useApp();
  const { styles } = useIncidentStyles();
  const [doc, setDoc] = useState<PostmortemDoc>({});
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [busy, setBusy] = useState<'draft' | 'timeline' | null>(null);
  const [versions, setVersions] = useState<PostmortemVersion[] | null>(null);
  const [versionsLoading, setVersionsLoading] = useState(false);
  const [itemModal, setItemModal] = useState<ActionItem | null | undefined>(
    undefined,
  );
  const [ticketItem, setTicketItem] = useState<ActionItem | null>(null);
  const { options } = useIncidentOptions(['root_causes']);
  // 父级 refreshKey 触发的重载不覆盖未保存的本地编辑
  const dirtyRef = useRef(false);
  dirtyRef.current = dirty;
  useEffect(() => {
    onDirtyChange?.(dirty);
  }, [dirty, onDirtyChange]);
  // 卸载（换故障 / 离开页面）时草稿随之消失，告知父级
  useEffect(() => () => onDirtyChange?.(false), [onDirtyChange]);
  // 编辑序号：每次修改加一。保存时记下发出去的是第几版，返回后只有期间没有新修改才算「已保存」，
  // 否则保存途中键入的内容会被随后重新取到的服务端正文覆盖
  const editSeq = useRef(0);
  const markDirty = () => {
    editSeq.current += 1;
    setDirty(true);
  };
  /** 保存时发现复盘已被他人修改 */
  const [conflict, setConflict] = useState(false);
  // 编辑基线：编辑区正文所基于的那份复盘的 updateTime（还没有记录时为空）。不直接用 pm.updateTime：
  // 有未保存的修改时父级刷新只换 pm、不换编辑区，这时 pm 已经是别人的新版本
  const baseRef = useRef<string>(undefined);
  // refreshKey 在键里：父级刷新即重新取数，期间沿用上一份；行动项增删改之后由 load 重取
  const queryClient = useQueryClient();
  const queryKey = [
    'incident',
    'detail',
    'postmortem',
    incident.id,
    refreshKey,
  ];
  const {
    data,
    isPlaceholderData,
    isFetching: loading,
    refetch: load,
  } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey,
    // 失败按没有复盘处理（作为这次查询的结果，下一次加载期间沿用的也是它）
    queryFn: () => getPostmortem(incident.id).catch(() => null),
    placeholderData: (previous) => previous,
  });
  const pm = data ?? null;
  /** 保存 / 完成 / 修订接口返回的最新复盘直接换上，不等重新取数 */
  const setPm = (next: Postmortem) =>
    queryClient.setQueryData<Postmortem | null>(queryKey, next);
  // 每从服务端取到一份复盘就把正文带进编辑区（沿用中的上一份不算）；有未保存的本地编辑时不覆盖
  useEffect(() => {
    if (data && !isPlaceholderData && !dirtyRef.current) {
      setDoc(data.doc ?? {});
      baseRef.current = data.updateTime;
      setDirty(false);
    }
  }, [data, isPlaceholderData]);

  const editable =
    has('incident.list.postmortem') && pm?.canEdit === true && pm.status !== 3;
  /** 发现方式的显示名（不认识的取值按原样显示） */
  const detectionText = (code?: string) =>
    code && (DETECTION_CODES as readonly string[]).includes(code)
      ? t(`pages.incident.postmortem.detection.${code}`)
      : code;
  const update = (key: keyof PostmortemDoc, value: string) => {
    setDoc((d) => ({ ...d, [key]: value }));
    markDirty();
  };

  /**
   * 保存正文并换上新的编辑基线；复盘已被他人修改时打开冲突对话框并返回 undefined，
   * 其余失败提示后照常抛出。overwrite：冲突后选了「覆盖保存」，这次不带基线。
   */
  const persist = async (overwrite = false) => {
    // 各段长度按后端的字节上限先校验一遍，超长的指明是哪一段
    const tooLong = (
      Object.keys(POSTMORTEM_SECTION_MAX_BYTES) as TextSection[]
    ).find(
      (key) => utf8Length(doc[key] ?? '') > POSTMORTEM_SECTION_MAX_BYTES[key],
    );
    if (tooLong) {
      const text = `${t(`pages.incident.postmortem.section.${tooLong}`)}：${t(
        'pages.incident.validation.maxBytes',
        {
          max: POSTMORTEM_SECTION_MAX_BYTES[tooLong],
          size: utf8Length(doc[tooLong] ?? ''),
        },
      )}`;
      message.error(text);
      throw new Error(text);
    }
    try {
      const saved = await savePostmortem(incident.id, doc, {
        baseUpdateTime: overwrite
          ? undefined
          : (baseRef.current ?? POSTMORTEM_NO_RECORD),
        silent: true,
      });
      baseRef.current = saved.updateTime;
      return saved;
    } catch (error) {
      if (getErrorReason(error) === POSTMORTEM_CONFLICT) {
        setConflict(true);
        return undefined;
      }
      message.error(getIncidentErrorMessage(error));
      throw error;
    }
  };

  const save = async (overwrite = false) => {
    setSaving(true);
    const sent = editSeq.current;
    try {
      const saved = await persist(overwrite);
      if (!saved) return;
      setPm(saved);
      if (editSeq.current === sent) setDirty(false);
      message.success(t('common.msg.saved'));
      onChanged();
    } catch {
      // 提示已给出
    } finally {
      setSaving(false);
    }
  };

  /** 冲突处理：放弃本地修改，换上服务端最新的复盘 */
  const reloadLatest = async () => {
    const { data: latest, isSuccess } = await load();
    if (!isSuccess || !latest) return false;
    setDoc(latest.doc ?? {});
    baseRef.current = latest.updateTime;
    setDirty(false);
    return true;
  };

  if (loading && !pm) return <Spin />;
  if (!pm)
    return (
      <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        description={t('pages.incident.postmortem.unavailable')}
      />
    );

  const items = pm.actionItems ?? [];

  return (
    <div>
      <Space wrap style={{ marginBottom: 12 }} align="center">
        <ReviewBadge status={pm.status} overdue={pm.overdue} />
        {pm.reviewDue && (
          <span className={styles.hint}>
            {t('pages.incident.postmortem.due', {
              time: formatTime(pm.reviewDue),
            })}
          </span>
        )}
        {(pm.currentVersion ?? 0) > 0 && (
          <Tag>
            {t('pages.incident.postmortem.version', { v: pm.currentVersion })}
          </Tag>
        )}
        {pm.updateUser?.id && (
          <span className={styles.hint}>
            <RefName ref={pm.updateUser} /> · {formatTime(pm.updateTime)}
          </span>
        )}
        <Button
          icon={<HistoryOutlined />}
          loading={versionsLoading}
          onClick={async () => {
            setVersionsLoading(true);
            try {
              setVersions(
                (await listPostmortemVersions(incident.id)).items ?? [],
              );
            } catch {
              // 域级 request 已提示
            } finally {
              setVersionsLoading(false);
            }
          }}
        >
          {t('pages.incident.postmortem.versions')}
        </Button>
        {editable && (
          <>
            <Button
              icon={<RobotOutlined />}
              loading={busy === 'draft'}
              onClick={async () => {
                setBusy('draft');
                try {
                  const draft = await draftPostmortem(incident.id);
                  setDoc((d) => ({
                    ...draft,
                    ...Object.fromEntries(
                      Object.entries(d).filter(([, v]) => v),
                    ),
                  }));
                  markDirty();
                } finally {
                  setBusy(null);
                }
              }}
            >
              {t('pages.incident.postmortem.draft')}
            </Button>
            <Button
              loading={busy === 'timeline'}
              onClick={async () => {
                setBusy('timeline');
                try {
                  update('timeline', await generateTimeline(incident.id));
                } finally {
                  setBusy(null);
                }
              }}
            >
              {t('pages.incident.postmortem.genTimeline')}
            </Button>
            <Button
              type="primary"
              loading={saving}
              disabled={!dirty}
              onClick={() => void save()}
            >
              {t('common.action.save')}
            </Button>
            <Button
              onClick={() =>
                modal.confirm({
                  title: t('pages.incident.postmortem.complete.title'),
                  content: t('pages.incident.postmortem.complete.desc'),
                  onOk: async () => {
                    // 有未保存的修改先保存；撞上他人的修改就停下，交给冲突对话框
                    if (dirty && !(await persist())) return;
                    const done = await completePostmortem(incident.id);
                    baseRef.current = done.updateTime;
                    setPm(done);
                    setDirty(false);
                    message.success(t('pages.incident.postmortem.completed'));
                    onChanged();
                  },
                })
              }
            >
              {t('pages.incident.postmortem.complete')}
            </Button>
          </>
        )}
        {has('incident.list.postmortem') && pm.canEdit && pm.status === 3 && (
          <ConfirmLink
            title={t('pages.incident.postmortem.revise.title')}
            description={t('pages.incident.postmortem.revise.desc')}
            onConfirm={async () => {
              setPm(await revisePostmortem(incident.id));
              onChanged();
            }}
          >
            {t('pages.incident.postmortem.revise')}
          </ConfirmLink>
        )}
      </Space>
      {pm.status === 1 && !editable && has('incident.list.postmortem') && (
        <Alert
          type="info"
          showIcon
          title={t('pages.incident.postmortem.readonlyHint')}
          style={{ marginBottom: 12 }}
        />
      )}

      <SectionTitle style={{ marginTop: 0 }}>
        {t('pages.incident.postmortem.rootCauseCode')}
      </SectionTitle>
      {editable ? (
        <Select
          allowClear
          style={{ width: 320 }}
          value={doc.rootCauseCode || undefined}
          onChange={(v) => update('rootCauseCode', v ?? '')}
          options={(options.rootCauses ?? []).map((rc) => ({
            value: rc.code,
            label: rc.name,
          }))}
          placeholder={t('pages.incident.postmortem.rootCausePlaceholder')}
        />
      ) : (
        <div>
          {options.rootCauses?.find((rc) => rc.code === doc.rootCauseCode)
            ?.name ||
            doc.rootCauseCode ||
            t('common.empty')}
        </div>
      )}
      {SECTIONS.map((key) => (
        <div key={key}>
          <SectionTitle>
            {t(`pages.incident.postmortem.section.${key}`)}
          </SectionTitle>
          {key === 'detection' ? (
            editable ? (
              <Select
                allowClear
                style={{ width: 320 }}
                value={doc.detection || undefined}
                onChange={(v) => update('detection', v ?? '')}
                options={DETECTION_CODES.map((code) => ({
                  value: code,
                  label: t(`pages.incident.postmortem.detection.${code}`),
                }))}
                placeholder={t(
                  'pages.incident.postmortem.detectionPlaceholder',
                )}
              />
            ) : (
              <div>{detectionText(doc.detection) || t('common.empty')}</div>
            )
          ) : editable ? (
            <Input.TextArea
              value={doc[key] ?? ''}
              onChange={(e) => update(key, e.target.value)}
              autoSize={{ minRows: 3, maxRows: 16 }}
              count={{
                show: true,
                max: POSTMORTEM_SECTION_MAX_BYTES[key],
                strategy: utf8Length,
              }}
              placeholder={t(`pages.incident.postmortem.hint.${key}`)}
            />
          ) : (
            <div className={styles.pre}>
              {doc[key] || (
                <span className={styles.hint}>{t('common.empty')}</span>
              )}
            </div>
          )}
        </div>
      ))}

      <Flex
        justify="space-between"
        align="center"
        style={{ marginTop: 20, marginBottom: 12 }}
      >
        <SectionTitle style={{ margin: 0 }}>
          {t('pages.incident.item.title.list')}
        </SectionTitle>
        {has('incident.list.postmortem') && pm.canEdit && (
          <Button onClick={() => setItemModal(null)}>
            {t('pages.incident.item.create')}
          </Button>
        )}
      </Flex>
      <Table<ActionItem>
        rowKey="id"
        size="small"
        dataSource={items}
        pagination={false}
        locale={{
          emptyText: (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description={t('pages.incident.item.empty')}
            />
          ),
        }}
        columns={[
          {
            title: t('pages.incident.item.title'),
            dataIndex: 'title',
            ellipsis: true,
          },
          {
            title: t('pages.incident.item.kind'),
            dataIndex: 'kind',
            width: 90,
            render: (_, row) =>
              row.kind ? t(ITEM_KIND_META[row.kind].textId) : '',
          },
          {
            title: t('pages.incident.item.owner'),
            dataIndex: 'owner',
            width: 110,
            ellipsis: true,
            render: (_, row) => <RefName ref={row.owner} />,
          },
          {
            title: t('pages.incident.item.dueDate'),
            dataIndex: 'dueDate',
            width: 130,
            render: (_, row) => (
              <>
                {row.dueDate || t('common.empty')}
                {row.overdue && (
                  <Tag color="error" style={{ marginInlineStart: 6 }}>
                    {t('pages.incident.item.overdue')}
                  </Tag>
                )}
              </>
            ),
          },
          {
            title: t('common.column.status'),
            dataIndex: 'status',
            width: 100,
            render: (_, row) => {
              const meta = row.status
                ? ITEM_STATUS_META[row.status]
                : undefined;
              return meta ? (
                <Badge status={badge(meta.status)} text={t(meta.textId)} />
              ) : null;
            },
          },
          {
            title: t('pages.incident.item.ticketNumber'),
            dataIndex: 'ticket',
            width: 150,
            render: (_, row) =>
              row.ticket?.id ? (
                access.canTicketDetail ? (
                  <Link to={`/ticket/detail/${row.ticket.id}`}>
                    {row.ticketNumber || row.ticket.name || row.ticket.id}
                  </Link>
                ) : (
                  row.ticketNumber || row.ticket.id
                )
              ) : (
                t('common.empty')
              ),
          },
          {
            title: t('common.column.action'),
            key: 'op',
            width: 170,
            hidden: !(has('incident.list.postmortem') && pm.canEdit),
            render: (_, row) => (
              <Space size={8}>
                <a onClick={() => setItemModal(row)}>
                  {t('common.action.edit')}
                </a>
                {!row.ticket?.id && (
                  <a onClick={() => setTicketItem(row)}>
                    {t('pages.incident.item.ticket')}
                  </a>
                )}
                <DeleteConfirmLink
                  title={t('pages.incident.item.delete.title')}
                  onConfirm={async () => {
                    await deleteActionItem(incident.id, row.id);
                    void load();
                  }}
                >
                  {t('common.action.delete')}
                </DeleteConfirmLink>
              </Space>
            ),
          },
        ]}
      />

      {itemModal !== undefined && (
        <ActionItemModal
          incident={incident}
          item={itemModal}
          onClose={() => setItemModal(undefined)}
          onDone={() => void load()}
        />
      )}
      {ticketItem && (
        <ItemTicketModal
          incident={incident}
          item={ticketItem}
          onClose={() => setTicketItem(null)}
          onDone={() => void load()}
        />
      )}
      <Drawer
        open={versions !== null}
        title={t('pages.incident.postmortem.versions')}
        size="large"
        onClose={() => setVersions(null)}
        destroyOnHidden
      >
        {versions?.length === 0 ? (
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />
        ) : (
          versions?.map((v) => (
            <div key={v.id} style={{ marginBottom: 24 }}>
              <Typography.Title level={5}>
                {t('pages.incident.postmortem.version', { v: v.version })}
                <span
                  className={styles.hint}
                  style={{ marginInlineStart: 8, fontWeight: 'normal' }}
                >
                  <RefName ref={v.creator} /> · {formatTime(v.createTime)}
                  {v.note ? ` · ${v.note}` : ''}
                </span>
              </Typography.Title>
              {SECTIONS.filter((k) => v.doc?.[k]).map((k) => (
                <div key={k}>
                  <div className={styles.fieldLabel}>
                    {t(`pages.incident.postmortem.section.${k}`)}
                  </div>
                  <div className={styles.pre}>
                    {k === 'detection'
                      ? detectionText(v.doc?.detection)
                      : v.doc?.[k]}
                  </div>
                </div>
              ))}
            </div>
          ))
        )}
      </Drawer>
      <EditConflictModal
        open={conflict}
        onClose={() => setConflict(false)}
        onReload={reloadLatest}
        onOverwrite={() => save(true)}
      />
    </div>
  );
};
