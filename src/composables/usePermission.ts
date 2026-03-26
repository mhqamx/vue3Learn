/**
 * 【知识点 11: Composables - 权限判断】
 */
import { useUserStore } from '@/stores/modules/user'

export function usePermission() {
  const userStore = useUserStore()

  /** 判断是否有某个权限 */
  function hasPermission(permission: string): boolean {
    return userStore.hasPermission(permission)
  }

  /** 判断是否有某个角色 */
  function hasRole(role: string): boolean {
    return userStore.roles.includes(role)
  }

  /** 判断是否是管理员 */
  function isAdmin(): boolean {
    return userStore.roles.includes('admin')
  }

  return { hasPermission, hasRole, isAdmin }
}
