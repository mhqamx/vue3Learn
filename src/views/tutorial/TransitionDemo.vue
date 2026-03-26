<!--
  【知识点 17: 过渡动画】

  Vue 提供了两个内置组件来处理过渡和动画：
  - <Transition>: 单个元素/组件的进入和离开动画
  - <TransitionGroup>: 列表中多个元素的进入、离开和排序动画

  <Transition> 的 CSS 类名规则（以 name="fade" 为例）：
  - .fade-enter-from   → 进入起始状态
  - .fade-enter-active → 进入过渡中（定义 transition 属性）
  - .fade-enter-to     → 进入结束状态
  - .fade-leave-from   → 离开起始状态
  - .fade-leave-active → 离开过渡中
  - .fade-leave-to     → 离开结束状态

  动画 CSS 类已在 @/assets/styles/transition.scss 中定义：
  - fade: 淡入淡出
  - zoom: 缩放
  - slide-fade: 滑动淡入
  - list: 列表动画
-->
<template>
  <div class="page-container">
    <h2 class="page-title">过渡动画演示 <span class="knowledge-tag">知识点 17</span></h2>

    <!-- ==================== 1. CSS 淡入淡出过渡 ==================== -->
    <div class="demo-section">
      <h3>
        Transition - 淡入淡出 (fade)
        <span class="knowledge-tag">CSS 过渡</span>
      </h3>

      <!--
        【Transition 基本用法】
        name="fade" → 自动匹配 .fade-enter-active / .fade-leave-active 等 CSS 类
        mode="out-in" → 先执行离开动画，再执行进入动画（避免闪烁）
      -->
      <el-button type="primary" @click="showFade = !showFade">
        {{ showFade ? '隐藏' : '显示' }} 元素
      </el-button>

      <Transition name="fade">
        <el-card v-if="showFade" style="margin-top: 16px">
          <p>这个卡片使用 <code>fade</code> 淡入淡出过渡</p>
          <p>通过 opacity 的变化实现透明度过渡</p>
        </el-card>
      </Transition>
    </div>

    <!-- ==================== 2. CSS 缩放过渡 ==================== -->
    <div class="demo-section">
      <h3>
        Transition - 缩放过渡 (zoom)
        <span class="knowledge-tag">CSS 过渡</span>
      </h3>

      <!--
        【zoom 过渡】
        结合 opacity 和 transform: scale() 实现缩放淡入淡出
      -->
      <el-button type="success" @click="showZoom = !showZoom">
        {{ showZoom ? '隐藏' : '显示' }} 元素
      </el-button>

      <Transition name="zoom">
        <el-card v-if="showZoom" style="margin-top: 16px">
          <p>这个卡片使用 <code>zoom</code> 缩放过渡</p>
          <p>结合 opacity 和 transform: scale(0.9) 实现缩放效果</p>
        </el-card>
      </Transition>
    </div>

    <!-- ==================== 3. TransitionGroup 列表动画 ==================== -->
    <div class="demo-section">
      <h3>
        TransitionGroup - 列表动画
        <span class="knowledge-tag">列表增删排序动画</span>
      </h3>

      <!--
        【TransitionGroup 说明】
        - 用于渲染列表（v-for）的过渡
        - tag 属性指定容器元素（默认不渲染容器）
        - .list-move 类用于排序时的过渡（FLIP 动画）
        - 每个子元素必须有唯一的 key
      -->
      <el-space style="margin-bottom: 16px">
        <el-button type="primary" @click="addItem">添加项目</el-button>
        <el-button type="danger" @click="removeRandomItem" :disabled="listItems.length === 0">
          随机删除
        </el-button>
        <el-button type="warning" @click="shuffleItems" :disabled="listItems.length === 0">
          随机排序
        </el-button>
      </el-space>

      <TransitionGroup name="list" tag="div" class="list-container">
        <el-tag
          v-for="item in listItems"
          :key="item.id"
          :type="item.type"
          size="large"
          closable
          style="margin: 4px"
          @close="removeItem(item.id)"
        >
          {{ item.text }}
        </el-tag>
      </TransitionGroup>
    </div>

    <!-- ==================== 4. JS 钩子动画 ==================== -->
    <div class="demo-section">
      <h3>
        JavaScript 钩子动画
        <span class="knowledge-tag">JS 控制动画</span>
      </h3>

      <!--
        【JS 钩子说明】
        Transition 提供了以下 JS 钩子事件：
        进入阶段: @before-enter → @enter → @after-enter
        离开阶段: @before-leave → @leave → @after-leave

        当使用纯 JS 动画时，添加 :css="false" 跳过 CSS 检测
        在 @enter 和 @leave 中必须调用 done() 回调告知动画结束
      -->
      <el-alert
        title="使用 JS 钩子可以实现更复杂的动画逻辑（如依赖数据驱动的动画）"
        type="info"
        :closable="false"
        style="margin-bottom: 16px"
      />

      <el-button type="primary" @click="showJsAnim = !showJsAnim">
        {{ showJsAnim ? '离开动画' : '进入动画' }}
      </el-button>

      <Transition
        :css="false"
        @before-enter="onBeforeEnter"
        @enter="onEnter"
        @leave="onLeave"
      >
        <div
          v-if="showJsAnim"
          class="js-anim-box"
        >
          JS 钩子驱动的动画
        </div>
      </Transition>

      <div v-if="animLog" style="margin-top: 12px">
        <el-text type="info">动画状态: {{ animLog }}</el-text>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * 【知识点 17: 过渡动画】
 *
 * Vue 的 <Transition> 和 <TransitionGroup> 是内置组件，无需导入
 * 它们通过 CSS 类名或 JS 钩子来控制元素的进入/离开动画
 */
import { ref, reactive } from 'vue'

// -------- 1. fade 过渡状态 --------
const showFade = ref(true)

// -------- 2. zoom 过渡状态 --------
const showZoom = ref(true)

// -------- 3. 列表动画数据 --------
let nextId = 4
const tagTypes = ['', 'success', 'warning', 'danger', 'info'] as const

const listItems = reactive([
  { id: 1, text: '项目 A', type: 'primary' as const },
  { id: 2, text: '项目 B', type: 'success' as const },
  { id: 3, text: '项目 C', type: 'warning' as const },
])

/** 添加列表项 */
function addItem() {
  const type = tagTypes[Math.floor(Math.random() * tagTypes.length)]
  listItems.push({
    id: nextId++,
    text: `项目 ${String.fromCharCode(64 + nextId)}`,
    type: type as any,
  })
}

/** 根据 id 删除列表项 */
function removeItem(id: number) {
  const index = listItems.findIndex((item) => item.id === id)
  if (index !== -1) listItems.splice(index, 1)
}

/** 随机删除一项 */
function removeRandomItem() {
  if (listItems.length === 0) return
  const index = Math.floor(Math.random() * listItems.length)
  listItems.splice(index, 1)
}

/** 随机排序（Fisher-Yates 洗牌算法） */
function shuffleItems() {
  for (let i = listItems.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[listItems[i], listItems[j]] = [listItems[j], listItems[i]]
  }
}

// -------- 4. JS 钩子动画 --------
const showJsAnim = ref(false)
const animLog = ref('')

/**
 * @before-enter 钩子：设置初始状态
 * el 是即将插入的 DOM 元素
 */
function onBeforeEnter(el: Element) {
  animLog.value = 'before-enter: 设置初始状态'
  const htmlEl = el as HTMLElement
  htmlEl.style.opacity = '0'
  htmlEl.style.transform = 'translateY(-30px)'
}

/**
 * @enter 钩子：执行进入动画
 * done 回调必须在动画结束后调用
 */
function onEnter(el: Element, done: () => void) {
  animLog.value = 'enter: 执行进入动画...'
  const htmlEl = el as HTMLElement
  // 使用 requestAnimationFrame 确保初始样式已应用
  requestAnimationFrame(() => {
    htmlEl.style.transition = 'all 0.5s ease'
    htmlEl.style.opacity = '1'
    htmlEl.style.transform = 'translateY(0)'
    // 监听 transitionend 事件，动画完成后调用 done
    htmlEl.addEventListener('transitionend', () => {
      animLog.value = 'after-enter: 进入动画完成'
      done()
    }, { once: true })
  })
}

/**
 * @leave 钩子：执行离开动画
 */
function onLeave(el: Element, done: () => void) {
  animLog.value = 'leave: 执行离开动画...'
  const htmlEl = el as HTMLElement
  htmlEl.style.transition = 'all 0.5s ease'
  htmlEl.style.opacity = '0'
  htmlEl.style.transform = 'translateY(30px) rotate(10deg)'
  htmlEl.addEventListener('transitionend', () => {
    animLog.value = 'after-leave: 离开动画完成'
    done()
  }, { once: true })
}
</script>

<style scoped lang="scss">
/* 列表容器 */
.list-container {
  display: flex;
  flex-wrap: wrap;
  min-height: 40px;
  padding: 8px;
  border: 1px dashed #dcdfe6;
  border-radius: 4px;
}

/* JS 动画演示盒子 */
.js-anim-box {
  margin-top: 16px;
  padding: 20px 30px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: #fff;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  display: inline-block;
}
</style>
