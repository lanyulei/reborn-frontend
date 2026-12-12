/**
 * 链路详情（地址带 traceId 时显示，整页而不是抽屉：几千个 span 的瀑布图需要完整的宽度与高度）。
 * 先定数据源：地址里指定的 / 唯一可用的 / 按跳转上下文解析出来的；命中外链型数据源时给出打开外部地址的
 * 按钮，仍定不下来就让用户选，不报错。
 */
import { ExportOutlined, LeftOutlined } from '@ant-design/icons';
import { Button, Card, Result, Select, Spin } from 'antd';
import type React from 'react';
import type { TelemetryDatasourceOptionsState } from '@/features/telemetry/hooks';
import { safeExternalUrl } from '@/features/telemetry/util';
import { useT } from '@/utils/i18n';
import type { TraceDatasourceState } from '../hooks';
import { useDetailStyles } from './style';
import { TraceContent } from './TraceContent';

export const TraceDetail: React.FC<{
  traceId: string;
  datasource: TraceDatasourceState;
  datasources: TelemetryDatasourceOptionsState;
  onBack: () => void;
  onPickDatasource: (id: string) => void;
}> = ({ traceId, datasource, datasources, onBack, onPickDatasource }) => {
  const t = useT();
  const { styles } = useDetailStyles();

  const picker = datasources.items.length > 0 && (
    <Select
      key="picker"
      style={{ width: 280, textAlign: 'start' }}
      showSearch={{ optionFilterProp: 'label' }}
      placeholder={t('pages.telemetry.trace.query.datasource.placeholder')}
      options={datasources.options.map((option) => ({
        value: option.value,
        label: `${option.label} · ${option.kindText}`,
      }))}
      onChange={(id: string) => onPickDatasource(id)}
    />
  );

  let body: React.ReactNode;
  if (datasource.status === 'ready') {
    body = (
      <TraceContent
        // 换链路 / 换数据源时整体重建：折叠、选中、搜索这些视图状态不带到另一条链路
        key={`${datasource.datasource.id}/${traceId}`}
        datasourceId={datasource.datasource.id}
        traceId={traceId}
      />
    );
  } else if (datasource.status === 'loading') {
    body = (
      <Card variant="outlined">
        <Spin style={{ display: 'block', padding: 48 }} />
      </Card>
    );
  } else if (datasource.status === 'none') {
    body = (
      <Card variant="outlined">
        <Result
          status="info"
          title={t('pages.telemetry.trace.state.noDatasource.title')}
          subTitle={t('pages.telemetry.trace.state.noDatasource.desc')}
        />
      </Card>
    );
  } else if (datasource.status === 'external') {
    const url = safeExternalUrl(datasource.url);
    body = (
      <Card variant="outlined">
        <Result
          status="info"
          title={t('pages.telemetry.trace.state.external.title')}
          subTitle={t(
            url
              ? 'pages.telemetry.trace.state.external.desc'
              : 'pages.telemetry.trace.state.external.unsafe',
          )}
          extra={[
            url && (
              <Button
                key="open"
                type="primary"
                icon={<ExportOutlined />}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t('pages.telemetry.trace.state.external.open')}
              </Button>
            ),
            picker,
          ]}
        />
      </Card>
    );
  } else {
    body = (
      <Card variant="outlined">
        <Result
          status="info"
          title={t(
            datasource.invalid
              ? 'pages.telemetry.trace.state.invalidDatasource.title'
              : 'pages.telemetry.trace.state.choose.title',
          )}
          subTitle={t('pages.telemetry.trace.state.choose.desc')}
          extra={picker}
        />
      </Card>
    );
  }

  return (
    <>
      <Button
        type="link"
        icon={<LeftOutlined />}
        className={styles.back}
        onClick={onBack}
      >
        {t('pages.telemetry.trace.detail.back')}
      </Button>
      {datasource.status !== 'ready' && (
        <div className={styles.hint} style={{ marginBottom: 8 }}>
          {t('pages.telemetry.trace.detail.traceId', { id: traceId })}
        </div>
      )}
      {body}
    </>
  );
};
