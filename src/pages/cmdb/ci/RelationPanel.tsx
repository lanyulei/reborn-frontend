import type { ActionType, ProColumns } from '@ant-design/pro-components';
import { ModalForm, ProFormSelect, ProTable } from '@ant-design/pro-components';
import { history, useQuery } from '@umijs/max';
import { App, Button, Space, Typography, theme } from 'antd';
import type React from 'react';
import { useMemo, useRef, useState } from 'react';
import { CMDB_ANY_MODEL, CMDB_CI_STATUS_META } from '@/features/cmdb/meta';
import { listCIs } from '@/services/cmdb/ci';
import { getModel } from '@/services/cmdb/model';
import {
  linkCIs,
  listRelated,
  moveCI,
  unlinkCI,
} from '@/services/cmdb/relation';
import type {
  CmdbCI,
  CmdbField,
  CmdbModel,
  CmdbRelatedCI,
  CmdbRelationSummary,
} from '@/services/cmdb/typings';
import { usePermissions } from '@/services/system/permissions';
import { useFormRules, useSubmitter, useT, useValueEnum } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS, useLastDefined } from '@/utils/query';
import { toTableResult } from '@/utils/table';
import { CIForm } from '../components/CIForm';
import { renderAttrValue } from '../components/schema';

const NO_FIELDS: CmdbField[] = [];

/** 关联面板：某关系类型某方向上的关联资源表格与操作 */
export const RelationPanel: React.FC<{
  ci: CmdbCI;
  summary: CmdbRelationSummary;
  models: CmdbModel[];
  /** 布局指定的展示列（字段 code）；空 = 对端类型的列表可见字段 */
  columns?: string[];
  onChanged: () => void;
}> = ({ ci, summary, models, columns: viewColumns, onChanged }) => {
  const t = useT();
  const { message, modal } = App.useApp();
  const { token } = theme.useToken();
  const has = usePermissions();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const statusEnum = useValueEnum(CMDB_CI_STATUS_META);
  const actionRef = useRef<ActionType>(null);
  const [linkOpen, setLinkOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [moveRow, setMoveRow] = useState<CmdbRelatedCI | null>(null);
  const canLink = has('cmdb.ci.link');
  const anyTarget = summary.targetModel === CMDB_ANY_MODEL;
  // 对端类型固定时拉取字段定义（面板列 + "新建并关联"表单）。
  // 键里带关系类型与方向：每个面板各取各的，对端类型相同的面板之间不合并请求
  const { data: targetDetail } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: [
      'cmdb',
      'ci-detail',
      'relation-target',
      summary.relationType,
      summary.direction,
      summary.targetModel,
    ],
    enabled: !anyTarget,
    queryFn: () => getModel(summary.targetModel),
  });
  // 取不到（或还没取到）时沿用上一次取到的字段定义
  const lastTargetDetail = useLastDefined(targetDetail);
  const targetFields = anyTarget
    ? NO_FIELDS
    : (lastTargetDetail?.fields ?? NO_FIELDS);
  const targetModel = useMemo(
    () => models.find((m) => m.code === summary.targetModel),
    [models, summary.targetModel],
  );
  const attrColumns = useMemo<ProColumns<CmdbRelatedCI>[]>(
    () =>
      (viewColumns?.length
        ? viewColumns
            .map((code) => targetFields.find((f) => f.code === code))
            .filter((f): f is CmdbField => !!f)
        : targetFields.filter((f) => f.listVisible && !f.deprecated)
      ).map((f) => ({
        title: f.name,
        key: `attrs.${f.code}`,
        dataIndex: ['ci', 'attrs', f.code],
        ellipsis: true,
        render: (_, r) => renderAttrValue(f, r.ci.attrs?.[f.code], t),
      })),
    [targetFields, viewColumns, t],
  );

  const refresh = () => {
    actionRef.current?.reload();
    onChanged();
  };

  const searchTargets = async (
    modelCode: string | undefined,
    keyword?: string,
  ) => {
    const result = await listCIs({
      page: 1,
      pageSize: 20,
      modelCode: modelCode || undefined,
      keyword: keyword || undefined,
    });
    return result.items
      .filter((item) => item.id !== ci.id)
      .map((item) => ({
        label: t('pages.cmdb.ci.option.label', {
          name: item.name,
          model: item.modelName ?? item.modelCode,
        }),
        value: item.id,
      }));
  };

  const columns: ProColumns<CmdbRelatedCI>[] = [
    {
      title: t('pages.cmdb.ci.column.name'),
      dataIndex: ['ci', 'name'],
      render: (_, r) => (
        <a onClick={() => history.push(`/cmdb/ci/${r.ci.id}`)}>{r.ci.name}</a>
      ),
    },
    ...(anyTarget
      ? [
          {
            title: t('pages.cmdb.ci.column.model'),
            dataIndex: ['ci', 'modelName'],
          } as ProColumns<CmdbRelatedCI>,
        ]
      : []),
    {
      title: t('common.column.status'),
      dataIndex: ['ci', 'status'],
      valueEnum: statusEnum,
      width: 90,
    },
    {
      title: t('pages.cmdb.ci.column.env'),
      dataIndex: ['ci', 'env'],
      width: 100,
    },
    ...attrColumns,
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 120,
      hideInTable: !canLink,
      render: (_, r) => [
        <a key="move" onClick={() => setMoveRow(r)}>
          {t('pages.cmdb.detail.relation.move')}
        </a>,
        <a
          key="unlink"
          style={{ color: token.colorError }}
          onClick={() =>
            // 二次确认弹窗（与模型详情的删除 / 停用确认同一写法）
            modal.confirm({
              title: t('pages.cmdb.detail.relation.unlink.title', {
                name: r.ci.name,
              }),
              content: t('pages.cmdb.detail.relation.unlink.confirm'),
              okButtonProps: { danger: true },
              onOk: async () => {
                // 失败时 authRequest 已提示；抛出以保持弹窗打开
                await unlinkCI(
                  ci.id,
                  summary.relationType,
                  summary.direction,
                  r.ci.id,
                );
                message.success(t('common.msg.updated'));
                refresh();
              },
            })
          }
        >
          {t('pages.cmdb.detail.relation.unlink')}
        </a>,
      ],
    },
  ];

  return (
    <>
      <ProTable<CmdbRelatedCI>
        columnEmptyText={t('common.empty')}
        rowKey="relationId"
        actionRef={actionRef}
        search={false}
        options={false}
        size="small"
        columns={columns}
        scroll={{ x: 'max-content' }}
        headerTitle={
          <Space>
            <Typography.Text type="secondary">
              {t('pages.cmdb.labelValue', {
                label: t('pages.cmdb.detail.relation.targetModel'),
                value: anyTarget
                  ? t('pages.cmdb.relationType.form.anyModel')
                  : (targetModel?.name ?? summary.targetModel),
              })}
            </Typography.Text>
          </Space>
        }
        toolBarRender={() =>
          canLink
            ? [
                <Button
                  key="link"
                  type="primary"
                  onClick={() => setLinkOpen(true)}
                >
                  {t('pages.cmdb.detail.relation.link')}
                </Button>,
                !anyTarget && targetModel && has('cmdb.ci.create') && (
                  <Button key="create" onClick={() => setCreateOpen(true)}>
                    {t('pages.cmdb.detail.relation.createAndLink')}
                  </Button>
                ),
              ]
            : []
        }
        request={async (params) => {
          const result = await listRelated(ci.id, {
            relationType: summary.relationType,
            direction: summary.direction,
            page: params.current,
            pageSize: params.pageSize,
          });
          return toTableResult(result);
        }}
      />
      {/* 关联已有：对端类型固定时直接选资源；通配时先选类型 */}
      <ModalForm<{ modelCode?: string; targetIds: string[] }>
        key={`link-${summary.relationType}-${summary.direction}`}
        title={t('pages.cmdb.detail.relation.link.title', {
          panel: summary.name,
        })}
        width={520}
        open={linkOpen}
        onOpenChange={setLinkOpen}
        modalProps={{ destroyOnHidden: true }}
        submitter={submitter.save}
        onFinish={async (values) => {
          const { linked } = await linkCIs(
            ci.id,
            summary.relationType,
            summary.direction,
            values.targetIds,
          );
          message.success(
            t('pages.cmdb.detail.relation.linked', { count: linked }),
          );
          refresh();
          return true;
        }}
      >
        {anyTarget && (
          <ProFormSelect
            name="modelCode"
            label={t('pages.cmdb.detail.relation.link.model')}
            options={models.map((m) => ({ label: m.name, value: m.code }))}
            rules={[rules.select(t('pages.cmdb.detail.relation.link.model'))]}
          />
        )}
        <ProFormSelect
          name="targetIds"
          label={t('pages.cmdb.detail.relation.link.targets')}
          mode="multiple"
          showSearch
          debounceTime={300}
          dependencies={['modelCode']}
          placeholder={t('pages.cmdb.detail.relation.link.targets.placeholder')}
          fieldProps={{ filterOption: false }}
          rules={[rules.select(t('pages.cmdb.detail.relation.link.targets'))]}
          request={async ({ keyWords, modelCode }) =>
            searchTargets(anyTarget ? modelCode : summary.targetModel, keyWords)
          }
        />
      </ModalForm>
      {/* 迁移：解除与当前行的关系并与新目标建立，同一事务 */}
      {moveRow && (
        <ModalForm<{ toId: string }>
          key={`move-${moveRow.relationId}`}
          title={t('pages.cmdb.detail.relation.move.title', {
            name: moveRow.ci.name,
          })}
          width={480}
          open={!!moveRow}
          onOpenChange={(open) => {
            if (!open) setMoveRow(null);
          }}
          modalProps={{ destroyOnHidden: true }}
          submitter={submitter.save}
          onFinish={async (values) => {
            await moveCI(
              ci.id,
              summary.relationType,
              summary.direction,
              moveRow.ci.id,
              values.toId,
            );
            message.success(t('common.msg.updated'));
            refresh();
            return true;
          }}
        >
          <ProFormSelect
            name="toId"
            label={t('pages.cmdb.detail.relation.move.target')}
            showSearch
            debounceTime={300}
            fieldProps={{ filterOption: false }}
            rules={[rules.select(t('pages.cmdb.detail.relation.move.target'))]}
            request={async ({ keyWords }) =>
              searchTargets(
                anyTarget ? undefined : summary.targetModel,
                keyWords,
              )
            }
          />
        </ModalForm>
      )}
      {/* 新建并关联：按对端类型字段生成表单，创建成功后立即关联 */}
      {targetModel && (
        <CIForm
          open={createOpen}
          onOpenChange={setCreateOpen}
          model={targetModel}
          fields={targetFields}
          onSuccess={async (created) => {
            try {
              await linkCIs(ci.id, summary.relationType, summary.direction, [
                created.id,
              ]);
            } catch {
              // authRequest 已按后端 message 提示，不重复弹
            }
            refresh();
          }}
        />
      )}
    </>
  );
};
