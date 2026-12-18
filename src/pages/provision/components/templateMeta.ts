/** 资源模板的枚举元数据：分类、执行器校验的结果、实时候选项的查询。 */
import type {
  ProvisionOptionsQuery,
  ProvisionTemplateCategory,
  ProvisionTemplateVersion,
  ProvisionValidateStatus,
} from '@/services/provision/typings';
import type { EnumMeta } from '@/utils/i18n';

const E = 'pages.provision.enum';

export const CATEGORY_META: Record<
  ProvisionTemplateCategory,
  { textId: string }
> = {
  compute: { textId: `${E}.category.compute` },
  database: { textId: `${E}.category.database` },
  network: { textId: `${E}.category.network` },
  storage: { textId: `${E}.category.storage` },
  cache: { textId: `${E}.category.cache` },
  other: { textId: `${E}.category.other` },
};

export const VALIDATE_STATUS_META: EnumMeta<ProvisionValidateStatus> = {
  none: { textId: `${E}.validateStatus.none`, status: 'Default' },
  pending: { textId: `${E}.validateStatus.pending`, status: 'Processing' },
  passed: { textId: `${E}.validateStatus.passed`, status: 'Success' },
  failed: { textId: `${E}.validateStatus.failed`, status: 'Error' },
};

/** 版本的校验结果；后端没给（旧数据）按未校验 */
export const validateStatusOf = (
  version?: Pick<ProvisionTemplateVersion, 'validateStatus'>,
): ProvisionValidateStatus => version?.validateStatus || 'none';

export const OPTIONS_QUERY_META: Record<
  ProvisionOptionsQuery,
  { textId: string }
> = {
  zones: { textId: `${E}.optionsQuery.zones` },
  instance_types: { textId: `${E}.optionsQuery.instance_types` },
  images: { textId: `${E}.optionsQuery.images` },
  vpcs: { textId: `${E}.optionsQuery.vpcs` },
  vswitches: { textId: `${E}.optionsQuery.vswitches` },
  security_groups: { textId: `${E}.optionsQuery.security_groups` },
};

/**
 * 查询可依赖哪一种取值的变量（与后端一致）：规格与镜像可依赖取值为可用区的变量，子网与安全组依赖取值为
 * 专有网络标识的变量；空 = 不依赖。
 */
export const OPTIONS_QUERY_PARAM: Record<
  ProvisionOptionsQuery,
  'zone' | 'vpc' | ''
> = {
  zones: '',
  instance_types: 'zone',
  images: 'zone',
  vpcs: '',
  vswitches: 'vpc',
  security_groups: 'vpc',
};

/** 与后端校验一致的上限 */
export const TEMPLATE_FORM_LIMITS = {
  groupMax: 64,
  patternMax: 512,
  stringMax: 4096,
  collectionMax: 1000,
  conditionValues: 50,
  applyRoles: 50,
  priceItems: 200,
  priceEntries: 500,
  optionItems: 2000,
} as const;

export const CURRENCY_REGEX = /^[A-Z]{3}$/;
/** 月费用：非负十进制，至多两位小数（单位是币种的主单位，如元） */
export const MONEY_REGEX = /^\d{1,13}(\.\d{1,2})?$/;
