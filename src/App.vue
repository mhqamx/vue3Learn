<!--
  【知识点 17: Transition 过渡动画】
  根组件：使用 <router-view> 展示路由对应的页面
  配合 <Transition> 实现页面切换动画
-->
<template>
  <router-view v-slot="{ Component }">
    <transition name="fade" mode="out-in">
      <component :is="Component" />
    </transition>
  </router-view>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useAppStore } from '@/stores/modules/app'

const appStore = useAppStore()

// 页面刷新时，将 localStorage 恢复的 isDark 同步到 html.dark class
onMounted(() => {
  appStore.syncDarkToDom()
})
</script>

<style>
/* 全局过渡样式已在 transition.scss 中定义 */
</style>
