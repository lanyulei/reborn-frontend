/** 模板的版本：列表、查看某个版本的文件与变量、发布新版本。版本不可修改也不可删除。 */
import { PlusOutlined } from '@ant-design/icons';
import { useQuery } from '@umijs/max';
import { Button, Collapse, Drawer, Empty, Spin, Table, Tag } from 'antd';
import type React from 'react';
import { useState } from 'react';
import { SectionTitle } from '@/components/SectionTitle';
import {
  getProvisionTemplateVersion,
  listProvisionTemplateVersions,
} from '@/services/provision/template';
import type {
  ProvisionTemplate,
  ProvisionTemplateVersion,
  ProvisionVariable,
} from '@/services/provision/typings';
import { usePermissions } from '@/services/system/permissions';
import { formatTime } from '@/utils/format';
import { useEnumText, useT } from '@/utils/i18n';
import { fetchAllPages } from '@/utils/paging';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { useUserText } from '../components/hooks';
import { VARIABLE_TYPE_META } from '../components/meta';
import { useProvisionStyles } from '../components/styles';
import { TemplateWarningList } from '../components/TemplateWarnings';
import { Code } from '../components/tags';
import { literalText } from '../components/variables';
import { VersionForm } from './VersionForm';

const VersionDetail: React.FC<{ id: string }> = ({ id }) => {
  const t = useT();
  const { styles } = useProvisionStyles();
  const typeText = useEnumText(VARIABLE_TYPE_META);
  const { data, isLoading } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'template-version', id],
    queryFn: () => getProvisionTemplateVersion(id).catch(() => undefined),
  });
  if (isLoading) return <Spin />;
  if (!data?.version) return <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />;
  const { version, warnings } = data;
  const files = Object.entries(version.files ?? {}).sort(([a], [b]) =>
    a.localeCompare(b),
  );
  return (
    <div>
      <SectionTitle style={{ marginTop: 0 }}>
        {t('pages.provision.template.version.providers')}
      </SectionTitle>
      {(version.providers ?? []).map((provider) => (
        <Tag key={provider}>{provider}</Tag>
      ))}
      {(version.protectedTypes?.length ?? 0) > 0 && (
        <>
          <SectionTitle>
            {t('pages.provision.template.version.protectedTypes')}
          </SectionTitle>
          {version.protectedTypes?.map((type) => (
            <Tag key={type}>{type}</Tag>
          ))}
        </>
      )}
      <SectionTitle>
        {t('pages.provision.template.version.runTimeout')}
      </SectionTitle>
      <div>
        {version.runTimeoutS
          ? t('pages.provision.template.version.runTimeout.value', {
              n: Math.round(version.runTimeoutS / 60),
            })
          : t('pages.provision.template.version.runTimeout.default')}
      </div>
      {(warnings?.length ?? 0) > 0 && (
        <>
          <SectionTitle>
            {t('pages.provision.template.warning.title', {
              n: warnings?.length ?? 0,
            })}
          </SectionTitle>
          <TemplateWarningList warnings={warnings ?? []} />
        </>
      )}
      <SectionTitle>
        {t('pages.provision.template.version.variables')}
      </SectionTitle>
      <Table<ProvisionVariable>
        size="small"
        rowKey="name"
        pagination={false}
        dataSource={version.variables ?? []}
        locale={{ emptyText: t('pages.provision.variable.none') }}
        columns={[
          {
            title: t('pages.provision.variable.name'),
            dataIndex: 'name',
            render: (_, row) => <Code>{row.name}</Code>,
          },
          { title: t('pages.provision.variable.label'), dataIndex: 'label' },
          {
            title: t('pages.provision.variable.type'),
            dataIndex: 'type',
            render: (_, row) => typeText(row.type),
          },
          {
            title: t('pages.provision.variable.default'),
            dataIndex: 'defaultValue',
            render: (_, row) =>
              literalText(row.defaultValue) || t('common.empty'),
          },
          {
            title: t('pages.provision.variable.flags'),
            render: (_, row) => (
              <>
                {row.required && (
                  <Tag>{t('pages.provision.variable.flag.required')}</Tag>
                )}
                {row.sensitive && (
                  <Tag color="warning">
                    {t('pages.provision.variable.flag.sensitive')}
                  </Tag>
                )}
                {row.immutable && (
                  <Tag>{t('pages.provision.variable.flag.immutable')}</Tag>
                )}
              </>
            ),
          },
        ]}
      />
      <SectionTitle>{t('pages.provision.template.version.files')}</SectionTitle>
      <Collapse
        size="small"
        items={files.map(([path, content]) => ({
          key: path,
          label: <Code>{path}</Code>,
          children: <pre className={styles.codeBlock}>{content}</pre>,
        }))}
      />
    </div>
  );
};

export const VersionsDrawer: React.FC<{
  template: ProvisionTemplate;
  onClose: () => void;
}> = ({ template, onClose }) => {
  const t = useT();
  const has = usePermissions();
  const userText = useUserText();
  const [creating, setCreating] = useState(false);
  const { data, isLoading, refetch } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'template-versions', template.id],
    queryFn: () =>
      fetchAllPages((page, pageSize) =>
        listProvisionTemplateVersions(template.id, { page, pageSize }),
      ).catch(() => [] as ProvisionTemplateVersion[]),
  });
  const versions = data ?? [];

  return (
    <Drawer
      open
      size={960}
      title={t('pages.provision.template.version.title', {
        name: template.spec.name,
      })}
      onClose={onClose}
      destroyOnHidden
      extra={
        has('provision.template.version') && (
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setCreating(true)}
          >
            {t('pages.provision.template.version.create')}
          </Button>
        )
      }
    >
      <Table<ProvisionTemplateVersion>
        size="small"
        rowKey="id"
        loading={isLoading}
        dataSource={versions}
        pagination={false}
        locale={{ emptyText: t('pages.provision.template.version.none') }}
        expandable={{
          expandedRowRender: (row) => <VersionDetail id={row.id} />,
        }}
        columns={[
          {
            title: t('pages.provision.template.version.label'),
            dataIndex: 'label',
            render: (_, row) => <Tag color="blue">{row.label}</Tag>,
          },
          {
            title: t('pages.provision.template.version.note'),
            dataIndex: 'note',
            render: (_, row) => row.note || t('common.empty'),
          },
          {
            title: t('pages.provision.template.version.variableCount'),
            width: 100,
            render: (_, row) => row.variables?.length ?? 0,
          },
          {
            title: t('pages.provision.common.creator'),
            width: 140,
            render: (_, row) => userText(row.createUser) || t('common.empty'),
          },
          {
            title: t('common.column.createTime'),
            width: 170,
            render: (_, row) => formatTime(row.createTime),
          },
        ]}
      />
      {creating && (
        <VersionForm
          template={template}
          baseId={versions[0]?.id}
          onClose={() => setCreating(false)}
          onSaved={() => void refetch()}
        />
      )}
    </Drawer>
  );
};
