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
/**
 * App.vue 是 Vue 应用的根组件
 * <router-view> 会根据当前 URL 渲染对应的路由组件
 * v-slot="{ Component }" 获取当前路由组件，配合 <transition> 实现过渡
 */
</script>

<style>
/* 全局过渡样式已在 transition.scss 中定义 */
</style>
