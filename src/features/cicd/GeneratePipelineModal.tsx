/**
 * 「让助手生成」流水线定义：填需求描述 / 主要语言 / 部署环境 → GenerateCicdPipeline → 预览 YAML、助手说明与
 * 编译校验结果，确认后回填到调用方的编辑器。功能开关关闭（CICD_FEATURE_DISABLED）与 AI 未部署
 * （CICD_AI_UNAVAILABLE）按提示而非错误展示。新建流水线抽屉与接入向导的 YAML 模式共用。
 */
import { Alert, Button, Form, Input, Modal, Space, Typography } from 'antd';
import type React from 'react';
import { useState } from 'react';
import { YamlEditor } from '@/components/YamlEditor';
import { generateCicdPipeline } from '@/services/cicd/assist';
import { getCicdErrorMessage, getErrorReason } from '@/services/cicd/request';
import type { GenerateCicdPipelineResponse } from '@/services/cicd/typingsInsight';
import { useFormRules, useT } from '@/utils/i18n';
import { useCicdStyles } from './styles';

interface Values {
  description: string;
  language?: string;
  deployEnv?: string;
}

/** 功能关闭 / AI 不可用：不是出错，用提示色 */
export const isAssistUnavailable = (error: unknown): boolean => {
  const reason = getErrorReason(error);
  return reason === 'CICD_FEATURE_DISABLED' || reason === 'CICD_AI_UNAVAILABLE';
};

export const GeneratePipelineModal: React.FC<{
  projectId: string;
  appId?: string;
  /** 识别出的语言，作为缺省值 */
  language?: string;
  onClose: () => void;
  onApply: (yaml: string) => void;
}> = ({ projectId, appId, language, onClose, onApply }) => {
  const t = useT();
  const rules = useFormRules();
  const { styles } = useCicdStyles();
  const [form] = Form.useForm<Values>();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GenerateCicdPipelineResponse>();
  const [error, setError] = useState<unknown>();

  const generate = async () => {
    let values: Values;
    try {
      values = await form.validateFields();
    } catch {
      return;
    }
    setLoading(true);
    setError(undefined);
    try {
      setResult(
        await generateCicdPipeline({
          projectId,
          appId: appId || undefined,
          description: values.description.trim(),
          language: values.language?.trim() || undefined,
          deployEnv: values.deployEnv?.trim() || undefined,
        }),
      );
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  };

  const yaml = result?.yaml ?? '';
  return (
    <Modal
      open
      width={760}
      title={t('pages.cicd.assist.generate.title')}
      onCancel={onClose}
      destroyOnHidden
      footer={
        <Space>
          <Button onClick={onClose}>{t('common.action.cancel')}</Button>
          <Button
            type={yaml ? 'default' : 'primary'}
            loading={loading}
            onClick={() => void generate()}
          >
            {t(
              yaml
                ? 'pages.cicd.assist.generate.regenerate'
                : 'pages.cicd.assist.generate.run',
            )}
          </Button>
          {yaml && (
            <Button type="primary" onClick={() => onApply(yaml)}>
              {t('pages.cicd.assist.generate.apply')}
            </Button>
          )}
        </Space>
      }
    >
      <div className={styles.secondary} style={{ marginBottom: 12 }}>
        {t('pages.cicd.assist.generate.hint')}
      </div>
      <Form<Values>
        form={form}
        layout="vertical"
        initialValues={{
          language: language && language !== 'unknown' ? language : undefined,
        }}
      >
        <Form.Item
          name="description"
          label={t('pages.cicd.assist.generate.description')}
          rules={[
            rules.required(t('pages.cicd.assist.generate.description')),
            rules.maxChars(4000),
          ]}
        >
          <Input.TextArea
            rows={3}
            maxLength={4000}
            placeholder={t(
              'pages.cicd.assist.generate.description.placeholder',
            )}
          />
        </Form.Item>
        <Space size={16} style={{ display: 'flex' }}>
          <Form.Item
            name="language"
            label={t('pages.cicd.assist.generate.language')}
            style={{ marginBottom: 0 }}
          >
            <Input maxLength={32} placeholder="go / java / node / python" />
          </Form.Item>
          <Form.Item
            name="deployEnv"
            label={t('pages.cicd.assist.generate.deployEnv')}
            style={{ marginBottom: 0 }}
          >
            <Input maxLength={64} placeholder="dev" />
          </Form.Item>
        </Space>
      </Form>
      {error !== undefined && (
        <Alert
          type={isAssistUnavailable(error) ? 'warning' : 'error'}
          showIcon
          style={{ marginTop: 16 }}
          title={getCicdErrorMessage(error)}
        />
      )}
      {result && (
        <div style={{ marginTop: 16 }}>
          <Alert
            type={result.lintOk ? 'success' : 'warning'}
            showIcon
            style={{ marginBottom: 12 }}
            title={
              result.lintOk
                ? t('pages.cicd.assist.generate.lintOk')
                : t('pages.cicd.assist.generate.lintIssues', {
                    n: result.issues?.length ?? 0,
                  })
            }
            description={
              !result.lintOk && (result.issues?.length ?? 0) > 0 ? (
                <ul style={{ margin: 0, paddingInlineStart: 20 }}>
                  {(result.issues ?? []).map((issue, index) => (
                    // biome-ignore lint/suspicious/noArrayIndexKey: 校验结果无稳定标识
                    <li key={index}>
                      {issue.line ? (
                        <span className={styles.code}>L{issue.line} </span>
                      ) : null}
                      {issue.message}
                    </li>
                  ))}
                </ul>
              ) : undefined
            }
          />
          {result.notes && (
            <>
              <Typography.Text type="secondary">
                {t('pages.cicd.assist.generate.notes')}
              </Typography.Text>
              <Typography.Paragraph style={{ whiteSpace: 'pre-wrap' }}>
                {result.notes}
              </Typography.Paragraph>
            </>
          )}
          <YamlEditor value={yaml} readOnly height={320} />
        </div>
      )}
    </Modal>
  );
};
