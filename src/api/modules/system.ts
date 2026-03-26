/**
 * 系统管理相关 API（模拟数据）
 */
import type { RoleItem, MenuItem } from '../types'

function delay<T>(data: T, ms = 300): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms))
}

/** 获取角色列表 */
export function getRoleListAPI(): Promise<RoleItem[]> {
  return delay([
    { id: 1, name: '管理员', code: 'admin', description: '系统管理员，拥有所有权限', permissions: ['*'] },
    { id: 2, name: '编辑者', code: 'editor', description: '内容编辑权限', permissions: ['user:edit'] },
    { id: 3, name: '查看者', code: 'viewer', description: '只读权限', permissions: [] },
  ])
}

/** 获取菜单列表 */
export function getMenuListAPI(): Promise<MenuItem[]> {
  return delay([
    { id: 1, parentId: 0, name: '仪表盘', path: '/dashboard', icon: 'Odometer', sort: 1 },
    {
      id: 2, parentId: 0, name: '系统管理', path: '/system', icon: 'Setting', sort: 2,
      children: [
        { id: 21, parentId: 2, name: '用户管理', path: '/system/user', icon: 'User', sort: 1 },
        { id: 22, parentId: 2, name: '角色管理', path: '/system/role', icon: 'UserFilled', sort: 2 },
        { id: 23, parentId: 2, name: '菜单管理', path: '/system/menu', icon: 'Menu', sort: 3 },
      ],
    },
  ])
}
