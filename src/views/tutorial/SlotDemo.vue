<template>
  <div class="page-container">
    <h2 class="page-title">插槽 Slots 演示 <span class="knowledge-tag">知识点5</span></h2>

    <!-- ===================== 1. 默认插槽 ===================== -->
    <div class="demo-section">
      <h3>1. 默认插槽 <span class="knowledge-tag">Default Slot</span></h3>
      <!--
        【知识点】
        默认插槽：父组件在子组件标签之间写的内容会被渲染到子组件的 <slot /> 位置
        如果父组件没有提供内容，则显示 <slot> 中的后备内容（fallback）
      -->
      <SlotChild>
        <p>这是父组件传入<strong>默认插槽</strong>的内容</p>
        <el-tag>可以是任意模板内容，包括组件</el-tag>
      </SlotChild>

      <div style="margin-top: 16px">
        <p style="color: #909399">下面是没有传入内容时的效果（显示后备内容）：</p>
        <SlotChild />
      </div>
    </div>

    <!-- ===================== 2. 具名插槽 ===================== -->
    <div class="demo-section">
      <h3>2. 具名插槽 <span class="knowledge-tag">Named Slots: #header / #footer</span></h3>
      <!--
        【知识点】
        具名插槽允许子组件定义多个插槽出口，使用 name 属性区分
        父组件使用 template #slotName 或 template v-slot:slotName 指定内容
        简写语法：#header 等同于 v-slot:header
      -->
      <SlotChild>
        <!-- 具名插槽 header -->
        <template #header>
          <div style="display: flex; align-items: center; gap: 8px;">
            <el-icon><i class="el-icon-star-on" /></el-icon>
            <span>自定义页头 - 通过 #header 插槽传入</span>
          </div>
        </template>

        <!-- 默认插槽内容 -->
        <p>这是默认插槽的内容，与具名插槽共存</p>

        <!-- 具名插槽 footer -->
        <template #footer>
          <el-button size="small">页脚操作按钮（#footer 插槽）</el-button>
        </template>
      </SlotChild>
    </div>

    <!-- ===================== 3. 作用域插槽 ===================== -->
    <div class="demo-section">
      <h3>3. 作用域插槽 <span class="knowledge-tag">Scoped Slots</span></h3>
      <!--
        【知识点】
        作用域插槽让子组件可以将数据"回传"给父组件的插槽内容
        子组件：<slot :item="item" :index="index" />
        父组件：<template #default="{ item, index }">
        核心用途：子组件负责数据逻辑，父组件负责渲染样式（关注点分离）
      -->
      <h4>使用作用域插槽自定义列表渲染：</h4>
      <SlotChild>
        <template #default="{ item, index }">
          <!--
            父组件可以拿到子组件传出的 item 和 index
            自定义渲染样式，实现高度灵活的组件设计
          -->
          <div class="scoped-item">
            <el-tag :type="index % 2 === 0 ? 'primary' : 'success'" size="small">
              #{{ index }}
            </el-tag>
            <span style="margin-left: 8px; font-weight: bold">{{ item.name }}</span>
            <span style="margin-left: 8px; color: #909399">- {{ item.description }}</span>
            <el-tag
              :type="item.level === 'easy' ? 'success' : item.level === 'medium' ? 'warning' : 'danger'"
              size="small"
              style="margin-left: auto"
            >
              {{ item.level }}
            </el-tag>
          </div>
        </template>
      </SlotChild>

      <el-alert
        style="margin-top: 16px"
        :closable="false"
        type="info"
        title="作用域插槽的核心思想：子组件管理数据，父组件决定如何渲染。这种模式在 UI 组件库中非常常见（如 el-table 的自定义列）。"
      />
    </div>

    <!-- ===================== 总结对比 ===================== -->
    <div class="demo-section">
      <h3>插槽类型总结 <span class="knowledge-tag">对比</span></h3>
      <el-table :data="slotComparison" border stripe>
        <el-table-column prop="type" label="插槽类型" width="120" />
        <el-table-column prop="parentSyntax" label="父组件语法" width="280" />
        <el-table-column prop="childSyntax" label="子组件语法" width="280" />
        <el-table-column prop="useCase" label="使用场景" />
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * SlotDemo.vue — 插槽演示 【知识点5】
 *
 * 演示三种插槽：
 * 1. 默认插槽（Default Slot）
 * 2. 具名插槽（Named Slots）— #header / #footer
 * 3. 作用域插槽（Scoped Slots）— #default="{ item, index }"
 */
import { reactive } from 'vue'
import SlotChild from './SlotChild.vue'

// 总结对比表数据
const slotComparison = reactive([
  {
    type: '默认插槽',
    parentSyntax: '<Child>内容</Child>',
    childSyntax: '<slot>后备内容</slot>',
    useCase: '简单内容分发',
  },
  {
    type: '具名插槽',
    parentSyntax: '<template #header>内容</template>',
    childSyntax: '<slot name="header" />',
    useCase: '多区域布局（页头/页脚等）',
  },
  {
    type: '作用域插槽',
    parentSyntax: '<template #default="{ item }">',
    childSyntax: '<slot :item="item" />',
    useCase: '子组件提供数据，父组件自定义渲染',
  },
])
</script>

<style scoped>
h4 {
  margin: 8px 0 12px;
  color: #303133;
}
.scoped-item {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  margin-bottom: 8px;
  background: #fafafa;
  border-radius: 6px;
  border: 1px solid #ebeef5;
}
</style>
