/**
 * SystemStatusService 系统状态（只读）：程序与数据库的版本、各依赖 / 数据面是否就绪（含在线实例数与版本）、
 * 可选能力是否已配置、数据库结构版本。
 * 接口契约见 backend/core/api/system/v1/status.proto；状态与原因都是固定的码，文案在语言包里
 * （enum.system.status.*），后端新增了前端还不认识的码时原样显示。
 */
import { authRequest } from './request';

/** 一个依赖或数据面的状态 */
export interface SystemComponent {
  /** core / database / event_bus / notify / cmdb / monitor / job / job_runner / k8s / cicd / cicd_runner / provision / provision_runner / ai / telemetry */
  name: string;
  /** ok / down / not_configured / unknown */
  state: string;
  /** 原因码；state 为 ok 时为空 */
  reason?: string;
  /** 版本：数据库的服务端版本，或在线实例登记的程序版本（实例间不一致时以逗号连接）；取不到为空 */
  version?: string;
  /** 在线实例数；不按实例登记的组件（数据库、事件总线、执行节点）为 0 */
  instances?: number;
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

/** 数据库结构版本与程序内嵌迁移的比对 */
export interface SchemaStatus {
  /** ok / behind / dirty / ahead / unknown */
  state: string;
  /** 数据库当前的结构版本（已执行到的迁移编号，int64 字符串）；从未迁移过为 0 */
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
  schema?: SchemaStatus;
  /** 部署是否开启了「强制修改预置初始口令」 */
  forcePasswordChange?: boolean;
  /** 应答本次请求的 core 实例的程序版本（构建注入的版本号；没有注入时为提交号或 dev） */
  appVersion?: string;
  /** 数据库服务端版本，如 PostgreSQL 18.0；读不到为空 */
  databaseVersion?: string;
}

/** GetSystemStatusOverview 系统状态总览；各项探测由后端并发限时完成，探不出来的项报 unknown */
export async function getSystemStatusOverview(options?: {
  /** silent：失败不弹提示，由调用方自行降级 */
  silent?: boolean;
}): Promise<SystemStatusOverview> {
  return authRequest<SystemStatusOverview>('/api/v1/system/status/overview', {
    method: 'GET',
    silent: options?.silent,
  });
}
