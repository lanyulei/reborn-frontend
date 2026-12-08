/** 回退工作负载：选择一条历史修改记录，回退到它的 Pod 模板。 */
import { RollbackOutlined } from '@ant-design/icons';
import { useQuery } from '@umijs/max';
import { App, Form, Input, Modal, Select, Spin } from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import { isChangeSubmitted } from '@/services/k8s/request';
import {
  listWorkloadRevisions,
  rollbackWorkload,
} from '@/services/k8s/resource';
import type { ResourceRef, Revision } from '@/services/k8s/typings';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { ApprovalNotice } from './approval';

const NO_REVISIONS: Revision[] = [];

export const RollbackModal: React.FC<{
  clusterId: string;
  target: ResourceRef;
  onClose: () => void;
  onDone?: () => void;
}> = ({ clusterId, target: targetProp, onClose, onDone }) => {
  const t = useT();
  const { message } = App.useApp();
  // 弹窗按目标对象挂载：目标在生命周期内不变
  const target = useRef(targetProp).current;
  const [form] = Form.useForm<{ revision?: number }>();
  const [saving, setSaving] = useState(false);
  // 失败已由请求层提示，列表留空
  const { data: revisions = NO_REVISIONS, isFetching: loading } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['k8s', 'rollback-revisions', clusterId, target],
    queryFn: async () =>
      (await listWorkloadRevisions(clusterId, target)).items ?? [],
  });

  const current = revisions.find((item) => item.current)?.revision;

  const submit = async () => {
    const values = await form.validateFields();
    if (!values.revision) return;
    setSaving(true);
    try {
      await rollbackWorkload(clusterId, target, values.revision);
      message.success(t('pages.k8s.detail.rollback.done'));
      onDone?.();
      onClose();
    } catch (err) {
      // 已转为变更单：集群未改动，收起弹窗避免重复提交；其余失败已由请求层提示
      if (isChangeSubmitted(err)) onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open
      title={
        <>
          <RollbackOutlined /> {t('pages.k8s.action.rollback')}
        </>
      }
      destroyOnHidden
      mask={{ closable: false }}
      confirmLoading={saving}
      okButtonProps={{ disabled: loading }}
      onCancel={onClose}
      onOk={() => void submit().catch(() => undefined)}
    >
      <ApprovalNotice />
      <Spin spinning={loading}>
        <Form form={form} layout="vertical">
          <Form.Item label={t('pages.k8s.detail.resourceName')}>
            <Input disabled value={target.name} />
          </Form.Item>
          <Form.Item label={t('pages.k8s.detail.rollback.current')}>
            <Input
              disabled
              value={current ? `#${current}` : t('common.empty')}
            />
          </Form.Item>
          <Form.Item
            label={t('pages.k8s.detail.rollback.target')}
            name="revision"
            rules={[
              {
                required: true,
                message: t('pages.k8s.detail.rollback.selectTarget'),
              },
            ]}
          >
            <Select<number>
              placeholder={t('pages.k8s.detail.rollback.selectTarget')}
              showSearch={{ optionFilterProp: 'label' }}
              options={revisions
                .filter((item) => !item.current)
                .map((item) => ({
                  label: `#${item.revision}`,
                  value: item.revision,
                }))}
            />
          </Form.Item>
        </Form>
      </Spin>
    </Modal>
  );
};
