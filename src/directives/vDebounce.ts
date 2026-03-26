/**
 * 【知识点 12: 自定义指令 - 防抖】
 *
 * 使用方式：<el-button v-debounce="handleClick">提交</el-button>
 * 也支持自定义延迟时间：<el-button v-debounce:1000="handleClick">提交</el-button>
 */
import type { Directive, DirectiveBinding } from 'vue'

const vDebounce: Directive<HTMLElement, (...args: any[]) => void> = {
  mounted(el: HTMLElement, binding: DirectiveBinding) {
    const fn = binding.value
    // binding.arg: 指令参数，例如 v-debounce:500 中的 500
    const delay = Number(binding.arg) || 300

    if (typeof fn !== 'function') {
      console.warn('[v-debounce] 绑定值必须是函数')
      return
    }

    let timer: ReturnType<typeof setTimeout> | null = null

    el.addEventListener('click', () => {
      if (timer) clearTimeout(timer)
      timer = setTimeout(() => {
        fn()
      }, delay)
    })
  },
}

export default vDebounce
