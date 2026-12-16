/**
 * 批量操作弹窗：批量关联（把选中的资源一次关联到同一个目标，在目标侧调用、方向取反）
 * 与批量编辑（只提交填写了的项：负责人 / 环境 / 增删标签）。
 * 从 index.tsx 原样搬出（纯代码移动，行为不变）。
 */
import {
  ModalForm,
  ProForm,
  ProFormCheckbox,
  ProFormDependency,
  ProFormSelect,
} from '@ant-design/pro-components';
import { App, Typography } from 'antd';
import type React from 'react';
import { type BatchCIsResult, batchUpdateCIs } from '@/services/cmdb/ci';
import { linkCIs } from '@/services/cmdb/relation';
import type { CmdbDirection } from '@/services/cmdb/typings';
import { useT } from '@/utils/i18n';
import { CISelect } from '../components/CISelect';
import { EnvFormItem } from '../components/EnvSelect';
import { OwnerSelect } from '../components/OwnerSelect';
import { runBatch } from './runBatch';

/** 关系下拉的取值形态：value = 类型:方向，target = 该方向的对端模型 */
export interface RelationFilterOption {
  label: string;
  value: string;
  target: string;
}

export const BatchLinkModal: React.FC<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedIds: string[];
  relationOptions: RelationFilterOption[];
  splitRelation: (
    value?: string,
  ) => { relType: string; relDirection: CmdbDirection } | undefined;
  /** 成功后由父级清空勾选并刷新 */
  onDone: () => void;
}> = ({
  open,
  onOpenChange,
  selectedIds,
  relationOptions,
  splitRelation,
  onDone,
}) => {
  const t = useT();
  const { message } = App.useApp();

  return (
    <ModalForm<{ relation: string; targetId: string }>
      title={t('pages.cmdb.ci.batchLink.title', { n: selectedIds.length })}
      width={520}
      open={open}
      onOpenChange={onOpenChange}
      modalProps={{ destroyOnHidden: true }}
      onFinish={async (values) => {
        const rel = splitRelation(values.relation);
        if (!rel) return false;
        const reverse: CmdbDirection =
          rel.relDirection === 'outgoing' ? 'incoming' : 'outgoing';
        const { linked } = await linkCIs(
          values.targetId,
          rel.relType,
          reverse,
          selectedIds,
        );
        message.success(
          t('pages.cmdb.detail.relation.linked', { count: linked }),
        );
        onDone();
        return true;
      }}
    >
      <ProFormSelect
        name="relation"
        label={t('pages.cmdb.ci.filter.relation')}
        options={relationOptions.map((o) => ({
          label: o.label,
          value: o.value,
        }))}
        rules={[
          {
            required: true,
            message: t('common.validation.select', {
              label: t('pages.cmdb.ci.filter.relation'),
            }),
          },
        ]}
      />
      <ProFormDependency name={['relation']}>
        {({ relation }) => {
          const rel = relationOptions.find((o) => o.value === relation);
          return (
            <ProForm.Item
              name="targetId"
              label={t('pages.cmdb.ci.filter.relTarget')}
              rules={[
                {
                  required: true,
                  message: t('common.validation.select', {
                    label: t('pages.cmdb.ci.filter.relTarget'),
                  }),
                },
              ]}
            >
              <CISelect
                modelCode={rel?.target}
                placeholder={t('pages.cmdb.ci.filter.relTarget.placeholder')}
              />
            </ProForm.Item>
          );
        }}
      </ProFormDependency>
    </ModalForm>
  );
};

export const BatchEditModal: React.FC<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedIds: string[];
  /** runBatch 的结果汇报（含失败清单与刷新），由父级提供 */
  onResults: (results: NonNullable<BatchCIsResult['results']>) => void;
}> = ({ open, onOpenChange, selectedIds, onResults }) => {
  const t = useT();
  const { message } = App.useApp();

  return (
    <ModalForm<{
      owner?: string;
      clearOwner?: boolean;
      env?: string;
      addTags?: string[];
      removeTags?: string[];
    }>
      title={t('pages.cmdb.ci.batch.edit.title', { n: selectedIds.length })}
      width={520}
      open={open}
      onOpenChange={onOpenChange}
      modalProps={{ destroyOnHidden: true }}
      onFinish={async (values) => {
        const addTags = values.addTags ?? [];
        const removeTags = values.removeTags ?? [];
        const env = values.env?.trim();
        // 负责人：勾选「清空」提交空串；否则选了才提交
        const owner = values.clearOwner ? '' : values.owner || undefined;
        if (
          owner === undefined &&
          !env &&
          !addTags.length &&
          !removeTags.length
        ) {
          message.warning(t('pages.cmdb.ci.batch.edit.empty'));
          return false;
        }
        onResults(
          await runBatch(
            selectedIds,
            (ids) =>
              batchUpdateCIs({
                ids,
                owner,
                env: env || undefined,
                addTags: addTags.length ? addTags : undefined,
                removeTags: removeTags.length ? removeTags : undefined,
              }),
            t('pages.cmdb.ci.batch.notProcessed'),
          ),
        );
        return true;
      }}
    >
      <Typography.Paragraph type="secondary">
        {t('pages.cmdb.ci.batch.edit.tip')}
      </Typography.Paragraph>
      <ProFormDependency name={['clearOwner']}>
        {({ clearOwner }) =>
          !clearOwner && (
            <ProForm.Item name="owner" label={t('pages.cmdb.ci.column.owner')}>
              <OwnerSelect
                placeholder={t('pages.cmdb.ci.form.owner.placeholder')}
              />
            </ProForm.Item>
          )
        }
      </ProFormDependency>
      <ProFormCheckbox name="clearOwner">
        {t('pages.cmdb.ci.batch.edit.clearOwner')}
      </ProFormCheckbox>
      <EnvFormItem />
      <ProFormSelect
        name="addTags"
        label={t('pages.cmdb.ci.batch.edit.addTags')}
        fieldProps={{
          mode: 'tags',
          open: false,
          tokenSeparators: [',', ' '],
          maxCount: 20,
        }}
      />
      <ProFormSelect
        name="removeTags"
        label={t('pages.cmdb.ci.batch.edit.removeTags')}
        fieldProps={{
          mode: 'tags',
          open: false,
          tokenSeparators: [',', ' '],
          maxCount: 20,
        }}
      />
    </ModalForm>
  );
};
