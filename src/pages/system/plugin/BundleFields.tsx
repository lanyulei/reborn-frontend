import { ProFormDigit, ProFormTextArea } from '@ant-design/pro-components';
import { Col } from 'antd';
import type React from 'react';
import { SectionTitle } from '@/components/SectionTitle';
import { FULL } from '@/constants/layout';
import { useT } from '@/utils/i18n';
import { PLUGIN_LIMIT_KEYS, PLUGIN_LIMIT_RANGE } from './model';

/** 三列栅格：上限各项一行三个 */
const THIRD = { span: 8 } as const;

/**
 * 编辑插件包的字段：资源与调用上限 + 备注。
 * 版本、文件、插件清单来自插件自带的清单，这里不能改——升级走「待登记」里的文件。
 */
export const BundleFields: React.FC = () => {
  const t = useT();
  return (
    <>
      <Col span={24}>
        <SectionTitle style={{ margin: '0 0 12px' }}>
          {t('pages.system.plugin.section.limits')}
        </SectionTitle>
      </Col>
      {PLUGIN_LIMIT_KEYS.map((key) => {
        const [min, max] = PLUGIN_LIMIT_RANGE[key];
        return (
          <ProFormDigit
            key={key}
            name={key}
            label={t(`pages.system.plugin.limit.${key}`)}
            colProps={THIRD}
            tooltip={t(`pages.system.plugin.limit.${key}.tooltip`)}
            placeholder={t(`pages.system.plugin.limit.${key}.default`)}
            min={min}
            max={max}
            fieldProps={{ precision: key === 'cpus' ? 2 : 0 }}
          />
        );
      })}
      <ProFormTextArea
        name="remark"
        label={t('pages.system.plugin.form.remark')}
        colProps={FULL}
        fieldProps={{ rows: 2, maxLength: 255, showCount: true }}
      />
    </>
  );
};

export default BundleFields;
