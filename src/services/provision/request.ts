/**
 * 资源编排域请求包装（公共内核见 @/services/system/domainRequest）：
 * 错误提示按后端的 PROVISION_* reason 映射成当前语言的文案（后端 message 是英文）；不认识的 reason 回退到后端 message。
 */
import { history } from '@umijs/max';
import { createElement } from 'react';
import {
  createDomainRequest,
  type DomainRequestOptions,
  getErrorReason,
} from '@/services/system/domainRequest';
import { message } from '@/utils/feedback';
import { t } from '@/utils/i18n';

const domain = createDomainRequest({
  reasonPrefix: 'pages.provision.error',
  /**
   * 有对应文案的错误码（后端 provision.v1.ErrorReason，文案键 pages.provision.error.<reason>）。
   * true = 后端 message 带有具体原因（哪个变量、哪条规则、还要等多久），附在文案之后。
   */
  reasonsWithDetail: {
    PROVISION_NOT_FOUND: false,
    PROVISION_INVALID_ARGUMENT: true,
    PROVISION_NAME_EXISTS: false,
    PROVISION_VERSION_CONFLICT: false,
    PROVISION_SECRET_UNAVAILABLE: false,
    PROVISION_IN_USE: true,
    PROVISION_TEMPLATE_REJECTED: true,
    PROVISION_TEMPLATE_DISABLED: false,
    // 平台打开了「只接受校验通过的模板」而这一版没有通过执行器校验（message 里有版本与校验状态）
    PROVISION_TEMPLATE_NOT_VALIDATED: true,
    PROVISION_VARIABLES_INVALID: true,
    PROVISION_REFERENCE_INVALID: true,
    PROVISION_STACK_BUSY: false,
    PROVISION_STACK_STATE: true,
    PROVISION_FENCED: true,
    PROVISION_RUN_STATE: true,
    PROVISION_PLAN_STATE: true,
    PROVISION_APPROVAL_FORBIDDEN: true,
    PROVISION_ALREADY_VOTED: false,
    PROVISION_PERMIT_STATE: true,
    PROVISION_PENDING_STATE_STATE: false,
    PROVISION_STATE_RESTORE_STATE: false,
    PROVISION_DRIFT_STATE: true,
    PROVISION_CONFIRM_MISMATCH: false,
    // 数据范围：能看但档位不够改（message 里有要哪一档、现在是哪一档）
    PROVISION_FORBIDDEN: true,
    PROVISION_PLANE_UNAVAILABLE: false,
    PROVISION_RATE_LIMITED: false,
    // 栈上有待审核的未采纳状态：计划、状态同步、迁出、状态恢复、拆分合并、迁入都可能返回（提示里带跳转，见下）
    PROVISION_PENDING_STATE_OPEN: false,
    // 三期功能的总开关（provision.phase3_enabled）没有打开
    PROVISION_FEATURE_DISABLED: false,
  },
  retryHintOn401: true,
});

export {
  getErrorReason,
  getErrorStatus,
} from '@/services/system/domainRequest';

/** 请求失败的提示文案：PROVISION_* reason 取对应文案，其余沿用后端 message */
export const getProvisionErrorMessage = domain.getErrorMessage;

/**
 * 资源编排域的请求：失败时提示本域的本地化文案。
 * 栈上有待审核的未采纳状态（PROVISION_PENDING_STATE_OPEN）时，提示后面带上去「未采纳的状态」页的链接——
 * 哪个入口返回的都在这里统一处理。
 */
export const provisionRequest = async <T>(
  url: string,
  options: DomainRequestOptions = {},
): Promise<T> => {
  try {
    return await domain.request<T>(url, options);
  } catch (error) {
    if (
      !options.silent &&
      getErrorReason(error) === 'PROVISION_PENDING_STATE_OPEN'
    ) {
      // 与请求层刚给出的那条提示同一个 key：原地换成带链接的
      const text = getProvisionErrorMessage(error);
      message.errorWith(
        text,
        createElement(
          'span',
          null,
          text,
          ' ',
          createElement(
            'a',
            { onClick: () => history.push('/provision/pending-state') },
            t('pages.provision.pendingState.goto'),
          ),
        ),
      );
    }
    throw error;
  }
};
