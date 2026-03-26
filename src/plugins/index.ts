/**
 * 【知识点 13: 插件统一注册】
 */
import type { App } from 'vue'
import { setupElementPlus } from './elementPlus'
import { permissionPlugin } from './permission'
import pinia from '@/stores'
import router from '@/router'
import i18n from '@/i18n'
import { registerDirectives } from '@/directives'

export function setupPlugins(app: App) {
  // 注册 Pinia 状态管理
  app.use(pinia)
  // 注册路由
  app.use(router)
  // 注册国际化
  app.use(i18n)
  // 注册 Element Plus
  setupElementPlus(app)
  // 注册自定义权限插件
  app.use(permissionPlugin)
  // 注册自定义指令
  registerDirectives(app)
}
