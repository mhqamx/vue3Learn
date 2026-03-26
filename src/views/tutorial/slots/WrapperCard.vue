<!--
  包装组件 — 演示插槽转发 (Slot Forwarding)
  对 MyCard 进行二次封装，添加额外功能，同时把所有插槽透传给内部的 MyCard
-->
<template>
  <div class="wrapper-card">
    <div v-if="timestamp" class="wrapper-card__meta">
      📅 {{ formattedTime }}
    </div>
    <MyCard v-bind="$attrs">
      <!-- 转发所有插槽到子组件 -->
      <template v-for="(_, name) in $slots" :key="name" #[name]="slotProps">
        <slot :name="name" v-bind="slotProps || {}" />
      </template>
    </MyCard>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import MyCard from './MyCard.vue'

withDefaults(defineProps<{
  timestamp?: boolean
}>(), {
  timestamp: true,
})

const formattedTime = computed(() =>
  new Date().toLocaleString('zh-CN')
)
</script>

<style scoped lang="scss">
.wrapper-card {
  &__meta {
    font-size: 12px;
    color: #909399;
    margin-bottom: 6px;
  }
}
</style>
