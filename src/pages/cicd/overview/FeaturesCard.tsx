/**
 * 总览的功能开关卡：kubernetes 执行器 / 策略 / 调试终端 / 表单清单 / 发布单 / AI / 探针，以及 P3 的
 * 矩阵 / 供应链 / 灰度蓝绿 / GitOps / 自动回滚 / 评论命令 / DORA（这七个悬停有一句话说明）。
 * 关闭前确认（关闭会隐藏入口并拒绝相关操作）；只把改动的键提交给 SetCicdFeatures。开关状态由页面取一次下传。
 */
import { App, Card, Flex, Skeleton, Switch, Tooltip, Typography } from 'antd';
import type React from 'react';
import { useState } from 'react';
import { setCicdFeatures } from '@/services/cicd/insight';
import { getCicdErrorMessage } from '@/services/cicd/request';
import {
  CICD_FEATURE_DESCRIBED,
  CICD_FEATURE_KEYS,
  type CicdFeatureKey,
  type CicdFeatures,
} from '@/services/cicd/typingsInsight';
import { usePermissions } from '@/services/system/permissions';
import { useT } from '@/utils/i18n';

export const FeaturesCard: React.FC<{
  features?: CicdFeatures;
  /** 加载失败且没有上一次的结果时显示 */
  error?: unknown;
  onSaved: () => void;
}> = ({ features, error, onSaved }) => {
  const t = useT();
  const { message, modal } = App.useApp();
  const has = usePermissions();
  const canEdit = has('cicd.overview.features');
  const [saving, setSaving] = useState<CicdFeatureKey>();

  const save = async (key: CicdFeatureKey, enabled: boolean) => {
    setSaving(key);
    try {
      await setCicdFeatures({ [key]: enabled });
      message.success(t('pages.cicd.features.saved'));
      onSaved();
    } catch {
      // 已由请求层提示
    } finally {
      setSaving(undefined);
    }
  };

  const toggle = (key: CicdFeatureKey, enabled: boolean) => {
    if (enabled) {
      void save(key, true);
      return;
    }
    modal.confirm({
      title: t('pages.cicd.features.confirm.title', {
        name: t(`pages.cicd.features.key.${key}`),
      }),
      content: t('pages.cicd.features.confirm.description'),
      okButtonProps: { danger: true },
      onOk: () => save(key, false),
    });
  };

  return (
    <Card
      variant="outlined"
      title={t('pages.cicd.features.title')}
      style={{ marginTop: 16 }}
    >
      {!features && error !== undefined ? (
        <Typography.Text type="danger">
          {getCicdErrorMessage(error)}
        </Typography.Text>
      ) : !features ? (
        <Skeleton active paragraph={{ rows: 2 }} />
      ) : (
        <>
          <Flex gap="12px 24px" wrap>
            {CICD_FEATURE_KEYS.map((key) => (
              <Flex key={key} gap={8} align="center">
                <Switch
                  checked={features[key] !== false}
                  loading={saving === key}
                  disabled={!canEdit}
                  onChange={(checked) => toggle(key, checked)}
                />
                <Tooltip
                  title={
                    CICD_FEATURE_DESCRIBED.has(key)
                      ? t(`pages.cicd.features.desc.${key}`)
                      : undefined
                  }
                >
                  <span>{t(`pages.cicd.features.key.${key}`)}</span>
                </Tooltip>
              </Flex>
            ))}
          </Flex>
          <Typography.Paragraph
            type="secondary"
            style={{ marginTop: 12, marginBottom: 0 }}
          >
            {t('pages.cicd.features.help')}
            {!canEdit && ` ${t('pages.cicd.features.noPermission')}`}
          </Typography.Paragraph>
        </>
      )}
    </Card>
  );
};
