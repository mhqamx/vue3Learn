<template>
  <div class="page-container">
    <h2 class="page-title">Slot 插槽完全指南 <span class="knowledge-tag">初级→高级</span></h2>

    <!-- ==================== 初级篇 ==================== -->
    <el-divider content-position="left">
      <el-text type="primary" size="large" tag="b">🌱 初级篇</el-text>
    </el-divider>

    <!-- 1. 默认插槽 -->
    <div class="demo-section">
      <h3>1. 默认插槽 <span class="knowledge-tag">Default Slot</span></h3>
      <p class="demo-desc">
        子组件用 <code>&lt;slot /&gt;</code> 定义"占位区域"，父组件在标签内部写的内容会填入该区域。
        如果父组件不传内容，则显示后备内容 (fallback)。
      </p>

      <el-row :gutter="20">
        <el-col :span="12">
          <h4>✅ 传入内容</h4>
          <MyCard>
            <p>这段文字由<strong>父组件</strong>传入，渲染在 MyCard 的默认插槽位置</p>
            <el-tag type="success">任意模板内容都可以</el-tag>
          </MyCard>
        </el-col>
        <el-col :span="12">
          <h4>❌ 不传内容 → 显示后备</h4>
          <MyCard />
        </el-col>
      </el-row>

      <CodeBlock :code="codeDefault" />
    </div>

    <!-- 2. 具名插槽 -->
    <div class="demo-section">
      <h3>2. 具名插槽 <span class="knowledge-tag">Named Slots</span></h3>
      <p class="demo-desc">
        一个组件可以有多个插槽出口，用 <code>name</code> 区分。
        父组件使用 <code>#slotName</code>（即 <code>v-slot:slotName</code>）指定内容放到哪个插槽。
      </p>

      <MyCard>
        <template #header>📋 这是 #header 具名插槽</template>
        <p>这里是默认插槽的内容，和具名插槽共存</p>
        <template #footer>
          <el-button size="small" type="primary">确认</el-button>
          <el-button size="small">取消</el-button>
        </template>
      </MyCard>

      <CodeBlock :code="codeNamed" />
    </div>

    <!-- ==================== 中级篇 ==================== -->
    <el-divider content-position="left">
      <el-text type="warning" size="large" tag="b">🌿 中级篇</el-text>
    </el-divider>

    <!-- 3. 作用域插槽 -->
    <div class="demo-section">
      <h3>3. 作用域插槽 <span class="knowledge-tag">Scoped Slots</span></h3>
      <p class="demo-desc">
        子组件通过 <code>&lt;slot :item="item" /&gt;</code> 把数据"回传"给父组件。
        父组件用 <code>#item="{ item, index }"</code> 接收并自定义渲染。<br/>
        <strong>核心思想：子组件管数据，父组件管 UI。</strong>
      </p>

      <DataList :items="languages">
        <template #header="{ total }">
          编程语言列表（共 {{ total }} 项）
        </template>
        <template #item="{ item, index }">
          <div style="display: flex; align-items: center; gap: 10px">
            <el-tag size="small" round>{{ index + 1 }}</el-tag>
            <strong>{{ item.name }}</strong>
            <span style="color: #909399">— {{ item.desc }}</span>
            <el-tag
              :type="item.difficulty === '简单' ? 'success' : item.difficulty === '中等' ? 'warning' : 'danger'"
              size="small"
              style="margin-left: auto"
            >
              {{ item.difficulty }}
            </el-tag>
          </div>
        </template>
      </DataList>

      <CodeBlock :code="codeScoped" />
    </div>

    <!-- 4. 动态插槽名 -->
    <div class="demo-section">
      <h3>4. 动态插槽名 <span class="knowledge-tag">Dynamic Slot Names</span></h3>
      <p class="demo-desc">
        插槽名可以是动态的：<code>#[dynamicName]</code>。
        下面的 MyTabs 组件根据当前选中的 tab key 渲染对应的 <code>#tab-xxx</code> 插槽。
      </p>

      <MyTabs :tabs="tabList">
        <template #tab-overview>
          <el-alert title="概览" type="info" :closable="false" show-icon>
            这是概览面板，通过 #tab-overview 插槽提供内容
          </el-alert>
        </template>
        <template #tab-detail>
          <p>📊 这是详情面板，展示更丰富的信息</p>
          <el-progress :percentage="70" :stroke-width="18" striped striped-flow />
        </template>
        <template #tab-settings>
          <el-form label-width="80px">
            <el-form-item label="名称">
              <el-input placeholder="请输入" />
            </el-form-item>
            <el-form-item label="开关">
              <el-switch />
            </el-form-item>
          </el-form>
        </template>
      </MyTabs>

      <CodeBlock :code="codeDynamic" />
    </div>

    <!-- ==================== 高级篇 ==================== -->
    <el-divider content-position="left">
      <el-text type="danger" size="large" tag="b">🌳 高级篇</el-text>
    </el-divider>

    <!-- 5. 无渲染组件 -->
    <div class="demo-section">
      <h3>5. 无渲染组件 <span class="knowledge-tag">Renderless Component</span></h3>
      <p class="demo-desc">
        组件只封装<strong>逻辑</strong>（鼠标追踪、数据获取等），不渲染任何 UI。
        所有 UI 完全由父组件通过作用域插槽决定。这是"逻辑与视图分离"的终极形态。
      </p>

      <MouseTracker v-slot="{ x, y }">
        <div style="padding: 30px; text-align: center; user-select: none;">
          <p style="font-size: 16px">在虚线框内移动鼠标 👇</p>
          <p style="font-size: 28px; font-weight: bold; color: #409eff">
            🎯 x: {{ x }}, y: {{ y }}
          </p>
          <div
            class="tracker-dot"
            :style="{ left: x + 'px', top: y + 'px' }"
          />
        </div>
      </MouseTracker>

      <CodeBlock :code="codeRenderless" />
    </div>

    <!-- 6. 插槽转发 -->
    <div class="demo-section">
      <h3>6. 插槽转发 <span class="knowledge-tag">Slot Forwarding</span></h3>
      <p class="demo-desc">
        二次封装组件时，需要把父组件的插槽<strong>透传</strong>给内部子组件。
        通过 <code>v-for="(_, name) in $slots"</code> 遍历所有插槽并逐个转发。
      </p>

      <WrapperCard>
        <template #header>🎁 我是透传到 MyCard 的 header</template>
        <p>WrapperCard 添加了时间戳功能，同时把所有插槽转发给内部的 MyCard</p>
        <template #footer>
          <el-tag type="info">这个 footer 也被透传了</el-tag>
        </template>
      </WrapperCard>

      <CodeBlock :code="codeForwarding" />
    </div>

    <!-- 7. 实战对比总结 -->
    <div class="demo-section">
      <h3>📝 插槽模式总结</h3>
      <el-table :data="slotSummary" border stripe>
        <el-table-column prop="pattern" label="模式" width="140" />
        <el-table-column prop="syntax" label="关键语法" width="300" />
        <el-table-column prop="scenario" label="典型场景" />
      </el-table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import MyCard from './slots/MyCard.vue'
import DataList from './slots/DataList.vue'
import MyTabs from './slots/MyTabs.vue'
import MouseTracker from './slots/MouseTracker.vue'
import WrapperCard from './slots/WrapperCard.vue'
import CodeBlock from './slots/CodeBlock.vue'

// 作用域插槽示例数据
const languages = reactive([
  { name: 'HTML/CSS', desc: '网页结构与样式', difficulty: '简单' },
  { name: 'JavaScript', desc: '动态交互与逻辑', difficulty: '中等' },
  { name: 'TypeScript', desc: '类型安全的 JS 超集', difficulty: '中等' },
  { name: 'Vue 3', desc: '渐进式前端框架', difficulty: '中等' },
  { name: 'Rust', desc: '系统级编程语言', difficulty: '困难' },
])

// 动态插槽名示例数据
const tabList = reactive([
  { key: 'overview', label: '概览' },
  { key: 'detail', label: '详情' },
  { key: 'settings', label: '设置' },
])

// 总结表格
const slotSummary = reactive([
  {
    pattern: '默认插槽',
    syntax: '<slot /> + <Child>内容</Child>',
    scenario: '简单内容分发，如卡片 body',
  },
  {
    pattern: '具名插槽',
    syntax: '<slot name="x" /> + <template #x>',
    scenario: '多区域布局（header / body / footer）',
  },
  {
    pattern: '作用域插槽',
    syntax: '<slot :data="val" /> + #default="{ data }"',
    scenario: '子组件提供数据，父组件自定义渲染（列表、表格）',
  },
  {
    pattern: '动态插槽名',
    syntax: '<slot :name="`tab-${key}`" /> + #[name]',
    scenario: 'Tab / 步骤条等动态内容区域',
  },
  {
    pattern: '无渲染组件',
    syntax: '组件只有逻辑 + <slot :x="x" />',
    scenario: '鼠标追踪、倒计时、数据请求等纯逻辑复用',
  },
  {
    pattern: '插槽转发',
    syntax: 'v-for="(_, name) in $slots" #[name]="sp"',
    scenario: '二次封装 / HOC / 包装组件',
  },
])

// ========== 代码片段 ==========
const codeDefault = `<!-- 子组件 MyCard.vue -->
<div class="my-card__body">
  <slot>
    <p>暂无内容（后备内容 fallback）</p>
  </slot>
</div>

<!-- 父组件使用 -->
<MyCard>
  <p>这段文字填入默认插槽</p>
</MyCard>
<MyCard />  <!-- 不传内容 → 显示后备 -->`

const codeNamed = `<!-- 子组件定义多个具名插槽 -->
<div class="my-card__header" v-if="$slots.header">
  <slot name="header" />
</div>
<div class="my-card__body">
  <slot />  <!-- 默认插槽 -->
</div>
<div class="my-card__footer" v-if="$slots.footer">
  <slot name="footer" />
</div>

<!-- 父组件使用 #slotName 语法 -->
<MyCard>
  <template #header>标题</template>
  <p>正文内容</p>
  <template #footer>
    <button>确认</button>
  </template>
</MyCard>`

const codeScoped = `<!-- 子组件 DataList.vue：把数据传给父组件 -->
<div v-for="(item, index) in items" :key="index">
  <slot name="item" :item="item" :index="index">
    {{ JSON.stringify(item) }}  <!-- 后备渲染 -->
  </slot>
</div>

<!-- 父组件：接收数据，自定义渲染 -->
<DataList :items="languages">
  <template #item="{ item, index }">
    <span>{{ index + 1 }}. {{ item.name }}</span>
  </template>
</DataList>`

const codeDynamic = `<!-- 子组件 MyTabs.vue：动态插槽名 -->
<slot :name="\`tab-\${activeKey}\`" :active-key="activeKey">
  <p>未提供 #tab-{{ activeKey }} 插槽内容</p>
</slot>

<!-- 父组件：每个 tab 一个具名插槽 -->
<MyTabs :tabs="tabList">
  <template #tab-overview>概览内容</template>
  <template #tab-detail>详情内容</template>
  <template #tab-settings>设置表单</template>
</MyTabs>`

const codeRenderless = `<!-- MouseTracker.vue：只有逻辑，没有 UI -->
<template>
  <div @mousemove="handleMouseMove">
    <slot :x="x" :y="y" />  <!-- 把数据交给父组件渲染 -->
  </div>
</template>

<!-- 父组件：完全控制 UI -->
<MouseTracker v-slot="{ x, y }">
  <p>🎯 x: {{ x }}, y: {{ y }}</p>
</MouseTracker>`

const codeForwarding = `<!-- WrapperCard.vue：遍历 $slots 转发给子组件 -->
<MyCard v-bind="$attrs">
  <template v-for="(_, name) in $slots" :key="name" #[name]="slotProps">
    <slot :name="name" v-bind="slotProps || {}" />
  </template>
</MyCard>

<!-- 父组件：像直接用 MyCard 一样使用 -->
<WrapperCard>
  <template #header>透传的标题</template>
  <p>透传的内容</p>
</WrapperCard>`
</script>

<style scoped lang="scss">
h4 {
  margin: 8px 0 12px;
  color: #303133;
}

.demo-desc {
  color: #606266;
  line-height: 1.8;
  margin-bottom: 16px;

  code {
    background: #f5f7fa;
    padding: 2px 6px;
    border-radius: 3px;
    color: #c7254e;
    font-size: 13px;
  }
}

.tracker-dot {
  position: absolute;
  width: 12px;
  height: 12px;
  background: #409eff;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
  transition: left 0.05s, top 0.05s;
  box-shadow: 0 0 8px rgba(64, 158, 255, 0.5);
}
</style>
