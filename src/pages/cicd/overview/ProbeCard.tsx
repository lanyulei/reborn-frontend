/**
 * 总览的探针卡：启用开关 + 选流水线（搜索，已启用且非发布的）+ 间隔分钟 → SetCicdProbe；
 * 右侧显示最近一次探针运行（状态 / 链接 / 时间）与 24 小时成功率。状态来自总览接口，保存后由父组件刷新。
 */
import { Link, useQuery } from '@umijs/max';
import {
  Alert,
  App,
  Button,
  Card,
  Col,
  Descriptions,
  Form,
  InputNumber,
  Row,
  Select,
  Switch,
  Typography,
} from 'antd';
import type React from 'react';
import { useEffect, useState } from 'react';
import { formatTime } from '@/features/cicd/format';
import { RunStatusTag } from '@/features/cicd/tags';
import { setCicdProbe } from '@/services/cicd/insight';
import { listCicdPipelines } from '@/services/cicd/pipeline';
import type { CicdProbeStatus } from '@/services/cicd/typingsInsight';
import { usePermissions } from '@/services/system/permissions';
import { inputPlaceholder, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';

interface Values {
  enabled: boolean;
  pipelineId?: string;
  intervalMinutes: number;
}

export const ProbeCard: React.FC<{
  probe?: CicdProbeStatus;
  /** 功能开关 probe 关闭时提示设置不会生效 */
  featureOff?: boolean;
  onSaved: () => void;
}> = ({ probe, featureOff, onSaved }) => {
  const t = useT();
  const { message } = App.useApp();
  // 设置探针与维护模式同属「维护模式 / 探针」权限
  const canEdit = usePermissions()('cicd.overview.maintenance');
  const [form] = Form.useForm<Values>();
  const [saving, setSaving] = useState(false);
  const [keyword, setKeyword] = useState('');

  // 服务端状态变化（首次加载、保存后刷新）时重置表单
  useEffect(() => {
    form.setFieldsValue({
      enabled: probe?.enabled === true,
      pipelineId: probe?.pipelineId || undefined,
      intervalMinutes: probe?.intervalMinutes || 10,
    });
  }, [probe, form]);

  const pipelines = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['cicd', 'probe', 'pipelines', keyword],
    queryFn: async () => {
      try {
        return (
          (
            await listCicdPipelines(
              { page: 1, pageSize: 20, keyword: keyword || undefined },
              { silent: true },
            )
          ).items ?? []
        );
      } catch {
        return [];
      }
    },
    placeholderData: (previous) => previous,
  });
  const options = (pipelines.data ?? [])
    // 与后端一致：探针流水线须已启用、绑定了应用、不是发布流水线
    .filter((p) => !p.isRelease && p.spec.enabled !== false && p.spec.appId)
    .map((p) => ({
      value: p.id,
      label: `${p.spec.name}（${p.projectName ?? ''}）`,
    }));
  // 当前探针流水线不在搜索结果里时也要能显示名字
  if (probe?.pipelineId && !options.some((o) => o.value === probe.pipelineId)) {
    options.unshift({
      value: probe.pipelineId,
      label: probe.pipelineName ?? probe.pipelineId,
    });
  }

  const save = async () => {
    let values: Values;
    try {
      values = await form.validateFields();
    } catch {
      return;
    }
    setSaving(true);
    try {
      await setCicdProbe({
        enabled: values.enabled,
        pipelineId: values.pipelineId,
        intervalMinutes: values.intervalMinutes,
      });
      message.success(t('pages.cicd.probe.saved'));
      onSaved();
    } catch {
      // 已由请求层提示
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card
      variant="outlined"
      title={t('pages.cicd.probe.title')}
      style={{ marginTop: 16 }}
      extra={
        canEdit && (
          <Button type="primary" loading={saving} onClick={() => void save()}>
            {t('common.action.save')}
          </Button>
        )
      }
    >
      {featureOff && (
        <Alert
          type="warning"
          showIcon
          style={{ marginBottom: 16 }}
          title={t('pages.cicd.probe.featureOff')}
        />
      )}
      <Row gutter={24}>
        <Col xs={24} lg={14}>
          <Form<Values> form={form} layout="vertical" disabled={!canEdit}>
            <Row gutter={16}>
              <Col xs={24} sm={5}>
                <Form.Item
                  name="enabled"
                  label={t('pages.cicd.probe.enabled')}
                  valuePropName="checked"
                >
                  <Switch />
                </Form.Item>
              </Col>
              <Col xs={24} sm={12}>
                <Form.Item
                  name="pipelineId"
                  label={t('pages.cicd.probe.pipeline')}
                  rules={[
                    ({ getFieldValue }) => ({
                      required: getFieldValue('enabled') === true,
                      message: t('common.validation.select', {
                        label: t('pages.cicd.probe.pipeline'),
                      }),
                    }),
                  ]}
                >
                  <Select
                    allowClear
                    options={options}
                    loading={pipelines.isFetching}
                    placeholder={t('pages.cicd.probe.pipeline.placeholder')}
                    showSearch={{ filterOption: false, onSearch: setKeyword }}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={7}>
                <Form.Item
                  name="intervalMinutes"
                  label={t('pages.cicd.probe.interval')}
                  rules={[
                    {
                      required: true,
                      message: t('common.validation.required', {
                        label: t('pages.cicd.probe.interval'),
                      }),
                    },
                  ]}
                >
                  <InputNumber
                    placeholder={inputPlaceholder()}
                    min={5}
                    max={1440}
                    style={{ width: '100%' }}
                  />
                </Form.Item>
              </Col>
            </Row>
          </Form>
          <Typography.Text type="secondary">
            {t('pages.cicd.probe.help')}
          </Typography.Text>
        </Col>
        <Col xs={24} lg={10}>
          <Descriptions size="small" column={1}>
            <Descriptions.Item label={t('pages.cicd.probe.lastRun')}>
              {probe?.lastRunId ? (
                <>
                  <RunStatusTag status={probe.lastStatus} />
                  <Link
                    to={`/cicd/run/${probe.lastRunId}`}
                    style={{ marginInlineStart: 8 }}
                  >
                    {formatTime(probe.lastTime)}
                  </Link>
                </>
              ) : (
                t('pages.cicd.probe.noRun')
              )}
            </Descriptions.Item>
            <Descriptions.Item label={t('pages.cicd.probe.successRate24h')}>
              {probe?.lastRunId
                ? `${((probe.successRate24h ?? 0) * 100).toFixed(1)}%`
                : t('common.empty')}
            </Descriptions.Item>
          </Descriptions>
        </Col>
      </Row>
    </Card>
  );
};
