<!--
  【知识点 12: 自定义指令演示】

  自定义指令是 Vue 提供的一种底层 DOM 操作机制
  当内置指令（v-if, v-show, v-model 等）无法满足需求时，可以自定义指令

  本页演示三个自定义指令：
  - v-permission: 权限控制，无权限时移除 DOM 元素
  - v-debounce: 防抖点击，避免频繁触发
  - v-copy: 一键复制文本到剪贴板

  指令的注册方式：
  - 全局注册：app.directive('name', directiveObject) → 使用 v-name
  - 局部注册：在 <script setup> 中定义 vName 变量（必须以 v 开头的驼峰命名）
-->
<template>
  <div class="page-container">
    <h2 class="page-title">自定义指令演示 <span class="knowledge-tag">知识点 12</span></h2>

    <!-- ==================== 1. v-permission 权限控制 ==================== -->
    <div class="demo-section">
      <h3>
        v-permission - 权限控制指令
        <span class="knowledge-tag">按权限显示/隐藏元素</span>
      </h3>

      <!--
        【用法说明】
        v-permission="'权限标识'"
        如果当前用户没有该权限，元素会从 DOM 中移除（不仅仅是隐藏）
        与 v-if 的区别：v-permission 是基于用户权限状态来判断，封装了权限检查逻辑
      -->
      <el-alert
        title="v-permission 指令会检查用户权限，无权限则移除 DOM 元素"
        type="info"
        :closable="false"
        style="margin-bottom: 16px"
      />

      <el-space wrap>
        <!-- 这些按钮会根据用户权限决定是否显示 -->
        <el-button v-permission="'user:create'" type="primary">
          新增用户 (需要 user:create)
        </el-button>
        <el-button v-permission="'user:edit'" type="warning">
          编辑用户 (需要 user:edit)
        </el-button>
        <el-button v-permission="'user:delete'" type="danger">
          删除用户 (需要 user:delete)
        </el-button>
        <el-button v-permission="'system:admin'" type="info">
          系统管理 (需要 system:admin)
        </el-button>
      </el-space>

      <el-divider />
      <el-text type="info">
        提示：如果某些按钮没有显示，说明当前用户没有对应的权限
      </el-text>
    </div>

    <!-- ==================== 2. v-debounce 防抖指令 ==================== -->
    <div class="demo-section">
      <h3>
        v-debounce - 防抖指令
        <span class="knowledge-tag">防止重复点击</span>
      </h3>

      <!--
        【用法说明】
        v-debounce="handlerFn"          → 默认 300ms 防抖
        v-debounce:1000="handlerFn"     → 自定义 1000ms 防抖

        binding.arg 获取冒号后的参数（如 1000）
        binding.value 获取绑定的函数
      -->
      <el-alert
        title="快速连续点击按钮，只有最后一次点击会在延迟后生效"
        type="info"
        :closable="false"
        style="margin-bottom: 16px"
      />

      <el-space wrap>
        <!-- 默认 300ms 防抖 -->
        <el-button v-debounce="handleClick" type="primary">
          防抖按钮 (300ms)
        </el-button>

        <!-- 自定义 1000ms 防抖，v-debounce:1000 中的 1000 就是 binding.arg -->
        <el-button v-debounce:1000="handleClickSlow" type="success">
          防抖按钮 (1000ms)
        </el-button>

        <!-- 普通按钮作为对比 -->
        <el-button type="warning" @click="handleNormalClick">
          普通按钮 (无防抖)
        </el-button>
      </el-space>

      <el-divider />
      <el-tag v-for="(log, index) in clickLogs" :key="index" style="margin: 4px" closable @close="clickLogs.splice(index, 1)">
        {{ log }}
      </el-tag>
      <el-button v-if="clickLogs.length" text type="danger" @click="clickLogs.length = 0">
        清空日志
      </el-button>
    </div>

    <!-- ==================== 3. v-copy 一键复制指令 ==================== -->
    <div class="demo-section">
      <h3>
        v-copy - 一键复制指令
        <span class="knowledge-tag">复制文本到剪贴板</span>
      </h3>

      <!--
        【用法说明】
        v-copy="stringValue"
        点击元素时，将 stringValue 复制到系统剪贴板

        指令内部使用 Clipboard API，并有降级方案（execCommand）
      -->
      <el-alert
        title="点击下方文本或按钮，即可将内容复制到剪贴板"
        type="info"
        :closable="false"
        style="margin-bottom: 16px"
      />

      <!-- 输入框：修改要复制的文本 -->
      <el-input
        v-model="textContent"
        placeholder="输入要复制的文本"
        style="margin-bottom: 16px; max-width: 400px"
      />

      <el-space wrap>
        <!-- v-copy 绑定响应式变量，点击即复制 -->
        <el-button v-copy="textContent" type="primary" :icon="DocumentCopy">
          复制文本
        </el-button>

        <!-- 也可以绑定固定字符串 -->
        <el-tag
          v-copy="'Hello Vue 3!'"
          size="large"
          style="cursor: pointer"
        >
          点我复制 "Hello Vue 3!"
        </el-tag>

        <el-tag
          v-copy="'npm install vue@latest'"
          size="large"
          type="success"
          style="cursor: pointer"
        >
          点我复制安装命令
        </el-tag>
      </el-space>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * 【知识点 12: 自定义指令】
 *
 * 自定义指令在这里无需手动导入，因为已在 main.ts 中通过
 * registerDirectives(app) 全局注册了 v-permission、v-debounce、v-copy
 *
 * 如果想在组件内局部注册指令，可以这样做：
 * const vFocus: Directive = {
 *   mounted(el) { el.focus() }
 * }
 * 然后在模板中使用 v-focus
 */
import { ref, reactive } from 'vue'
import { DocumentCopy } from '@element-plus/icons-vue'

// -------- v-copy 演示数据 --------
const textContent = ref('这是要复制的文本内容')

// -------- v-debounce 演示数据 --------
const clickLogs = reactive<string[]>([])

/** 防抖按钮点击处理（300ms） */
function handleClick() {
  const time = new Date().toLocaleTimeString()
  clickLogs.push(`[防抖300ms] ${time}`)
}

/** 防抖按钮点击处理（1000ms） */
function handleClickSlow() {
  const time = new Date().toLocaleTimeString()
  clickLogs.push(`[防抖1000ms] ${time}`)
}

/** 普通按钮点击处理（无防抖，每次点击都触发） */
function handleNormalClick() {
  const time = new Date().toLocaleTimeString()
  clickLogs.push(`[无防抖] ${time}`)
}
</script>

<style scoped lang="scss">
/* 页面级别的额外样式 */
</style>
