/** 生成的接入清单：每个文件一个页签，只读查看，可复制、可下载。 */
import { DownloadOutlined } from '@ant-design/icons';
import { Button, Space, Tabs, Tag, Typography } from 'antd';
import type React from 'react';
import { YamlEditor } from '@/components/YamlEditor';
import type { CollectFile } from '@/services/telemetry/typings';
import { saveBlob } from '@/utils/download';
import { useT } from '@/utils/i18n';
import { useTelemetryStyles } from '../style';

const FileView: React.FC<{ file: CollectFile }> = ({ file }) => {
  const t = useT();
  const { styles } = useTelemetryStyles();
  const content = file.content ?? '';
  return (
    <>
      <div className={styles.toolbar}>
        {file.kind && (
          <Tag>{t(`pages.telemetry.collect.fileKind.${file.kind}`)}</Tag>
        )}
        <span className={styles.hint}>
          {file.kind
            ? t(`pages.telemetry.collect.fileKind.${file.kind}.hint`)
            : null}
        </span>
      </div>
      {file.kind === 'command' ? (
        <pre className={styles.preview}>{content}</pre>
      ) : (
        <YamlEditor value={content} readOnly height={420} />
      )}
      <Space style={{ marginTop: 12 }}>
        <Typography.Text
          copyable={{
            text: content,
            tooltips: [t('common.action.copy'), t('common.action.copied')],
          }}
        >
          {t('common.action.copy')}
        </Typography.Text>
        <Button
          size="small"
          icon={<DownloadOutlined />}
          onClick={() =>
            saveBlob(new Blob([content], { type: 'text/plain' }), file.name)
          }
        >
          {t('pages.telemetry.collect.download')}
        </Button>
      </Space>
    </>
  );
};

export const ManifestFiles: React.FC<{ files: CollectFile[] }> = ({
  files,
}) => (
  <Tabs
    size="small"
    items={files.map((file) => ({
      key: file.name,
      label: file.name,
      children: <FileView file={file} />,
    }))}
  />
);
