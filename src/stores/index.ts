/**
 * 【知识点 8: Pinia 状态管理】
 * Pinia 是 Vue 3 官方推荐的状态管理库，替代 Vuex
 * 特点：更简洁的 API、完整的 TypeScript 支持、模块化设计
 */
import { createPinia } from 'pinia'
import { createPersistedState } from './plugins/persist'

const pinia = createPinia()

// 使用自定义持久化插件
pinia.use(createPersistedState())

export default pinia
