<template>
  <div class="page-container">
    <h2 class="page-title">组件通信 <span class="knowledge-tag">知识点5, 6</span></h2>

    <!-- ===================== 1. Props：父 -> 子 ===================== -->
    <div class="demo-section">
      <h3>1. Props 父向子传递数据 <span class="knowledge-tag">defineProps</span></h3>
      <!--
        【知识点】
        Props 是父组件向子组件传递数据的方式
        使用 defineProps<T>() 声明接收的 props
        Props 是单向数据流：父 -> 子，子组件不应直接修改 props
      -->
      <el-form :inline="true">
        <el-form-item label="传给子组件的标题：">
          <el-input v-model="parentTitle" style="width: 200px" />
        </el-form-item>
        <el-form-item label="传给子组件的计数：">
          <el-input-number v-model="parentCount" :min="0" />
        </el-form-item>
        <el-form-item label="传给子组件的列表：">
          <el-tag v-for="item in parentList" :key="item" style="margin-right: 4px">{{ item }}</el-tag>
        </el-form-item>
      </el-form>

      <div style="margin-top: 16px; padding: 16px; border: 2px dashed #409eff; border-radius: 8px;">
        <p style="color: #909399; margin-bottom: 8px;">-- 子组件区域 --</p>
        <ChildComponent
          :title="parentTitle"
          :count="parentCount"
          :list="parentList"
          @update-count="handleChildUpdateCount"
          @send-message="handleChildMessage"
          custom-attr="这是透传属性"
          data-info="透传的 data-info"
        />
      </div>
    </div>

    <!-- ===================== 2. Emits：子 -> 父 ===================== -->
    <div class="demo-section">
      <h3>2. Emits 子向父发送事件 <span class="knowledge-tag">defineEmits</span></h3>
      <!--
        【知识点】
        子组件使用 defineEmits 声明可发出的事件
        通过 emit('eventName', payload) 触发
        父组件通过 @eventName="handler" 监听
      -->
      <el-alert
        v-if="childMessage"
        :title="'收到子组件消息：' + childMessage"
        type="success"
        :closable="true"
        @close="childMessage = ''"
        style="margin-bottom: 12px"
      />
      <p>父组件中的 parentCount 值：<el-tag>{{ parentCount }}</el-tag></p>
      <p style="color: #909399; font-size: 13px">
        子组件通过 emit('update-count') 请求父组件修改 parentCount，
        通过 emit('send-message', msg) 向父组件发送消息
      </p>
    </div>

    <!-- ===================== 3. $attrs 透传 ===================== -->
    <div class="demo-section">
      <h3>3. $attrs 透传属性 <span class="knowledge-tag">Fallthrough Attributes</span></h3>
      <!--
        【知识点】
        没有在子组件 props 中声明的属性会自动"透传"到子组件的根元素
        子组件可以通过 useAttrs() 或 $attrs 访问这些透传属性
        设置 inheritAttrs: false 可禁止自动透传
      -->
      <p>
        父组件传递了 <code>custom-attr</code> 和 <code>data-info</code> 属性，
        这些未被子组件 props 声明的属性会出现在 $attrs 中。
      </p>
      <p>查看子组件中打印的 $attrs 内容。</p>
    </div>

    <!-- ===================== 4. EventBus 兄弟通信 ===================== -->
    <div class="demo-section">
      <h3>4. EventBus 兄弟组件通信 <span class="knowledge-tag">useEventBus</span></h3>
      <!--
        【知识点】
        Vue 3 移除了 $on/$emit 全局事件总线
        可使用 mitt 库封装 useEventBus composable 实现跨组件通信
        适用于非父子关系（兄弟组件）的通信场景
      -->
      <el-row :gutter="20">
        <el-col :span="12">
          <el-card header="兄弟 A（发送方）">
            <el-input v-model="busMessage" placeholder="输入消息" style="margin-bottom: 8px" />
            <el-button type="primary" @click="sendBusMessage">
              通过 EventBus 发送消息
            </el-button>
          </el-card>
        </el-col>
        <el-col :span="12">
          <el-card header="兄弟 B（接收方）">
            <p v-if="receivedBusMessage">
              收到消息：<el-tag type="success">{{ receivedBusMessage }}</el-tag>
            </p>
            <el-empty v-else description="等待兄弟 A 发送消息..." :image-size="60" />
          </el-card>
        </el-col>
      </el-row>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * ComponentComm.vue — 组件通信 【知识点5, 6】
 *
 * 演示四种组件通信方式：
 * 1. Props（父 -> 子）
 * 2. Emits（子 -> 父）
 * 3. $attrs 透传
 * 4. EventBus 兄弟通信（useEventBus）
 */
import { ref } from 'vue'
import ChildComponent from './ChildComponent.vue'
import { useEventBus } from '@/composables/useEventBus'

// ==================== 1. Props 数据 ====================
const parentTitle = ref('来自父组件的标题')
const parentCount = ref(10)
const parentList = ref(['Vue', 'React', 'Angular'])

// ==================== 2. Emits 处理 ====================
const childMessage = ref('')

// 处理子组件发出的 update-count 事件
const handleChildUpdateCount = (newCount: number) => {
  parentCount.value = newCount
}

// 处理子组件发出的 send-message 事件
const handleChildMessage = (msg: string) => {
  childMessage.value = msg
}

// ==================== 4. EventBus 兄弟通信 ====================
const { emit: busEmit, on: busOn } = useEventBus()
const busMessage = ref('')
const receivedBusMessage = ref('')

// 兄弟 B 监听事件
busOn('message', (msg: string) => {
  receivedBusMessage.value = msg
})

// 兄弟 A 发送事件
const sendBusMessage = () => {
  busEmit('message', busMessage.value)
}
</script>

<style scoped>
code {
  padding: 2px 6px;
  background: #f5f7fa;
  border-radius: 3px;
  font-size: 13px;
  color: #e6a23c;
}
</style>
