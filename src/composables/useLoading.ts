/**
 * 【知识点 11: Composables - 加载状态管理】
 *
 * Composables（组合式函数）是 Vue 3 中复用有状态逻辑的方式
 * 约定以 use 开头命名
 * 特点：封装响应式状态 + 逻辑，可在多个组件中复用
 */
import { ref } from 'vue'

export function useLoading(initialState = false) {
  const loading = ref(initialState)

  /** 包装异步函数，自动管理 loading 状态 */
  async function withLoading<T>(fn: () => Promise<T>): Promise<T> {
    loading.value = true
    try {
      return await fn()
    } finally {
      loading.value = false
    }
  }

  /** 手动设置 loading */
  function setLoading(value: boolean) {
    loading.value = value
  }

  return {
    loading,       // 响应式的 loading 状态
    withLoading,   // 包装异步函数
    setLoading,    // 手动控制
  }
}
