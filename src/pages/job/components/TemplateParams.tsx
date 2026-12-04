/**
 * 「固定的参数取值」表单段（定时作业、触发器共用；须放在 antd Form 内）：随所选作业模板加载其参数定义，
 * 生成参数表单项（存于表单值的 params 字段下）。换模板时按新模板的缺省值重置；编辑时回填已保存的取值。
 */
import { useQuery } from '@umijs/max';
import { Alert, Form, Skeleton } from 'antd';
import type React from 'react';
import { useEffect, useRef } from 'react';
import { getJobTemplate } from '@/services/job/template';
import type { JobParam } from '@/services/job/typings';
import { useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import {
  initialParamValues,
  ParamFields,
  type ParamValues,
} from './ParamFields';
import { useJobStyles } from './styles';

export const TemplateParams: React.FC<{
  templateId?: string;
  /** 已保存的参数取值及其所属模板（编辑时回填） */
  saved?: { templateId: string; params?: ParamValues };
  /** 是否校验必填项 */
  enforceRequired?: boolean;
  /**
   * 模板的参数定义（提交时据此整理参数取值）；undefined = 尚未加载完成或加载失败，
   * 此时不能保存——否则已保存的固定参数会被当成「没有参数」而清空。
   * templateVersion 是这份定义所属的模板版本：保存时带上，模板在表单打开期间被改过则后端拒绝
   */
  onParams: (params: JobParam[] | undefined, templateVersion?: number) => void;
}> = ({ templateId, saved, enforceRequired, onParams }) => {
  const t = useT();
  const { styles } = useJobStyles();
  const form = Form.useFormInstance();
  const report = useRef(onParams);
  report.current = onParams;
  const savedRef = useRef(saved);

  // 换模板即换一份参数定义：加载期间与失败时都没有定义（骨架 / 报错）
  const { data, isError: failed } = useQuery({
    ...PAGE_QUERY_OPTIONS,
    queryKey: ['job', 'template-params', templateId],
    // 取到的数据用来回填可编辑的草稿：每次加载都交出新对象，内容相同也重新回填（与原先每次加载都回填一致）
    structuralSharing: false,
    enabled: !!templateId,
    queryFn: async () => {
      const id = templateId ?? '';
      const { template } = await getJobTemplate(id, { silent: true });
      return {
        templateId: id,
        defs: template.spec.params ?? [],
        version: template.version,
      };
    },
  });
  const params = data?.defs;

  // 换模板：先告知上层「定义未就绪」（未选模板 = 没有参数）。须排在下面的回填之前
  useEffect(() => {
    report.current(templateId ? undefined : []);
  }, [templateId]);

  // 定义加载完成：按缺省值 / 已保存的取值重置参数表单项，并把定义交给上层
  useEffect(() => {
    if (!data) return;
    const preset =
      savedRef.current?.templateId === data.templateId
        ? savedRef.current.params
        : undefined;
    form.setFieldValue('params', initialParamValues(data.defs, preset));
    report.current(data.defs, data.version);
  }, [data, form]);

  if (!templateId) {
    return (
      <div className={styles.hint}>{t('pages.job.params.needTemplate')}</div>
    );
  }
  if (failed) {
    return (
      <Alert type="error" showIcon title={t('pages.job.params.loadFailed')} />
    );
  }
  if (!params) return <Skeleton active paragraph={{ rows: 2 }} />;
  if (params.length === 0) {
    return <div className={styles.hint}>{t('pages.job.params.none')}</div>;
  }
  return (
    <ParamFields
      params={params}
      prefix="params"
      enforceRequired={enforceRequired}
    />
  );
};
