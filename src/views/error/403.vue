<!--
  403 页面 - 无权限访问
-->
<template>
  <div class="error-container">
    <div class="error-content">
      <!-- 403 图标 -->
      <el-icon class="error-icon" :size="120" color="#F56C6C">
        <CircleCloseFilled />
      </el-icon>

      <!-- 错误码 -->
      <h1 class="error-code">403</h1>

      <!-- 错误提示 -->
      <p class="error-message">抱歉，您没有权限访问该页面</p>

      <!-- 返回首页按钮 -->
      <el-button type="primary" size="large" @click="router.push('/')">
        返回首页
      </el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { CircleCloseFilled } from '@element-plus/icons-vue'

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
