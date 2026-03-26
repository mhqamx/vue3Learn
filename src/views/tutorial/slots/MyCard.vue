<!--
  自定义卡片组件 — 演示默认插槽 + 具名插槽 + 后备内容
-->
<template>
  <div class="my-card" :class="{ 'my-card--shadow': shadow }">
    <div v-if="$slots.header" class="my-card__header">
      <slot name="header" />
    </div>

    <div class="my-card__body">
      <slot>
        <p class="my-card__fallback">暂无内容（后备内容 fallback）</p>
      </slot>
    </div>

    <div v-if="$slots.footer" class="my-card__footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  shadow?: boolean
}>(), {
  shadow: true,
})
</script>

<style scoped lang="scss">
.my-card {
  border: 1px solid #e4e7ed;
  border-radius: 8px;
  overflow: hidden;
  background: #fff;
  transition: box-shadow 0.3s;

  &--shadow {
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  }

  &__header {
    padding: 14px 20px;
    border-bottom: 1px solid #e4e7ed;
    font-weight: 600;
    font-size: 15px;
    color: #303133;
    background: #fafafa;
  }

  &__body {
    padding: 20px;
  }

  &__footer {
    padding: 12px 20px;
    border-top: 1px solid #e4e7ed;
    background: #fafafa;
    text-align: right;
  }

  &__fallback {
    color: #c0c4cc;
    text-align: center;
    margin: 0;
  }
}
</style>
