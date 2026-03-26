/**
 * 【知识点 9: API 模块化】
 * 按业务模块组织 API 函数，每个函数对应一个接口
 * 由于没有真实后端，这里使用模拟数据
 */
import type { LoginParams, LoginResult, UserInfo, UserItem, PageParams, PageResult } from '../types'

// ===== 模拟数据 =====
const mockUsers: UserItem[] = [
  { id: 1, name: '张三', email: 'zhangsan@example.com', phone: '13800138001', status: 1, role: 'admin', createTime: '2024-01-01' },
  { id: 2, name: '李四', email: 'lisi@example.com', phone: '13800138002', status: 1, role: 'editor', createTime: '2024-01-15' },
  { id: 3, name: '王五', email: 'wangwu@example.com', phone: '13800138003', status: 0, role: 'viewer', createTime: '2024-02-01' },
  { id: 4, name: '赵六', email: 'zhaoliu@example.com', phone: '13800138004', status: 1, role: 'editor', createTime: '2024-02-15' },
  { id: 5, name: '孙七', email: 'sunqi@example.com', phone: '13800138005', status: 1, role: 'viewer', createTime: '2024-03-01' },
]

/** 模拟异步延迟 */
function delay<T>(data: T, ms = 500): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms))
}

// ===== API 函数（模拟）=====

/** 登录 */
export function loginAPI(params: LoginParams): Promise<LoginResult> {
  // 模拟登录验证
  if (params.username === 'admin' && params.password === '123456') {
    return delay({ token: 'mock-token-admin-' + Date.now(), expires: 7200 })
  }
  if (params.username === 'user' && params.password === '123456') {
    return delay({ token: 'mock-token-user-' + Date.now(), expires: 7200 })
  }
  return Promise.reject(new Error('用户名或密码错误'))
}

/** 获取当前用户信息 */
export function getUserInfoAPI(): Promise<UserInfo> {
  const token = localStorage.getItem('token') || ''
  const isAdmin = token.includes('admin')
  return delay({
    id: isAdmin ? 1 : 2,
    name: isAdmin ? '管理员' : '普通用户',
    avatar: '',
    email: isAdmin ? 'admin@example.com' : 'user@example.com',
    roles: isAdmin ? ['admin'] : ['editor'],
    permissions: isAdmin
      ? ['user:create', 'user:edit', 'user:delete', 'role:manage', 'menu:manage']
      : ['user:edit'],
  })
}

/** 获取用户列表（分页） */
export function getUserListAPI(params: PageParams & { keyword?: string }): Promise<PageResult<UserItem>> {
  let filtered = [...mockUsers]

  // 搜索过滤
  if (params.keyword) {
    const kw = params.keyword.toLowerCase()
    filtered = filtered.filter(
      (u) => u.name.includes(kw) || u.email.includes(kw)
    )
  }

  // 分页
  const start = (params.page - 1) * params.pageSize
  const list = filtered.slice(start, start + params.pageSize)

  return delay({
    list,
    total: filtered.length,
    page: params.page,
    pageSize: params.pageSize,
  })
}

/** 创建用户 */
export function createUserAPI(data: Partial<UserItem>): Promise<UserItem> {
  const newUser: UserItem = {
    id: mockUsers.length + 1,
    name: data.name || '',
    email: data.email || '',
    phone: data.phone || '',
    status: data.status ?? 1,
    role: data.role || 'viewer',
    createTime: new Date().toISOString().split('T')[0],
  }
  mockUsers.push(newUser)
  return delay(newUser)
}

/** 更新用户 */
export function updateUserAPI(id: number, data: Partial<UserItem>): Promise<UserItem> {
  const user = mockUsers.find((u) => u.id === id)
  if (!user) return Promise.reject(new Error('用户不存在'))
  Object.assign(user, data)
  return delay(user)
}

/** 删除用户 */
export function deleteUserAPI(id: number): Promise<void> {
  const index = mockUsers.findIndex((u) => u.id === id)
  if (index > -1) mockUsers.splice(index, 1)
  return delay(undefined)
}
