<!--
  仪表盘页面
  【知识点 3: 响应式数据】ref / reactive 管理统计数据
  【知识点 4: computed 计算属性】格式化统计数据
  【知识点 10: Element Plus】el-card + el-statistic 统计卡片
  【知识点 11: Composables】useLoading 管理加载状态
-->
<template>
  <div class="dashboard-container" v-loading="loading">
    <h2 class="page-title">仪表盘</h2>

    <!-- 4 个统计卡片 -->
    <el-row :gutter="20">
      <!-- 用户总数 -->
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <el-statistic title="用户总数" :value="stats.userCount">
            <template #prefix>
              <el-icon><User /></el-icon>
            </template>
          </el-statistic>
        </el-card>
      </el-col>

      <!-- 订单数量 -->
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <el-statistic title="订单数量" :value="stats.orderCount">
            <template #prefix>
              <el-icon><ShoppingCart /></el-icon>
            </template>
          </el-statistic>
        </el-card>
      </el-col>

      <!-- 销售额 -->
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <el-statistic title="销售额" :value="stats.totalSales" :precision="2">
            <template #prefix>
              <span style="font-size: 14px;">¥</span>
            </template>
          </el-statistic>
        </el-card>
      </el-col>

      <!-- 访问量 -->
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <el-statistic title="访问量" :value="stats.visitCount">
            <template #prefix>
              <el-icon><View /></el-icon>
            </template>
          </el-statistic>
        </el-card>
      </el-col>
    </el-row>

    <!-- 格式化的统计摘要（computed 演示） -->
    <el-card class="summary-card" shadow="never" style="margin-top: 20px;">
      <h3>统计摘要（computed 计算属性演示）</h3>
      <p>{{ formattedSummary }}</p>
    </el-card>
  </div>
</template>

<script setup lang="ts">
/**
 * 仪表盘
 * - onMounted 获取统计数据
 * - computed 计算格式化的统计摘要
 * - watchEffect 自动依赖追踪演示
 * - useLoading composable 管理加载状态
 */
import { ref, computed, onMounted, watchEffect } from 'vue'
import { getDashboardStatsAPI } from '@/api/modules/dashboard'
import { useLoading } from '@/composables/useLoading'
import type { DashboardStats } from '@/api/types'
import { User, ShoppingCart, View } from '@element-plus/icons-vue'

// ===== 加载状态（Composable） =====
const { loading, withLoading } = useLoading()

// ===== 统计数据 =====
const stats = ref<DashboardStats>({
  userCount: 0,
  orderCount: 0,
  totalSales: 0,
  visitCount: 0,
})

// ===== computed 计算属性：格式化统计摘要 =====
const formattedSummary = computed(() => {
  const s = stats.value
  return `当前共有 ${s.userCount} 位用户，产生了 ${s.orderCount} 笔订单，`
    + `总销售额为 ¥${s.totalSales.toLocaleString()}，`
    + `累计访问量达 ${s.visitCount.toLocaleString()} 次。`
})

// ===== watchEffect 演示自动依赖追踪 =====
// watchEffect 会自动收集回调中使用到的响应式依赖
// 当 stats 发生变化时，会自动重新执行
watchEffect(() => {
  if (stats.value.userCount > 0) {
    console.log('[watchEffect] 统计数据已加载:', stats.value)
  }
})

// ===== 获取仪表盘数据 =====
async function fetchStats() {
  await withLoading(async () => {
    const data = await getDashboardStatsAPI()
    stats.value = data
  })
}

// ===== 生命周期：组件挂载后获取数据 =====
onMounted(() => {
  fetchStats()
})
</script>

<style scoped>
.dashboard-container {
  padding: 20px;
}

.page-title {
  margin: 0 0 20px 0;
  font-size: 20px;
  color: #303133;
}

.stat-card {
  text-align: center;
}

.summary-card h3 {
  margin: 0 0 10px 0;
  font-size: 16px;
  color: #303133;
}

.summary-card p {
  margin: 0;
  color: #606266;
  line-height: 1.8;
}
</style>
