/**
 * 【知识点 13: 插件注册 - Element Plus】
 * Element Plus 全局配置
 * 虽然通过 unplugin 自动导入了组件，但某些全局配置需要手动设置
 */
import type { App } from 'vue'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import 'element-plus/dist/index.css'

export function setupElementPlus(app: App) {
  // 注册所有图标组件
  for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
  }
}
