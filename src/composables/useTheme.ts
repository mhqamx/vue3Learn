/**
 * 【知识点 11: Composables - 主题切换】
 */
import { ref, watchEffect } from 'vue'

export function useTheme() {
  const isDark = ref(false)

  // watchEffect 自动追踪依赖并响应变化
  watchEffect(() => {
    document.documentElement.classList.toggle('dark', isDark.value)
  })

  function toggleTheme() {
    isDark.value = !isDark.value
  }

  function setThemeColor(color: string) {
    document.documentElement.style.setProperty('--el-color-primary', color)
  }

  return { isDark, toggleTheme, setThemeColor }
}
