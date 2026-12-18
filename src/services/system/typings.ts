/**
 * monitor core API 类型定义
 * 来源：backend/core/api/openapi.swagger.json（proto 生成，出参 camelCase，int64 为 string）
 */

/** 角色状态：1=启用 0=禁用 */
export type RoleStatus = 0 | 1;

/** 用户状态：1=可用 2=停用 3=暂停 4=离职 */
export type UserStatus = 1 | 2 | 3 | 4;

export type Gender = 'male' | 'female' | 'unknown';

/** Role 角色实体（出参）；权限授权另见 GET /role/{id}/permission */
export interface SystemRole {
  id: string;
  name: string;
  code: string;
  status: RoleStatus;
  /** 可管理的通知 biz 列表；空 = 不限。用户可管范围 = 启用角色 scope 并集，任一角色不限即不限 */
  bizScope?: string[];
  /** 内置角色（迁移预置）：不可删除，编辑/授权仅超管；新建用户自动绑定且不可解绑 */
  builtin?: boolean;
  createTime?: string;
  updateTime?: string;
}

/** RoleGrant 角色三类直接授权（GET/PUT /role/{id}/permission 的出入参） */
export interface RoleGrant {
  /** 菜单（页面）码，如 system.user；仅控前端页面可见性，不产生接口授权 */
  menus: string[];
  /** 页面元素码，如 system.user.create；仅控前端元素可见性，不产生接口授权 */
  elements: string[];
  /** 接口操作 code（稳定权限码，形如 system.user.list_users，取自 /system/operations）直接授权——后端接口校验只认此项 */
  apis: string[];
  /** 角色的更新时间（仅出参）：保存授权时作为编辑基线回传，用于检测并发修改 */
  updateTime?: string;
}

/** Operation 可授权接口操作条目（权限目录内联） */
export interface Operation {
  /** proto full method，如 /system.v1.UserService/CreateUser；仅供展示与排查 */
  name: string;
  /** 操作稳定标识（proto 上声明的权限码，形如 <域>.<服务>.<动作>）；授权存储与回传统一用此值 */
  code: string;
  /** 中文显示名（取自 rpc 的 system.v1.title 注解），恒中文 */
  title: string;
  /** HTTP 接口地址（rpc 的 google.api.http 主绑定，如 /api/v1/system/user；未标注为空串） */
  path: string;
  /** HTTP 接口方法 GET/POST/PUT/DELETE/PATCH（custom 绑定为自定义方法名；未标注为空串） */
  method: string;
}

/** CatalogElement 目录页面元素及其绑定的接口 */
export interface CatalogElement {
  code: string;
  name: string;
  operations: Operation[];
}

/** CatalogMenu 目录菜单：页面默认接口 + 页面元素清单 */
export interface CatalogMenu {
  code: string;
  name: string;
  defaultOperations: Operation[];
  elements: CatalogElement[];
}

/** SystemConfig 系统全局配置（GET/PUT /system/config 的出入参） */
export interface SystemConfig {
  /** 系统标题（顶栏/标签页/登录页），空串表示未配置（前端回退默认） */
  title: string;
  /** 系统子标题，空串表示未配置 */
  subTitle: string;
  /** 系统 logo 图片 URL，空串表示未配置 */
  logo: string;
  /** 页脚文案，空串表示未配置 */
  footer: string;
}

/** 部门状态：1=启用 0=停用 */
export type DeptStatus = 0 | 1;

/** DeptLeader 部门负责人（用户展示信息的只读视图） */
export interface DeptLeader {
  userId: string;
  username: string;
  nickname: string;
  /** 头像地址；空 = 未设置 */
  avatar?: string;
  /** 用户状态；非可用的负责人在流程中会被跳过 */
  status: UserStatus;
}

/** Dept 部门实体（出参） */
export interface SystemDept {
  id: string;
  /** 上级部门 ID；空 = 根部门 */
  parentId?: string;
  name: string;
  /** 部门编码；空 = 未设置 */
  code?: string;
  /** 同级排序值，升序 */
  sort?: number;
  status: DeptStatus;
  description?: string;
  /** 部门负责人，按配置顺序 */
  leaders?: DeptLeader[];
  /** 直属成员数（不含下级部门） */
  memberCount?: number;
  createTime?: string;
  updateTime?: string;
}

/** UserDept 用户所属部门（主部门在前） */
export interface UserDept {
  id: string;
  name: string;
  isPrimary?: boolean;
}

/** DeptMember 部门成员（最小披露的用户视图） */
export interface DeptMember {
  id: string;
  username: string;
  nickname: string;
  avatar?: string;
  status: UserStatus;
  /** 该用户的全部所属部门（主部门在前） */
  depts?: UserDept[];
}

/** UserDeptAssignment 用户所属部门整组替换载荷（空列表 = 不属于任何部门） */
export interface UserDeptAssignment {
  /** 所属部门 ID 全集，去重、最多 20 个 */
  deptIds: string[];
  /** 主部门 ID，须在 deptIds 内；不传时取第一个 */
  primaryDeptId?: string;
}

/** User 用户实体（出参，不含密码） */
export interface SystemUser {
  id: string;
  username: string;
  nickname: string;
  email?: string;
  phone?: string;
  gender: Gender;
  isAdmin: boolean;
  status: UserStatus;
  /** 头像地址；空 = 未设置 */
  avatar?: string;
  /** 所属部门（主部门在前）；仅用户详情与用户列表填充 */
  depts?: UserDept[];
  /** 是否已开启登录二次验证；仅用户详情与用户列表填充 */
  mfaEnabled?: boolean;
  /** 机器账号（内置种子写入，只读）：不能交互登录、不适用强制二次验证 */
  machine?: boolean;
  createTime?: string;
  updateTime?: string;
}

/**
 * 登录结果：1=成功 2=用户不存在 3=密码错误 4=账号禁用 5=签发令牌失败
 * 6=登录被锁定（失败次数过多的锁定期内的尝试，每轮锁定记一条，没有做口令校验）。
 * 7=第三方登录未完成（跳转授权的状态无效 / 过期，或向身份源换取身份失败；这时没有登录名）。
 * 8=二次验证未通过（口令或外部身份已通过，第二步的动态口令 / 恢复码 / 通行密钥没有通过）。
 * 对外登录接口 2/3 统一口径防枚举，细分值仅供审计检索。
 */
export type LoginLogResult = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

/** LoginLog 登录日志实体（append-only 审计，由登录链路自动落库，无写接口） */
export interface LoginLog {
  /** 日志唯一标识（UUIDv7） */
  id: string;
  /** 用户 ID；用户不存在的失败尝试为空串 */
  userId: string;
  /** 尝试的登录名原文 */
  username: string;
  result: LoginLogResult;
  /** 客户端 IP，未取到为空串 */
  ip: string;
  /** 客户端 User-Agent，未取到为空串 */
  userAgent: string;
  /** 登录尝试时间 */
  createTime?: string;
}

/** 通用分页查询参数 */
export interface PageQuery {
  /** 页码，从 1 开始 */
  page?: number;
  /** 每页数量，1-100 */
  pageSize?: number;
  /** 关键字，模糊匹配 */
  keyword?: string;
}

/** 分页响应（total 为 int64 字符串） */
export interface PagedResult<T> {
  items: T[];
  total: string;
}


/** 身份源类型：ldap 走账号口令表单，其余走跳转授权 */
export type IdentityProviderType =
  | 'oidc'
  | 'ldap'
  | 'feishu'
  | 'dingtalk'
  | 'wecom';

/** IdentityProviderConfig 身份源的非密钥配置；各类型只用到其中一部分字段 */
export interface IdentityProviderConfig {
  /** OIDC 的 client_id、飞书的 App ID、钉钉的 Client ID */
  clientId?: string;
  /** OIDC 签发方地址（https://…） */
  issuer?: string;
  /** OIDC 申请的范围，空格分隔；缺省 openid profile email */
  scopes?: string;
  /** OIDC 自动建号时取登录名的声明；缺省 preferred_username */
  usernameClaim?: string;
  /** 企业微信的 CorpID、钉钉的 CorpId */
  corpId?: string;
  /** 企业微信自建应用的 AgentId */
  agentId?: string;
  /** ldap://host:389 或 ldaps://host:636 */
  ldapUrl?: string;
  ldapStartTls?: boolean;
  /** 不校验服务器证书（有被中间人冒充的风险） */
  ldapSkipVerify?: boolean;
  ldapBindDn?: string;
  ldapBaseDn?: string;
  /** 必须含占位符 {username} */
  ldapUserFilter?: string;
  ldapUsernameAttr?: string;
  ldapNameAttr?: string;
  ldapEmailAttr?: string;
}

/** IdentityProvider 身份源实体（出参）；密钥不返回，只有 hasSecret */
export interface IdentityProvider {
  id: string;
  code: string;
  name: string;
  type: IdentityProviderType;
  enabled: boolean;
  /** 登录页上的排序，小的在前 */
  sort: number;
  /** 外部账号没有绑定本地用户时是否自动建号 */
  autoCreate: boolean;
  /** 没有绑定时是否按已验证的邮箱关联已有本地用户 */
  matchEmail: boolean;
  config?: IdentityProviderConfig;
  hasSecret: boolean;
  /** 已绑定的账号数（int64 字符串） */
  identityCount?: string;
  createTime?: string;
  updateTime?: string;
}

/** LoginProvider 登录页上的一个身份源（匿名可读） */
export interface LoginProvider {
  code: string;
  name: string;
  type: IdentityProviderType;
}

/** MyIdentity 当前用户在一个身份源下的绑定情况 */
export interface MyIdentity {
  /** 身份源编码 */
  provider: string;
  name: string;
  type: IdentityProviderType;
  bound: boolean;
  /** 已绑定的外部账号显示名；未绑定为空 */
  displayName?: string;
  bindTime?: string;
  lastLoginTime?: string;
}
