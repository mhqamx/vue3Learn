<template>
  <div class="page-container">
    <h2 class="page-title">模板语法大全 <span class="knowledge-tag">知识点2</span></h2>

    <!-- ===================== 1. 文本插值 ===================== -->
    <div class="demo-section">
      <h3>1. 文本插值 {{ }} <span class="knowledge-tag">Mustache 语法</span></h3>
      <!-- 【知识点】双大括号会将数据解释为纯文本，自动响应式更新 -->
      <p>消息：{{ message }}</p>
      <p>表达式运算：{{ 1 + 1 }}</p>
      <p>三元表达式：{{ isActive ? '激活' : '未激活' }}</p>
      <el-input v-model="message" placeholder="修改消息试试" style="width: 300px" />
    </div>

    <!-- ===================== 2. v-bind 属性绑定 ===================== -->
    <div class="demo-section">
      <h3>2. v-bind（缩写 :） <span class="knowledge-tag">属性绑定</span></h3>
      <!-- 【知识点】v-bind 将 JavaScript 表达式的值绑定到 HTML 属性上 -->
      <p>
        完整写法：<a v-bind:href="url" target="_blank">Vue 官网</a>
      </p>
      <p>
        缩写写法：<a :href="url" target="_blank">Vue 官网（缩写）</a>
      </p>
      <el-input v-model="url" placeholder="修改链接地址" style="width: 400px" />
    </div>

    <!-- ===================== 3. v-on 事件绑定 ===================== -->
    <div class="demo-section">
      <h3>3. v-on（缩写 @） <span class="knowledge-tag">事件绑定</span></h3>
      <!-- 【知识点】v-on 用于监听 DOM 事件，缩写为 @ -->
      <p>计数器：{{ count }}</p>
      <el-button v-on:click="count++">v-on:click 增加</el-button>
      <el-button @click="count++">@click 增加（缩写）</el-button>
      <el-button @click="handleReset">调用方法重置</el-button>
    </div>

    <!-- ===================== 4. 事件修饰符 ===================== -->
    <div class="demo-section">
      <h3>4. 事件修饰符 <span class="knowledge-tag">.stop / .prevent</span></h3>
      <!--
        【知识点】
        .stop   — 调用 event.stopPropagation()，阻止事件冒泡
        .prevent — 调用 event.preventDefault()，阻止默认行为
      -->
      <div @click="outerClick" style="padding: 20px; background: #f0f9eb; border-radius: 4px; cursor: pointer;">
        <p>外层 div（点击会触发 outerClick）</p>
        <el-button @click.stop="innerClick">.stop 阻止冒泡（不会触发外层）</el-button>
        <el-button @click="innerClick" style="margin-left: 10px">无修饰符（会冒泡到外层）</el-button>
      </div>
      <div style="margin-top: 12px">
        <a href="https://vuejs.org" @click.prevent="preventDemo">.prevent 阻止默认跳转</a>
      </div>
      <p style="margin-top: 8px; color: #909399">事件日志：{{ eventLog }}</p>
    </div>

    <!-- ===================== 5. v-if / v-else-if / v-else ===================== -->
    <div class="demo-section">
      <h3>5. 条件渲染 v-if / v-else-if / v-else <span class="knowledge-tag">条件渲染</span></h3>
      <!--
        【知识点】v-if 是"真正"的条件渲染，切换时会销毁/重建 DOM 元素
        适用于运行时条件很少改变的场景
      -->
      <el-radio-group v-model="score" style="margin-bottom: 12px">
        <el-radio :value="'A'">A（优秀）</el-radio>
        <el-radio :value="'B'">B（良好）</el-radio>
        <el-radio :value="'C'">C（及格）</el-radio>
        <el-radio :value="'D'">D（不及格）</el-radio>
      </el-radio-group>
      <el-alert v-if="score === 'A'" title="优秀！继续保持！" type="success" :closable="false" />
      <el-alert v-else-if="score === 'B'" title="良好，再接再厉！" type="info" :closable="false" />
      <el-alert v-else-if="score === 'C'" title="及格，仍需努力。" type="warning" :closable="false" />
      <el-alert v-else title="不及格，加油！" type="error" :closable="false" />
    </div>

    <!-- ===================== 6. v-show ===================== -->
    <div class="demo-section">
      <h3>6. v-show（与 v-if 对比） <span class="knowledge-tag">显示切换</span></h3>
      <!--
        【知识点】
        v-show 只是切换 CSS display 属性，元素始终在 DOM 中
        v-if 会真正创建/销毁元素
        频繁切换用 v-show 性能更好；条件很少变用 v-if
      -->
      <el-switch v-model="showBox" active-text="显示" inactive-text="隐藏" />
      <div style="margin-top: 12px; display: flex; gap: 20px;">
        <div v-show="showBox" style="padding: 20px; background: #ecf5ff; border-radius: 4px;">
          v-show 控制（DOM 始终存在，display 切换）
        </div>
        <div v-if="showBox" style="padding: 20px; background: #fdf6ec; border-radius: 4px;">
          v-if 控制（DOM 会被销毁/重建）
        </div>
      </div>
    </div>

    <!-- ===================== 7. v-for 列表渲染 ===================== -->
    <div class="demo-section">
      <h3>7. v-for 列表渲染 <span class="knowledge-tag">列表 + key</span></h3>
      <!--
        【知识点】
        v-for 用于基于数组/对象渲染列表
        必须绑定 :key 以帮助 Vue 高效进行 diff 更新
        key 应该是唯一且稳定的标识符（避免使用 index）
      -->
      <el-tag
        v-for="fruit in fruits"
        :key="fruit.id"
        style="margin: 0 8px 8px 0"
        :type="fruit.type"
      >
        {{ fruit.name }}（ID: {{ fruit.id }}）
      </el-tag>
      <div style="margin-top: 12px">
        <el-button size="small" @click="addFruit">添加水果</el-button>
      </div>
      <!-- 遍历对象 -->
      <p style="margin-top: 12px; font-weight: bold;">遍历对象：</p>
      <p v-for="(value, key, index) in userInfo" :key="key">
        {{ index }}. {{ key }}: {{ value }}
      </p>
    </div>

    <!-- ===================== 8. v-html ===================== -->
    <div class="demo-section">
      <h3>8. v-html 原始 HTML <span class="knowledge-tag">慎用</span></h3>
      <!--
        【知识点】
        v-html 会将字符串作为 HTML 插入，注意 XSS 风险
        只对可信内容使用，永远不要对用户输入使用 v-html
      -->
      <p>使用文本插值：{{ rawHtml }}</p>
      <p>使用 v-html：<span v-html="rawHtml"></span></p>
      <el-alert
        title="安全警告：v-html 可能导致 XSS 攻击，仅在可信内容上使用"
        type="warning"
        :closable="false"
        style="margin-top: 8px"
      />
    </div>

    <!-- ===================== 9. v-model 及修饰符 ===================== -->
    <div class="demo-section">
      <h3>9. v-model 双向绑定及修饰符 <span class="knowledge-tag">表单绑定</span></h3>
      <!--
        【知识点】
        v-model 是 :value + @input 的语法糖
        .trim   — 自动去除首尾空格
        .number — 自动转为数字类型
        .lazy   — 在 change 事件而非 input 事件后同步
      -->
      <el-row :gutter="20">
        <el-col :span="8">
          <h4>普通 v-model</h4>
          <input v-model="normalInput" placeholder="普通输入" class="native-input" />
          <p>值：「{{ normalInput }}」(类型: {{ typeof normalInput }})</p>
        </el-col>
        <el-col :span="8">
          <h4>.trim 修饰符</h4>
          <input v-model.trim="trimInput" placeholder="自动去除首尾空格" class="native-input" />
          <p>值：「{{ trimInput }}」(长度: {{ trimInput.length }})</p>
        </el-col>
        <el-col :span="8">
          <h4>.number 修饰符</h4>
          <input v-model.number="numberInput" placeholder="自动转为数字" class="native-input" />
          <p>值：{{ numberInput }} (类型: {{ typeof numberInput }})</p>
        </el-col>
      </el-row>
      <div style="margin-top: 16px">
        <h4>.lazy 修饰符（失去焦点后才同步）</h4>
        <input v-model.lazy="lazyInput" placeholder="失去焦点后才更新" class="native-input" />
        <p>值：「{{ lazyInput }}」</p>
      </div>
    </div>

    <!-- ===================== 10. class 和 style 绑定 ===================== -->
    <div class="demo-section">
      <h3>10. Class 与 Style 绑定 <span class="knowledge-tag">动态样式</span></h3>
      <!--
        【知识点】
        :class 支持对象语法、数组语法
        :style 支持对象语法，会自动添加浏览器前缀
      -->
      <div style="margin-bottom: 12px">
        <el-switch v-model="isActive" active-text="active" />
        <el-switch v-model="hasError" active-text="error" style="margin-left: 16px" />
      </div>
      <!-- 对象语法 -->
      <div
        :class="{ 'box-active': isActive, 'box-error': hasError }"
        class="style-box"
      >
        对象语法 :class="{ 'box-active': isActive, 'box-error': hasError }"
      </div>
      <!-- 数组语法 -->
      <div
        :class="[isActive ? 'box-active' : '', hasError ? 'box-error' : '']"
        class="style-box"
        style="margin-top: 8px"
      >
        数组语法 :class="[condition ? 'classA' : '']"
      </div>
      <!-- :style 绑定 -->
      <div
        :style="{ fontSize: fontSize + 'px', color: fontColor }"
        style="margin-top: 12px"
      >
        :style 绑定 — 字号和颜色可调
      </div>
      <el-slider v-model="fontSize" :min="12" :max="36" style="width: 200px; margin-top: 8px" />
      <el-color-picker v-model="fontColor" style="margin-left: 12px" />
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * TemplateSyntax.vue — 模板语法大全 【知识点2】
 *
 * 本页面覆盖 Vue 3 模板语法的核心知识：
 * 1. 文本插值 {{ }}
 * 2. v-bind（属性绑定）
 * 3. v-on（事件绑定）
 * 4. 事件修饰符 .stop / .prevent
 * 5. v-if / v-else-if / v-else（条件渲染）
 * 6. v-show（与 v-if 对比）
 * 7. v-for（列表渲染 + key）
 * 8. v-html（原始 HTML）
 * 9. v-model 及修饰符 .trim / .number / .lazy
 * 10. class 与 style 动态绑定
 */
import { ref, reactive } from 'vue'

// ---------- 1. 文本插值 ----------
const message = ref('Hello Vue 3!')
const isActive = ref(true)

// ---------- 2. v-bind ----------
const url = ref('https://vuejs.org')

// ---------- 3. v-on ----------
const count = ref(0)
const handleReset = () => {
  count.value = 0
}

// ---------- 4. 事件修饰符 ----------
const eventLog = ref('')
const outerClick = () => {
  eventLog.value = '触发了外层 outerClick'
}
const innerClick = () => {
  eventLog.value = '触发了内层 innerClick'
}
const preventDemo = () => {
  eventLog.value = '链接点击被 .prevent 阻止，未发生跳转'
}

// ---------- 5. v-if ----------
const score = ref<string>('A')

// ---------- 6. v-show ----------
const showBox = ref(true)

// ---------- 7. v-for ----------
let nextId = 4
const fruits = ref([
  { id: 1, name: '苹果', type: 'success' as const },
  { id: 2, name: '香蕉', type: 'warning' as const },
  { id: 3, name: '蓝莓', type: '' as const },
])
const addFruit = () => {
  fruits.value.push({ id: nextId++, name: `水果${nextId}`, type: 'info' as const })
}
const userInfo = reactive({
  姓名: '张三',
  年龄: 25,
  城市: '北京',
})

// ---------- 8. v-html ----------
const rawHtml = ref('<span style="color: red; font-weight: bold;">红色加粗文本</span>')

// ---------- 9. v-model 修饰符 ----------
const normalInput = ref('')
const trimInput = ref('')
const numberInput = ref<number | string>('')
const lazyInput = ref('')

// ---------- 10. class / style ----------
const hasError = ref(false)
const fontSize = ref(16)
const fontColor = ref('#409eff')
</script>

<style scoped>
/* 原生 input 统一样式 */
.native-input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  outline: none;
  margin-bottom: 8px;
  font-size: 14px;
}
.native-input:focus {
  border-color: #409eff;
}

/* class 绑定示例样式 */
.style-box {
  padding: 12px 16px;
  border: 2px solid #dcdfe6;
  border-radius: 4px;
  transition: all 0.3s;
}
.box-active {
  border-color: #409eff;
  background-color: #ecf5ff;
  color: #409eff;
}
.box-error {
  border-color: #f56c6c;
  background-color: #fef0f0;
  color: #f56c6c;
}
</style>
