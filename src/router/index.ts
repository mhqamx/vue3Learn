/**
 * 【知识点 7: Vue Router 4 - 路由实例与守卫】
 *
 * 核心功能：
 * - createRouter: 创建路由实例
 * - createWebHistory: 使用 HTML5 History 模式
 * - beforeEach: 全局前置守卫（登录校验、权限判断）
 * - afterEach: 全局后置守卫（设置页面标题、NProgress）
 */
import { createRouter, createWebHistory } from 'vue-router'
import NProgress from 'nprogress'
import 'nprogress/nprogress.css'
import routes from './routes'
import { useUserStore } from '@/stores/modules/user'
import { usePermissionStore } from '@/stores/modules/permission'

// 配置 NProgress
NProgress.configure({ showSpinner: false })

const router = createRouter({
  // 路由模式：HTML5 History（URL 无 # 号）
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  // 滚动行为：每次导航都回到顶部
  scrollBehavior() {
    return { top: 0 }
  },
})

// 不需要登录就能访问的白名单路径
const whiteList = ['/login', '/403']

// ===== 全局前置守卫 =====
router.beforeEach(async (to, _from, next) => {
  NProgress.start()

  const userStore = useUserStore()
  const permissionStore = usePermissionStore()

  // 1. 已登录
  if (userStore.token) {
    if (to.path === '/login') {
      // 已登录访问登录页，重定向到首页
      next({ path: '/' })
    } else {
      // 检查是否已获取用户信息
      if (!userStore.userInfo) {
        try {
          // 获取用户信息
          await userStore.getUserInfo()

          // 生成动态路由
          if (!permissionStore.isRoutesGenerated) {
            const accessRoutes = permissionStore.generateRoutes(userStore.roles)
            // 动态添加路由
            accessRoutes.forEach((route) => {
              router.addRoute('/', route) // 将动态路由添加为主布局的子路由
            })
            // 路由添加后重新导航，确保能匹配到新路由
            next({ ...to, replace: true })
            return
          }
        } catch (error) {
          // 获取用户信息失败，清除 token 并跳转登录页
          userStore.logout()
          next(`/login?redirect=${to.path}`)
          return
        }
      }
      next()
    }
  }
  // 2. 未登录
  else {
    if (whiteList.includes(to.path) || to.meta.requiresAuth === false) {
      next()
    } else {
      // 将目标路径作为 query 参数，登录后可以重定向回来
      next(`/login?redirect=${to.path}`)
    }
  }
})

// ===== 全局后置守卫 =====
router.afterEach((to) => {
  NProgress.done()
  // 设置页面标题
  document.title = `${to.meta.title || ''} - ${import.meta.env.VITE_APP_TITLE}`
})

export default router
