/**
 * 【知识点 8: Pinia - 应用全局状态】
 * 管理侧边栏折叠、主题、语言等应用级状态
 */
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  // 侧边栏是否折叠
  const sidebarCollapsed = ref(false)
  // 当前语言
  const language = ref<'zh-CN' | 'en'>('zh-CN')
  // 主题色
  const themeColor = ref('#409eff')
  // 暗黑模式
  const isDark = ref(false)

  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  function setLanguage(lang: 'zh-CN' | 'en') {
    language.value = lang
  }

  function setThemeColor(color: string) {
    themeColor.value = color
    document.documentElement.style.setProperty('--el-color-primary', color)
  }

  function toggleDark() {
    isDark.value = !isDark.value
    document.documentElement.classList.toggle('dark', isDark.value)
  }

  // 初始化时将持久化的 isDark 状态同步到 DOM（由 App.vue onMounted 调用）
  function syncDarkToDom() {
    document.documentElement.classList.toggle('dark', isDark.value)
  }

  return {
    sidebarCollapsed,
    language,
    themeColor,
    isDark,
    toggleSidebar,
    setLanguage,
    setThemeColor,
    toggleDark,
    syncDarkToDom,
  }
})
