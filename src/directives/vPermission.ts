/**
 * 【知识点 12: 自定义指令 - 权限控制】
 *
 * 自定义指令的生命周期钩子：
 * - created: 元素创建时（DOM 未插入）
 * - beforeMount: 元素即将插入 DOM
 * - mounted: 元素已插入 DOM
 * - beforeUpdate: 元素更新前
 * - updated: 元素更新后
 * - beforeUnmount: 元素卸载前
 * - unmounted: 元素已卸载
 *
 * 使用方式：<el-button v-permission="'user:create'">新增</el-button>
 * 如果用户没有 'user:create' 权限，按钮会被移除
 */
import type { Directive, DirectiveBinding } from 'vue'
import { useUserStore } from '@/stores/modules/user'

const vPermission: Directive<HTMLElement, string | string[]> = {
  // mounted: 元素插入 DOM 后执行
  mounted(el: HTMLElement, binding: DirectiveBinding<string | string[]>) {
    checkPermission(el, binding)
  },
  // updated: 指令值更新时重新检查
  updated(el: HTMLElement, binding: DirectiveBinding<string | string[]>) {
    checkPermission(el, binding)
  },
}

function checkPermission(el: HTMLElement, binding: DirectiveBinding<string | string[]>) {
  // binding.value: 指令绑定的值
  const requiredPermissions = binding.value

  if (!requiredPermissions) return

  const userStore = useUserStore()
  const permissions = Array.isArray(requiredPermissions) ? requiredPermissions : [requiredPermissions]

  // 检查用户是否拥有所需的任意一个权限
  const hasPermission = permissions.some((p) => userStore.hasPermission(p))

  if (!hasPermission) {
    // 没有权限则移除元素
    el.parentNode?.removeChild(el)
  }
}

export default vPermission
