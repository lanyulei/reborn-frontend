/**
 * 从模板创建：左侧列出内置的规则模板包（按类别分组），右侧预览选中包里的规则；「导入」把该包的
 * 规则 YAML 原样交给导入抽屉（ImportDrawer 的 source）——目标分组、数据源范围、级别、预览、
 * 重名处理都走已有的导入流程，这里不另做一套。
 */
import { ReloadOutlined } from '@ant-design/icons';
import { useQuery } from '@umijs/max';
import {
  Alert,
  Button,
  Empty,
  Modal,
  Spin,
  Table,
  Tag,
  Typography,
} from 'antd';
import type React from 'react';
import { useEffect, useRef, useState } from 'react';
import type { DatasourceOptionsState } from '@/features/monitor/hooks';
import { useMonitorStyles } from '@/features/monitor/styles';
import { SeverityTag } from '@/features/monitor/tags';
import {
  getRuleTemplatePack,
  listRuleTemplatePacks,
} from '@/services/monitor/rule';
import type {
  RuleGroup,
  RuleTemplateItem,
  RuleTemplatePack,
} from '@/services/monitor/typings';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { ImportDrawer } from './ImportDrawer';

/** 后端约定的类别；其余取值原样显示 */
const KNOWN_CATEGORIES = [
  'host',
  'container',
  'middleware',
  'database',
  'platform',
];
const NO_PACKS: RuleTemplatePack[] = [];

export const TemplateModal: React.FC<{
  groups: readonly RuleGroup[];
  /** 全部数据源选项（页面取一次下传） */
  datasources: DatasourceOptionsState;
  /** 预选的目标分组（左侧树当前选中的，且可管理） */
  defaultGroupId?: string;
  onClose: () => void;
  /** 导入过后调用：刷新列表与分组计数 */
  onDone: () => void;
}> = ({ groups, datasources, defaultGroupId, onClose, onDone }) => {
  const t = useT();
  const { styles, cx } = useMonitorStyles();

  const [code, setCode] = useState<string>();
  const [importing, setImporting] = useState(false);
  // 导入弹窗里是否真的导入过：导入过则连同本弹窗一起关闭，只是取消则回到模板预览
  const imported = useRef(false);

  // 失败已由请求层提示；这里留一个可重试的失败状态（重试期间回到加载态）
  const packsQuery = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['monitor', 'rule', 'template-packs'],
    queryFn: async () => (await listRuleTemplatePacks()).items ?? [],
  });
  const packs = packsQuery.data ?? NO_PACKS;
  const listState = packsQuery.isFetching
    ? 'loading'
    : packsQuery.isError
      ? 'failed'
      : 'ready';
  // 默认选中第一个，打开即有预览
  useEffect(() => {
    const items = packsQuery.data;
    if (items) setCode((current) => current ?? items[0]?.code);
  }, [packsQuery.data]);

  // 换模板包即换一份预览（新的没回来前不显示旧的）；失败已由请求层提示（如模板包不存在）
  const detailQuery = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['monitor', 'rule', 'template-pack', code],
    enabled: !!code,
    queryFn: () => getRuleTemplatePack(code as string),
  });
  const detail = detailQuery.data;
  const detailState = !code
    ? 'idle'
    : detailQuery.isFetching
      ? 'loading'
      : detailQuery.isError
        ? 'failed'
        : 'ready';

  // 按类别分组，保持后端给出的顺序（按类别、名称排序）
  const categories = [...new Set(packs.map((pack) => pack.category ?? ''))];
  const categoryText = (category: string) =>
    KNOWN_CATEGORIES.includes(category)
      ? t(`pages.monitor.rule.template.category.${category}`)
      : category || t('pages.monitor.rule.template.category.other');

  const selected = packs.find((pack) => pack.code === code);
  const pack = detail?.pack ?? selected;
  const rules = detail?.rules ?? [];
  const content = detail?.content ?? '';

  return (
    <>
      <Modal
        title={t('pages.monitor.rule.template.title')}
        open
        width={1080}
        destroyOnHidden
        mask={{ closable: false }}
        onCancel={onClose}
        footer={[
          <Button key="cancel" onClick={onClose}>
            {t('common.action.cancel')}
          </Button>,
          <Button
            key="import"
            type="primary"
            disabled={detailState !== 'ready' || !content.trim()}
            onClick={() => setImporting(true)}
          >
            {t('pages.monitor.rule.template.import')}
          </Button>,
        ]}
      >
        {listState === 'failed' ? (
          <Alert
            type="error"
            showIcon
            title={t('pages.monitor.rule.template.listFailed')}
            action={
              <Button
                size="small"
                icon={<ReloadOutlined />}
                onClick={() => void packsQuery.refetch()}
              >
                {t('pages.monitor.retry')}
              </Button>
            }
          />
        ) : listState === 'loading' ? (
          <div className="flex justify-center py-12">
            <Spin />
          </div>
        ) : packs.length === 0 ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={t('pages.monitor.rule.template.empty')}
          />
        ) : (
          <div className="flex items-start gap-4">
            <div
              className="flex w-72 flex-none flex-col gap-2 overflow-auto"
              style={{ maxHeight: 560 }}
            >
              {categories.map((category) => (
                <div key={category} className="flex flex-col gap-2">
                  <div className={styles.hint}>{categoryText(category)}</div>
                  {packs
                    .filter((item) => (item.category ?? '') === category)
                    .map((item) => (
                      <button
                        key={item.code}
                        type="button"
                        aria-pressed={item.code === code}
                        className={cx(
                          styles.aggCard,
                          styles.aggCardButton,
                          item.code === code && styles.aggCardActive,
                        )}
                        onClick={() => setCode(item.code)}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="min-w-0 truncate font-medium">
                            {item.name || item.code}
                          </span>
                          <Tag style={{ marginInlineEnd: 0 }}>
                            {t('pages.monitor.rule.template.ruleCount', {
                              count: item.ruleCount ?? 0,
                            })}
                          </Tag>
                        </div>
                        {item.description && (
                          <Typography.Paragraph
                            className={styles.hint}
                            style={{ marginBottom: 0 }}
                            ellipsis={{ rows: 3, tooltip: item.description }}
                          >
                            {item.description}
                          </Typography.Paragraph>
                        )}
                      </button>
                    ))}
                </div>
              ))}
            </div>
            <div className="min-w-0 flex-1">
              {detailState === 'failed' ? (
                <Alert
                  type="error"
                  showIcon
                  title={t('pages.monitor.rule.template.detailFailed')}
                />
              ) : (
                <>
                  <div className="mb-3">
                    <div className="font-medium">
                      {pack?.name || pack?.code}
                    </div>
                    {pack?.description && (
                      <Typography.Paragraph
                        className={styles.hint}
                        style={{ marginBottom: 0 }}
                        ellipsis={{ rows: 2, tooltip: pack.description }}
                      >
                        {pack.description}
                      </Typography.Paragraph>
                    )}
                  </div>
                  <Table<RuleTemplateItem & { key: number }>
                    size="small"
                    rowKey="key"
                    loading={detailState === 'loading'}
                    dataSource={rules.map((rule, key) => ({ ...rule, key }))}
                    pagination={false}
                    scroll={{ x: 'max-content', y: 440 }}
                    locale={{
                      emptyText: t('pages.monitor.rule.template.noRules'),
                    }}
                    columns={[
                      {
                        title: t('pages.monitor.rule.column.name'),
                        dataIndex: 'name',
                        width: 200,
                        render: (_, row) => (
                          <div style={{ maxWidth: 240 }}>
                            <div>{row.name}</div>
                            {row.summary && (
                              <div className={styles.hint}>{row.summary}</div>
                            )}
                          </div>
                        ),
                      },
                      {
                        title: t('pages.monitor.alert.column.severity'),
                        width: 90,
                        render: (_, row) => (
                          <SeverityTag severity={row.severity} />
                        ),
                      },
                      {
                        title: t('pages.monitor.rule.template.column.for'),
                        width: 100,
                        render: (_, row) => `${row.forS ?? 0}s`,
                      },
                      {
                        title: t('pages.monitor.rule.column.expr'),
                        render: (_, row) => (
                          <Typography.Paragraph
                            className={styles.code}
                            style={{ maxWidth: 360, marginBottom: 0 }}
                            ellipsis={{ rows: 2, tooltip: row.expr }}
                          >
                            {row.expr}
                          </Typography.Paragraph>
                        ),
                      },
                    ]}
                  />
                </>
              )}
            </div>
          </div>
        )}
      </Modal>

      {importing && (
        <ImportDrawer
          groups={groups}
          datasources={datasources}
          defaultGroupId={defaultGroupId}
          source={{
            content,
            name: pack?.name || pack?.code || '',
            // 以实际预览到的规则数为准；摘要缺失时退回包上登记的条数
            ruleCount: rules.length || (pack?.ruleCount ?? 0),
          }}
          onClose={() => {
            setImporting(false);
            if (imported.current) onClose();
          }}
          onDone={() => {
            imported.current = true;
            onDone();
          }}
        />
      )}
    </>
  );
};

export default TemplateModal;
