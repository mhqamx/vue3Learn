<!--
  标签页组件 — 演示动态插槽名 + 组合模式
  父组件通过 tabs 配置标签，通过动态具名插槽 #tab-xxx 提供每个标签的内容
-->
<template>
  <div class="my-tabs">
    <div class="my-tabs__nav">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        class="my-tabs__tab"
        :class="{ 'my-tabs__tab--active': activeKey === tab.key }"
        @click="activeKey = tab.key"
      >
        {{ tab.label }}
      </button>
    </div>
    <div class="my-tabs__content">
      <!-- 动态插槽名：根据选中的 tab.key 渲染对应的 #tab-xxx 插槽 -->
      <slot :name="`tab-${activeKey}`" :active-key="activeKey">
        <p style="color: #c0c4cc; text-align: center">
          未提供 #tab-{{ activeKey }} 插槽内容
        </p>
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

export interface TabItem {
  key: string
  label: string
}

const props = defineProps<{
  tabs: TabItem[]
  defaultActive?: string
}>()

const activeKey = ref(props.defaultActive || props.tabs[0]?.key || '')
</script>

<style scoped lang="scss">
.my-tabs {
  border: 1px solid #e4e7ed;
  border-radius: 8px;
  overflow: hidden;

  &__nav {
    display: flex;
    background: #f5f7fa;
    border-bottom: 1px solid #e4e7ed;
  }

  &__tab {
    padding: 10px 20px;
    border: none;
    background: transparent;
    cursor: pointer;
    font-size: 14px;
    color: #606266;
    position: relative;
    transition: all 0.2s;

    &:hover {
      color: $primary-color;
    }

    &--active {
      color: $primary-color;
      font-weight: 600;
      background: #fff;

      &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        height: 2px;
        background: $primary-color;
      }
    }
  }

  &__content {
    padding: 20px;
  }
}
</style>
