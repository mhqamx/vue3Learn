<!--
  【知识点 6: provide/inject 跨层级通信】
  【知识点 5: 具名插槽】
  【知识点 14: 国际化使用】

  顶部栏：折叠按钮、面包屑、用户菜单、语言切换
-->
<template>
  <div class="header">
    <!-- 折叠按钮 -->
    <div class="header-left">
      <el-icon class="collapse-btn" @click="toggleSidebar">
        <component :is="appStore.sidebarCollapsed ? 'Expand' : 'Fold'" />
      </el-icon>

      <!-- 面包屑导航 -->
      <el-breadcrumb separator="/">
        <el-breadcrumb-item
          v-for="item in breadcrumbs"
          :key="item.path"
          :to="item.path"
        >
          {{ item.title }}
        </el-breadcrumb-item>
      </el-breadcrumb>
    </div>

    <!-- 右侧工具栏 -->
    <div class="header-right">
      <!-- 暗黑模式切换 -->
      <el-tooltip :content="appStore.isDark ? '切换亮色' : '切换暗色'" placement="bottom">
        <span class="header-action" @click="appStore.toggleDark()">
          <el-icon><component :is="appStore.isDark ? 'Sunny' : 'Moon'" /></el-icon>
        </span>
      </el-tooltip>

      <!-- 语言切换（知识点 14） -->
      <el-dropdown @command="handleLangChange">
        <span class="header-action">
          <el-icon><Flag /></el-icon>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="zh-CN">中文</el-dropdown-item>
            <el-dropdown-item command="en">English</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>

      <!-- 用户菜单 -->
      <el-dropdown @command="handleUserCommand">
        <span class="header-action user-info">
          <el-avatar :size="28" :src="userStore.avatar || undefined">
            {{ userStore.userName.charAt(0) }}
          </el-avatar>
          <span class="user-name">{{ userStore.userName }}</span>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="profile">个人中心</el-dropdown-item>
            <el-dropdown-item command="logout" divided>退出登录</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * 顶部栏组件
 * 演示 provide 向子组件注入数据、面包屑、国际化切换
 */
import { computed, provide } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@/stores/modules/app'
import { useUserStore } from '@/stores/modules/user'

const route = useRoute()
const router = useRouter()
const appStore = useAppStore()
const userStore = useUserStore()
const { locale } = useI18n()

// 【知识点 6: provide】向所有子组件提供用户信息
provide('currentUser', computed(() => userStore.userInfo))
provide('isAdmin', computed(() => userStore.roles.includes('admin')))

// 面包屑数据
const breadcrumbs = computed(() => {
  const matched = route.matched
    .filter((item) => item.meta?.title)
    .map((item) => ({
      path: item.path,
      title: item.meta.title as string,
    }))
  return [{ path: '/', title: '首页' }, ...matched]
})

function toggleSidebar() {
  appStore.toggleSidebar()
}

function handleLangChange(lang: string) {
  locale.value = lang
  appStore.setLanguage(lang as 'zh-CN' | 'en')
}

function handleUserCommand(command: string) {
  switch (command) {
    case 'profile':
      router.push('/profile')
      break
    case 'logout':
      userStore.logout()
      router.push('/login')
      break
  }
}
</script>

<style scoped lang="scss">
.header {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 16px;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.collapse-btn {
  font-size: 20px;
  cursor: pointer;
  color: #606266;

  &:hover {
    color: $primary-color;
  }
}

.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.header-action {
  display: flex;
  align-items: center;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 4px;

  &:hover {
    background-color: #f5f7fa;
  }
}

// 暗黑模式下 hover 背景
:global(.dark) .header-action:hover {
  background-color: #2c2f35;
}

.user-info {
  gap: 8px;
}

.user-name {
  font-size: 14px;
  color: #606266;
}
</style>
