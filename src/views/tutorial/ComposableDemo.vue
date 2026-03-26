<!--
  【知识点 11: 组合式函数 (Composables)】

  Composables 是 Vue 3 Composition API 中复用有状态逻辑的标准方式
  约定以 "use" 开头命名（如 useLoading, usePagination）

  核心思想：
  - 将一组相关的响应式状态和方法封装到一个函数中
  - 在多个组件中调用该函数即可复用逻辑
  - 替代 Vue 2 的 Mixins（避免命名冲突、来源不清晰等问题）

  Composables vs Mixins:
  - Mixins: 隐式合并，命名冲突，来源不清
  - Composables: 显式导入，清晰的类型推导，灵活的组合
-->
<template>
  <div class="page-container">
    <h2 class="page-title">组合式函数演示 <span class="knowledge-tag">知识点 11</span></h2>

    <!-- ==================== 1. useLoading ==================== -->
    <div class="demo-section">
      <h3>
        useLoading - 加载状态管理
        <span class="knowledge-tag">异步操作封装</span>
      </h3>

      <!--
        【useLoading 说明】
        封装了 loading 状态的管理：
        - loading: ref<boolean> 响应式加载状态
        - withLoading(fn): 包装异步函数，自动设置 loading = true/false
        - setLoading(val): 手动控制 loading
      -->
      <el-alert
        title="useLoading 封装了异步操作的 loading 状态管理，使用 withLoading 包装任意异步函数"
        type="info"
        :closable="false"
        style="margin-bottom: 16px"
      />

      <el-space>
        <el-button
          type="primary"
          :loading="loading"
          @click="handleFetchData"
        >
          {{ loading ? '加载中...' : '模拟请求数据' }}
        </el-button>

        <el-button
          type="success"
          :loading="loading"
          @click="handleSaveData"
        >
          {{ loading ? '保存中...' : '模拟保存数据' }}
        </el-button>
      </el-space>

      <div v-if="fetchResult" style="margin-top: 12px">
        <el-tag type="success" size="large">{{ fetchResult }}</el-tag>
      </div>

      <el-divider />
      <pre class="code-hint">// 使用方式
const { loading, withLoading } = useLoading()

async function handleFetchData() {
  const result = await withLoading(async () => {
    // loading 会自动设为 true
    const data = await fetchAPI()
    return data
    // loading 会自动设为 false（无论成功还是失败）
  })
}</pre>
    </div>

    <!-- ==================== 2. usePagination ==================== -->
    <div class="demo-section">
      <h3>
        usePagination - 分页逻辑复用
        <span class="knowledge-tag">列表分页</span>
      </h3>

      <!--
        【usePagination 说明】
        封装分页状态和方法：
        - currentPage, pageSize, total: 分页状态
        - handleCurrentChange, handleSizeChange: 事件处理
        - paginationProps: 可直接传给 el-pagination 的 props
      -->
      <el-alert
        title="usePagination 封装了分页逻辑，可在任何列表页面复用，无需重复编写分页状态管理"
        type="info"
        :closable="false"
        style="margin-bottom: 16px"
      />

      <!-- 模拟列表数据 -->
      <el-table :data="pagedItems" border style="margin-bottom: 16px">
        <el-table-column prop="id" label="ID" width="80" />
        <el-table-column prop="name" label="名称" />
        <el-table-column prop="status" label="状态">
          <template #default="{ row }">
            <el-tag :type="row.status === '启用' ? 'success' : 'danger'">
              {{ row.status }}
            </el-tag>
          </template>
        </el-table-column>
      </el-table>

      <!-- el-pagination 使用 usePagination 的数据 -->
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :total="total"
        :page-sizes="[5, 10, 20]"
        layout="total, sizes, prev, pager, next"
        @current-change="handleCurrentChange"
        @size-change="handleSizeChange"
      />

      <div style="margin-top: 12px">
        <el-text type="info">
          当前页: {{ currentPage }} | 每页: {{ pageSize }} 条 | 共: {{ total }} 条
        </el-text>
      </div>
    </div>

    <!-- ==================== 3. useTheme ==================== -->
    <div class="demo-section">
      <h3>
        useTheme - 主题切换
        <span class="knowledge-tag">暗色/亮色 + 主题色</span>
      </h3>

      <!--
        【useTheme 说明】
        封装主题相关逻辑：
        - isDark: ref<boolean> 是否暗色模式
        - toggleTheme(): 切换暗色/亮色
        - setThemeColor(color): 设置主题色（修改 CSS 变量）
      -->
      <el-alert
        title="useTheme 封装了主题切换逻辑，通过 CSS 变量和 class 切换实现"
        type="info"
        :closable="false"
        style="margin-bottom: 16px"
      />

      <el-space wrap>
        <el-button :type="isDark ? 'warning' : 'info'" @click="toggleTheme">
          {{ isDark ? '切换到亮色模式' : '切换到暗色模式' }}
        </el-button>

        <el-divider direction="vertical" />

        <el-text style="margin-right: 8px">自定义主题色:</el-text>
        <el-button
          v-for="color in themeColors"
          :key="color.value"
          :style="{ backgroundColor: color.value, color: '#fff', border: 'none' }"
          @click="setThemeColor(color.value)"
        >
          {{ color.label }}
        </el-button>
      </el-space>

      <div style="margin-top: 12px">
        <el-tag :type="isDark ? 'warning' : 'info'" size="large">
          当前模式: {{ isDark ? '暗色' : '亮色' }}
        </el-tag>
      </div>
    </div>

    <!-- ==================== 4. useEventBus ==================== -->
    <div class="demo-section">
      <h3>
        useEventBus - 事件总线
        <span class="knowledge-tag">跨组件通信</span>
      </h3>

      <!--
        【useEventBus 说明】
        基于 mitt 库封装的事件总线：
        - on(event, handler): 监听事件
        - emit(event, payload): 触发事件
        - off(event, handler): 移除监听
        - 组件卸载时自动清理（防止内存泄漏）
      -->
      <el-alert
        title="useEventBus 基于 mitt 封装，支持任意组件间通信，并在组件卸载时自动清理"
        type="info"
        :closable="false"
        style="margin-bottom: 16px"
      />

      <el-row :gutter="20">
        <!-- 发送端 -->
        <el-col :span="12">
          <el-card header="发送端">
            <el-input
              v-model="eventMessage"
              placeholder="输入消息内容"
              style="margin-bottom: 12px"
            />
            <el-button type="primary" @click="sendMessage">
              发送消息
            </el-button>
          </el-card>
        </el-col>

        <!-- 接收端 -->
        <el-col :span="12">
          <el-card header="接收端（监听 'message' 事件）">
            <div v-if="receivedMessages.length === 0">
              <el-text type="info">暂无消息</el-text>
            </div>
            <el-tag
              v-for="(msg, index) in receivedMessages"
              :key="index"
              style="margin: 4px"
              closable
              @close="receivedMessages.splice(index, 1)"
            >
              {{ msg }}
            </el-tag>
            <el-button
              v-if="receivedMessages.length"
              text
              type="danger"
              size="small"
              @click="receivedMessages.length = 0"
            >
              清空
            </el-button>
          </el-card>
        </el-col>
      </el-row>

      <el-divider />
      <el-text type="info">
        实际场景：事件总线用于兄弟组件或不相关组件之间的通信，这里为简化演示放在同一个组件中
      </el-text>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * 【知识点 11: Composables 组合式函数】
 *
 * 组合式函数是 Vue 3 中最强大的代码复用机制
 * 每个 useXxx 函数封装一组相关的响应式状态和逻辑
 * 在组件中调用即可获得其提供的状态和方法
 */
import { ref, reactive, computed } from 'vue'

// -------- 导入 Composables --------
import { useLoading } from '@/composables/useLoading'
import { usePagination } from '@/composables/usePagination'
import { useTheme } from '@/composables/useTheme'
import { useEventBus } from '@/composables/useEventBus'

// ==================== 1. useLoading ====================
/**
 * 解构获取 loading 状态和 withLoading 方法
 * loading: Ref<boolean> - 响应式加载状态
 * withLoading: 包装异步函数，自动管理 loading 状态
 */
const { loading, withLoading } = useLoading()
const fetchResult = ref('')

/** 模拟请求数据 */
async function handleFetchData() {
  fetchResult.value = ''
  // withLoading 会在异步函数执行期间自动设置 loading = true
  const result = await withLoading(async () => {
    // 模拟 API 请求延迟
    await new Promise((resolve) => setTimeout(resolve, 1500))
    return '数据加载成功! 共 42 条记录'
  })
  fetchResult.value = result
}

/** 模拟保存数据 */
async function handleSaveData() {
  fetchResult.value = ''
  await withLoading(async () => {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    fetchResult.value = '数据保存成功!'
  })
}

// ==================== 2. usePagination ====================
/**
 * 解构获取分页状态和方法
 * currentPage, pageSize, total: 分页状态 Ref
 * handleCurrentChange, handleSizeChange: 分页事件处理
 */
const {
  currentPage,
  pageSize,
  total,
  handleCurrentChange,
  handleSizeChange,
  setTotal,
} = usePagination({
  defaultPage: 1,
  defaultPageSize: 5,
  pageSizes: [5, 10, 20],
})

// 模拟列表数据
const allItems = reactive(
  Array.from({ length: 23 }, (_, i) => ({
    id: i + 1,
    name: `项目 ${String.fromCharCode(65 + (i % 26))}${Math.floor(i / 26) || ''}`,
    status: Math.random() > 0.3 ? '启用' : '禁用',
  }))
)

// 设置总数
setTotal(allItems.length)

/** 计算当前页的数据（模拟前端分页） */
const pagedItems = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return allItems.slice(start, end)
})

// ==================== 3. useTheme ====================
/**
 * isDark: Ref<boolean> 暗色模式状态
 * toggleTheme: 切换暗色/亮色
 * setThemeColor: 设置主题色（修改 CSS 变量 --el-color-primary）
 */
const { isDark, toggleTheme, setThemeColor } = useTheme()

/** 预设主题色 */
const themeColors = [
  { label: '默认蓝', value: '#409EFF' },
  { label: '翠绿', value: '#67C23A' },
  { label: '橙黄', value: '#E6A23C' },
  { label: '中国红', value: '#F56C6C' },
  { label: '深紫', value: '#722ED1' },
]

// ==================== 4. useEventBus ====================
/**
 * on: 监听事件
 * emit: 触发事件
 * 组件卸载时自动清理监听（onUnmounted 中移除）
 */
const { on, emit } = useEventBus()

const eventMessage = ref('Hello from EventBus!')
const receivedMessages = reactive<string[]>([])

// 监听 'message' 事件
on('message', (payload: string) => {
  const time = new Date().toLocaleTimeString()
  receivedMessages.push(`[${time}] ${payload}`)
})

/** 发送消息 */
function sendMessage() {
  if (!eventMessage.value.trim()) return
  // emit 触发事件，所有监听了 'message' 的地方都会收到
  emit('message', eventMessage.value)
}
</script>

<style scoped lang="scss">
/* 代码提示块 */
.code-hint {
  background: #f5f7fa;
  border: 1px solid #e4e7ed;
  border-radius: 6px;
  padding: 14px 18px;
  font-size: 13px;
  line-height: 1.6;
  color: #606266;
  font-family: 'Fira Code', 'Consolas', monospace;
  overflow-x: auto;
  margin: 0;
}
</style>
