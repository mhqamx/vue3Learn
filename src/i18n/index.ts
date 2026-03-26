/**
 * 【知识点 14: vue-i18n 国际化配置】
 *
 * vue-i18n 是 Vue 官方的国际化插件
 * - legacy: false 使用 Composition API 模式
 * - locale: 当前语言
 * - fallbackLocale: 回退语言
 * - messages: 语言包
 *
 * 使用方式：
 * - 模板中: {{ $t('key') }}
 * - setup 中: const { t } = useI18n(); t('key')
 */
import { createI18n } from 'vue-i18n'
import zhCN from './zh-CN'
import en from './en'

const i18n = createI18n({
  legacy: false,          // 必须设为 false 才能使用 Composition API
  locale: 'zh-CN',        // 默认语言
  fallbackLocale: 'en',   // 回退语言
  messages: {
    'zh-CN': zhCN,
    en,
  },
})

export default i18n
