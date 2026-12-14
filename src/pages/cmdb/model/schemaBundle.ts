/**
 * 模型定义包的下载：ExportSchema 的 bundle → cmdb-schema-<日期>[-<模型>].json。
 */
import { saveBlob } from '@/utils/download';

export const downloadSchemaBundle = (bundle: unknown, suffix?: string) => {
  const date = new Date().toISOString().slice(0, 10);
  const name = suffix
    ? `cmdb-schema-${date}-${suffix}.json`
    : `cmdb-schema-${date}.json`;
  saveBlob(
    new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' }),
    name,
  );
};
