/**
 * 【知识点 7+8: 动态路由 + Pinia】
 * 根据用户角色动态生成可访问的路由
 * 配合 router.addRoute() 实现权限控制
 */
import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { RouteRecordRaw } from 'vue-router'
import { dynamicRoutes } from '@/router/dynamicRoutes'

export const usePermissionStore = defineStore('permission', () => {
  const accessRoutes = ref<RouteRecordRaw[]>([])
  const isRoutesGenerated = ref(false)

  /** 根据角色过滤动态路由 */
  function generateRoutes(roles: string[]): RouteRecordRaw[] {
    let filtered: RouteRecordRaw[]

    if (roles.includes('admin')) {
      // admin 拥有所有路由
      filtered = dynamicRoutes
    } else {
      // 其他角色根据 meta.roles 过滤
      filtered = filterRoutes(dynamicRoutes, roles)
    }

    accessRoutes.value = filtered
    isRoutesGenerated.value = true
    return filtered
  }

  function resetRoutes() {
    accessRoutes.value = []
    isRoutesGenerated.value = false
  }

  return { accessRoutes, isRoutesGenerated, generateRoutes, resetRoutes }
})

/** 递归过滤路由 */
function filterRoutes(routes: RouteRecordRaw[], roles: string[]): RouteRecordRaw[] {
  const result: RouteRecordRaw[] = []

  routes.forEach((route) => {
    const tmp = { ...route }
    if (hasPermission(roles, tmp)) {
      if (tmp.children) {
        tmp.children = filterRoutes(tmp.children, roles)
      }
      result.push(tmp)
    }
  })

  return result
}

function hasPermission(roles: string[], route: RouteRecordRaw): boolean {
  if (route.meta?.roles) {
    return roles.some((role) => (route.meta!.roles as string[]).includes(role))
  }
  return true // 没有设置 roles 的路由默认可访问
}
