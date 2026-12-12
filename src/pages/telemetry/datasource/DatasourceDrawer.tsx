/**
 * 数据源表单抽屉（新建 / 编辑）：按类型切换分节——查询型是连接、类型专属项、字段映射、数据范围方式、限额；
 * 外链型只有跳转地址模板。表单内可对尚未保存的配置「测试连接」。凭据只写不读——已保存过且认证方式与
 * 地址都未变时可留空沿用。
 */
import type { ProFormInstance } from '@ant-design/pro-components';
import {
  DrawerForm,
  ProFormDependency,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from '@ant-design/pro-components';
import { Alert, App, Button, Col } from 'antd';
import type React from 'react';
import { useRef, useState } from 'react';
import { FULL, HALF } from '@/constants/layout';
import {
  KIND_META,
  KIND_ORDER,
  SIGNAL_META,
  TELEMETRY_LIMITS,
} from '@/features/telemetry/meta';
import {
  createTelemetryDatasource,
  getTelemetryDatasource,
  testTelemetryDatasourceConfig,
  updateTelemetryDatasource,
} from '@/services/telemetry/datasource';
import type {
  TelemetryDatasource,
  TelemetryDatasourceTestResult,
  TelemetryKind,
} from '@/services/telemetry/typings';
import { useFormRules, useSubmitter, useT } from '@/utils/i18n';
import {
  buildSpec,
  CONNECTION_FIELDS,
  CREATE_VALUES,
  type DatasourceFormValues,
  specToValues,
} from './form';
import {
  ConnectionSection,
  KindSection,
  LimitsSection,
  LinkSection,
  MappingSection,
  ScopeSection,
} from './sections';

/** 新建 / 编辑数据源抽屉（row 为空即新建） */
export const DatasourceDrawer: React.FC<{
  row: TelemetryDatasource | null;
  onClose: () => void;
  onSaved: () => void;
}> = ({ row, onClose, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  const rules = useFormRules();
  const submitter = useSubmitter();
  const formRef = useRef<ProFormInstance<DatasourceFormValues> | undefined>(
    undefined,
  );
  // 编辑时以详情接口返回的为准（乐观锁版本号、是否已保存凭据）
  const [saved, setSaved] = useState<TelemetryDatasource | null>(row);
  const [kind, setKind] = useState<TelemetryKind>(
    row?.spec.kind ?? CREATE_VALUES.kind,
  );
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] =
    useState<TelemetryDatasourceTestResult | null>(null);

  const kindOptions = KIND_ORDER.map((value) => ({
    value,
    label: t('pages.telemetry.nameWithDetail', {
      name: t(KIND_META[value].textId),
      detail: t(SIGNAL_META[KIND_META[value].signal].textId),
    }),
  }));

  const runTest = async () => {
    const form = formRef.current;
    if (!form) return;
    const valid = await form.validateFields(CONNECTION_FIELDS).then(
      () => true,
      () => false,
    );
    // 校验不通过：错误已显示在表单项上
    if (!valid) return;
    setTesting(true);
    setTestResult(null);
    try {
      // 只取当前挂载的表单项：切换类型后隐藏的分节不带进去
      const spec = buildSpec(form.getFieldsValue());
      setTestResult(
        await testTelemetryDatasourceConfig({
          // 名称不参与测试，但接口校验要求非空：还没填时给一个占位
          spec: { ...spec, name: spec.name || 'untitled' },
          id: row?.id,
        }),
      );
    } catch {
      // 参数类错误已由请求层提示
    } finally {
      setTesting(false);
    }
  };

  return (
    <DrawerForm<DatasourceFormValues>
      title={
        row
          ? t('pages.telemetry.datasource.edit.title', { name: row.spec.name })
          : t('pages.telemetry.datasource.create.title')
      }
      width={720}
      grid
      rowProps={{ gutter: 16 }}
      open
      formRef={formRef}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      drawerProps={{ destroyOnHidden: true }}
      request={async () => {
        if (!row) return CREATE_VALUES;
        const { datasource } = await getTelemetryDatasource(row.id);
        setSaved(datasource);
        setKind(datasource.spec.kind);
        return specToValues(datasource.spec);
      }}
      onValuesChange={(changed: Partial<DatasourceFormValues>) => {
        if (changed.kind) {
          setKind(changed.kind);
          setTestResult(null);
        }
      }}
      submitter={{
        ...(row ? submitter.save : submitter.create),
        render: (_, dom) => [
          // 按表单内容测试随「新建 / 编辑数据源」权限开放，能打开抽屉就能用；外链型不需要测试
          kind !== 'link' && (
            <Button key="test" loading={testing} onClick={() => void runTest()}>
              {t('pages.telemetry.datasource.test')}
            </Button>
          ),
          ...dom,
        ],
      }}
      onFinish={async (values) => {
        const spec = buildSpec(values);
        if (row) {
          await updateTelemetryDatasource(row.id, {
            spec,
            version: saved?.version ?? row.version ?? 1,
          });
          message.success(t('common.msg.saved'));
        } else {
          await createTelemetryDatasource(spec);
          message.success(t('common.msg.created'));
        }
        onSaved();
        return true;
      }}
    >
      <ProFormText
        name="name"
        label={t('pages.telemetry.datasource.column.name')}
        colProps={HALF}
        rules={[
          rules.required(t('pages.telemetry.datasource.column.name')),
          rules.max(TELEMETRY_LIMITS.nameMax),
        ]}
      />
      <ProFormSelect
        name="kind"
        label={t('pages.telemetry.datasource.column.kind')}
        colProps={HALF}
        options={kindOptions}
        allowClear={false}
        // 类型新建后不可修改
        disabled={!!row}
        rules={[rules.select(t('pages.telemetry.datasource.column.kind'))]}
      />
      <ProFormText
        name="env"
        label={t('pages.telemetry.datasource.column.env')}
        tooltip={t('pages.telemetry.datasource.form.env.tooltip')}
        placeholder="prod"
        colProps={HALF}
        rules={[rules.max(TELEMETRY_LIMITS.envMax)]}
      />
      <ProFormSwitch
        name="enabled"
        label={t('common.column.enabled')}
        tooltip={t('pages.telemetry.datasource.form.enabled.tooltip')}
        colProps={HALF}
      />
      <ProFormTextArea
        name="description"
        label={t('pages.telemetry.common.description')}
        colProps={FULL}
        fieldProps={{
          rows: 2,
          maxLength: TELEMETRY_LIMITS.descMax,
          showCount: true,
        }}
      />
      <ProFormDependency name={['kind']}>
        {({ kind: current }: { kind?: TelemetryKind }) => {
          const value = current ?? kind;
          if (value === 'link') return <LinkSection />;
          return (
            <>
              <ConnectionSection kind={value} saved={saved} />
              <KindSection kind={value} />
              <MappingSection kind={value} />
              <ScopeSection />
              <LimitsSection kind={value} />
            </>
          );
        }}
      </ProFormDependency>
      {testResult && (
        <Col span={24}>
          <Alert
            type={testResult.ok ? 'success' : 'error'}
            showIcon
            title={t(
              testResult.ok
                ? 'pages.telemetry.datasource.test.ok'
                : 'pages.telemetry.datasource.test.failed',
              { ms: testResult.latencyMs ?? 0 },
            )}
            description={testResult.ok ? undefined : testResult.error}
          />
        </Col>
      )}
    </DrawerForm>
  );
};

export default DatasourceDrawer;
