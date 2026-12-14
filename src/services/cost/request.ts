/**
 * 成本管理域请求包装（公共内核见 @/services/system/domainRequest）：
 * 错误提示按后端的 COST_* reason 映射成当前语言的文案（后端 message 是英文）；不认识的 reason 回退到后端 message。
 */
import { createDomainRequest } from '@/services/system/domainRequest';

const domain = createDomainRequest({
  reasonPrefix: 'pages.cost.error',
  /**
   * 有对应文案的错误码（后端 cost.v1.ErrorReason，文案键 pages.cost.error.<reason>）。
   * true = 后端 message 带有具体原因（哪一项不合法、厂商返回了什么、文件第几行），附在文案之后。
   */
  reasonsWithDetail: {
    COST_NOT_FOUND: false,
    COST_INVALID_ARGUMENT: true,
    COST_NAME_EXISTS: false,
    COST_VERSION_CONFLICT: false,
    COST_FORBIDDEN: false,
    COST_SECRET_UNAVAILABLE: false,
    COST_SECRET_REQUIRED: false,
    COST_PROVIDER_REJECTED: true,
    COST_PROVIDER_UNAVAILABLE: true,
    COST_ACCOUNT_IN_USE: false,
    COST_ACCOUNT_NOT_SYNCABLE: false,
    COST_IMPORT_REJECTED: true,
    COST_PERIOD_LOCKED: true,
    COST_PERIOD_BUSY: true,
  },
  retryHintOn401: true,
});

export { getErrorReason } from '@/services/system/domainRequest';

/** 请求失败的提示文案：COST_* reason 取对应文案，其余沿用后端 message */
export const getCostErrorMessage = domain.getErrorMessage;

export const costRequest = domain.request;
