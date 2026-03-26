<template>
  <div class="page-container">
    <h2 class="page-title">生命周期钩子演示 <span class="knowledge-tag">知识点4</span></h2>

    <!-- ===================== 生命周期日志 ===================== -->
    <div class="demo-section">
      <h3>生命周期事件日志 <span class="knowledge-tag">Composition API 钩子</span></h3>
      <!--
        【知识点】
        Vue 3 Composition API 生命周期钩子（在 setup / <script setup> 中使用）：
        - onBeforeMount   — DOM 挂载前
        - onMounted        — DOM 挂载后（可访问 DOM）
        - onBeforeUpdate   — 响应式数据变化，DOM 更新前
        - onUpdated        — DOM 更新后
        - onBeforeUnmount  — 组件卸载前（清理定时器、取消订阅等）
        - onUnmounted      — 组件卸载后

        Options API 对应关系：
        beforeMount  -> onBeforeMount
        mounted      -> onMounted
        beforeUpdate -> onBeforeUpdate
        updated      -> onUpdated
        beforeUnmount -> onBeforeUnmount
        unmounted    -> onUnmounted
        注意：setup 本身相当于 beforeCreate + created
      -->
      <el-scrollbar max-height="280px">
        <el-timeline>
          <el-timeline-item
            v-for="(log, index) in lifecycleLogs"
            :key="index"
            :timestamp="log.time"
            :type="log.type"
            placement="top"
          >
            <strong>{{ log.hook }}</strong>
            <p style="color: #909399; font-size: 13px">{{ log.description }}</p>
          </el-timeline-item>
        </el-timeline>
      </el-scrollbar>
      <el-button @click="lifecycleLogs = []" size="small" style="margin-top: 8px">
        清空日志
      </el-button>
    </div>

    <!-- ===================== 触发更新 ===================== -->
    <div class="demo-section">
      <h3>触发 onBeforeUpdate / onUpdated <span class="knowledge-tag">数据变化触发</span></h3>
      <!--
        【知识点】修改响应式数据会触发 onBeforeUpdate 和 onUpdated
        注意：只有模板中引用了的数据变化才会触发 DOM 更新
      -->
      <p>计数器值：{{ counter }}</p>
      <el-button @click="counter++">点击触发更新 (counter++)</el-button>
      <p style="margin-top: 8px; color: #909399">
        每次点击，日志中会出现 onBeforeUpdate 和 onUpdated
      </p>
    </div>

    <!-- ===================== 子组件演示 unmount ===================== -->
    <div class="demo-section">
      <h3>
        演示 onBeforeUnmount / onUnmounted
        <span class="knowledge-tag">子组件销毁</span>
      </h3>
      <!--
        【知识点】
        通过 v-if 切换子组件的显示，当组件被移除时会触发：
        onBeforeUnmount -> onUnmounted
        常用于清理定时器、取消事件监听、断开 WebSocket 等
      -->
      <el-switch v-model="showChild" active-text="显示子组件" inactive-text="隐藏子组件" />
      <div style="margin-top: 16px">
        <LifecycleChild
          v-if="showChild"
          :logs="lifecycleLogs"
        />
        <el-empty v-else description="子组件已卸载，查看日志中的 onBeforeUnmount / onUnmounted" />
      </div>
    </div>

    <!-- ===================== 生命周期顺序图 ===================== -->
    <div class="demo-section">
      <h3>生命周期顺序图 <span class="knowledge-tag">记忆要点</span></h3>
      <div class="lifecycle-diagram">
        <div class="lifecycle-step setup">setup() / &lt;script setup&gt;<br /><small>相当于 beforeCreate + created</small></div>
        <div class="lifecycle-arrow">v</div>
        <div class="lifecycle-step">onBeforeMount<br /><small>模板编译完成，尚未挂载到 DOM</small></div>
        <div class="lifecycle-arrow">v</div>
        <div class="lifecycle-step mounted">onMounted<br /><small>DOM 已挂载，可操作 DOM / 发请求</small></div>
        <div class="lifecycle-arrow">v</div>
        <div class="lifecycle-step">数据变化时 -> onBeforeUpdate -> onUpdated</div>
        <div class="lifecycle-arrow">v</div>
        <div class="lifecycle-step unmounted">onBeforeUnmount -> onUnmounted<br /><small>组件销毁，清理副作用</small></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * LifecycleDemo.vue — 生命周期钩子演示 【知识点4】
 *
 * 演示所有 Composition API 生命周期钩子：
 * onBeforeMount, onMounted, onBeforeUpdate, onUpdated,
 * onBeforeUnmount, onUnmounted
 *
 * 通过日志列表实时展示每个钩子的触发时机
 */
import { ref, reactive, onBeforeMount, onMounted, onBeforeUpdate, onUpdated } from 'vue'
import LifecycleChild from './LifecycleChild.vue'

// ---------- 日志系统 ----------
interface LifecycleLog {
  hook: string
  description: string
  time: string
  type: 'primary' | 'success' | 'warning' | 'danger' | 'info'
}

const lifecycleLogs = ref<LifecycleLog[]>([])

function addLog(hook: string, description: string, type: LifecycleLog['type'] = 'primary') {
  lifecycleLogs.value.push({
    hook,
    description,
    time: new Date().toLocaleTimeString(),
    type,
  })
}

// ---------- 用于触发 update 钩子的计数器 ----------
const counter = ref(0)

// ---------- 控制子组件显示/隐藏 ----------
const showChild = ref(true)

// ==================== 父组件生命周期钩子 ====================

// setup 阶段（script setup 本身就是 setup，相当于 beforeCreate + created）
addLog('setup', '父组件 <script setup> 执行（等同于 beforeCreate + created）', 'info')

// onBeforeMount — DOM 挂载前
onBeforeMount(() => {
  addLog('onBeforeMount', '父组件 DOM 即将挂载，此时模板已编译但尚未插入 DOM', 'primary')
})

// onMounted — DOM 挂载后，最常用的钩子
onMounted(() => {
  addLog('onMounted', '父组件 DOM 已挂载完成！可以访问 DOM 元素、发起网络请求', 'success')
})

// onBeforeUpdate — 数据变化引起 DOM 更新前
onBeforeUpdate(() => {
  addLog('onBeforeUpdate', '父组件数据变化，DOM 即将重新渲染', 'warning')
})

// onUpdated — DOM 更新完成后
onUpdated(() => {
  addLog('onUpdated', '父组件 DOM 已重新渲染完成', 'warning')
})
</script>

<style scoped>
/* 生命周期顺序图样式 */
.lifecycle-diagram {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}
.lifecycle-step {
  padding: 12px 24px;
  background: #f4f4f5;
  border-radius: 8px;
  text-align: center;
  font-size: 14px;
  min-width: 360px;
  border: 1px solid #e4e7ed;
}
.lifecycle-step.setup {
  background: #ecf5ff;
  border-color: #b3d8ff;
}
.lifecycle-step.mounted {
  background: #f0f9eb;
  border-color: #c2e7b0;
}
.lifecycle-step.unmounted {
  background: #fef0f0;
  border-color: #fbc4c4;
}
.lifecycle-arrow {
  font-size: 18px;
  color: #909399;
  font-weight: bold;
}
</style>
