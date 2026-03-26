<template>
  <div class="child-wrapper">
    <!--
      【知识点】
      defineProps — 声明子组件接收的 props，支持 TypeScript 类型
      defineEmits — 声明子组件可以发出的事件
      useAttrs    — 获取透传属性（未被 props 声明的属性）
    -->
    <h4 style="color: #409eff">子组件 ChildComponent</h4>

    <!-- 展示接收到的 Props -->
    <el-descriptions :column="1" border size="small" style="margin-bottom: 12px">
      <el-descriptions-item label="props.title">{{ title }}</el-descriptions-item>
      <el-descriptions-item label="props.count">{{ count }}</el-descriptions-item>
      <el-descriptions-item label="props.list">
        <el-tag v-for="item in list" :key="item" size="small" style="margin-right: 4px">
          {{ item }}
        </el-tag>
      </el-descriptions-item>
    </el-descriptions>

    <!-- 子组件通过 emit 向父组件发送事件 -->
    <div style="margin-bottom: 12px">
      <el-button size="small" type="primary" @click="emit('update-count', count + 1)">
        emit('update-count') 请求 count +1
      </el-button>
      <el-button size="small" type="success" @click="sendMessage">
        emit('send-message') 发送消息给父组件
      </el-button>
    </div>

    <!-- 展示 $attrs 透传属性 -->
    <div style="background: #fdf6ec; padding: 12px; border-radius: 4px; font-size: 13px">
      <p style="font-weight: bold; margin-bottom: 4px">$attrs 透传属性内容：</p>
      <p v-for="(value, key) in attrs" :key="key">
        <code>{{ key }}</code>: {{ value }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * ChildComponent.vue — 子组件 【知识点5, 6】
 *
 * 演示：
 * - defineProps 接收父组件传递的数据
 * - defineEmits 声明并发出事件
 * - useAttrs 获取透传属性
 */
import { useAttrs } from 'vue'

// ==================== defineProps ====================
// 使用 TypeScript 泛型语法声明 props 类型
// 也可以使用运行时声明：defineProps({ title: { type: String, default: '' } })
const { title, count, list } = defineProps<{
  /** 标题文本 */
  title: string
  /** 计数值 */
  count: number
  /** 列表数据 */
  list: string[]
}>()

// ==================== defineEmits ====================
// 声明子组件可以发出的事件及其参数类型
const emit = defineEmits<{
  /** 请求父组件更新 count */
  (e: 'update-count', newCount: number): void
  /** 向父组件发送消息 */
  (e: 'send-message', message: string): void
}>()

// 发送消息的方法
const sendMessage = () => {
  emit('send-message', `子组件发来问候！当前 count = ${count}`)
}

// ==================== useAttrs ====================
// 获取透传属性（父组件传递但未在 props 中声明的属性）
const attrs = useAttrs()
</script>

<style scoped>
.child-wrapper {
  padding: 12px;
  background: #f5f7fa;
  border-radius: 6px;
}
code {
  padding: 2px 6px;
  background: #fff;
  border-radius: 3px;
  font-size: 12px;
  color: #e6a23c;
}
</style>
