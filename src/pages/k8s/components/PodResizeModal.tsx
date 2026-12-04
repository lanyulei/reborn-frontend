/**
 * Pod 原地调整资源：不重建 Pod，直接修改运行中容器的 CPU / 内存请求与上限（集群的 resize 子资源，
 * 需要 Kubernetes 1.33+）。集群接受后由节点异步生效；改变 QoS 等级等不允许的调整由集群拒绝并返回原因。
 */
import { useQuery } from '@umijs/max';
import {
  Alert,
  App,
  Col,
  Empty,
  Form,
  Input,
  Modal,
  Row,
  Spin,
  Tag,
} from 'antd';
import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import SectionTitle from '@/components/SectionTitle';
import { getK8sErrorMessage, isChangeSubmitted } from '@/services/k8s/request';
import { getObject, resizePod } from '@/services/k8s/resource';
import type { ResourceRef } from '@/services/k8s/typings';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { ApprovalNotice } from './approval';
import {
  buildResize,
  RESIZE_FIELDS,
  type ResizeContainer,
  type ResizeValues,
  removedFields,
  resizableContainers,
} from './podResize';
import { QUANTITY } from './workloadForm';

type Values = Record<string, ResizeValues | undefined>;

const NO_CONTAINERS: ResizeContainer[] = [];

export const PodResizeModal: React.FC<{
  clusterId: string;
  target: ResourceRef;
  /** 只调整这一个容器（从某个容器的编辑按钮进入）；缺省列出全部可调整的容器 */
  container?: string;
  onClose: () => void;
  onDone?: () => void;
}> = ({ clusterId, target: targetProp, container, onClose, onDone }) => {
  const t = useT();
  const { message } = App.useApp();
  // 弹窗按目标对象挂载：目标在生命周期内不变
  const target = useRef(targetProp).current;
  const [form] = Form.useForm<Values>();
  const [submitError, setError] = useState<string>();
  const [busy, setBusy] = useState(false);

  const {
    data,
    isError,
    error: loadError,
  } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['k8s', 'pod-resize-object', clusterId, target],
    // 取到的数据用来回填可编辑的草稿：每次加载都交出新对象，内容相同也重新回填（与原先每次加载都回填一致）
    structuralSharing: false,
    queryFn: async () => {
      const res = await getObject(clusterId, target, { silent: true });
      return {
        // 只提交列出的容器：限定到单个容器时，其余容器不出现在表单里，也不会被改动
        containers: resizableContainers(res.object).filter(
          (c) => !container || c.name === container,
        ),
        qos: res.object.status?.qosClass as string | undefined,
      };
    },
  });
  // 读取失败：没有可调整的容器，只显示失败原因
  const containers = isError ? NO_CONTAINERS : data?.containers;
  const qos = data?.qos;
  // 读取失败后没有可编辑的字段，不会再产生提交错误，两者不会同时出现
  const error =
    submitError ?? (isError ? getK8sErrorMessage(loadError) : undefined);

  // 读到对象后用当前值填充表单（只填一次）
  useEffect(() => {
    if (!data) return;
    form.setFieldsValue(
      Object.fromEntries(
        data.containers.map((c) => [c.name, { ...c.current }]),
      ),
    );
  }, [data, form]);

  const submit = async () => {
    if (!containers) return;
    let values: Values;
    try {
      await form.validateFields();
      values = form.getFieldsValue(true) as Values;
    } catch {
      return; // 字段已就地标红
    }
    setError(undefined);
    const removed = removedFields(containers, values);
    if (removed.length > 0) {
      setError(
        t('pages.k8s.resize.noRemove', {
          fields: removed
            .map(
              (item) =>
                `${item.container} / ${t(`pages.k8s.form.${item.field}`)}`,
            )
            .join('、'),
        }),
      );
      return;
    }
    const body = buildResize(containers, values);
    if (body.length === 0) {
      setError(t('pages.k8s.change.noChange'));
      return;
    }
    setBusy(true);
    try {
      await resizePod(clusterId, target, body);
      message.success(t('pages.k8s.resize.accepted'));
      onDone?.();
      onClose();
    } catch (err) {
      if (isChangeSubmitted(err)) {
        onClose();
        return;
      }
      setError(getK8sErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal
      open
      width={760}
      title={t('pages.k8s.resize.title', { name: target.name ?? '' })}
      destroyOnHidden
      mask={{ closable: false }}
      okText={t('common.action.confirm')}
      okButtonProps={{ disabled: !containers?.length }}
      confirmLoading={busy}
      onOk={() => void submit()}
      onCancel={onClose}
    >
      <ApprovalNotice />
      <Alert
        type="info"
        showIcon
        style={{ marginBottom: 12 }}
        title={t('pages.k8s.resize.hint')}
        description={qos ? t('pages.k8s.resize.qos', { qos }) : undefined}
      />
      {error && (
        <Alert
          type="error"
          showIcon
          style={{ marginBottom: 12 }}
          title={error}
        />
      )}
      <Spin spinning={!containers}>
        <Form
          form={form}
          layout="vertical"
          disabled={busy}
          onValuesChange={() => setError(undefined)}
        >
          {containers?.length === 0 && !error && <Empty />}
          {containers?.map((c) => (
            <div key={c.name}>
              <SectionTitle style={{ margin: '0 0 12px' }}>
                {c.name}
                {c.sidecar && (
                  <Tag style={{ marginInlineStart: 8 }}>Sidecar</Tag>
                )}
              </SectionTitle>
              <Row gutter={16}>
                {RESIZE_FIELDS.map(([field]) => (
                  <Col span={12} key={field}>
                    <Form.Item
                      name={[c.name, field]}
                      label={t(`pages.k8s.form.${field}`)}
                      rules={[
                        {
                          pattern: QUANTITY,
                          message: t('pages.k8s.namespace.quantity.rule'),
                        },
                      ]}
                    >
                      <Input
                        placeholder={
                          c.current[field] ?? t('pages.k8s.form.unset')
                        }
                      />
                    </Form.Item>
                  </Col>
                ))}
              </Row>
            </div>
          ))}
        </Form>
      </Spin>
    </Modal>
  );
};
