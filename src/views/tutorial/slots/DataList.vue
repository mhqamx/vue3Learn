<!--
  数据列表组件 — 演示作用域插槽
  组件管理数据和遍历逻辑，父组件通过作用域插槽决定每一项如何渲染
-->
<template>
  <div class="data-list">
    <div v-if="$slots.header" class="data-list__header">
      <slot name="header" :total="items.length" />
    </div>

    <div v-if="loading" class="data-list__loading">加载中...</div>

    <template v-else-if="items.length > 0">
      <div
        v-for="(item, index) in items"
        :key="index"
        class="data-list__item"
        :class="{ 'data-list__item--even': index % 2 === 0 }"
      >
        <!-- 作用域插槽：将 item / index / isLast 传给父组件 -->
        <slot name="item" :item="item" :index="index" :is-last="index === items.length - 1">
          <!-- 后备：如果父组件没自定义渲染，则显示 JSON -->
          <span class="data-list__default">{{ JSON.stringify(item) }}</span>
        </slot>
      </div>
    </template>

    <div v-else class="data-list__empty">
      <slot name="empty">
        <span>暂无数据</span>
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  items: any[]
  loading?: boolean
}>()
</script>

<style scoped lang="scss">
.data-list {
  border: 1px solid #e4e7ed;
  border-radius: 8px;
  overflow: hidden;

  &__header {
    padding: 12px 16px;
    background: #f5f7fa;
    font-weight: 600;
    border-bottom: 1px solid #e4e7ed;
  }

  &__item {
    padding: 12px 16px;
    border-bottom: 1px solid #f0f0f0;
    transition: background 0.2s;

    &:last-child {
      border-bottom: none;
    }

    &--even {
      background: #fafbfc;
    }

    &:hover {
      background: #ecf5ff;
    }
  }

  &__loading,
  &__empty {
    padding: 32px;
    text-align: center;
    color: #909399;
  }

  &__default {
    color: #909399;
    font-family: monospace;
    font-size: 13px;
  }
}
</style>
