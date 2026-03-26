<!--
  菜单管理页面
  【知识点 7: 路由】菜单与路由的关系
  【知识点 10: Element Plus】el-table 树形表格
-->
<template>
  <div class="menu-list-container" v-loading="loading">
    <h2 class="page-title">菜单管理</h2>

    <!-- 树形表格：通过 row-key 和 tree-props 实现树形展示 -->
    <el-table
      :data="menuList"
      row-key="id"
      border
      default-expand-all
      :tree-props="{ children: 'children', hasChildren: 'hasChildren' }"
      style="width: 100%;"
    >
      <el-table-column prop="name" label="菜单名称" width="200" />
      <el-table-column prop="path" label="路由路径" width="200" />
      <el-table-column prop="icon" label="图标" width="140">
        <template #default="{ row }">
          <div style="display: flex; align-items: center; gap: 6px;">
            <el-icon><component :is="row.icon" /></el-icon>
            <span>{{ row.icon }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="sort" label="排序" width="80" />
    </el-table>
  </div>
</template>

<script setup lang="ts">
/**
 * 菜单列表
 * - 调用 getMenuListAPI 获取菜单树形数据
 * - el-table tree-props 实现树形展示
 */
import { ref, onMounted } from 'vue'
import { getMenuListAPI } from '@/api/modules/system'
import { useLoading } from '@/composables/useLoading'
import type { MenuItem } from '@/api/types'

// ===== 加载状态 =====
const { loading, withLoading } = useLoading()

// ===== 菜单列表数据 =====
const menuList = ref<MenuItem[]>([])

// ===== 获取菜单列表 =====
async function fetchMenuList() {
  await withLoading(async () => {
    menuList.value = await getMenuListAPI()
  })
}

// ===== 初始化 =====
onMounted(() => {
  fetchMenuList()
})
</script>

<style scoped>
.menu-list-container {
  padding: 20px;
}

.page-title {
  margin: 0 0 20px 0;
  font-size: 20px;
  color: #303133;
}
</style>
