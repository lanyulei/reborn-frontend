import {
  DeleteOutlined,
  DownOutlined,
  QuestionCircleOutlined,
  UpOutlined,
} from '@ant-design/icons';
import { useQuery } from '@umijs/max';
import { Button, Form, Input, Select, Tooltip } from 'antd';
import type { NamePath } from 'antd/es/form/interface';
import { createStyles } from 'antd-style';
import type { CSSProperties } from 'react';
import { useEffect, useMemo, useState } from 'react';
import { inputPlaceholder, useT } from '@/utils/i18n';
import { PAGE_QUERY_OPTIONS } from '@/utils/query';
import { fetchObject, GVRS, listNames, NO_NAMES } from '../shared/kube';
import CreatableSelect from './CreatableSelect';
import { useWizardScope } from './context';
import type { WorkloadSchedulingCustomRule } from './types';

type PodSchedulingRuleType = 'default' | 'spread' | 'centralized' | 'custom';

type PodSchedulingRuleSelectorProps = {
  label?: string;
  marginTop?: CSSProperties['marginTop'];
  name?: NamePath;
};

const createEmptyCustomRule = (): WorkloadSchedulingCustomRule => ({
  type: undefined,
  strategy: undefined,
  target: undefined,
  targetSelector: undefined,
});

const useStyles = createStyles(({ token }) => ({
  schedulingRules: {
    marginTop: `16px`,
  },
  schedulingLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: token.marginXS,
    marginBottom: `8px`,
    color: token.colorText,
    fontSize: token.fontSizeSM,
    lineHeight: token.lineHeight,
  },
  schedulingHelpIcon: {
    color: token.colorTextTertiary,
    cursor: 'help',
    fontSize: `14px`,
  },
  ruleSelect: {
    position: 'relative',
    overflow: 'visible',
    border: `1px solid ${token.colorBorder}`,
    borderRadius: token.borderRadiusSM,
    background: token.colorBgContainer,
  },
  ruleOptions: {
    position: 'absolute',
    top: 'calc(100% + 4px)',
    right: 0,
    left: 0,
    zIndex: 10,
    overflow: 'hidden',
    border: `1px solid ${token.colorBorder}`,
    borderRadius: token.borderRadiusSM,
    background: token.colorBgContainer,
    boxShadow: token.boxShadowSecondary,
  },
  ruleOption: {
    display: 'grid',
    width: '100%',
    gridTemplateColumns: 'minmax(0, 1fr) 24px',
    alignItems: 'center',
    gap: token.marginSM,
    padding: `12px 16px`,
    border: 0,
    background: 'transparent',
    color: 'inherit',
    cursor: 'pointer',
    textAlign: 'left',

    '& + &': {
      borderTop: `1px solid ${token.colorBorderSecondary}`,
    },

    '&:hover': {
      background: token.colorFillQuaternary,
    },
  },
  ruleTitle: {
    display: 'block',
    color: token.colorText,
    fontSize: token.fontSizeSM,
    fontWeight: 500,
    lineHeight: token.lineHeight,
  },
  ruleDescription: {
    display: 'block',
    marginTop: token.marginXXS,
    color: token.colorTextTertiary,
    fontSize: token.fontSizeSM,
    lineHeight: token.lineHeight,
  },
  ruleArrow: {
    justifySelf: 'end',
    color: token.colorTextSecondary,
    fontSize: token.fontSizeSM,
  },
  customRule: {
    marginTop: token.marginSM,
    padding: `15px`,
    border: `1px solid ${token.colorBorder}`,
    borderRadius: token.borderRadiusSM,
    background: token.colorBgContainer,
  },
  customRuleLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: token.marginSM,
    marginBottom: `10px`,
    color: token.colorText,
    fontSize: token.fontSizeSM,
    fontWeight: 'normal',
    lineHeight: token.lineHeight,
  },
  customRuleRow: {
    display: 'grid',
    gridTemplateColumns:
      'minmax(160px, 1fr) minmax(160px, 1fr) minmax(160px, 1fr) 32px',
    alignItems: 'center',
    gap: token.marginSM,
    padding: `6px 10px 6px 18px`,
    border: `1px solid ${token.colorBorderSecondary}`,
    borderRadius: 999,
    background: token.colorFillQuaternary,

    '& + &': {
      marginTop: token.marginSM,
    },

    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr',
      borderRadius: token.borderRadiusSM,
      padding: token.paddingSM,
    },
  },
  customRuleActions: {
    display: 'flex',
    justifyContent: 'flex-end',
    marginTop: token.marginSM,
  },
  deleteButton: {
    color: token.colorTextTertiary,

    '&:hover': {
      color: token.colorError,
    },
  },
}));

const schedulingRuleOptions: {
  titleId: string;
  value: PodSchedulingRuleType;
  descriptionId: string;
}[] = [
  {
    titleId: 'pages.k8s.forms.workload.scheduling.default',
    value: 'default',
    descriptionId: 'pages.k8s.forms.workload.scheduling.default.description',
  },
  {
    titleId: 'pages.k8s.forms.workload.scheduling.spread',
    value: 'spread',
    descriptionId: 'pages.k8s.forms.workload.scheduling.spread.description',
  },
  {
    titleId: 'pages.k8s.forms.workload.scheduling.centralized',
    value: 'centralized',
    descriptionId:
      'pages.k8s.forms.workload.scheduling.centralized.description',
  },
  {
    titleId: 'pages.k8s.forms.workload.scheduling.custom',
    value: 'custom',
    descriptionId: 'pages.k8s.forms.workload.scheduling.custom.description',
  },
];

const customTypeOptions = [
  {
    labelId: 'pages.k8s.forms.workload.scheduling.type.affinity',
    value: 'affinity',
  },
  {
    labelId: 'pages.k8s.forms.workload.scheduling.type.antiAffinity',
    value: 'antiAffinity',
  },
];

const customStrategyOptions = [
  {
    labelId: 'pages.k8s.forms.workload.scheduling.strategy.preferred',
    value: 'preferred',
  },
  {
    labelId: 'pages.k8s.forms.workload.scheduling.strategy.must',
    value: 'required',
  },
];

const PodSchedulingRuleSelector = ({
  label,
  marginTop,
  name = 'podSchedulingRule',
}: PodSchedulingRuleSelectorProps) => {
  const { styles } = useStyles();
  const t = useT();
  const form = Form.useFormInstance();
  const [open, setOpen] = useState(false);
  const { clusterId, namespace } = useWizardScope();
  const schedulingRule =
    (Form.useWatch(name, form) as PodSchedulingRuleType) || 'default';
  const workloadName = Form.useWatch('name', { form, preserve: true });
  const customRules = (Form.useWatch('podSchedulingCustomRules', form) ||
    []) as WorkloadSchedulingCustomRule[];
  const customRuleAddDisabled =
    customRules.length === 0 ||
    customRules.some((rule) => !(rule?.type && rule?.strategy && rule?.target));
  const selectedRule =
    schedulingRuleOptions.find((option) => option.value === schedulingRule) ||
    schedulingRuleOptions[0];
  // 自定义规则的目标候选：仅在选了「自定义」且已定命名空间时读取，条件变化时先清空
  const { data: deploymentNames = NO_NAMES, isFetching: deploymentLoading } =
    useQuery({
      ...PAGE_QUERY_OPTIONS,
      queryKey: [
        'k8s',
        'forms',
        'pod-scheduling',
        'deployments',
        clusterId,
        namespace,
        schedulingRule,
      ],
      enabled: schedulingRule === 'custom' && !!namespace,
      queryFn: () => listNames(clusterId, GVRS.deployment, namespace),
    });
  // 目标只列工作负载所在命名空间里的 Deployment：亲和项不写 namespaces，默认就只匹配本命名空间
  const targetNames = useMemo(
    () => deploymentNames.filter((item) => item !== workloadName?.trim()),
    [deploymentNames, workloadName],
  );

  useEffect(() => {
    // useWatch 首次渲染拿不到值：以表单里实际保存的规则为准，避免回到本步骤时覆盖已填内容
    const storedRules = form.getFieldValue('podSchedulingCustomRules') as
      | WorkloadSchedulingCustomRule[]
      | undefined;

    if (schedulingRule === 'custom' && !storedRules?.length) {
      form.setFieldValue('podSchedulingCustomRules', [createEmptyCustomRule()]);
    }
  }, [form, schedulingRule]);

  const selectRule = (value: PodSchedulingRuleType) => {
    form.setFieldValue(name, value);
    if (value === 'custom') {
      form.setFieldValue('podSchedulingCustomRules', [createEmptyCustomRule()]);
    }
    if (value !== 'custom') {
      form.setFieldValue('podSchedulingCustomRules', []);
    }
    setOpen(false);
  };

  const clearCustomRule = (index: number) => {
    form.setFieldValue(
      ['podSchedulingCustomRules', index],
      createEmptyCustomRule(),
    );
  };

  /** 选中目标后读取它的 spec.selector，亲和项按目标自己的选择器匹配其容器组 */
  const selectTargetDeployment = async (targetName: string, index: number) => {
    const selectorPath = ['podSchedulingCustomRules', index, 'targetSelector'];

    form.setFieldValue(selectorPath, undefined);
    if (!targetName || !namespace) {
      return;
    }

    const target = (await fetchObject(
      clusterId,
      GVRS.deployment,
      targetName,
      namespace,
    )) as { spec?: { selector?: Record<string, unknown> } } | undefined;
    // 读取期间目标可能已被改选
    if (
      form.getFieldValue(['podSchedulingCustomRules', index, 'target']) ===
      targetName
    ) {
      form.setFieldValue(selectorPath, target?.spec?.selector);
    }
  };

  const renderRuleOption = (
    option: (typeof schedulingRuleOptions)[number],
    showArrow: boolean,
  ) => (
    <button
      className={styles.ruleOption}
      key={option.value}
      type="button"
      onClick={() =>
        showArrow
          ? setOpen((currentOpen) => !currentOpen)
          : selectRule(option.value)
      }
    >
      <span>
        <span className={styles.ruleTitle}>{t(option.titleId)}</span>
        <span className={styles.ruleDescription}>
          {t(option.descriptionId)}
        </span>
      </span>
      {showArrow && (
        <span className={styles.ruleArrow}>
          {open ? <UpOutlined /> : <DownOutlined />}
        </span>
      )}
    </button>
  );

  return (
    <div
      className={styles.schedulingRules}
      style={marginTop !== undefined ? { marginTop } : undefined}
    >
      <div className={styles.schedulingLabel}>
        <span>{label ?? t('pages.k8s.forms.workload.scheduling.label')}</span>
        <Tooltip title={t('pages.k8s.forms.workload.scheduling.tip')}>
          <QuestionCircleOutlined className={styles.schedulingHelpIcon} />
        </Tooltip>
      </div>
      <Form.Item name={name} hidden>
        <Input placeholder={inputPlaceholder()} />
      </Form.Item>
      <div className={styles.ruleSelect}>
        {renderRuleOption(selectedRule, true)}
        {open && (
          <div className={styles.ruleOptions}>
            {schedulingRuleOptions
              .filter((option) => option.value !== selectedRule.value)
              .map((option) => renderRuleOption(option, false))}
          </div>
        )}
      </div>
      {schedulingRule === 'custom' && (
        <div className={styles.customRule}>
          <div className={styles.customRuleLabel}>
            {t('pages.k8s.forms.workload.scheduling.custom')}
          </div>
          <Form.List name="podSchedulingCustomRules">
            {(fields, { add, remove }) => (
              <>
                {fields.map((field) => (
                  <div className={styles.customRuleRow} key={field.key}>
                    <Form.Item
                      name={[field.name, 'type']}
                      rules={[
                        {
                          required: true,
                          message: t('pages.k8s.forms.common.type.required'),
                        },
                      ]}
                      style={{ marginBottom: 0 }}
                    >
                      <Select
                        options={customTypeOptions.map((option) => ({
                          label: t(option.labelId),
                          value: option.value,
                        }))}
                        showSearch={{ optionFilterProp: 'label' }}
                        placeholder={t('pages.k8s.forms.common.type.required')}
                      />
                    </Form.Item>
                    <Form.Item
                      name={[field.name, 'strategy']}
                      rules={[
                        {
                          required: true,
                          message: t(
                            'pages.k8s.forms.workload.scheduling.strategy.required',
                          ),
                        },
                      ]}
                      style={{ marginBottom: 0 }}
                    >
                      <Select
                        options={customStrategyOptions.map((option) => ({
                          label: t(option.labelId),
                          value: option.value,
                        }))}
                        showSearch={{ optionFilterProp: 'label' }}
                        placeholder={t(
                          'pages.k8s.forms.workload.scheduling.strategy.required',
                        )}
                      />
                    </Form.Item>
                    <Form.Item
                      name={[field.name, 'target']}
                      rules={[
                        {
                          required: true,
                          message: t(
                            'pages.k8s.forms.workload.scheduling.target.required',
                          ),
                        },
                      ]}
                      style={{ marginBottom: 0 }}
                    >
                      <CreatableSelect
                        disabled={!namespace}
                        items={targetNames}
                        loading={deploymentLoading}
                        notFoundContent={t(
                          'pages.k8s.forms.workload.scheduling.target.empty',
                        )}
                        placeholder={t(
                          'pages.k8s.forms.workload.scheduling.target.required',
                        )}
                        onChange={(targetValue) =>
                          selectTargetDeployment(targetValue, field.name)
                        }
                      />
                    </Form.Item>
                    <Button
                      aria-label={t(
                        'pages.k8s.forms.workload.scheduling.clearRule',
                      )}
                      className={styles.deleteButton}
                      icon={<DeleteOutlined />}
                      type="text"
                      onClick={() =>
                        fields.length > 1
                          ? remove(field.name)
                          : clearCustomRule(field.name)
                      }
                    />
                  </div>
                ))}
                <div className={styles.customRuleActions}>
                  <Button
                    disabled={customRuleAddDisabled}
                    onClick={() => add(createEmptyCustomRule())}
                  >
                    {t('pages.k8s.form.add')}
                  </Button>
                </div>
              </>
            )}
          </Form.List>
        </div>
      )}
    </div>
  );
};

export type { PodSchedulingRuleSelectorProps, PodSchedulingRuleType };
export default PodSchedulingRuleSelector;
