/**
 * 日志与链路追踪域请求包装（公共内核见 @/services/system/domainRequest）：
 * 1. 查询串里的数组按「重复键」序列化，与后端 repeated 查询参数的绑定方式一致；
 * 2. 错误提示按后端的 TELEMETRY_* reason 映射成当前语言的文案（后端 message 是英文）；
 *    不认识的 reason 回退到后端 message。
 */
import { createDomainRequest } from '@/services/system/domainRequest';

const domain = createDomainRequest({
  reasonPrefix: 'pages.telemetry.error',
  /**
   * 有对应文案的错误码（后端 telemetry.v1.ErrorReason，文案键 pages.telemetry.error.<reason>）。
   * true = 后端 message 带有具体原因（哪一项不合法、被谁引用、后端返回了什么），附在文案之后。
   */
  reasonsWithDetail: {
    TELEMETRY_PLANE_UNAVAILABLE: false,
    TELEMETRY_FORBIDDEN: false,
    TELEMETRY_VERSION_CONFLICT: false,
    TELEMETRY_NOT_IMPLEMENTED: false,
    TELEMETRY_NOT_FOUND: false,
    TELEMETRY_INVALID_ARGUMENT: true,
    TELEMETRY_NAME_EXISTS: false,
    TELEMETRY_SECRET_UNAVAILABLE: false,
    TELEMETRY_SECRET_REQUIRED: false,
    TELEMETRY_DATASOURCE_NOT_FOUND: false,
    TELEMETRY_DATASOURCE_NAME_EXISTS: false,
    TELEMETRY_DATASOURCE_IN_USE: true,
    TELEMETRY_DATASOURCE_DISABLED: false,
    TELEMETRY_DATASOURCE_UNREACHABLE: true,
    TELEMETRY_DATASOURCE_ADDRESS_BLOCKED: false,
    TELEMETRY_QUERY_INVALID: true,
    TELEMETRY_QUERY_TIMEOUT: false,
    TELEMETRY_RANGE_TOO_LARGE: true,
    TELEMETRY_SCOPE_DENIED: false,
    TELEMETRY_SCOPE_TOO_COMPLEX: false,
    TELEMETRY_BUSY: false,
    TELEMETRY_UNSUPPORTED: true,
    TELEMETRY_AUDIT_UNAVAILABLE: false,
  },
  // 401 且令牌仍保留（刷新令牌遇到暂时性故障）时补一句「请求失败，请重试」
  retryHintOn401: true,
});

/** reason + 后端 message → 当前语言的提示（查询审计里的失败原因也用它）；不认识的 reason 原样返回后端 message */
export const telemetryReasonText = domain.reasonText;

export { getErrorReason } from '@/services/system/domainRequest';

/** 请求失败的提示文案：TELEMETRY_* reason 取对应文案，其余沿用后端 message */
export const getTelemetryErrorMessage = domain.getErrorMessage;

export const telemetryRequest = domain.request;
