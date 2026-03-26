<template>
  <el-card shadow="hover" style="border: 2px dashed #67c23a">
    <template #header>
      <span style="color: #67c23a; font-weight: bold">子组件（LifecycleChild）</span>
    </template>
    <!--
      【知识点】
      子组件拥有自己独立的生命周期
      父子组件生命周期执行顺序：
      父 setup -> 父 onBeforeMount -> 子 setup -> 子 onBeforeMount -> 子 onMounted -> 父 onMounted
      销毁时：父 onBeforeUnmount -> 子 onBeforeUnmount -> 子 onUnmounted -> 父 onUnmounted
    -->
    <p>这是子组件，用 v-if 切换隐藏时会触发 onBeforeUnmount / onUnmounted</p>
    <p>子组件内部计数：{{ childCount }}</p>
    <el-button size="small" @click="childCount++">子组件计数 +1</el-button>
    <p style="margin-top: 8px; color: #909399; font-size: 13px">
      子组件创建了一个定时器（每秒 +1），卸载时会在 onBeforeUnmount 中清理
    </p>
    <p>定时器计数：{{ timerCount }}</p>
  </el-card>
</template>

<script setup lang="ts">
/**
 * LifecycleChild.vue — 子组件，演示独立的生命周期
 *
 * 包含一个定时器来演示 onBeforeUnmount 中清理副作用的最佳实践
 */
import {
  ref,
  onBeforeMount,
  onMounted,
  onBeforeUpdate,
  onUpdated,
  onBeforeUnmount,
  onUnmounted,
} from 'vue'

// ---------- 接收父组件传入的日志数组 ----------
interface LifecycleLog {
  hook: string
  description: string
  time: string
  type: 'primary' | 'success' | 'warning' | 'danger' | 'info'
}

const props = defineProps<{
  logs: LifecycleLog[]
}>()

function addLog(hook: string, description: string, type: LifecycleLog['type'] = 'primary') {
  props.logs.push({
    hook,
    description,
    time: new Date().toLocaleTimeString(),
    type,
  })
}

// ---------- 子组件状态 ----------
const childCount = ref(0)
const timerCount = ref(0)
let timer: ReturnType<typeof setInterval> | null = null

// ==================== 子组件生命周期 ====================

addLog('[子] setup', '子组件 setup 执行', 'info')

onBeforeMount(() => {
  addLog('[子] onBeforeMount', '子组件 DOM 即将挂载', 'primary')
})

onMounted(() => {
  addLog('[子] onMounted', '子组件 DOM 已挂载，启动定时器', 'success')
  // 在 onMounted 中启动定时器
  timer = setInterval(() => {
    timerCount.value++
  }, 1000)
})

onBeforeUpdate(() => {
  addLog('[子] onBeforeUpdate', '子组件数据变化，DOM 即将更新', 'warning')
})

onUpdated(() => {
  addLog('[子] onUpdated', '子组件 DOM 更新完成', 'warning')
})

// 【重要】在 onBeforeUnmount 中清理副作用
onBeforeUnmount(() => {
  addLog('[子] onBeforeUnmount', '子组件即将卸载，清理定时器！', 'danger')
  if (timer) {
    clearInterval(timer)
    timer = null
  }
})

onUnmounted(() => {
  addLog('[子] onUnmounted', '子组件已完全卸载', 'danger')
})
</script>
