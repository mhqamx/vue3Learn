/**
 * 【知识点 8: Pinia 插件开发 - 持久化】
 * Pinia 插件通过 pinia.use() 注册
 * 插件可以拦截 store 的创建，添加额外功能
 * 这里实现了一个简易的 localStorage 持久化插件
 */
import type { PiniaPluginContext } from 'pinia'
import { toRaw } from 'vue'

export function createPersistedState() {
  return (context: PiniaPluginContext) => {
    const { store } = context
    const storageKey = `pinia_${store.$id}`

    // 从 localStorage 恢复状态
    const savedState = localStorage.getItem(storageKey)
    if (savedState) {
      try {
        store.$patch(JSON.parse(savedState))
      } catch (e) {
        console.warn(`[Pinia持久化] 恢复 ${store.$id} 状态失败:`, e)
      }
    }

    // $subscribe: 监听 state 变化，自动保存到 localStorage
    store.$subscribe(
      (_mutation, state) => {
        localStorage.setItem(storageKey, JSON.stringify(toRaw(state)))
      },
      { detached: true } // detached: 组件卸载后仍然保持监听
    )
  }
}
