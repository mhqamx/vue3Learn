<!--
  【知识点 16: Teleport 传送门】

  <Teleport> 是 Vue 3 的内置组件，可以将组件的 DOM 结构
  "传送" 到指定的目标位置（如 body），而不改变组件的逻辑层级关系

  使用场景：
  1. 全屏弹窗/对话框 → 避免被父元素的 overflow: hidden 裁剪
  2. 固定定位元素 → 避免被父元素的 transform 影响定位
  3. 通知提示 → 确保 z-index 层级正确
  4. 工具提示/下拉菜单 → 防止被父容器遮挡

  核心原因：CSS 的 z-index 和 overflow 都受父元素的层叠上下文影响，
  将元素传送到 body 可以彻底摆脱这些限制
-->
<template>
  <div class="page-container">
    <h2 class="page-title">Teleport 传送门 <span class="knowledge-tag">知识点 16</span></h2>

    <!-- ==================== 1. 基本用法：传送弹窗到 body ==================== -->
    <div class="demo-section">
      <h3>
        基本用法 - 传送到 body
        <span class="knowledge-tag">Teleport to="body"</span>
      </h3>

      <!--
        【Teleport 基本用法】
        <Teleport to="body"> 将内部的 DOM 渲染到 <body> 下
        而不是当前组件的 DOM 树中

        to 属性接受 CSS 选择器字符串，如：
        - to="body"        → 传送到 body
        - to="#modal-root"  → 传送到 id="modal-root" 的元素
        - to=".container"   → 传送到 class="container" 的元素
      -->
      <el-alert
        title="弹窗内容虽然写在这个组件里，但实际 DOM 会渲染到 body 下，避免 z-index 和 overflow 问题"
        type="info"
        :closable="false"
        style="margin-bottom: 16px"
      />

      <el-button type="primary" @click="showModal = true">
        打开传送弹窗
      </el-button>

      <!--
        【关键点】
        尽管 Teleport 把 DOM 传送到了 body，但在 Vue 组件树中，
        这段模板仍然属于当前组件：
        - 可以访问当前组件的 data、props、emits
        - 事件冒泡按照 Vue 组件树而非 DOM 树
      -->
      <Teleport to="body">
        <div v-if="showModal" class="modal-overlay" @click.self="showModal = false">
          <div class="modal-content">
            <h3>这是传送到 body 的弹窗</h3>
            <p>打开浏览器开发者工具，查看 Elements 面板：</p>
            <p>这个弹窗的 DOM 在 <code>&lt;body&gt;</code> 下面，而不在组件的 DOM 树中</p>
            <p style="margin-top: 12px">
              <el-tag>当前组件的数据: {{ modalMessage }}</el-tag>
            </p>
            <el-button type="primary" style="margin-top: 16px" @click="showModal = false">
              关闭弹窗
            </el-button>
          </div>
        </div>
      </Teleport>
    </div>

    <!-- ==================== 2. 条件渲染的 Teleport ==================== -->
    <div class="demo-section">
      <h3>
        条件控制 Teleport
        <span class="knowledge-tag">:disabled 属性</span>
      </h3>

      <!--
        【disabled 属性】
        <Teleport :disabled="true"> → 禁用传送，内容渲染在原位
        <Teleport :disabled="false"> → 启用传送，内容渲染到 to 指定位置

        动态切换 disabled 可以在不同场景下选择是否传送
        例如：移动端可能不需要传送，桌面端需要传送
      -->
      <el-alert
        title="通过 :disabled 属性可以动态控制是否启用传送，切换后检查 DOM 位置的变化"
        type="info"
        :closable="false"
        style="margin-bottom: 16px"
      />

      <el-switch
        v-model="teleportEnabled"
        active-text="启用传送 (渲染到 body)"
        inactive-text="禁用传送 (渲染在原位)"
        style="margin-bottom: 16px"
      />

      <div class="overflow-container">
        <p style="margin-bottom: 8px; color: #909399">
          这是一个设置了 <code>overflow: hidden</code> 的容器
        </p>

        <!--
          当 teleportEnabled 为 true 时，内容传送到 body（不受 overflow 影响）
          当 teleportEnabled 为 false 时，内容在原位（会被 overflow 裁剪）
        -->
        <Teleport to="body" :disabled="!teleportEnabled">
          <div class="floating-box" :class="{ 'in-place': !teleportEnabled }">
            <el-tag :type="teleportEnabled ? 'success' : 'warning'" size="large">
              {{ teleportEnabled ? '已传送到 body（不受 overflow 影响）' : '在原位渲染（受 overflow 影响）' }}
            </el-tag>
          </div>
        </Teleport>
      </div>
    </div>

    <!-- ==================== 3. 使用场景说明 ==================== -->
    <div class="demo-section">
      <h3>
        Teleport 使用场景总结
        <span class="knowledge-tag">何时使用</span>
      </h3>

      <el-descriptions :column="1" border>
        <el-descriptions-item label="全屏弹窗/对话框">
          父组件可能有 overflow: hidden 或 z-index 限制，传送到 body 避免被裁剪或遮挡
        </el-descriptions-item>
        <el-descriptions-item label="固定定位元素">
          如果父元素有 transform/filter/perspective，会创建新的定位上下文，导致 position: fixed 失效
        </el-descriptions-item>
        <el-descriptions-item label="通知/消息提示">
          需要在页面最顶层显示，不受任何父容器的样式影响
        </el-descriptions-item>
        <el-descriptions-item label="下拉菜单/工具提示">
          弹出层可能被父元素的 overflow 裁剪，传送到 body 确保完整显示
        </el-descriptions-item>
      </el-descriptions>

      <el-alert
        title="注意：Element Plus 的 ElDialog、ElDrawer 等组件内部已使用了 Teleport，所以通常不需要手动包裹"
        type="warning"
        :closable="false"
        style="margin-top: 16px"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * 【知识点 16: Teleport】
 *
 * Teleport 是 Vue 3 内置组件，无需额外导入
 * 它解决了 CSS 层叠上下文导致的定位和层级问题
 */
import { ref } from 'vue'

// -------- 1. 基本弹窗 --------
const showModal = ref(false)
const modalMessage = ref('可以正常访问组件数据')

// -------- 2. 条件 Teleport --------
const teleportEnabled = ref(true)
</script>

<style scoped lang="scss">
/* 弹窗遮罩层 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}

/* 弹窗内容 */
.modal-content {
  background: #fff;
  padding: 30px;
  border-radius: 12px;
  max-width: 500px;
  width: 90%;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);

  h3 {
    margin-bottom: 16px;
    color: #303133;
  }

  p {
    margin-bottom: 8px;
    color: #606266;
    line-height: 1.6;
  }
}

/* 演示 overflow 问题的容器 */
.overflow-container {
  border: 2px dashed #dcdfe6;
  border-radius: 8px;
  padding: 16px;
  height: 120px;
  overflow: hidden;
  position: relative;
  background: #f5f7fa;
}

/* 浮动盒子 */
.floating-box {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 1000;
  padding: 12px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);

  &.in-place {
    position: absolute;
    bottom: -30px; /* 故意超出容器，演示被 overflow 裁剪 */
    right: 10px;
  }
}
</style>
