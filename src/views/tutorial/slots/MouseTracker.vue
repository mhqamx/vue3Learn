<!--
  无渲染组件 (Renderless Component)
  只封装鼠标追踪逻辑，不渲染任何 UI
  所有 UI 完全由父组件通过作用域插槽决定
-->
<template>
  <div ref="containerRef" class="mouse-tracker-area" @mousemove="handleMouseMove">
    <slot :x="x" :y="y" :inside="inside" />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const containerRef = ref<HTMLElement>()
const x = ref(0)
const y = ref(0)
const inside = ref(false)

function handleMouseMove(e: MouseEvent) {
  if (!containerRef.value) return
  const rect = containerRef.value.getBoundingClientRect()
  x.value = Math.round(e.clientX - rect.left)
  y.value = Math.round(e.clientY - rect.top)
  inside.value = true
}
</script>

<style scoped>
.mouse-tracker-area {
  position: relative;
  min-height: 150px;
  border: 2px dashed #dcdfe6;
  border-radius: 8px;
  cursor: crosshair;
}
</style>
