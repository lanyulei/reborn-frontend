/**
 * 迁入状态文件：把已有的 OpenTofu / Terraform 状态文件迁入一个还没有状态的空栈。
 * 两步：选文件并预检（列出资源、核对归属，不写入）→ 确认迁入。迁入后平台自动提交确认计划，
 * 核对模板的声明与状态是否一致：没有变更时栈变为「已同步」。
 */
import { InboxOutlined } from '@ant-design/icons';
import { Link } from '@umijs/max';
import {
  Alert,
  App,
  Button,
  Descriptions,
  Modal,
  Space,
  Table,
  Typography,
  Upload,
} from 'antd';
import type React from 'react';
import { useState } from 'react';
import {
  importProvisionStackState,
  inspectProvisionStackState,
} from '@/services/provision/stack';
import type {
  ProvisionStack,
  ProvisionStateImportResult,
  ProvisionStateInspection,
  ProvisionStateResourceRef,
} from '@/services/provision/typings';
import { formatBytes } from '@/utils/format';
import { useT } from '@/utils/i18n';
import { PROVISION_LIMITS } from '../components/meta';
import { useProvisionStyles } from '../components/styles';
import { Code } from '../components/tags';

/** 一次转多少字节：3 的倍数，分块各自编码后直接拼接仍是合法的 base64 */
const BASE64_CHUNK = 3 * 8192;

/** 文件内容 → base64。分块转换：整份数组一次展开成参数会超出调用栈 */
async function fileToBase64(file: File): Promise<string> {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const parts: string[] = [];
  for (let offset = 0; offset < bytes.length; offset += BASE64_CHUNK) {
    const chunk = bytes.subarray(offset, offset + BASE64_CHUNK);
    let binary = '';
    for (let i = 0; i < chunk.length; i += 1) {
      binary += String.fromCharCode(chunk[i]);
    }
    parts.push(btoa(binary));
  }
  return parts.join('');
}

type Picked = { name: string; size: number; content: string };

export const StateImportModal: React.FC<{
  stack: Pick<ProvisionStack, 'id' | 'name'>;
  onClose: () => void;
  /** 迁入成功之后刷新栈详情（栈有了状态，等确认计划的结果） */
  onImported: () => void;
}> = ({ stack, onClose, onImported }) => {
  const t = useT();
  const { message } = App.useApp();
  const { styles } = useProvisionStyles();
  const [picked, setPicked] = useState<Picked>();
  const [inspection, setInspection] = useState<ProvisionStateInspection>();
  const [result, setResult] = useState<ProvisionStateImportResult>();
  const [working, setWorking] = useState(false);

  const foreign = inspection?.foreignResources ?? [];
  const resources = inspection?.resources ?? [];
  const foreignSet = new Set(foreign);

  /** 选了文件：先看大小，再转码、预检 */
  const pick = async (file: File) => {
    setInspection(undefined);
    setPicked(undefined);
    if (file.size > PROVISION_LIMITS.stateFileMax) {
      message.error(
        t('pages.provision.stateIo.import.tooLarge', {
          max: formatBytes(PROVISION_LIMITS.stateFileMax),
        }),
      );
      return;
    }
    setWorking(true);
    try {
      const content = await fileToBase64(file);
      const inspected = await inspectProvisionStackState(stack.id, content);
      setPicked({ name: file.name, size: file.size, content });
      setInspection(inspected);
    } catch {
      // 失败由请求层提示
    } finally {
      setWorking(false);
    }
  };

  const submit = async () => {
    if (!picked) return;
    setWorking(true);
    try {
      setResult(await importProvisionStackState(stack.id, picked.content));
      onImported();
    } catch {
      // 失败由请求层提示
    } finally {
      setWorking(false);
    }
  };

  const footer = result ? (
    <Button type="primary" onClick={onClose}>
      {t('pages.provision.stateIo.import.close')}
    </Button>
  ) : (
    <Space>
      <Button onClick={onClose}>{t('common.action.cancel')}</Button>
      <Button
        type="primary"
        loading={working && Boolean(inspection)}
        disabled={!inspection || foreign.length > 0 || resources.length === 0}
        onClick={() => void submit()}
      >
        {t('pages.provision.stateIo.import.submit')}
      </Button>
    </Space>
  );

  return (
    <Modal
      open
      width={720}
      title={t('pages.provision.stateIo.import.title', { name: stack.name })}
      destroyOnHidden
      mask={{ closable: false }}
      onCancel={onClose}
      footer={footer}
    >
      {result ? (
        <div>
          <Alert
            type="success"
            showIcon
            title={t('pages.provision.stateIo.import.done')}
            description={t('pages.provision.stateIo.import.done.description', {
              count: Number(result.resourceCount ?? 0),
              serial: result.stateVersion?.serial ?? '1',
            })}
          />
          <Typography.Paragraph style={{ marginTop: 12 }}>
            {result.confirmRunId ? (
              <Link to={`/provision/run/${result.confirmRunId}`}>
                {t('pages.provision.stateIo.import.viewConfirm')}
              </Link>
            ) : (
              <Typography.Text type="secondary">
                {t('pages.provision.stateIo.import.noConfirm')}
              </Typography.Text>
            )}
          </Typography.Paragraph>
        </div>
      ) : (
        <div>
          <Typography.Paragraph type="secondary">
            {t('pages.provision.stateIo.import.description', {
              max: formatBytes(PROVISION_LIMITS.stateFileMax),
            })}
          </Typography.Paragraph>
          <Upload.Dragger
            accept=".tfstate,.json,application/json"
            maxCount={1}
            showUploadList={false}
            disabled={working}
            beforeUpload={(file) => {
              void pick(file);
              return false;
            }}
          >
            <p className="ant-upload-drag-icon">
              <InboxOutlined />
            </p>
            <p className="ant-upload-text">
              {working && !inspection
                ? t('pages.provision.stateIo.import.inspecting')
                : picked
                  ? `${picked.name} · ${formatBytes(picked.size)}`
                  : t('pages.provision.stateIo.import.pick')}
            </p>
          </Upload.Dragger>
          {inspection && (
            <div style={{ marginTop: 16 }}>
              {foreign.length > 0 && (
                <Alert
                  className={styles.notice}
                  type="error"
                  showIcon
                  title={t('pages.provision.stateIo.import.foreign', {
                    count: foreign.length,
                  })}
                />
              )}
              {resources.length === 0 && (
                <Alert
                  className={styles.notice}
                  type="warning"
                  showIcon
                  title={t('pages.provision.stateIo.import.noResources')}
                />
              )}
              <Descriptions
                size="small"
                column={2}
                items={[
                  {
                    key: 'count',
                    label: t('pages.provision.state.resourceCount'),
                    children: resources.length,
                  },
                  {
                    key: 'serial',
                    label: t('pages.provision.stateIo.import.fileSerial'),
                    children: inspection.serial ?? '0',
                  },
                ]}
              />
              <Table<ProvisionStateResourceRef>
                size="small"
                rowKey="address"
                pagination={
                  resources.length > 20
                    ? { pageSize: 20, showSizeChanger: false }
                    : false
                }
                dataSource={resources}
                columns={[
                  {
                    title: t('pages.provision.resource.address'),
                    render: (_, row) => <Code>{row.address}</Code>,
                  },
                  {
                    title: t('pages.provision.resource.type'),
                    dataIndex: 'type',
                  },
                  {
                    title: t('pages.provision.resource.externalId'),
                    render: (_, row) => (
                      <>
                        <Code>{row.externalId}</Code>
                        {row.externalId && foreignSet.has(row.externalId) && (
                          <Typography.Text
                            type="danger"
                            style={{ marginInlineStart: 8 }}
                          >
                            {t('pages.provision.stateIo.import.foreign.tag')}
                          </Typography.Text>
                        )}
                      </>
                    ),
                  },
                ]}
              />
            </div>
          )}
        </div>
      )}
    </Modal>
  );
};
