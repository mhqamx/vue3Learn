<!--
  用户管理页面
  【知识点 3: 响应式数据】ref / reactive 管理列表和搜索状态
  【知识点 8: Pinia】通过 store 检查权限
  【知识点 9: API 调用】调用用户相关 API
  【知识点 10: Element Plus】el-table / el-pagination / el-form
  【知识点 11: Composables】usePagination / useLoading
  【知识点 12: 自定义指令】v-permission 控制按钮权限
-->
<template>
  <div class="user-list-container" v-loading="loading">
    <h2 class="page-title">用户管理</h2>

    <!-- 搜索表单 -->
    <el-form :inline="true" :model="searchForm" class="search-form">
      <el-form-item label="关键字">
        <el-input
          v-model="searchForm.keyword"
          placeholder="搜索用户名/邮箱"
          clearable
          @clear="handleSearch"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="handleSearch">搜索</el-button>
        <el-button @click="handleReset">重置</el-button>
      </el-form-item>
    </el-form>

    <!-- 操作按钮区域 -->
    <div class="action-bar">
      <!-- v-permission 指令：只有拥有 user:create 权限的用户才能看到新增按钮 -->
      <el-button type="primary" v-permission="'user:create'" @click="handleAdd">
        新增用户
      </el-button>
    </div>

    <!-- 数据表格 -->
    <el-table :data="userList" border stripe style="width: 100%;">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="name" label="姓名" width="120" />
      <el-table-column prop="email" label="邮箱" width="200" />
      <el-table-column prop="phone" label="手机号" width="140" />
      <el-table-column prop="role" label="角色" width="100">
        <template #default="{ row }">
          <el-tag :type="row.role === 'admin' ? 'danger' : row.role === 'editor' ? 'warning' : 'info'">
            {{ row.role }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="status" label="状态" width="80">
        <template #default="{ row }">
          <el-tag :type="row.status === 1 ? 'success' : 'danger'">
            {{ row.status === 1 ? '启用' : '禁用' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="createTime" label="创建时间" width="140" />
      <el-table-column label="操作" fixed="right" width="180">
        <template #default="{ row }">
          <!-- v-permission 指令控制编辑/删除按钮权限 -->
          <el-button
            type="primary"
            size="small"
            link
            v-permission="'user:edit'"
            @click="handleEdit(row)"
          >
            编辑
          </el-button>
          <el-button
            type="danger"
            size="small"
            link
            v-permission="'user:delete'"
            @click="handleDelete(row)"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页组件（使用 usePagination composable） -->
    <div class="pagination-wrapper">
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :total="total"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        @current-change="handleCurrentChange"
        @size-change="handleSizeChange"
      />
    </div>

    <!-- 新增/编辑弹窗组件 -->
    <UserForm
      v-model:visible="formVisible"
      :edit-data="editingUser"
      @saved="handleSaved"
    />
  </div>
</template>

<script setup lang="ts">
/**
 * 用户列表
 * - 搜索、分页、增删改查
 * - v-permission 指令控制操作按钮权限
 * - usePagination / useLoading composable
 */
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getUserListAPI, deleteUserAPI } from '@/api/modules/user'
import { useLoading } from '@/composables/useLoading'
import { usePagination } from '@/composables/usePagination'
import type { UserItem } from '@/api/types'
import UserForm from './UserForm.vue'

// ===== 加载状态 =====
const { loading, withLoading } = useLoading()

// ===== 分页（Composable） =====
const {
  currentPage,
  pageSize,
  total,
  handleCurrentChange: onPageChange,
  handleSizeChange: onSizeChange,
  setTotal,
} = usePagination()

// ===== 用户列表数据 =====
const userList = ref<UserItem[]>([])

// ===== 搜索表单 =====
const searchForm = reactive({
  keyword: '',
})

// ===== 弹窗控制 =====
const formVisible = ref(false)
const editingUser = ref<UserItem | null>(null)

// ===== 获取用户列表 =====
async function fetchUserList() {
  await withLoading(async () => {
    const result = await getUserListAPI({
      page: currentPage.value,
      pageSize: pageSize.value,
      keyword: searchForm.keyword,
    })
    userList.value = result.list
    setTotal(result.total)
  })
}

// ===== 搜索 =====
function handleSearch() {
  currentPage.value = 1
  fetchUserList()
}

// ===== 重置搜索 =====
function handleReset() {
  searchForm.keyword = ''
  currentPage.value = 1
  fetchUserList()
}

// ===== 分页事件 =====
function handleCurrentChange(page: number) {
  onPageChange(page)
  fetchUserList()
}

function handleSizeChange(size: number) {
  onSizeChange(size)
  fetchUserList()
}

// ===== 新增用户 =====
function handleAdd() {
  editingUser.value = null
  formVisible.value = true
}

// ===== 编辑用户 =====
function handleEdit(row: UserItem) {
  editingUser.value = { ...row }
  formVisible.value = true
}

// ===== 删除用户 =====
async function handleDelete(row: UserItem) {
  try {
    await ElMessageBox.confirm(`确定要删除用户「${row.name}」吗？`, '提示', {
      type: 'warning',
    })
    await deleteUserAPI(row.id)
    ElMessage.success('删除成功')
    fetchUserList()
  } catch {
    // 用户取消操作
  }
}

// ===== 保存成功回调 =====
function handleSaved() {
  fetchUserList()
}

// ===== 初始化 =====
onMounted(() => {
  fetchUserList()
})
</script>

<style scoped>
.user-list-container {
  padding: 20px;
}

.page-title {
  margin: 0 0 20px 0;
  font-size: 20px;
  color: #303133;
}

.search-form {
  margin-bottom: 16px;
}

.action-bar {
  margin-bottom: 16px;
}

.pagination-wrapper {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}
</style>
