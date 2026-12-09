/**
 * 通知域请求包装（公共内核见 @/services/system/domainRequest）：错误提示按后端的 NOTIFY_* reason
 * 映射成当前语言的文案，不认识的 reason 回退到后端 message。
 * 目前只有「人工触发的真实投递」（渠道测试、事件重发）经它发出，其余接口仍直接用 authRequest。
 */
import { createDomainRequest } from '@/services/system/domainRequest';

const domain = createDomainRequest({
  reasonPrefix: 'pages.notify.error',
  reasonsWithDetail: {
    // 渠道测试与事件重发共用：同一渠道 / 同一事件 NOTIFY_MANUAL_SEND_COOLDOWN_S 秒内只能发一次
    NOTIFY_TEST_TOO_FREQUENT: false,
  },
  retryHintOn401: true,
});

/**
 * 渠道测试、事件重发的最小间隔（秒）：后端 biz.TestEventCooldown / biz.ReplayCooldown，
 * 改动时两边一起改。
 */
export const NOTIFY_MANUAL_SEND_COOLDOWN_S = 10;

export { getErrorReason } from '@/services/system/domainRequest';

/** 请求失败的提示文案：NOTIFY_* reason 取对应文案，其余沿用后端 message */
export const getNotifyErrorMessage = domain.getErrorMessage;

export const notifyRequest = domain.request;
