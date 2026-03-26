<!--
  简易代码展示组件 — 可折叠的代码块
-->
<template>
  <div class="code-block">
    <div class="code-block__toggle" @click="visible = !visible">
      <el-icon><component :is="visible ? 'ArrowDown' : 'ArrowRight'" /></el-icon>
      <span>{{ visible ? '收起代码' : '查看代码' }}</span>
    </div>
    <transition name="code-fade">
      <pre v-show="visible" class="code-block__pre"><code>{{ code }}</code></pre>
    </transition>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
  code: string
}>()

const visible = ref(false)
</script>

<style scoped lang="scss">
.code-block {
  margin-top: 14px;
  border: 1px solid #e4e7ed;
  border-radius: 6px;
  overflow: hidden;

  &__toggle {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 8px 14px;
    background: #f5f7fa;
    cursor: pointer;
    font-size: 13px;
    color: #409eff;
    user-select: none;
    transition: background 0.2s;

    &:hover {
      background: #ecf5ff;
    }
  }

  &__pre {
    margin: 0;
    padding: 16px;
    background: #fafafa;
    overflow-x: auto;
    font-size: 13px;
    line-height: 1.6;

    code {
      font-family: 'Menlo', 'Monaco', 'Consolas', monospace;
      color: #303133;
    }
  }
}

.code-fade-enter-active,
.code-fade-leave-active {
  transition: all 0.25s ease;
}

.code-fade-enter-from,
.code-fade-leave-to {
  opacity: 0;
  max-height: 0;
}
</style>
