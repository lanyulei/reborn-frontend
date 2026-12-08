/**
 * SystemStatusService 系统状态与开箱引导（只读）：各依赖 / 数据面是否就绪、可选能力是否已配置、
 * 数据库结构版本，以及「装好之后还差哪几步」的上手清单。
 * 接口契约见 backend/core/api/system/v1/status.proto；状态与原因都是固定的码，文案在语言包里
 * （enum.system.status.*），后端新增了前端还不认识的码时原样显示。
 */
import { authRequest } from './request';

/** 一个依赖或数据面的状态 */
export interface SystemComponent {
  /** database / event_bus / notify / cmdb / monitor / job / k8s / ai */
  name: string;
  /** ok / down / not_configured / unknown */
  state: string;
  /** 原因码；state 为 ok 时为空 */
  reason?: string;
}

/** 一项可选能力是否已配置 */
export interface SystemFeature {
  /** llm / knowledge_embedding / knowledge_rerank */
  name: string;
  /** enabled / disabled / unknown */
  state: string;
  /** 原因码；state 为 enabled 时为空 */
  reason?: string;
}

/** 上手清单的一项 */
export interface OnboardingItem {
  key: string;
  /** 是否已完成；unknown 为 true 时无意义 */
  done?: boolean;
  /** 本次没查出来（查询失败或超时） */
  unknown?: boolean;
}

/** 数据库结构版本与程序内嵌迁移的比对 */
export interface SchemaStatus {
  /** ok / behind / dirty / ahead / unknown */
  state: string;
  /** 数据库当前版本（int64 字符串）；从未迁移过为 0 */
  dbVersion?: string;
  /** 程序内嵌迁移的最高版本（int64 字符串） */
  binaryVersion?: string;
  /** 尚未执行的迁移个数 */
  pending?: number;
  /** 版本表的 dirty 标记 */
  dirty?: boolean;
}

export interface SystemStatusOverview {
  components?: SystemComponent[];
  features?: SystemFeature[];
  onboarding?: OnboardingItem[];
  schema?: SchemaStatus;
  /** 部署是否开启了「强制修改预置初始口令」 */
  forcePasswordChange?: boolean;
}

/** GetSystemStatusOverview 系统状态总览；各项探测由后端并发限时完成，探不出来的项报 unknown */
export async function getSystemStatusOverview(options?: {
  /** silent：失败不弹提示，由调用方自行降级（首页的上手清单卡片） */
  silent?: boolean;
}): Promise<SystemStatusOverview> {
  return authRequest<SystemStatusOverview>('/api/v1/system/status/overview', {
    method: 'GET',
    silent: options?.silent,
  });
}
