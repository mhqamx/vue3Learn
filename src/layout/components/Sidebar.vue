<!--
  【知识点 10: Element Plus - el-menu 菜单】
  【知识点 15: 动态组件】
  【知识点 7: 路由导航】

  演示递归渲染菜单、动态图标组件、路由导航
-->
<template>
  <div class="sidebar">
    <!-- Logo -->
    <div class="sidebar-logo">
      <img src="/vite.svg" alt="logo" class="logo-img" />
      <span v-show="!collapsed" class="logo-text">Vue3 教学</span>
    </div>

    <!-- 菜单 -->
    <el-scrollbar>
      <el-menu
        :default-active="activeMenu"
        :collapse="collapsed"
        :router="true"
        background-color="#304156"
        text-color="#bfcbd9"
        active-text-color="#409eff"
      >
        <!-- 递归渲染菜单项 -->
        <template v-for="route in menuRoutes" :key="route.path">
          <!-- 有子菜单的项 -->
          <el-sub-menu
            v-if="route.children && route.children.length > 0"
            :index="route.path"
          >
            <template #title>
              <!-- 知识点 15: 动态组件 <component :is> -->
              <el-icon>
                <component :is="route.meta?.icon || 'Document'" />
              </el-icon>
              <span>{{ route.meta?.title }}</span>
            </template>

            <el-menu-item
              v-for="child in route.children"
              :key="child.path"
              :index="getFullPath(route.path, child.path)"
            >
              <el-icon>
                <component :is="child.meta?.icon || 'Document'" />
              </el-icon>
              <span>{{ child.meta?.title }}</span>
            </el-menu-item>
          </el-sub-menu>

          <!-- 没有子菜单的项 -->
          <el-menu-item v-else :index="route.path">
            <el-icon>
              <component :is="route.meta?.icon || 'Document'" />
            </el-icon>
            <span>{{ route.meta?.title }}</span>
          </el-menu-item>
        </template>
      </el-menu>
    </el-scrollbar>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAppStore } from '@/stores/modules/app'
import { usePermissionStore } from '@/stores/modules/permission'

const route = useRoute()
const router = useRouter()
const appStore = useAppStore()
const permissionStore = usePermissionStore()

const collapsed = computed(() => appStore.sidebarCollapsed)

// 当前激活的菜单项
const activeMenu = computed(() => route.path)

// 从路由表中提取菜单项，并将相对路径转为绝对路径
const menuRoutes = computed(() => {
  const mainRoute = router.options.routes.find((r) => r.path === '/')
  const staticChildren = (mainRoute?.children || []).filter(
    (child) => child.meta?.title && child.name !== 'Profile'
  )
  // 将子路由的相对路径转为绝对路径
  const resolved = staticChildren.map((child) => ({
    ...child,
    path: child.path.startsWith('/') ? child.path : `/${child.path}`,
  }))
  // 合并动态路由
  return [...resolved, ...permissionStore.accessRoutes]
})

function getFullPath(parentPath: string, childPath: string): string {
  if (childPath.startsWith('/')) return childPath
  const parent = parentPath.startsWith('/') ? parentPath : `/${parentPath}`
  return `${parent}/${childPath}`.replace(/\/+/g, '/')
}
</script>

<style scoped lang="scss">
.sidebar {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.sidebar-logo {
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background-color: #263445;

  .logo-img {
    width: 28px;
    height: 28px;
  }

  .logo-text {
    color: #fff;
    font-size: 16px;
    font-weight: 600;
    white-space: nowrap;
  }
}

.el-menu {
  border-right: none;
}
</style>
