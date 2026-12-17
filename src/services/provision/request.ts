/**
 * 资源编排域请求包装（公共内核见 @/services/system/domainRequest）：
 * 错误提示按后端的 PROVISION_* reason 映射成当前语言的文案（后端 message 是英文）；不认识的 reason 回退到后端 message。
 */
import { createDomainRequest } from '@/services/system/domainRequest';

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
  },
  retryHintOn401: true,
});

export {
  getErrorReason,
  getErrorStatus,
} from '@/services/system/domainRequest';

/** 请求失败的提示文案：PROVISION_* reason 取对应文案，其余沿用后端 message */
export const getProvisionErrorMessage = domain.getErrorMessage;

export const provisionRequest = domain.request;
