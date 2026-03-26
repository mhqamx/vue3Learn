/**
 * 【知识点 1: 应用入口】
 * 【知识点 13: 插件注册】
 * 【知识点 18: 全局错误处理】
 *
 * main.ts 是 Vue 应用的入口文件
 * 在这里创建 Vue 应用实例，注册插件，挂载到 DOM
 */
import { createApp } from 'vue'
import App from './App.vue'
import { setupPlugins } from './plugins'
import { ElMessage } from 'element-plus'

// 导入全局样式
import './assets/styles/index.scss'

// 1. 创建 Vue 应用实例
const app = createApp(App)

// 2. 注册所有插件（路由、Pinia、Element Plus、i18n、指令等）
setupPlugins(app)

// 3. 全局错误处理（知识点 18）
// app.config.errorHandler 可以捕获组件渲染和事件处理中的错误
app.config.errorHandler = (err, instance, info) => {
  console.error('[全局错误捕获]', err)
  console.error('[错误组件]', instance)
  console.error('[错误信息]', info)
  ElMessage.error('应用发生了一个错误，请查看控制台')
}

// 捕获未处理的 Promise 错误
window.addEventListener('unhandledrejection', (event) => {
  console.error('[未处理的Promise错误]:', event.reason)
  event.preventDefault()
})

// 4. 挂载应用到 #app
app.mount('#app')
