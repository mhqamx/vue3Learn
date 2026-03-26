<!--
  【知识点 15: 异步组件 - 重型组件】

  这是一个模拟的重型组件，用于演示异步加载
  实际项目中，重型组件可能包含：
  - 大型图表（ECharts）
  - 富文本编辑器
  - 复杂数据表格
  - 地图组件
-->
<template>
  <div class="heavy-component">
    <el-card>
      <template #header>
        <div style="display: flex; align-items: center; justify-content: space-between">
          <span>重型组件 - 已加载完成</span>
          <el-tag type="success">异步加载成功</el-tag>
        </div>
      </template>

      <el-alert
        title="这个组件通过 defineAsyncComponent 异步加载"
        type="success"
        :closable="false"
        style="margin-bottom: 16px"
      />

      <p style="margin-bottom: 12px; color: #606266">
        模拟重型组件内容：实际项目中这里可能是图表、编辑器等大型组件
      </p>

      <!-- 模拟大量内容 -->
      <el-descriptions title="组件信息" :column="2" border>
        <el-descriptions-item label="加载方式">defineAsyncComponent</el-descriptions-item>
        <el-descriptions-item label="组件大小">模拟大型组件</el-descriptions-item>
        <el-descriptions-item label="加载延迟">模拟 2 秒网络延迟</el-descriptions-item>
        <el-descriptions-item label="错误处理">支持 timeout / errorComponent</el-descriptions-item>
      </el-descriptions>

      <el-divider />

      <!-- 模拟图表区域 -->
      <div class="fake-chart">
        <div
          v-for="(bar, index) in chartBars"
          :key="index"
          class="chart-bar"
          :style="{ height: bar.height + 'px', background: bar.color }"
        >
          <span class="bar-label">{{ bar.value }}</span>
        </div>
      </div>
      <p style="text-align: center; color: #909399; margin-top: 8px">模拟图表数据展示</p>
    </el-card>
  </div>
</template>

<script setup lang="ts">
/**
 * 【知识点 15: 异步组件 - 重型子组件】
 *
 * 这个组件本身是普通组件，但在父组件中通过
 * defineAsyncComponent 进行异步加载
 */
import { reactive } from 'vue'

// 模拟图表数据
const chartBars = reactive([
  { value: 85, height: 170, color: '#409EFF' },
  { value: 62, height: 124, color: '#67C23A' },
  { value: 93, height: 186, color: '#E6A23C' },
  { value: 47, height: 94, color: '#F56C6C' },
  { value: 78, height: 156, color: '#909399' },
  { value: 55, height: 110, color: '#409EFF' },
  { value: 88, height: 176, color: '#67C23A' },
])
</script>

<style scoped lang="scss">
.heavy-component {
  margin-top: 16px;
}

/* 模拟柱状图 */
.fake-chart {
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: 12px;
  height: 200px;
  padding: 10px;
  background: #f5f7fa;
  border-radius: 8px;
}

.chart-bar {
  width: 40px;
  border-radius: 4px 4px 0 0;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  transition: height 0.3s ease;

  .bar-label {
    color: #fff;
    font-size: 12px;
    font-weight: 600;
    margin-top: 4px;
  }
}
</style>
