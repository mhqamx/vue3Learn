<!--
  【知识点 6: Provide / Inject 跨层级通信】

  provide / inject 是 Vue 3 的依赖注入机制
  用于跨越多层组件传递数据，无需逐层传递 props

  工作原理：
  - 祖先组件通过 provide(key, value) 提供数据
  - 后代组件通过 inject(key, defaultValue?) 注入数据
  - 中间层组件完全不需要感知这些数据

  与 props 的区别：
  - props: 父 → 子 逐层传递（prop drilling）
  - provide/inject: 祖先 → 任意后代 直接传递

  注意事项：
  - provide 的数据如果是 ref/reactive，后代注入后保持响应式
  - 建议使用 Symbol 或字符串常量作为 key，避免命名冲突
  - 如果需要后代修改数据，应该 provide 修改方法（而非直接修改 ref）
-->
<template>
  <div class="page-container">
    <h2 class="page-title">Provide / Inject 跨层级通信 <span class="knowledge-tag">知识点 6</span></h2>

    <!-- ==================== 演示区域 ==================== -->
    <div class="demo-section">
      <h3>
        三层嵌套组件通信
        <span class="knowledge-tag">爷 → 父 → 子</span>
      </h3>

      <el-alert
        title="祖先组件通过 provide 提供数据，任意后代组件通过 inject 注入，中间层无需传递"
        type="info"
        :closable="false"
        style="margin-bottom: 16px"
      />

      <!--
        【第一层：祖先（爷）组件】
        在当前组件中 provide 数据
      -->
      <div class="layer-box layer-grandpa">
        <div class="layer-header">
          <el-tag type="danger" size="large">第一层: 祖先组件 (Grandparent)</el-tag>
          <el-tag>provide() 提供数据</el-tag>
        </div>

        <el-form inline style="margin: 12px 0">
          <el-form-item label="主题色:">
            <el-color-picker v-model="themeColor" />
          </el-form-item>
          <el-form-item label="用户名:">
            <el-input v-model="userName" placeholder="修改用户名" style="width: 160px" />
          </el-form-item>
          <el-form-item label="计数:">
            <el-input-number v-model="count" :min="0" :max="100" />
          </el-form-item>
        </el-form>

        <p style="color: #909399; font-size: 13px; margin-bottom: 12px">
          以上数据通过 provide() 提供给所有后代组件，中间层不需要任何 props
        </p>

        <!-- 第二层：父组件 -->
        <MiddleComponent />
      </div>
    </div>

    <!-- ==================== 知识点说明 ==================== -->
    <div class="demo-section">
      <h3>
        核心要点
        <span class="knowledge-tag">provide / inject 原理</span>
      </h3>

      <el-descriptions :column="1" border>
        <el-descriptions-item label="provide(key, value)">
          在祖先组件中提供数据。value 可以是任意值，传入 ref/reactive 则保持响应式
        </el-descriptions-item>
        <el-descriptions-item label="inject(key, default?)">
          在后代组件中注入数据。第二个参数为默认值（当祖先未 provide 时使用）
        </el-descriptions-item>
        <el-descriptions-item label="响应式传递">
          provide 传入 ref 值时，后代 inject 获取到的也是 ref，修改会同步反映到所有组件
        </el-descriptions-item>
        <el-descriptions-item label="provide 修改方法">
          如果需要后代修改 provide 的数据，推荐同时 provide 修改方法，遵循单向数据流
        </el-descriptions-item>
      </el-descriptions>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * 【知识点 6: Provide / Inject】
 *
 * 这个文件演示了三层嵌套组件之间的跨级通信：
 * - 第一层（当前组件）：provide 数据
 * - 第二层（MiddleComponent）：不使用数据，仅作为中间层
 * - 第三层（DeepChildComponent）：inject 数据并使用/修改
 *
 * 所有层级的组件都定义在同一个文件中（使用内部组件）
 */
import { ref, provide, inject, defineComponent, h } from 'vue'
import {
  ElTag,
  ElButton,
  ElText,
  ElDivider,
  ElSpace,
  ElForm,
  ElFormItem,
  ElInput,
  ElInputNumber,
  ElColorPicker,
  ElDescriptions,
  ElDescriptionsItem,
  ElAlert,
} from 'element-plus'

// ==================== 定义 provide 的 key ====================
/**
 * 使用 Symbol 作为 provide/inject 的 key
 * 这是推荐做法，避免不同模块之间的命名冲突
 * 也可以使用字符串，但 Symbol 更安全
 */
const THEME_COLOR_KEY = Symbol('themeColor')
const USER_NAME_KEY = Symbol('userName')
const COUNT_KEY = Symbol('count')
const UPDATE_COUNT_KEY = Symbol('updateCount')

// ==================== 第一层：祖先组件的数据 ====================

/** 主题色 - 响应式 ref */
const themeColor = ref('#409EFF')

/** 用户名 - 响应式 ref */
const userName = ref('Vue 学习者')

/** 计数器 - 响应式 ref */
const count = ref(0)

/** 更新计数的方法 */
function updateCount(newVal: number) {
  count.value = newVal
}

/**
 * provide() - 提供数据给所有后代组件
 *
 * provide(key, value)
 * - key: 字符串或 Symbol
 * - value: 任意值。传入 ref 保持响应式
 *
 * 重要：provide 的 ref 值在后代中是同一个引用
 * 后代修改 ref.value 会反映到祖先和其他注入该值的组件
 */
provide(THEME_COLOR_KEY, themeColor)      // 提供响应式主题色
provide(USER_NAME_KEY, userName)          // 提供响应式用户名
provide(COUNT_KEY, count)                 // 提供响应式计数
provide(UPDATE_COUNT_KEY, updateCount)    // 提供修改方法（推荐做法）

// ==================== 第三层：深层子组件（内部组件） ====================
/**
 * DeepChildComponent - 深层子组件
 * 使用 inject 获取祖先组件 provide 的数据
 * 跳过了中间层，直接获取
 */
const DeepChildComponent = defineComponent({
  name: 'DeepChildComponent',
  setup() {
    /**
     * inject(key, defaultValue?) - 注入祖先提供的数据
     *
     * 如果祖先没有 provide 对应 key，且没有 defaultValue，Vue 会发出警告
     * inject 获取到的 ref 与 provide 的是同一个引用 → 响应式联动
     */
    const themeColor = inject(THEME_COLOR_KEY, ref('#409EFF'))
    const userName = inject(USER_NAME_KEY, ref('默认用户'))
    const count = inject(COUNT_KEY, ref(0))
    const updateCount = inject(UPDATE_COUNT_KEY, (_val: number) => {}) as (val: number) => void

    return () =>
      h('div', { class: 'layer-box layer-child' }, [
        h('div', { class: 'layer-header' }, [
          h(ElTag, { type: 'success', size: 'large' }, () => '第三层: 深层子组件 (DeepChild)'),
          h(ElTag, null, () => 'inject() 注入数据'),
        ]),

        // 展示 inject 获取到的数据
        h('div', { style: 'margin: 12px 0' }, [
          h(ElSpace, { wrap: true }, () => [
            h(ElTag, {
              style: `background: ${themeColor.value}; color: #fff; border: none`,
              size: 'large',
            }, () => `主题色: ${themeColor.value}`),
            h(ElTag, { type: 'info', size: 'large' }, () => `用户: ${userName.value}`),
            h(ElTag, { type: 'warning', size: 'large' }, () => `计数: ${count.value}`),
          ]),
        ]),

        h(ElDivider, null, null),

        // 子组件也可以修改 inject 的响应式数据
        h('div', null, [
          h(ElText, { type: 'info', style: 'margin-right: 12px' }, () => '子组件修改 provide 的数据:'),
          h(ElButton, {
            type: 'primary',
            size: 'small',
            onClick: () => updateCount(count.value + 1),
          }, () => '计数 +1'),
          h(ElButton, {
            type: 'danger',
            size: 'small',
            onClick: () => updateCount(0),
            style: 'margin-left: 8px',
          }, () => '重置计数'),
        ]),

        h('p', {
          style: 'color: #909399; font-size: 13px; margin-top: 12px',
        }, '子组件通过 inject 获取的 updateCount 方法修改数据，所有层级都会同步更新'),
      ])
  },
})

// ==================== 第二层：中间组件（内部组件） ====================
/**
 * MiddleComponent - 中间层组件
 * 它完全不需要知道 provide/inject 的数据
 * 只是作为组件层级的中间层
 */
const MiddleComponent = defineComponent({
  name: 'MiddleComponent',
  components: { DeepChildComponent },
  setup() {
    return () =>
      h('div', { class: 'layer-box layer-parent' }, [
        h('div', { class: 'layer-header' }, [
          h(ElTag, { type: 'warning', size: 'large' }, () => '第二层: 中间组件 (Parent)'),
          h(ElTag, { type: 'info' }, () => '不需要任何 props 或 inject'),
        ]),
        h('p', {
          style: 'color: #909399; font-size: 13px; margin: 12px 0',
        }, '这个组件是中间层，它完全不需要感知 provide 的数据，也不用通过 props 传递。这就是 provide/inject 的优势 — 避免 prop drilling。'),
        h(DeepChildComponent),
      ])
  },
})
</script>

<style scoped lang="scss">
/* 嵌套层级的视觉样式 */
.layer-box {
  padding: 16px;
  border-radius: 8px;
  margin-top: 12px;
}

.layer-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

/* 第一层：祖先 */
.layer-grandpa {
  border: 2px solid #f56c6c;
  background: rgba(245, 108, 108, 0.04);
}

/* 第二层：父 */
:deep(.layer-parent) {
  border: 2px solid #e6a23c;
  background: rgba(230, 162, 60, 0.04);
}

/* 第三层：子 */
:deep(.layer-child) {
  border: 2px solid #67c23a;
  background: rgba(103, 194, 58, 0.04);
}
</style>
