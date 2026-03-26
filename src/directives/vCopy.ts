/**
 * 【知识点 12: 自定义指令 - 一键复制】
 *
 * 使用方式：<span v-copy="textToCopy">点击复制</span>
 * 点击元素时，将绑定的值复制到剪贴板
 */
import type { Directive, DirectiveBinding } from 'vue'
import { ElMessage } from 'element-plus'

const vCopy: Directive<HTMLElement, string> = {
  mounted(el: HTMLElement, binding: DirectiveBinding<string>) {
    el.style.cursor = 'pointer'

    el.addEventListener('click', async () => {
      const text = binding.value
      if (!text) {
        ElMessage.warning('没有可复制的内容')
        return
      }

      try {
        // 使用 Clipboard API 复制文本
        await navigator.clipboard.writeText(text)
        ElMessage.success('复制成功')
      } catch {
        // 降级方案：创建临时 textarea
        const textarea = document.createElement('textarea')
        textarea.value = text
        textarea.style.position = 'fixed'
        textarea.style.opacity = '0'
        document.body.appendChild(textarea)
        textarea.select()
        document.execCommand('copy')
        document.body.removeChild(textarea)
        ElMessage.success('复制成功')
      }
    })
  },
}

export default vCopy
