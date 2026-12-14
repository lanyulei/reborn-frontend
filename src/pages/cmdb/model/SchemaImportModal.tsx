/**
 * 模型定义导入：选择导出得到的 JSON 包 → 试运行给出逐项变更计划（新建 / 更新 / 不变 / 冲突 / 跳过）→ 确认导入。
 * 导入只新增与更新、从不删除；冲突与跳过的项只展示、不阻止导入。执行阶段遇错即停，已生效的项保留并标出。
 */
import { UploadOutlined } from '@ant-design/icons';
import type { ProColumns } from '@ant-design/pro-components';
import { ProTable } from '@ant-design/pro-components';
import { Alert, Button, Modal, Space, Tag, Typography, Upload } from 'antd';
import type React from 'react';
import { useState } from 'react';
import { importSchema } from '@/services/cmdb/model';
import type {
  CmdbSchemaBundle,
  CmdbSchemaChange,
  CmdbSchemaChangeKind,
  CmdbSchemaImportResult,
} from '@/services/cmdb/typings';
import { useT } from '@/utils/i18n';

const KIND_COLOR: Record<CmdbSchemaChangeKind, string> = {
  create: 'green',
  update: 'blue',
  unchanged: 'default',
  conflict: 'orange',
  skipped: 'default',
};

/** 粗略的形状检查：顶层必须是对象且带 version；其余交给后端整包校验 */
const parseBundle = (text: string): CmdbSchemaBundle => {
  const data: unknown = JSON.parse(text);
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw new Error('not an object');
  }
  const obj = data as Record<string, unknown>;
  if (typeof obj.version !== 'number') {
    throw new Error('missing version');
  }
  return obj as unknown as CmdbSchemaBundle;
};

const summary = (r: CmdbSchemaImportResult) => ({
  created: r.created ?? 0,
  updated: r.updated ?? 0,
  unchanged: r.unchanged ?? 0,
  conflicts: r.conflicts ?? 0,
  skipped: r.skipped ?? 0,
});

export const SchemaImportModal: React.FC<{
  open: boolean;
  onClose: () => void;
  /** 导入执行过（无论是否全部成功）后回调，用于刷新目录 */
  onApplied: () => void;
}> = ({ open, onClose, onApplied }) => {
  const t = useT();
  const [fileName, setFileName] = useState<string>();
  const [bundle, setBundle] = useState<CmdbSchemaBundle | null>(null);
  const [parseError, setParseError] = useState<string>();
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<CmdbSchemaImportResult | null>(null);
  const [done, setDone] = useState(false);

  const reset = () => {
    setFileName(undefined);
    setBundle(null);
    setParseError(undefined);
    setPreview(null);
    setDone(false);
  };

  const loadFile = (file: File) => {
    reset();
    setFileName(file.name);
    const reader = new FileReader();
    reader.onerror = () =>
      setParseError(t('pages.cmdb.model.schema.readError'));
    reader.onload = async () => {
      let parsed: CmdbSchemaBundle;
      try {
        parsed = parseBundle(String(reader.result ?? ''));
      } catch (e) {
        setParseError(
          t('pages.cmdb.model.schema.parseError', {
            reason: e instanceof Error ? e.message : String(e),
          }),
        );
        return;
      }
      setBundle(parsed);
      setLoading(true);
      try {
        // 试运行：只校验并返回变更计划；包不合法时由请求层弹出后端的具体原因
        setPreview(await importSchema(parsed, true));
      } finally {
        setLoading(false);
      }
    };
    reader.readAsText(file);
  };

  const commit = async () => {
    if (!bundle) return;
    setLoading(true);
    try {
      const result = await importSchema(bundle, false);
      setPreview(result);
      setDone(true);
      onApplied();
    } finally {
      setLoading(false);
    }
  };

  const columns: ProColumns<CmdbSchemaChange>[] = [
    {
      title: t('pages.cmdb.model.schema.column.target'),
      dataIndex: 'targetType',
      width: 110,
      render: (_, r) => t(`enum.cmdb.schemaTarget.${r.targetType}`),
    },
    {
      title: t('pages.cmdb.model.schema.column.model'),
      dataIndex: 'modelCode',
      width: 140,
    },
    {
      title: t('pages.cmdb.model.schema.column.code'),
      dataIndex: 'code',
      width: 160,
    },
    {
      title: t('pages.cmdb.model.schema.column.kind'),
      dataIndex: 'kind',
      width: 100,
      render: (_, r) => (
        <Tag color={KIND_COLOR[r.kind]}>
          {t(`enum.cmdb.schemaChange.${r.kind}`)}
        </Tag>
      ),
    },
    ...(done
      ? [
          {
            title: t('pages.cmdb.model.schema.column.applied'),
            dataIndex: 'applied',
            width: 90,
            render: (_: unknown, r: CmdbSchemaChange) =>
              r.applied ? (
                <Tag color="green">{t('pages.cmdb.model.schema.applied')}</Tag>
              ) : r.kind === 'create' || r.kind === 'update' ? (
                <Tag>{t('pages.cmdb.model.schema.notApplied')}</Tag>
              ) : null,
          } satisfies ProColumns<CmdbSchemaChange>,
        ]
      : []),
    {
      title: t('pages.cmdb.model.schema.column.changed'),
      dataIndex: 'changed',
      ellipsis: true,
      render: (_, r) => (r.changed ?? []).join(', '),
    },
    {
      title: t('pages.cmdb.model.schema.column.reason'),
      dataIndex: 'reason',
      ellipsis: true,
    },
  ];

  const writes = preview ? (preview.created ?? 0) + (preview.updated ?? 0) : 0;

  return (
    <Modal
      title={t('pages.cmdb.model.schema.import.title')}
      open={open}
      width={960}
      destroyOnHidden
      afterClose={reset}
      onCancel={onClose}
      footer={
        <Space>
          <Button onClick={onClose}>
            {done ? t('common.action.confirm') : t('common.action.cancel')}
          </Button>
          <Button
            type="primary"
            loading={loading}
            disabled={!preview || done || writes === 0}
            onClick={commit}
          >
            {t('pages.cmdb.model.schema.import.confirm')}
          </Button>
        </Space>
      }
    >
      <Space vertical size="middle" style={{ width: '100%' }}>
        <Alert
          type="info"
          showIcon
          title={t('pages.cmdb.model.schema.import.hint')}
        />
        <Upload
          accept=".json,application/json"
          maxCount={1}
          showUploadList={false}
          beforeUpload={(file) => {
            loadFile(file);
            return false;
          }}
        >
          <Button icon={<UploadOutlined />} disabled={loading || done}>
            {t('pages.cmdb.model.schema.import.upload')}
          </Button>
          {fileName && <span style={{ marginInlineStart: 8 }}>{fileName}</span>}
        </Upload>
        {parseError && (
          <Typography.Text type="danger">{parseError}</Typography.Text>
        )}
        {preview && (
          <>
            <Alert
              type={
                done
                  ? preview.error
                    ? 'error'
                    : 'success'
                  : writes === 0
                    ? 'success'
                    : (preview.conflicts ?? 0) > 0
                      ? 'warning'
                      : 'info'
              }
              showIcon
              title={t(
                done
                  ? preview.error
                    ? 'pages.cmdb.model.schema.import.failed'
                    : 'pages.cmdb.model.schema.import.done'
                  : writes === 0
                    ? 'pages.cmdb.model.schema.import.nothing'
                    : 'pages.cmdb.model.schema.import.preview',
                summary(preview),
              )}
              description={done && preview.error ? preview.error : undefined}
            />
            <ProTable<CmdbSchemaChange>
              columnEmptyText={t('common.empty')}
              rowKey={(r) => `${r.targetType}:${r.modelCode ?? ''}:${r.code}`}
              size="small"
              search={false}
              options={false}
              loading={loading}
              columns={columns}
              dataSource={preview.changes ?? []}
              pagination={{ pageSize: 10, size: 'small' }}
              scroll={{ x: 'max-content', y: 320 }}
            />
          </>
        )}
      </Space>
    </Modal>
  );
};
