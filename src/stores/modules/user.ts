/**
 * 【知识点 8: Pinia 实战 - 用户状态管理】
 * 管理用户登录状态、token、用户信息、角色权限
 * 演示 Setup Store（组合式写法）—— 另一种定义 Store 的方式
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { loginAPI, getUserInfoAPI } from '@/api/modules/user'
import type { LoginParams, UserInfo } from '@/api/types'

// Setup Store 写法：用 ref/computed/function 代替 state/getters/actions
export const useUserStore = defineStore('user', () => {
  // ===== State（用 ref 定义）=====
  const token = ref<string>(localStorage.getItem('token') || '')
  const userInfo = ref<UserInfo | null>(null)
  const roles = ref<string[]>([])
  const permissions = ref<string[]>([])

  // ===== Getters（用 computed 定义）=====
  const isLoggedIn = computed(() => !!token.value)
  const userName = computed(() => userInfo.value?.name || '未登录')
  const avatar = computed(() => userInfo.value?.avatar || '')

  // ===== Actions（用普通函数定义）=====

  /** 登录 */
  async function login(params: LoginParams) {
    // 模拟登录 API 调用
    const data = await loginAPI(params)
    token.value = data.token
    localStorage.setItem('token', data.token)
    return data
  }

  /** 获取用户信息 */
  async function getUserInfo() {
    const data = await getUserInfoAPI()
    userInfo.value = data
    roles.value = data.roles
    permissions.value = data.permissions
    return data
  }

  /** 登出 */
  function logout() {
    token.value = ''
    userInfo.value = null
    roles.value = []
    permissions.value = []
    localStorage.removeItem('token')
  }

  /** 检查是否有某个权限 */
  function hasPermission(perm: string): boolean {
    return permissions.value.includes(perm) || roles.value.includes('admin')
  }

  return {
    // state
    token,
    userInfo,
    roles,
    permissions,
    // getters
    isLoggedIn,
    userName,
    avatar,
    // actions
    login,
    getUserInfo,
    logout,
    hasPermission,
  }
})
