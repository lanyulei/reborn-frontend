import type { IdentityProviderType } from '@/services/system/typings';

/** 身份源类型的显示名（文案见 locales 的 pages.system.identity.type.*）与选项顺序 */
export const IDENTITY_TYPE_META: Record<
  IdentityProviderType,
  { textId: string }
> = {
  oidc: { textId: 'pages.system.identity.type.oidc' },
  ldap: { textId: 'pages.system.identity.type.ldap' },
  feishu: { textId: 'pages.system.identity.type.feishu' },
  dingtalk: { textId: 'pages.system.identity.type.dingtalk' },
  wecom: { textId: 'pages.system.identity.type.wecom' },
};

export const IDENTITY_TYPE_ORDER: readonly IdentityProviderType[] = [
  'oidc',
  'ldap',
  'feishu',
  'dingtalk',
  'wecom',
];
