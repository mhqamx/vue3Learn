<!--
  【知识点 10: Element Plus 布局容器】
  【知识点 5: 组件基础 - 子组件引用】

  使用 Element Plus 的 el-container 布局系统：
  - el-container: 布局容器
  - el-aside: 侧边栏
  - el-header: 顶部栏
  - el-main: 主内容区
  - el-footer: 底部栏
-->
<template>
  <el-container class="main-layout">
    <!-- 侧边栏 -->
    <el-aside :width="sidebarWidth">
      <LayoutSidebar />
    </el-aside>

    <!-- 右侧区域 -->
    <el-container>
      <!-- 顶部栏 -->
      <el-header height="50px">
        <LayoutHeader />
      </el-header>

      <!-- 标签页导航 -->
      <TagsView />

      <!-- 主内容区 -->
      <el-main>
        <router-view v-slot="{ Component }">
          <transition name="slide-fade" mode="out-in">
            <keep-alive>
              <component :is="Component" />
            </keep-alive>
          </transition>
        </router-view>
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
/**
 * 主布局组件
 * 演示 Element Plus 布局和组合子组件
 */
import { computed } from 'vue'
import { useAppStore } from '@/stores/modules/app'
import LayoutSidebar from './components/Sidebar.vue'
import LayoutHeader from './components/Header.vue'
import TagsView from './components/TagsView.vue'

const appStore = useAppStore()

// computed 根据侧边栏折叠状态计算宽度
const sidebarWidth = computed(() =>
  appStore.sidebarCollapsed ? '64px' : '210px'
)
</script>

<style scoped lang="scss">
.main-layout {
  height: 100vh;
}

.el-aside {
  background-color: #304156;
  transition: width 0.3s;
  overflow: hidden;
}

.el-header {
  padding: 0;
  border-bottom: 1px solid #dcdfe6;
  display: flex;
  align-items: center;
}

.el-main {
  background-color: #f0f2f5;
  padding: 16px;
  overflow-y: auto;
}
</style>
