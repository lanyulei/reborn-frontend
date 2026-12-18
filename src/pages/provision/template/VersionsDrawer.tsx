/**
 * 模板的版本：列表、查看某个版本的文件与变量、发布新版本。版本不可修改也不可删除（估价规则除外：价格会变，可以单独改）。
 * 每个版本发布后由执行器校验一次（init + validate），结果与诊断挂在版本上，可以重新校验；校验进行中时每 5 秒刷新。
 * 平台打开了「只接受校验通过的模板」时，没通过校验的版本不能用于新建栈或更换版本。
 */
import { PlusOutlined } from '@ant-design/icons';
import { useQuery } from '@umijs/max';
import {
  App,
  Button,
  Collapse,
  Drawer,
  Empty,
  Flex,
  Spin,
  Table,
  Tag,
} from 'antd';
import type React from 'react';
import { useState } from 'react';
import { HintIcon } from '@/components/HintIcon';
import { SectionTitle } from '@/components/SectionTitle';
import {
  getErrorReason,
  getProvisionErrorMessage,
} from '@/services/provision/request';
import {
  getProvisionTemplateVersion,
  listProvisionTemplateVersions,
  validateProvisionTemplateVersion,
} from '@/services/provision/template';
import type {
  ProvisionDiagnostic,
  ProvisionPriceItem,
  ProvisionTemplate,
  ProvisionTemplateVersion,
  ProvisionVariable,
} from '@/services/provision/typings';
import { usePermissions } from '@/services/system/permissions';
import { formatTime } from '@/utils/format';
import { useEnumText, useT } from '@/utils/i18n';
import { fetchAllPages } from '@/utils/paging';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { usePageVisible } from '@/utils/usePageVisible';
import { useUserText } from '../components/hooks';
import { VARIABLE_TYPE_META } from '../components/meta';
import { useProvisionStyles } from '../components/styles';
import { TemplateWarningList } from '../components/TemplateWarnings';
import { Code, EnumBadge } from '../components/tags';
import {
  OPTIONS_QUERY_META,
  VALIDATE_STATUS_META,
  validateStatusOf,
} from '../components/templateMeta';
import { literalText, ruleTexts } from '../components/variables';
import { PricingForm } from './PricingForm';
import { VersionForm } from './VersionForm';

/** 按取值定价的规则在详情里最多列出这么多项，其余只说总数 */
const PRICES_SHOWN = 8;

/** 执行器校验读到的诊断：错误在前 */
const DiagnosticList: React.FC<{ diagnostics: ProvisionDiagnostic[] }> = ({
  diagnostics,
}) => {
  const t = useT();
  const { styles } = useProvisionStyles();
  const sorted = [...diagnostics].sort(
    (a, b) => Number(a.severity !== 'error') - Number(b.severity !== 'error'),
  );
  return (
    <div>
      {sorted.map((item, i) => (
        <div
          // biome-ignore lint/suspicious/noArrayIndexKey: 诊断没有标识，列表只读、不重排
          key={i}
          className={styles.entry}
        >
          <div>
            <Tag color={item.severity === 'error' ? 'error' : 'warning'}>
              {t(
                item.severity === 'error'
                  ? 'pages.provision.template.validate.severity.error'
                  : 'pages.provision.template.validate.severity.warning',
              )}
            </Tag>
            {item.summary}
            {item.file && (
              <span className={styles.hint}>
                {' '}
                · {item.file}
                {item.line ? `:${item.line}` : ''}
                {item.line && item.column ? `:${item.column}` : ''}
              </span>
            )}
          </div>
          {item.detail && (
            <div className={styles.hint} style={{ whiteSpace: 'pre-wrap' }}>
              {item.detail}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

const VersionDetail: React.FC<{
  id: string;
  /** 列表里这一行的校验状态与时间：变了就重新取详情（诊断在详情里） */
  stamp: string;
  canPrice: boolean;
}> = ({ id, stamp, canPrice }) => {
  const t = useT();
  const { styles } = useProvisionStyles();
  const typeText = useEnumText(VARIABLE_TYPE_META);
  const queryText = useEnumText(OPTIONS_QUERY_META);
  const [pricing, setPricing] = useState(false);
  const { data, isLoading, refetch } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'template-version', id, stamp],
    queryFn: () => getProvisionTemplateVersion(id).catch(() => undefined),
    placeholderData: (previous) => previous,
  });
  if (isLoading) return <Spin />;
  if (!data?.version) return <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} />;
  const { version, warnings } = data;
  const files = Object.entries(version.files ?? {}).sort(([a], [b]) =>
    a.localeCompare(b),
  );
  const variables = version.variables ?? [];
  const labelOf = (name: string) => {
    const found = variables.find((v) => v.name === name);
    return found?.label || name;
  };
  const diagnostics = version.diagnostics ?? [];
  const priceItems = version.pricing?.items ?? [];
  const status = validateStatusOf(version);

  /** 一个变量的分组以外的表单规则：取值规则、显隐联动、候选项来源，各占一行 */
  const formRules = (row: ProvisionVariable): string[] => [
    ...ruleTexts(row, t),
    ...(row.showIf?.variable
      ? [
          t('pages.provision.variable.showIf.text', {
            name: labelOf(row.showIf.variable),
            values: (row.showIf.values ?? []).map(literalText).join(' / '),
          }),
        ]
      : []),
    ...(row.optionsSource?.query
      ? [
          row.optionsSource.param
            ? t('pages.provision.variable.source.textWithParam', {
                query: queryText(row.optionsSource.query),
                name: labelOf(row.optionsSource.param),
              })
            : t('pages.provision.variable.source.text', {
                query: queryText(row.optionsSource.query),
              }),
        ]
      : []),
  ];

  return (
    <div>
      <SectionTitle style={{ marginTop: 0 }}>
        {t('pages.provision.template.validate.title')}
      </SectionTitle>
      <Flex gap={12} align="center" wrap>
        <EnumBadge meta={VALIDATE_STATUS_META} value={status} />
        {version.validateTime && (
          <span className={styles.hint}>
            {formatTime(version.validateTime)}
          </span>
        )}
        {(status === 'passed' || status === 'failed') && (
          <span className={styles.hint}>
            {t('pages.provision.template.validate.counts', {
              errors: version.validationErrors ?? 0,
              warnings: version.validationWarnings ?? 0,
            })}
          </span>
        )}
      </Flex>
      {diagnostics.length > 0 && <DiagnosticList diagnostics={diagnostics} />}
      <SectionTitle>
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
        dataSource={variables}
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
            title: t('pages.provision.variable.group'),
            dataIndex: 'group',
            render: (_, row) => row.group || t('common.empty'),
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
          {
            title: t('pages.provision.variable.formRules'),
            render: (_, row) => {
              const texts = formRules(row);
              return texts.length > 0
                ? texts.map((text) => <div key={text}>{text}</div>)
                : t('common.empty');
            },
          },
        ]}
      />
      <SectionTitle>
        <Flex gap={8} align="center">
          {t('pages.provision.pricing.title')}
          <HintIcon>{t('pages.provision.pricing.hint')}</HintIcon>
          {canPrice && (
            <a onClick={() => setPricing(true)}>
              {t('pages.provision.pricing.edit')}
            </a>
          )}
        </Flex>
      </SectionTitle>
      {priceItems.length === 0 ? (
        <div className={styles.hint}>{t('pages.provision.pricing.none')}</div>
      ) : (
        <Table<ProvisionPriceItem>
          size="small"
          rowKey={(row) => `${row.resource}:${row.attribute ?? ''}`}
          pagination={false}
          dataSource={priceItems}
          columns={[
            {
              title: t('pages.provision.pricing.resource'),
              render: (_, row) => <Code>{row.resource}</Code>,
            },
            {
              title: t('pages.provision.pricing.label'),
              render: (_, row) => row.label || t('common.empty'),
            },
            {
              title: t('pages.provision.pricing.attribute'),
              render: (_, row) =>
                row.attribute ? (
                  <Code>{row.attribute}</Code>
                ) : (
                  t('common.empty')
                ),
            },
            {
              title: t('pages.provision.pricing.monthlyIn', {
                currency: version.pricing?.currency ?? '',
              }),
              render: (_, row) => {
                if (!row.attribute) return row.monthly || t('common.empty');
                const entries = Object.entries(row.prices ?? {});
                return (
                  <>
                    {entries.slice(0, PRICES_SHOWN).map(([value, amount]) => (
                      <div key={value}>
                        <Code>{value}</Code> {amount}
                      </div>
                    ))}
                    {entries.length > PRICES_SHOWN && (
                      <div className={styles.hint}>
                        {t('pages.provision.pricing.more', {
                          n: entries.length,
                        })}
                      </div>
                    )}
                  </>
                );
              },
            },
          ]}
        />
      )}
      <SectionTitle>{t('pages.provision.template.version.files')}</SectionTitle>
      <Collapse
        size="small"
        items={files.map(([path, content]) => ({
          key: path,
          label: <Code>{path}</Code>,
          children: <pre className={styles.codeBlock}>{content}</pre>,
        }))}
      />
      {pricing && (
        <PricingForm
          version={version}
          onClose={() => setPricing(false)}
          onSaved={() => void refetch()}
        />
      )}
    </div>
  );
};

export const VersionsDrawer: React.FC<{
  template: ProvisionTemplate;
  onClose: () => void;
}> = ({ template, onClose }) => {
  const t = useT();
  const { message } = App.useApp();
  const has = usePermissions();
  const userText = useUserText();
  const { styles } = useProvisionStyles();
  const visible = usePageVisible();
  const [creating, setCreating] = useState(false);
  const [validating, setValidating] = useState<string>();
  const { data, isLoading, refetch } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['provision', 'template-versions', template.id],
    queryFn: () =>
      fetchAllPages((page, pageSize) =>
        listProvisionTemplateVersions(template.id, { page, pageSize }),
      ).catch(() => [] as ProvisionTemplateVersion[]),
    // 有版本在校验中：每 5 秒看一次结果
    refetchInterval: (query) =>
      visible &&
      (query.state.data ?? []).some((v) => validateStatusOf(v) === 'pending')
        ? 5000
        : false,
  });
  const versions = data ?? [];

  const revalidate = async (row: ProvisionTemplateVersion) => {
    setValidating(row.id);
    try {
      await validateProvisionTemplateVersion(row.id, { silent: true });
      message.success(t('pages.provision.template.validate.started'));
      await refetch();
    } catch (error) {
      // 这一版已有校验在进行时后端用的是「在途运行」的错误码，通用文案说的是栈：这里换成贴切的说法
      message.error(
        getErrorReason(error) === 'PROVISION_STACK_BUSY'
          ? t('pages.provision.template.validate.busy')
          : getProvisionErrorMessage(error),
      );
      await refetch();
    } finally {
      setValidating(undefined);
    }
  };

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
          expandedRowRender: (row) => (
            <VersionDetail
              id={row.id}
              stamp={`${validateStatusOf(row)}:${row.validateTime ?? ''}`}
              canPrice={has('provision.template.pricing')}
            />
          ),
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
            title: (
              <Flex gap={6} align="center">
                {t('pages.provision.template.validate.title')}
                <HintIcon>
                  {t('pages.provision.template.validate.hint')}
                </HintIcon>
              </Flex>
            ),
            width: 170,
            render: (_, row) => (
              <>
                <EnumBadge
                  meta={VALIDATE_STATUS_META}
                  value={validateStatusOf(row)}
                />
                {validateStatusOf(row) === 'failed' &&
                  (row.validationErrors ?? 0) > 0 && (
                    <div className={styles.hint}>
                      {t('pages.provision.template.validate.errors', {
                        n: row.validationErrors ?? 0,
                      })}
                    </div>
                  )}
              </>
            ),
          },
          {
            title: t('pages.provision.template.version.variableCount'),
            width: 80,
            render: (_, row) => row.variables?.length ?? 0,
          },
          {
            title: t('pages.provision.common.creator'),
            width: 120,
            render: (_, row) => userText(row.createUser) || t('common.empty'),
          },
          {
            title: t('common.column.createTime'),
            width: 170,
            render: (_, row) => formatTime(row.createTime),
          },
          ...(has('provision.template.validate')
            ? [
                {
                  title: t('common.column.action'),
                  width: 100,
                  render: (_: unknown, row: ProvisionTemplateVersion) => (
                    <Button
                      type="link"
                      size="small"
                      style={{ padding: 0 }}
                      loading={validating === row.id}
                      disabled={validateStatusOf(row) === 'pending'}
                      onClick={() => void revalidate(row)}
                    >
                      {t('pages.provision.template.validate.action')}
                    </Button>
                  ),
                },
              ]
            : []),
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
