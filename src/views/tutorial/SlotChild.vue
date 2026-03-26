<template>
  <div class="slot-child">
    <!--
      【知识点】
      子组件通过 <slot> 定义插槽出口
      name 属性定义具名插槽，不带 name 的为默认插槽
      作用域插槽通过 v-bind 将数据传给父组件
    -->

    <!-- 具名插槽：header -->
    <div class="slot-header" v-if="$slots.header">
      <slot name="header">
        <!-- 后备内容：当父组件没有提供 #header 时显示 -->
        <span style="color: #c0c4cc">默认页头（后备内容）</span>
      </slot>
    </div>

    <!-- 默认插槽 / 作用域插槽 -->
    <div class="slot-body">
      <!--
        【知识点：作用域插槽】
        当父组件使用 #default="{ item, index }" 时，
        子组件通过 :item="item" :index="index" 将数据传给父组件
        父组件可以利用这些数据自定义渲染内容
      -->
      <template v-if="hasDefaultSlotWithScope">
        <!--
          如果有列表数据，使用作用域插槽循环传递数据
          子组件负责数据和遍历逻辑，父组件负责每一项的渲染
        -->
        <slot
          v-for="(item, index) in items"
          :key="item.id"
          :item="item"
          :index="index"
        />
      </template>
      <template v-else>
        <!-- 普通默认插槽 -->
        <slot>
          <!-- 后备内容：当父组件没有传入任何内容时显示 -->
          <el-empty description="这是默认插槽的后备内容（父组件未传入内容）" :image-size="60" />
        </slot>
      </template>
    </div>

    <!-- 具名插槽：footer -->
    <div class="slot-footer" v-if="$slots.footer">
      <slot name="footer">
        <span style="color: #c0c4cc">默认页脚（后备内容）</span>
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * SlotChild.vue — 插槽子组件 【知识点5】
 *
 * 定义三种插槽：
 * 1. 默认插槽 <slot /> — 可作为普通插槽或作用域插槽
 * 2. 具名插槽 <slot name="header" /> 和 <slot name="footer" />
 * 3. 作用域插槽 <slot :item="item" :index="index" /> — 将列表数据传给父组件
 */
import { reactive, computed, useSlots } from 'vue'

// ---------- 作用域插槽的列表数据 ----------
// 子组件管理数据，通过作用域插槽传递给父组件自定义渲染
interface ListItem {
  id: number
  name: string
  description: string
  level: 'easy' | 'medium' | 'hard'
}

const items = reactive<ListItem[]>([
  { id: 1, name: 'HTML/CSS', description: '网页基础结构与样式', level: 'easy' },
  { id: 2, name: 'JavaScript', description: '动态交互与逻辑处理', level: 'medium' },
  { id: 3, name: 'TypeScript', description: '类型安全的 JavaScript 超集', level: 'medium' },
  { id: 4, name: 'Vue 3', description: '渐进式前端框架', level: 'medium' },
  { id: 5, name: '工程化', description: 'Vite + ESLint + 部署', level: 'hard' },
])

// 检测是否使用了带作用域的默认插槽
// 简单判断：当存在默认插槽且列表数据不为空时启用作用域模式
const slots = useSlots()
const hasDefaultSlotWithScope = computed(() => {
  // 如果父组件提供了默认插槽，检查是否有具名插槽（header/footer）
  // 有具名插槽说明这是一个复合用法，此时默认插槽走普通模式
  // 没有具名插槽且有默认插槽时，走作用域模式
  if (!slots.default) return false
  if (slots.header || slots.footer) return false
  // 尝试调用插槽函数检查是否接收参数（作用域插槽的特征）
  try {
    const result = slots.default({ item: items[0], index: 0 })
    // 如果插槽函数能正常处理参数且返回的不是纯文本，说明是作用域插槽
    return result && result.length > 0
  } catch {
    return false
  }
})
</script>

<style scoped>
.slot-child {
  border: 2px solid #dcdfe6;
  border-radius: 8px;
  overflow: hidden;
}
.slot-header {
  padding: 12px 16px;
  background: #f5f7fa;
  border-bottom: 1px solid #ebeef5;
  font-weight: bold;
  color: #303133;
}
.slot-body {
  padding: 16px;
}
.slot-footer {
  padding: 12px 16px;
  background: #f5f7fa;
  border-top: 1px solid #ebeef5;
  text-align: right;
}
</style>
