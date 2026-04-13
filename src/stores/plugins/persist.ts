/**
 * 【知识点 8: Pinia 插件开发 - 持久化】
 * Pinia 插件通过 pinia.use() 注册
 * 插件可以拦截 store 的创建，添加额外功能
 * 这里实现了一个简易的 localStorage 持久化插件
 */
import type { PiniaPluginContext } from 'pinia'
import { toRaw, isRef } from 'vue'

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
    // Setup Store 的 state 内部是 Ref 对象，需用 isRef 逐一取 .value，
    // 否则 toRaw(state) 仍含 ReactiveEffect 循环引用导致 JSON.stringify 报错
    store.$subscribe(
      (_mutation, state) => {
        const raw = toRaw(state)
        const serializable: Record<string, unknown> = {}
        for (const key in raw) {
          const val = (raw as Record<string, unknown>)[key]
          if (typeof val === 'function') continue
          serializable[key] = isRef(val) ? toRaw(val.value) : toRaw(val)
        }
        localStorage.setItem(storageKey, JSON.stringify(serializable))
      },
      { detached: true },
    )
  }
}
