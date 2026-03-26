<!--
  【知识点 15: 异步组件】

  defineAsyncComponent 用于按需（懒加载）加载组件
  适用场景：
  1. 组件体积较大，不需要首屏加载
  2. 条件渲染的组件（如弹窗中的编辑器）
  3. 路由组件（Vue Router 已内置支持）

  核心 API:
  defineAsyncComponent(() => import('./Component.vue'))       // 简写
  defineAsyncComponent({                                       // 完整配置
    loader: () => import('./Component.vue'),
    loadingComponent: LoadingSkeleton,                         // 加载中显示
    errorComponent: ErrorDisplay,                              // 加载失败显示
    delay: 200,                                                // 显示 loading 前的延迟(ms)
    timeout: 3000,                                             // 超时时间(ms)
  })
-->
<template>
  <div class="page-container">
    <h2 class="page-title">异步组件演示 <span class="knowledge-tag">知识点 15</span></h2>

    <!-- ==================== 1. 基本异步加载 ==================== -->
    <div class="demo-section">
      <h3>
        defineAsyncComponent - 异步加载组件
        <span class="knowledge-tag">按需加载</span>
      </h3>

      <!--
        【异步组件的工作流程】
        1. 初始状态：组件代码未加载
        2. 首次渲染时：触发 loader 函数，开始加载
        3. 加载中：显示 loadingComponent（如果配置了 delay，会先等待）
        4. 加载成功：渲染实际组件
        5. 加载失败/超时：显示 errorComponent
      -->
      <el-alert
        title="点击按钮加载重型组件。组件代码会在首次需要时才加载（检查 Network 面板可看到请求）"
        type="info"
        :closable="false"
        style="margin-bottom: 16px"
      />

      <el-space>
        <el-button type="primary" @click="showHeavy = !showHeavy">
          {{ showHeavy ? '卸载' : '加载' }}重型组件
        </el-button>
        <el-tag v-if="showHeavy" type="success">组件已加载</el-tag>
        <el-tag v-else type="info">组件未加载</el-tag>
      </el-space>

      <!--
        AsyncHeavyComponent 是通过 defineAsyncComponent 定义的
        只有在 v-if 为 true 时才会触发加载
      -->
      <AsyncHeavyComponent v-if="showHeavy" />
    </div>

    <!-- ==================== 2. 加载状态演示 ==================== -->
    <div class="demo-section">
      <h3>
        加载状态与错误处理
        <span class="knowledge-tag">loadingComponent / errorComponent</span>
      </h3>

      <el-alert
        title="异步组件支持配置 loading 和 error 状态的展示组件"
        type="info"
        :closable="false"
        style="margin-bottom: 16px"
      />

      <el-descriptions :column="1" border>
        <el-descriptions-item label="loadingComponent">
          加载中时显示的占位组件（如骨架屏、Loading 动画）
        </el-descriptions-item>
        <el-descriptions-item label="errorComponent">
          加载失败或超时时显示的错误提示组件
        </el-descriptions-item>
        <el-descriptions-item label="delay (ms)">
          延迟显示 loadingComponent 的时间。默认 200ms，避免快速加载时闪烁
        </el-descriptions-item>
        <el-descriptions-item label="timeout (ms)">
          超时时间。超过此时间未加载完成则显示 errorComponent
        </el-descriptions-item>
      </el-descriptions>

      <el-divider />

      <el-button type="warning" @click="showSimulated = !showSimulated">
        {{ showSimulated ? '隐藏' : '显示' }}模拟加载组件
      </el-button>

      <!-- 使用带模拟延迟的异步组件，可观察 loading 状态 -->
      <SimulatedAsyncComponent v-if="showSimulated" />
    </div>

    <!-- ==================== 3. 代码说明 ==================== -->
    <div class="demo-section">
      <h3>
        代码示例
        <span class="knowledge-tag">用法参考</span>
      </h3>

      <pre class="code-block"><code>// 简写形式（只传 loader）
const AsyncComp = defineAsyncComponent(
  () => import('./HeavyComponent.vue')
)

// 完整配置形式
const AsyncComp = defineAsyncComponent({
  // loader 函数：返回 Promise&lt;Component&gt;
  loader: () => import('./HeavyComponent.vue'),
  // 加载中的占位组件
  loadingComponent: LoadingSpinner,
  // 加载失败的组件
  errorComponent: ErrorDisplay,
  // 显示 loading 前的延迟（避免闪烁）
  delay: 200,
  // 超时时间（超时后显示 error 组件）
  timeout: 10000,
})</code></pre>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * 【知识点 15: 异步组件 defineAsyncComponent】
 *
 * defineAsyncComponent 接收一个 loader 函数或配置对象
 * loader 函数必须返回一个 Promise，resolve 为组件定义
 *
 * import() 是 ES 动态导入语法，返回 Promise
 * Webpack/Vite 会将其拆分为独立的代码块（chunk），实现代码分割
 */
import { ref, defineAsyncComponent, h } from 'vue'
import { ElSkeleton, ElResult } from 'element-plus'

// -------- 1. 基本异步组件（完整配置） --------
const AsyncHeavyComponent = defineAsyncComponent({
  /**
   * loader: 加载函数
   * () => import('./HeavyComponent.vue') 是动态导入语法
   * 构建工具会自动将 HeavyComponent 打包为单独的 chunk
   */
  loader: () => import('./HeavyComponent.vue'),

  /**
   * loadingComponent: 加载中显示的组件
   * 这里使用 Element Plus 的骨架屏组件
   */
  loadingComponent: {
    render() {
      return h(ElSkeleton, { rows: 5, animated: true, style: 'margin-top: 16px' })
    },
  },

  /**
   * errorComponent: 加载失败或超时时显示的组件
   */
  errorComponent: {
    render() {
      return h(ElResult, {
        icon: 'error',
        title: '加载失败',
        subTitle: '组件加载超时或发生错误，请刷新重试',
      })
    },
  },

  /**
   * delay: 在显示 loadingComponent 之前的延迟时间（毫秒）
   * 如果组件在 200ms 内加载完成，则不会显示 loading
   * 避免加载过快时出现的闪烁问题
   */
  delay: 200,

  /**
   * timeout: 最大等待时间（毫秒）
   * 如果超过此时间组件仍未加载完成，会显示 errorComponent
   */
  timeout: 10000,
})

// -------- 2. 带模拟延迟的异步组件 --------
const SimulatedAsyncComponent = defineAsyncComponent({
  loader: () =>
    new Promise((resolve) => {
      // 模拟 2 秒的网络延迟，便于观察 loading 状态
      setTimeout(() => {
        resolve(import('./HeavyComponent.vue') as any)
      }, 2000)
    }),
  loadingComponent: {
    render() {
      return h('div', { style: 'margin-top: 16px; text-align: center; padding: 40px' }, [
        h(ElSkeleton, { rows: 4, animated: true }),
        h('p', { style: 'color: #909399; margin-top: 12px' }, '组件加载中，请稍候（模拟 2 秒延迟）...'),
      ])
    },
  },
  errorComponent: {
    render() {
      return h(ElResult, {
        icon: 'error',
        title: '加载失败',
        subTitle: '超时或网络错误',
      })
    },
  },
  delay: 100,
  timeout: 15000,
})

// -------- 状态 --------
const showHeavy = ref(false)
const showSimulated = ref(false)
</script>

<style scoped lang="scss">
/* 代码展示块 */
.code-block {
  background: #1e1e1e;
  color: #d4d4d4;
  padding: 20px;
  border-radius: 8px;
  overflow-x: auto;
  font-size: 13px;
  line-height: 1.6;

  code {
    font-family: 'Fira Code', 'Consolas', monospace;
  }
}
</style>
