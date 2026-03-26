<!--
  404 页面 - 页面未找到
-->
<template>
  <div class="error-container">
    <div class="error-content">
      <!-- 404 图标 -->
      <el-icon class="error-icon" :size="120" color="#E6A23C">
        <WarningFilled />
      </el-icon>

      <!-- 错误码 -->
      <h1 class="error-code">404</h1>

      <!-- 错误提示 -->
      <p class="error-message">抱歉，您访问的页面不存在</p>

      <!-- 返回首页按钮 -->
      <el-button type="primary" size="large" @click="router.push('/')">
        返回首页
      </el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { WarningFilled } from '@element-plus/icons-vue'

const router = useRouter()
</script>

<style scoped>
.error-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f5f7fa;
}

.error-content {
  text-align: center;
}

.error-icon {
  margin-bottom: 16px;
}

.error-code {
  font-size: 72px;
  font-weight: bold;
  color: #303133;
  margin: 0 0 8px 0;
}

.error-message {
  font-size: 18px;
  color: #909399;
  margin: 0 0 32px 0;
}
</style>
