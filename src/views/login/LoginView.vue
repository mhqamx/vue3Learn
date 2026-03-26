<!--
  登录页面
  【知识点 2: v-model 双向绑定】表单字段的双向绑定
  【知识点 3: 响应式数据】reactive 管理表单状态
  【知识点 7: 路由导航】登录成功后跳转
  【知识点 9: API 调用】调用 loginAPI
  【知识点 10: Element Plus】el-form 表单及验证
-->
<template>
  <div class="login-container">
    <!-- 居中登录卡片 -->
    <el-card class="login-card" shadow="always">
      <!-- Logo 和标题 -->
      <div class="login-header">
        <img
          src="https://vuejs.org/images/logo.png"
          alt="Logo"
          class="login-logo"
        />
        <h2 class="login-title">VueLearn 管理系统</h2>
      </div>

      <!-- 登录表单 -->
      <el-form
        ref="formRef"
        :model="loginForm"
        :rules="loginRules"
        label-width="0"
        size="large"
      >
        <!-- 用户名输入框 - v-model 双向绑定 -->
        <el-form-item prop="username">
          <el-input
            v-model="loginForm.username"
            placeholder="请输入用户名"
            prefix-icon="User"
          />
        </el-form-item>

        <!-- 密码输入框 - v-model 双向绑定 -->
        <el-form-item prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            prefix-icon="Lock"
            show-password
            @keyup.enter="handleLogin"
          />
        </el-form-item>

        <!-- 登录按钮 -->
        <el-form-item>
          <el-button
            type="primary"
            class="login-btn"
            :loading="loading"
            @click="handleLogin"
          >
            登 录
          </el-button>
        </el-form-item>
      </el-form>

      <!-- 提示信息 -->
      <div class="login-tips">
        <p>管理员账号：admin / 123456</p>
        <p>普通用户：user / 123456</p>
      </div>
    </el-card>
  </div>
</template>

<script setup lang="ts">
/**
 * 登录页
 * - 使用 reactive 定义表单数据
 * - 使用 el-form 的表单验证规则（required）
 * - 登录成功后通过 router.push 跳转
 * - 使用 useLoading composable 管理按钮 loading 状态
 */
import { reactive, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import { useUserStore } from '@/stores/modules/user'
import { useLoading } from '@/composables/useLoading'

// ===== 路由 =====
const router = useRouter()
const route = useRoute()

// ===== Store =====
const userStore = useUserStore()

// ===== loading 状态管理（Composable） =====
const { loading, withLoading } = useLoading()

// ===== 表单引用 =====
const formRef = ref<FormInstance>()

// ===== 表单数据（reactive 响应式对象） =====
const loginForm = reactive({
  username: 'admin',  // v-model 双向绑定
  password: '123456', // v-model 双向绑定
})

// ===== 表单验证规则 =====
const loginRules: FormRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不少于6位', trigger: 'blur' },
  ],
}

// ===== 登录处理 =====
async function handleLogin() {
  // 先进行表单验证
  const valid = await formRef.value?.validate().catch(() => false)
  if (!valid) return

  // 使用 withLoading 包装异步操作，自动管理 loading 状态
  await withLoading(async () => {
    try {
      // 调用 userStore 的 login action
      await userStore.login({
        username: loginForm.username,
        password: loginForm.password,
      })

      ElMessage.success('登录成功')

      // 登录成功后跳转：优先跳转到 redirect 指定的页面，否则跳转到仪表盘
      const redirect = (route.query.redirect as string) || '/dashboard'
      router.push(redirect)
    } catch (error: any) {
      ElMessage.error(error.message || '登录失败')
    }
  })
}
</script>

<style scoped>
/* 登录页容器 - 全屏居中 */
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* 登录卡片 */
.login-card {
  width: 420px;
  padding: 20px;
  border-radius: 12px;
}

/* 头部区域 */
.login-header {
  text-align: center;
  margin-bottom: 30px;
}

.login-logo {
  width: 64px;
  height: 64px;
  margin-bottom: 12px;
}

.login-title {
  font-size: 24px;
  color: #303133;
  margin: 0;
}

/* 登录按钮 - 撑满宽度 */
.login-btn {
  width: 100%;
}

/* 提示信息 */
.login-tips {
  text-align: center;
  color: #909399;
  font-size: 13px;
  margin-top: 16px;
}

.login-tips p {
  margin: 4px 0;
}
</style>
