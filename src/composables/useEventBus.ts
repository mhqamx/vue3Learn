/**
 * 【知识点 6+11: 事件总线（兄弟组件通信）】
 *
 * Vue 3 移除了 $on/$emit 事件总线，推荐使用 mitt 库
 * 这里将 mitt 封装为 Composable，便于在组件中使用
 */
import mitt from 'mitt'
import { onUnmounted } from 'vue'

// 定义事件类型
type Events = {
  'theme-change': string
  'sidebar-toggle': void
  'message': string
  [key: string]: any // 允许任意事件
}

// 创建全局事件总线实例
const emitter = mitt<Events>()

export function useEventBus() {
  const bindedEvents: Array<{ event: string; handler: (...args: any[]) => void }> = []

  /** 监听事件 */
  function on<K extends keyof Events>(event: K, handler: (payload: Events[K]) => void) {
    emitter.on(event, handler as any)
    bindedEvents.push({ event: event as string, handler: handler as any })
  }

  /** 触发事件 */
  function emit<K extends keyof Events>(event: K, payload?: Events[K]) {
    emitter.emit(event, payload as any)
  }

  /** 移除事件监听 */
  function off<K extends keyof Events>(event: K, handler?: (...args: any[]) => void) {
    emitter.off(event, handler as any)
  }

  // 组件卸载时自动清理事件监听，防止内存泄漏
  onUnmounted(() => {
    bindedEvents.forEach(({ event, handler }) => {
      emitter.off(event as any, handler)
    })
  })

  return { on, emit, off }
}
