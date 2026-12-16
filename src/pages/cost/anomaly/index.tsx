/**
 * 费用异常：平台每小时检测一遍已入库的计费日，把某个账单账号 / 产品 / 部门当天的金额与它之前若干天的
 * 日金额中位数比较，偏离超过阈值、差额超过最低金额的记为一条异常。列表按计费日从新到旧、同一天偏离金额大的在前。
 * 数据范围由后端判定：没有「查看全部成本」的人只看到部门维度、且只有本人所在或负责的部门的异常（restricted）。
 * 标记已处理 / 重新打开、修改设置各有按钮权限。
 */
import { SettingOutlined } from '@ant-design/icons';
import type {
  ActionType,
  ProColumns,
  ProFormInstance,
} from '@ant-design/pro-components';
import {
  ModalForm,
  PageContainer,
  ProFormTextArea,
  ProTable,
} from '@ant-design/pro-components';
import { Link, useAccess } from '@umijs/max';
import { Alert, App, Button, Segmented, Space, Tag, Typography } from 'antd';
import dayjs from 'dayjs';
import type React from 'react';
import { useRef, useState } from 'react';
import { formatAmount } from '@/features/cost/format';
import {
  COST_ANOMALY_DIM_META,
  COST_ANOMALY_DIMS,
  COST_ANOMALY_DIRECTION_META,
  COST_LIMITS,
  costKeyLabel,
} from '@/features/cost/meta';
import {
  getCostAnomalySetting,
  handleCostAnomaly,
  listCostAnomalies,
  reopenCostAnomaly,
} from '@/services/cost/anomaly';
import type {
  CostAnomaly,
  CostAnomalyDim,
  CostAnomalySetting,
  CostAnomalyStatus,
} from '@/services/cost/typings';
import { usePermissions } from '@/services/system/permissions';
import { formatTime } from '@/utils/format';
import { useEnumText, useOptions, useT } from '@/utils/i18n';
import { useCostStyles } from '../style';
import { SettingDrawer } from './SettingDrawer';

const DAY = 'YYYY-MM-DD';
/** 列表缺省看最近这么多天（与后端缺省一致） */
const DEFAULT_DAYS = 31;

const CostAnomalyPage: React.FC = () => {
  const t = useT();
  const access = useAccess();
  const has = usePermissions();
  const { message } = App.useApp();
  const { styles, cx } = useCostStyles();
  const actionRef = useRef<ActionType>(null);
  const formRef = useRef<ProFormInstance | undefined>(undefined);
  const dimText = useEnumText(COST_ANOMALY_DIM_META);
  const directionText = useEnumText(COST_ANOMALY_DIRECTION_META);
  const canManage = has('cost.anomaly.manage');
  const canSetting = has('cost.anomaly.setting');

  const [status, setStatus] = useState<CostAnomalyStatus>(1);
  const [handling, setHandling] = useState<CostAnomaly>();
  // 列表响应里带回来的全局信息
  const [info, setInfo] = useState<{
    restricted?: boolean;
    lastDetectDay?: string;
    openCount: number;
  }>({ openCount: 0 });
  // 设置抽屉：点击入口时现读一份（保存要带回它的版本号）
  const [setting, setSetting] = useState<CostAnomalySetting>();
  const [settingLoading, setSettingLoading] = useState(false);

  // 只能看部门范围的人没有维度筛选（只有部门维度）
  const dimOptions = useOptions(
    COST_ANOMALY_DIM_META,
    info.restricted ? [5] : COST_ANOMALY_DIMS,
  );
  const reload = () => actionRef.current?.reload();

  const openSetting = async () => {
    setSettingLoading(true);
    try {
      const result = await getCostAnomalySetting();
      setSetting(result.setting ?? {});
    } catch {
      // 失败由请求层提示
    } finally {
      setSettingLoading(false);
    }
  };

  const reopen = async (record: CostAnomaly) => {
    await reopenCostAnomaly(record.id);
    message.success(t('pages.cost.anomaly.reopen.done'));
    reload();
  };

  const anomalyName = (record: CostAnomaly) =>
    costKeyLabel(t, record.dim, record.key, record.name);

  /** 点进明细：资源成本页按这一天、这个维度取值筛选 */
  const drillLink = (record: CostAnomaly) => {
    if (!access.canCostResource) return undefined;
    const params = new URLSearchParams({
      start: record.billingDay,
      end: record.billingDay,
    });
    if (record.currency) params.set('currency', record.currency);
    if (record.dim === 1 && record.key) params.set('accountIds', record.key);
    if (record.dim === 2 && record.key) params.set('serviceCodes', record.key);
    if (record.dim === 5) {
      if (record.key === '__unallocated__') params.set('unallocated', 'true');
      else if (record.key) params.set('deptIds', record.key);
    }
    return `/cost/resource?${params.toString()}`;
  };

  const columns: ProColumns<CostAnomaly>[] = [
    {
      title: t('pages.cost.resource.column.range'),
      dataIndex: 'range',
      valueType: 'dateRange',
      hideInTable: true,
      initialValue: [dayjs().subtract(DEFAULT_DAYS - 1, 'day'), dayjs()],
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
              return days >= COST_LIMITS.anomalyRangeDays
                ? Promise.reject(
                    new Error(
                      t('pages.cost.rangeTooLong', {
                        days: COST_LIMITS.anomalyRangeDays,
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
      title: t('pages.cost.anomaly.column.day'),
      dataIndex: 'billingDay',
      search: false,
      width: 120,
    },
    {
      title: t('pages.cost.anomaly.column.dim'),
      dataIndex: 'dim',
      valueType: 'select',
      width: 110,
      fieldProps: { options: dimOptions },
      render: (_, record) => dimText(record.dim),
    },
    {
      title: t('pages.cost.anomaly.column.name'),
      dataIndex: 'name',
      search: false,
      render: (_, record) => {
        const link = drillLink(record);
        const name = anomalyName(record);
        return link ? (
          <Link to={link} title={t('pages.cost.anomaly.drill')}>
            {name}
          </Link>
        ) : (
          name
        );
      },
    },
    {
      title: t('pages.cost.anomaly.column.actual'),
      dataIndex: 'actual',
      search: false,
      align: 'right',
      render: (_, record) => (
        <span className={styles.amount}>
          {record.currency} {formatAmount(record.actual)}
        </span>
      ),
    },
    {
      title: t('pages.cost.anomaly.column.expected'),
      dataIndex: 'expected',
      search: false,
      align: 'right',
      tooltip: t('pages.cost.anomaly.column.expected.tooltip'),
      render: (_, record) => (
        <span className={styles.amount}>{formatAmount(record.expected)}</span>
      ),
    },
    {
      title: t('pages.cost.anomaly.column.deviation'),
      dataIndex: 'deviationPercent',
      search: false,
      align: 'right',
      width: 130,
      render: (_, record) => {
        const up = record.direction === 1;
        const percent = record.deviationPercent ?? 0;
        return (
          <span className={cx(styles.amount, up ? styles.up : styles.down)}>
            <Tag color={COST_ANOMALY_DIRECTION_META[record.direction].color}>
              {directionText(record.direction)}
            </Tag>
            {percent === 0
              ? t('pages.cost.anomaly.deviation.noBaseline')
              : `${percent > 0 ? '+' : ''}${percent}%`}
          </span>
        );
      },
    },
    {
      title: t('pages.cost.anomaly.column.detectTime'),
      dataIndex: 'detectTime',
      search: false,
      renderText: (_, record) => formatTime(record.detectTime),
    },
    {
      title: t('pages.cost.anomaly.column.handleNote'),
      dataIndex: 'handleNote',
      search: false,
      hideInTable: status !== 2,
      render: (_, record) =>
        record.handleNote && (
          <div className={styles.sub} title={record.handleNote}>
            {record.handleNote}
          </div>
        ),
    },
    {
      title: t('pages.cost.anomaly.column.handleTime'),
      dataIndex: 'handleTime',
      search: false,
      hideInTable: status !== 2,
      renderText: (_, record) => formatTime(record.handleTime),
    },
    {
      title: t('common.column.action'),
      valueType: 'option',
      fixed: 'right',
      width: 110,
      hideInTable: !canManage,
      render: (_, record) =>
        record.status === 2 ? (
          <a onClick={() => void reopen(record).catch(() => undefined)}>
            {t('pages.cost.anomaly.action.reopen')}
          </a>
        ) : (
          <a onClick={() => setHandling(record)}>
            {t('pages.cost.anomaly.action.handle')}
          </a>
        ),
    },
  ];

  return (
    <PageContainer title={false}>
      {info.restricted && (
        <Alert
          className={styles.notice}
          type="info"
          showIcon
          title={t('pages.cost.anomaly.restricted')}
        />
      )}
      <ProTable<CostAnomaly>
        cardBordered
        rowKey="id"
        actionRef={actionRef}
        formRef={formRef}
        search={{ labelWidth: 'auto' }}
        columns={columns}
        columnEmptyText={t('common.empty')}
        scroll={{ x: 'max-content' }}
        params={{ status }}
        headerTitle={
          <Space>
            <Segmented
              key="status"
              value={status}
              options={[
                { value: 1, label: t('pages.cost.anomaly.status.open') },
                { value: 2, label: t('pages.cost.anomaly.status.handled') },
              ]}
              onChange={(value) => setStatus(value as CostAnomalyStatus)}
            />
            {canSetting && (
              <Button
                key="setting"
                icon={<SettingOutlined />}
                loading={settingLoading}
                onClick={() => void openSetting()}
              >
                {t('pages.cost.anomaly.setting.title')}
              </Button>
            )}
            <span className={styles.hint}>
              {info.lastDetectDay
                ? t('pages.cost.anomaly.lastDetect', {
                    day: info.lastDetectDay,
                  })
                : t('pages.cost.anomaly.neverDetected')}
              {' · '}
              {t('pages.cost.anomaly.openCount', { count: info.openCount })}
            </span>
          </Space>
        }
        request={async (params) => {
          const [from, to] = (params.range ?? []) as (string | undefined)[];
          const result = await listCostAnomalies({
            status,
            dim: (Number(params.dim) as CostAnomalyDim) || undefined,
            start: from ? dayjs(from).format(DAY) : undefined,
            end: to ? dayjs(to).format(DAY) : undefined,
            page: params.current ?? 1,
            pageSize: params.pageSize ?? 20,
          });
          setInfo({
            restricted: result.restricted,
            lastDetectDay: result.lastDetectDay,
            openCount: Number(result.openCount ?? 0),
          });
          return {
            data: result.items ?? [],
            total: Number(result.total ?? 0),
            success: true,
          };
        }}
      />

      {handling && (
        <ModalForm<{ note?: string }>
          title={t('pages.cost.anomaly.handle.title', {
            name: anomalyName(handling),
          })}
          width={480}
          open
          onOpenChange={(open) => {
            if (!open) setHandling(undefined);
          }}
          modalProps={{ destroyOnHidden: true }}
          onFinish={async (values) => {
            await handleCostAnomaly(handling.id, values.note?.trim() ?? '');
            message.success(t('pages.cost.anomaly.handle.done'));
            reload();
            return true;
          }}
        >
          <div className={styles.hint} style={{ marginBottom: 16 }}>
            <Typography.Text type="secondary">
              {t('pages.cost.anomaly.handle.description', {
                day: handling.billingDay,
                actual: formatAmount(handling.actual),
                expected: formatAmount(handling.expected),
              })}
            </Typography.Text>
          </div>
          <ProFormTextArea
            name="note"
            label={t('pages.cost.anomaly.column.handleNote')}
            placeholder={t('pages.cost.anomaly.handle.placeholder')}
            fieldProps={{
              rows: 3,
              maxLength: COST_LIMITS.anomalyNoteMax,
              showCount: true,
            }}
          />
        </ModalForm>
      )}
      {setting && (
        <SettingDrawer
          setting={setting}
          onClose={() => setSetting(undefined)}
          onSaved={reload}
        />
      )}
    </PageContainer>
  );
};

export default CostAnomalyPage;
