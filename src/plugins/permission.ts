/**
 * 【知识点 13: 自定义插件开发】
 *
 * Vue 插件是一个包含 install 方法的对象
 * install 方法接收 app 实例作为参数
 *
 * 插件可以做的事情：
 * 1. app.config.globalProperties: 添加全局属性/方法
 * 2. app.component: 注册全局组件
 * 3. app.directive: 注册全局指令
 * 4. app.provide: 注入全局依赖
 */
import type { App } from 'vue'
import { useUserStore } from '@/stores/modules/user'

// 权限插件
export const permissionPlugin = {
  install(app: App) {
    // 1. 添加全局方法 $hasPermission
    // 在模板中可以通过 $hasPermission('user:create') 判断权限
    app.config.globalProperties.$hasPermission = (permission: string): boolean => {
      const userStore = useUserStore()
      return userStore.hasPermission(permission)
    }

    // 2. 注入全局依赖（可通过 inject 获取）
    app.provide('checkPermission', (permission: string): boolean => {
      const userStore = useUserStore()
      return userStore.hasPermission(permission)
    })
  },
}

// TypeScript 类型扩展，让 $hasPermission 有类型提示
declare module 'vue' {
  interface ComponentCustomProperties {
    $hasPermission: (permission: string) => boolean
  }
}
