/**
 * 【知识点 8: Pinia 基础示例】
 * 这是最简单的 Pinia Store 示例，用于教学入门
 *
 * defineStore 接受两个参数：
 * 1. store 的唯一标识符（字符串）
 * 2. 配置对象，包含 state、getters、actions
 *
 * state: 类似组件的 data，存储响应式数据
 * getters: 类似 computed，基于 state 的计算属性
 * actions: 类似 methods，可以包含异步操作
 */
import { defineStore } from 'pinia'

// 选项式写法（Option Store）
export const useCounterStore = defineStore('counter', {
  // state: 返回一个函数，函数返回初始状态对象
  state: () => ({
    count: 0,
    name: 'Vue3 教学',
  }),

  // getters: 基于 state 的计算属性，有缓存
  getters: {
    // 通过 state 参数访问
    doubleCount: (state) => state.count * 2,

    // 通过 this 访问其他 getter
    doubleCountPlusOne(): number {
      return this.doubleCount + 1
    },
  },

  // actions: 可以是同步或异步的
  actions: {
    increment() {
      this.count++
    },
    decrement() {
      this.count--
    },
    // 异步 action 示例
    async incrementAsync() {
      await new Promise((resolve) => setTimeout(resolve, 1000))
      this.count++
    },
    // 接受参数的 action
    incrementBy(amount: number) {
      this.count += amount
    },
    // 重置（Pinia 内置 $reset 方法也可以重置）
    reset() {
      this.$reset()
    },
  },
})
