/**
 * 资源成本（只读）：一段日期内各资源的成本，金额高的在前。日期范围至多 92 天，缺省本月。
 * 归属部门为空 = 未分摊；关联到 CMDB 资源的可以跳到资源详情。没有「查看全部成本」的人只看到部门范围内的资源，
 * 没有账号筛选与未分摊筛选。「导出」按当前筛选条件把金额最高的至多 10000 个资源下载成 CSV（数据范围与列表一致）。
 * 从成本概览 / 费用异常下钻过来时，地址里带着日期与筛选条件（start / end / serviceCodes / deptIds / unallocated 等），
 * 作为筛选表单的初始值。
 */
import { DownloadOutlined } from '@ant-design/icons';
import type { ProColumns, ProFormInstance } from '@ant-design/pro-components';
import { PageContainer, ProTable } from '@ant-design/pro-components';
import { Link, useAccess, useSearchParams } from '@umijs/max';
import { Alert, App, Button, Tag, Typography } from 'antd';
import dayjs from 'dayjs';
import type React from 'react';
import { useRef, useState } from 'react';
import { resourcesToCsv } from '@/features/cost/csv';
import { formatAmount } from '@/features/cost/format';
import { COST_LIMITS } from '@/features/cost/meta';
import { exportCostResources, listCostResources } from '@/services/cost/report';
import type {
  CostMetric,
  CostResource,
  CostResourceExportQuery,
} from '@/services/cost/typings';
import { usePermissions } from '@/services/system/permissions';
import { saveBlob } from '@/utils/download';
import { useT } from '@/utils/i18n';
import { useCostFilterOptions } from '../components/hooks';
import { useCostStyles } from '../style';

const DAY = 'YYYY-MM-DD';
/** 每项至多选这么多个（后端上限） */
const MAX_PICK = 50;

/** 表单值 → 查询条件（列表与导出共用，导出的就是列表看到的那批资源） */
const toQuery = (params: Record<string, unknown>): CostResourceExportQuery => {
  const [from, to] = (params.range ?? []) as (string | undefined)[];
  const unallocated = params.unallocated === true;
  const list = (value: unknown) =>
    Array.isArray(value) && value.length ? (value as string[]) : undefined;
  return {
    start: dayjs(from ?? dayjs().startOf('month')).format(DAY),
    end: dayjs(to ?? undefined).format(DAY),
    keyword: (params.keyword as string | undefined)?.trim() || undefined,
    filter: {
      currency: (params.currency as string) || undefined,
      metric: (params.metric as CostMetric) || undefined,
      accountIds: list(params.accountIds),
      serviceCodes: list(params.serviceCodes),
      regions: list(params.regions),
      projects: list(params.projects),
      // 「只看未分摊」与部门筛选互斥：以未分摊为准
      deptIds: unallocated ? undefined : list(params.deptIds),
      unallocated: unallocated || undefined,
    },
  };
};

const CostResourcePage: React.FC = () => {
  const t = useT();
  const access = useAccess();
  const has = usePermissions();
  const { message } = App.useApp();
  const { styles } = useCostStyles();
  const options = useCostFilterOptions();
  const restricted = options.restricted ?? false;
  const formRef = useRef<ProFormInstance | undefined>(undefined);
  // 下钻过来时地址里的筛选条件；只在首次渲染时作为表单初始值
  const [searchParams] = useSearchParams();
  const fromUrl = (name: string): string[] | undefined => {
    const value = searchParams.get(name);
    return value === null ? undefined : value.split(',').slice(0, MAX_PICK);
  };
  const urlStart = searchParams.get('start');
  const urlEnd = searchParams.get('end');
  const urlRange =
    urlStart && urlEnd && dayjs(urlStart).isValid() && dayjs(urlEnd).isValid()
      ? [dayjs(urlStart), dayjs(urlEnd)]
      : undefined;
  const urlMetric = Number(searchParams.get('metric'));
  // 本次查询实际统计的币种（由后端给出）
  const [currency, setCurrency] = useState('');
  const [exporting, setExporting] = useState(false);

  // 导出当前筛选条件下的资源成本（随表单的当前值，与列表一致）
  const onExport = async () => {
    const values = formRef.current?.getFieldsValue?.() ?? {};
    setExporting(true);
    try {
      const query = toQuery(values);
      const result = await exportCostResources(query);
      const items = result.items ?? [];
      if (items.length === 0) {
        message.info(t('pages.cost.resource.export.empty'));
        return;
      }
      const csv = resourcesToCsv(
        items,
        {
          account: t('pages.cost.dim.account'),
          service: t('pages.cost.dim.service'),
          serviceCode: t('pages.cost.alloc.field.service'),
          region: t('pages.cost.dim.region'),
          project: t('pages.cost.dim.project'),
          resourceId: t('pages.cost.alloc.field.resource_id'),
          resourceName: t('pages.cost.alloc.field.resource_name'),
          dept: t('pages.cost.resource.column.dept'),
          rule: t('pages.cost.resource.column.rule'),
          tags: t('pages.cost.alloc.field.tag'),
          amount: t('pages.cost.amount'),
          unallocated: t('pages.cost.key.unallocated'),
        },
        result.currency ?? '',
      );
      saveBlob(
        new Blob([csv], { type: 'text/csv;charset=utf-8' }),
        `cost-resources-${query.start}-${query.end}.csv`,
      );
      if (result.truncated) {
        message.warning(
          t('pages.cost.resource.export.truncated', {
            rows: COST_LIMITS.exportRows,
          }),
        );
      }
    } catch {
      // 失败由请求层提示
    } finally {
      setExporting(false);
    }
  };

  const unspecified = t('pages.cost.key.unspecified');
  const named = (items?: { key: string; name?: string }[]) =>
    (items ?? []).map((item) => ({
      value: item.key,
      label: item.name || item.key,
    }));
  const plain = (items?: string[]) =>
    (items ?? []).map((item) => ({ value: item, label: item || unspecified }));
  const multiple = (items: { value: string; label: string }[]) => ({
    mode: 'multiple' as const,
    options: items,
    maxCount: MAX_PICK,
    maxTagCount: 'responsive' as const,
    showSearch: { optionFilterProp: 'label' },
  });
  const currencies = options.currencies ?? [];

  const columns: ProColumns<CostResource>[] = [
    {
      title: t('pages.cost.resource.column.range'),
      dataIndex: 'range',
      valueType: 'dateRange',
      hideInTable: true,
      initialValue: urlRange ?? [dayjs().startOf('month'), dayjs()],
      fieldProps: { allowClear: false },
      formItemProps: {
        rules: [
          {
            validator: (_: unknown, value?: [unknown, unknown]) => {
              if (!value?.[0] || !value?.[1]) return Promise.resolve();
              const days = dayjs(value[1] as string).diff(
                dayjs(value[0] as string),
                'day',
              );
              return days >= COST_LIMITS.resourceRangeDays
                ? Promise.reject(
                    new Error(
                      t('pages.cost.rangeTooLong', {
                        days: COST_LIMITS.resourceRangeDays,
                      }),
                    ),
                  )
                : Promise.resolve();
            },
          },
        ],
      },
    },
    {
      title: t('pages.cost.resource.column.resource'),
      dataIndex: 'keyword',
      fieldProps: { placeholder: t('pages.cost.resource.keyword') },
      render: (_, record) => {
        if (!record.resourceId && !record.resourceName) {
          return (
            <Typography.Text type="secondary">
              {t('pages.cost.resource.noResource')}
            </Typography.Text>
          );
        }
        const name = record.resourceName || record.resourceId;
        return (
          <div>
            {record.ciId && access.canCmdbCI ? (
              <Link
                to={`/cmdb/ci/${record.ciId}`}
                title={t('pages.cost.resource.toCi')}
              >
                {name}
              </Link>
            ) : (
              name
            )}
            {record.resourceName && record.resourceId && (
              <div className={styles.sub} title={record.resourceId}>
                {record.resourceId}
              </div>
            )}
          </div>
        );
      },
    },
    {
      title: t('pages.cost.dim.service'),
      dataIndex: 'serviceCodes',
      valueType: 'select',
      initialValue: fromUrl('serviceCodes'),
      fieldProps: multiple(named(options.services)),
      render: (_, record) => record.serviceName || record.serviceCode,
    },
    {
      title: t('pages.cost.dim.region'),
      dataIndex: 'regions',
      valueType: 'select',
      initialValue: fromUrl('regions'),
      fieldProps: multiple(plain(options.regions)),
      render: (_, record) => record.region || unspecified,
    },
    {
      title: t('pages.cost.dim.project'),
      dataIndex: 'projects',
      valueType: 'select',
      initialValue: fromUrl('projects'),
      fieldProps: multiple(plain(options.projects)),
      render: (_, record) => record.project || unspecified,
    },
    {
      title: t('pages.cost.dim.account'),
      dataIndex: 'accountIds',
      valueType: 'select',
      // 账号筛选只给能看全部成本的人
      search: restricted ? false : undefined,
      initialValue: restricted ? undefined : fromUrl('accountIds'),
      fieldProps: multiple(named(options.accounts)),
      render: (_, record) => record.accountName,
    },
    {
      title: t('pages.cost.resource.column.dept'),
      dataIndex: 'deptIds',
      valueType: 'select',
      initialValue: fromUrl('deptIds'),
      fieldProps: multiple(named(options.depts)),
      render: (_, record) =>
        record.deptId ? (
          record.deptName || record.deptId
        ) : (
          <Tag color="warning">{t('pages.cost.key.unallocated')}</Tag>
        ),
    },
    {
      title: t('pages.cost.resource.column.rule'),
      dataIndex: 'ruleName',
      search: false,
    },
    {
      title: t('pages.cost.filter.unallocated'),
      dataIndex: 'unallocated',
      valueType: 'switch',
      hideInTable: true,
      search: restricted ? false : undefined,
      initialValue:
        !restricted && searchParams.get('unallocated') === 'true'
          ? true
          : undefined,
    },
    {
      title: t('pages.cost.currency'),
      dataIndex: 'currency',
      valueType: 'select',
      hideInTable: true,
      search: currencies.length < 2 ? false : undefined,
      initialValue: searchParams.get('currency') || undefined,
      fieldProps: {
        options: currencies.map((value) => ({ value, label: value })),
      },
    },
    {
      title: t('pages.cost.metric'),
      dataIndex: 'metric',
      valueType: 'select',
      hideInTable: true,
      initialValue: urlMetric === 1 || urlMetric === 2 ? urlMetric : undefined,
      fieldProps: {
        options: [
          { value: 1, label: t('pages.cost.metric.billed') },
          { value: 2, label: t('pages.cost.metric.list') },
        ],
      },
    },
    {
      title: currency
        ? t('pages.cost.amountWithCurrency', { currency })
        : t('pages.cost.amount'),
      dataIndex: 'amount',
      search: false,
      align: 'right',
      width: 180,
      fixed: 'right',
      render: (_, record) => (
        <span className={styles.amount}>{formatAmount(record.amount)}</span>
      ),
    },
  ];

  return (
    <PageContainer title={false}>
      {restricted && (
        <Alert
          className={styles.notice}
          type="info"
          showIcon
          title={t('pages.cost.overview.restricted')}
        />
      )}
      <ProTable<CostResource>
        cardBordered
        rowKey={(row) => `${row.id}:${row.deptId ?? ''}`}
        formRef={formRef}
        search={{ labelWidth: 'auto' }}
        columns={columns}
        columnEmptyText={t('common.empty')}
        scroll={{ x: 'max-content' }}
        toolBarRender={() => [
          has('cost.resource.export') && (
            <Button
              key="export"
              icon={<DownloadOutlined />}
              loading={exporting}
              onClick={() => void onExport()}
            >
              {t('pages.cost.resource.export')}
            </Button>
          ),
        ]}
        request={async (params) => {
          const result = await listCostResources({
            ...toQuery(params),
            page: params.current ?? 1,
            pageSize: params.pageSize ?? 20,
          });
          setCurrency(result.currency ?? '');
          return {
            data: result.items ?? [],
            total: Number(result.total ?? 0),
            success: true,
          };
        }}
      />
    </PageContainer>
  );
};

export default CostResourcePage;
