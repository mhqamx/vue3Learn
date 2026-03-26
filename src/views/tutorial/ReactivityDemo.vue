<template>
  <div class="page-container">
    <h2 class="page-title">响应式系统 <span class="knowledge-tag">知识点3</span></h2>

    <!-- ===================== 1. ref vs reactive ===================== -->
    <div class="demo-section">
      <h3>1. ref vs reactive 对比 <span class="knowledge-tag">响应式基础</span></h3>
      <!--
        【知识点】
        ref()     — 接受任意类型，返回 Ref 对象，通过 .value 访问
        reactive() — 只接受对象/数组，返回 Proxy，直接访问属性
        ref 在模板中自动解包，不需要 .value
      -->
      <el-row :gutter="20">
        <el-col :span="12">
          <el-card header="ref（推荐通用方案）">
            <p>refCount: {{ refCount }}</p>
            <p>refString: {{ refString }}</p>
            <el-button @click="refCount++">refCount++</el-button>
            <el-button @click="refString += '!'">追加感叹号</el-button>
            <el-alert
              title="ref 可以包裹任意类型（基本类型、对象、数组），在 script 中通过 .value 访问"
              type="info"
              :closable="false"
              style="margin-top: 12px"
            />
          </el-card>
        </el-col>
        <el-col :span="12">
          <el-card header="reactive（适合对象）">
            <p>姓名：{{ reactiveUser.name }}</p>
            <p>年龄：{{ reactiveUser.age }}</p>
            <el-button @click="reactiveUser.age++">年龄 +1</el-button>
            <el-button @click="reactiveUser.name += '~'">修改姓名</el-button>
            <el-alert
              title="reactive 只能用于对象/数组，不能用于基本类型。解构会丢失响应性！"
              type="warning"
              :closable="false"
              style="margin-top: 12px"
            />
          </el-card>
        </el-col>
      </el-row>
    </div>

    <!-- ===================== 2. toRef / toRefs ===================== -->
    <div class="demo-section">
      <h3>2. toRef / toRefs <span class="knowledge-tag">保持响应性解构</span></h3>
      <!--
        【知识点】
        toRef(reactiveObj, 'key')  — 将 reactive 对象的某个属性转为 ref，保持响应连接
        toRefs(reactiveObj)        — 将 reactive 对象的所有属性转为 ref，常用于解构
      -->
      <p>使用 toRefs 解构后：姓名 = {{ name }}，年龄 = {{ age }}</p>
      <p>使用 toRef 单独提取：singleName = {{ singleName }}</p>
      <el-button @click="name += '!'">通过解构后的 name 修改（会同步到 reactiveUser）</el-button>
      <p style="margin-top: 8px; color: #909399">
        reactiveUser.name 当前值：{{ reactiveUser.name }}（与上方同步）
      </p>
    </div>

    <!-- ===================== 3. computed ===================== -->
    <div class="demo-section">
      <h3>3. computed 计算属性 <span class="knowledge-tag">派生状态</span></h3>
      <!--
        【知识点】
        computed() 返回一个只读的 ref
        它会缓存结果，只有依赖变化时才重新计算
        也可以传入 get/set 创建可写计算属性
      -->
      <el-row :gutter="20">
        <el-col :span="12">
          <h4>只读 computed</h4>
          <p>价格：<el-input-number v-model="price" :min="0" :max="9999" size="small" /></p>
          <p>数量：<el-input-number v-model="quantity" :min="0" :max="100" size="small" /></p>
          <p>
            总价（computed 自动计算）：
            <el-tag type="success" size="large">{{ total }}</el-tag>
          </p>
        </el-col>
        <el-col :span="12">
          <h4>可写 computed（get + set）</h4>
          <p>firstName: <el-input v-model="firstName" size="small" style="width: 120px" /></p>
          <p>lastName: <el-input v-model="lastName" size="small" style="width: 120px" /></p>
          <p>
            fullName（可写 computed）：
            <el-input v-model="fullName" size="small" style="width: 200px" />
          </p>
          <el-alert
            title="修改 fullName 会通过 set 反向拆分赋值给 firstName 和 lastName"
            type="info"
            :closable="false"
            style="margin-top: 8px"
          />
        </el-col>
      </el-row>
    </div>

    <!-- ===================== 4. watch ===================== -->
    <div class="demo-section">
      <h3>4. watch 侦听器 <span class="knowledge-tag">immediate / deep / 多源</span></h3>
      <!--
        【知识点】
        watch(source, callback, options)
        - immediate: true  — 创建时立即执行一次
        - deep: true       — 深度监听对象内部变化
        - 支持同时监听多个源 watch([a, b], ([newA, newB]) => {})
      -->
      <el-row :gutter="20">
        <el-col :span="8">
          <h4>基础 watch</h4>
          <el-input v-model="watchedText" placeholder="输入文字，观察日志" size="small" />
        </el-col>
        <el-col :span="8">
          <h4>deep watch（深度监听对象）</h4>
          <el-input v-model="deepObj.nested.value" placeholder="修改嵌套值" size="small" />
        </el-col>
        <el-col :span="8">
          <h4>多源监听</h4>
          <el-input v-model="sourceA" placeholder="源 A" size="small" style="margin-bottom: 4px" />
          <el-input v-model="sourceB" placeholder="源 B" size="small" />
        </el-col>
      </el-row>
      <div style="margin-top: 12px">
        <h4>Watch 日志：</h4>
        <el-scrollbar max-height="160px">
          <p v-for="(log, i) in watchLogs" :key="i" style="font-size: 13px; color: #606266">
            {{ log }}
          </p>
        </el-scrollbar>
        <el-button size="small" @click="watchLogs = []" style="margin-top: 8px">清空日志</el-button>
      </div>
    </div>

    <!-- ===================== 5. watchEffect ===================== -->
    <div class="demo-section">
      <h3>5. watchEffect（自动依赖追踪） <span class="knowledge-tag">对比 watch</span></h3>
      <!--
        【知识点】
        watchEffect 会自动追踪回调中使用的响应式依赖
        无需指定 source，回调中用到什么就监听什么
        立即执行（相当于 watch 的 immediate: true）
        对比 watch：watch 需要显式指定源，可以获取 old/new 值
      -->
      <el-row :gutter="20">
        <el-col :span="12">
          <p>输入 X：<el-input v-model="effectX" size="small" style="width: 200px" /></p>
          <p>输入 Y：<el-input v-model="effectY" size="small" style="width: 200px" /></p>
        </el-col>
        <el-col :span="12">
          <h4>watchEffect 日志：</h4>
          <p v-for="(log, i) in effectLogs" :key="i" style="font-size: 13px; color: #606266">
            {{ log }}
          </p>
          <el-button size="small" @click="effectLogs = []">清空</el-button>
        </el-col>
      </el-row>
      <el-alert
        style="margin-top: 12px"
        :closable="false"
        type="info"
        title="watchEffect vs watch：watchEffect 自动追踪依赖、立即执行、无法获取旧值；watch 需显式指定源、可获取新旧值、默认不立即执行"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * ReactivityDemo.vue — 响应式系统 【知识点3】
 *
 * 覆盖知识点：
 * 1. ref vs reactive
 * 2. toRef / toRefs — 保持响应式解构
 * 3. computed — 只读 & 可写
 * 4. watch — immediate / deep / 多源监听
 * 5. watchEffect — 自动依赖追踪，与 watch 对比
 */
import { ref, reactive, toRef, toRefs, computed, watch, watchEffect } from 'vue'

// ==================== 1. ref vs reactive ====================
const refCount = ref(0)          // ref 包裹基本类型
const refString = ref('你好')    // ref 包裹字符串

const reactiveUser = reactive({  // reactive 包裹对象
  name: '小明',
  age: 20,
})

// ==================== 2. toRef / toRefs ====================
// toRefs：将 reactive 对象的每个属性都转为 ref，解构后仍保持响应性
const { name, age } = toRefs(reactiveUser)
// toRef：只提取单个属性为 ref
const singleName = toRef(reactiveUser, 'name')

// ==================== 3. computed ====================
const price = ref(99)
const quantity = ref(2)
// 只读 computed — 依赖 price 和 quantity，任一变化自动重新计算
const total = computed(() => price.value * quantity.value)

// 可写 computed — 同时定义 get 和 set
const firstName = ref('张')
const lastName = ref('三')
const fullName = computed({
  get: () => firstName.value + ' ' + lastName.value,
  set: (val: string) => {
    const parts = val.split(' ')
    firstName.value = parts[0] || ''
    lastName.value = parts[1] || ''
  },
})

// ==================== 4. watch ====================
const watchedText = ref('')
const watchLogs = ref<string[]>([])

// 基础 watch — 监听单个 ref
watch(watchedText, (newVal, oldVal) => {
  watchLogs.value.push(`[基础] "${oldVal}" -> "${newVal}"`)
})

// deep watch — 深度监听嵌套对象
const deepObj = reactive({
  nested: { value: '初始值' },
})
watch(
  () => deepObj,
  (newVal) => {
    watchLogs.value.push(`[deep] nested.value 变为 "${newVal.nested.value}"`)
  },
  { deep: true } // 深度监听，否则嵌套属性变化不会触发
)

// 多源监听 — 同时监听多个响应式数据
const sourceA = ref('')
const sourceB = ref('')
watch(
  [sourceA, sourceB], // 数组形式传入多个源
  ([newA, newB], [oldA, oldB]) => {
    watchLogs.value.push(`[多源] A: "${oldA}"->"${newA}", B: "${oldB}"->"${newB}"`)
  },
  { immediate: true } // 创建时立即执行一次
)

// ==================== 5. watchEffect ====================
const effectX = ref('hello')
const effectY = ref('world')
const effectLogs = ref<string[]>([])

// watchEffect 自动追踪回调中用到的所有响应式变量
watchEffect(() => {
  // 回调中读取了 effectX 和 effectY，所以它们都会被自动追踪
  effectLogs.value.push(`[watchEffect] X="${effectX.value}", Y="${effectY.value}"`)
})
</script>

<style scoped>
h4 {
  margin: 8px 0;
  font-size: 14px;
  color: #303133;
}
</style>
