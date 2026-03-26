/**
 * 【知识点 12: 自定义指令注册入口】
 * 统一注册所有自定义指令
 */
import type { App } from 'vue'
import vPermission from './vPermission'
import vDebounce from './vDebounce'
import vCopy from './vCopy'

export function registerDirectives(app: App) {
  // app.directive() 注册全局指令
  // 第一个参数是指令名（不带 v- 前缀）
  app.directive('permission', vPermission)
  app.directive('debounce', vDebounce)
  app.directive('copy', vCopy)
}
