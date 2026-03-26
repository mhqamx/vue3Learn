/**
 * 【知识点 1: TypeScript 类型定义】
 * 为 API 请求和响应定义类型，提供类型安全
 */

/** 通用 API 响应格式 */
export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
}

/** 分页请求参数 */
export interface PageParams {
  page: number
  pageSize: number
}

/** 分页响应数据 */
export interface PageResult<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

/** 登录参数 */
export interface LoginParams {
  username: string
  password: string
}

/** 登录响应 */
export interface LoginResult {
  token: string
  expires: number
}

/** 用户信息 */
export interface UserInfo {
  id: number
  name: string
  avatar: string
  email: string
  roles: string[]
  permissions: string[]
}

/** 用户列表项 */
export interface UserItem {
  id: number
  name: string
  email: string
  phone: string
  status: 0 | 1
  role: string
  createTime: string
}

/** 角色 */
export interface RoleItem {
  id: number
  name: string
  code: string
  description: string
  permissions: string[]
}

/** 菜单 */
export interface MenuItem {
  id: number
  parentId: number
  name: string
  path: string
  icon: string
  sort: number
  children?: MenuItem[]
}

/** 仪表盘统计数据 */
export interface DashboardStats {
  userCount: number
  orderCount: number
  totalSales: number
  visitCount: number
}
