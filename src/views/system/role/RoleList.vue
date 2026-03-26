<!--
  角色管理页面
  【知识点 10: Element Plus】el-table 展示角色列表
-->
<template>
  <div class="role-list-container" v-loading="loading">
    <h2 class="page-title">角色管理</h2>

    <!-- 角色列表表格 -->
    <el-table :data="roleList" border stripe style="width: 100%;">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="name" label="角色名称" width="140" />
      <el-table-column prop="code" label="角色编码" width="140" />
      <el-table-column prop="description" label="描述" />
      <el-table-column label="权限" width="240">
        <template #default="{ row }">
          <el-tag
            v-for="perm in row.permissions"
            :key="perm"
            size="small"
            style="margin-right: 4px; margin-bottom: 4px;"
          >
            {{ perm }}
          </el-tag>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script setup lang="ts">
/**
 * 角色列表
 * - 调用 getRoleListAPI 获取角色数据
 * - el-table 展示角色信息
 */
import { ref, onMounted } from 'vue'
import { getRoleListAPI } from '@/api/modules/system'
import { useLoading } from '@/composables/useLoading'
import type { RoleItem } from '@/api/types'

// ===== 加载状态 =====
const { loading, withLoading } = useLoading()

// ===== 角色列表数据 =====
const roleList = ref<RoleItem[]>([])

// ===== 获取角色列表 =====
async function fetchRoleList() {
  await withLoading(async () => {
    roleList.value = await getRoleListAPI()
  })
}

// ===== 初始化 =====
onMounted(() => {
  fetchRoleList()
})
</script>

<style scoped>
.role-list-container {
  padding: 20px;
}

.page-title {
  margin: 0 0 20px 0;
  font-size: 20px;
  color: #303133;
}
</style>
