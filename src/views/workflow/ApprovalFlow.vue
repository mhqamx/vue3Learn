<template>
  <div class="bank-flow-page">
    <!-- ===== 顶部申请信息栏 ===== -->
    <div class="page-header">
      <div class="page-title">
        <el-icon style="color:#409eff;font-size:20px"><OfficeBuilding /></el-icon>
        <span>银行拨款审批流程</span>
      </div>
      <el-descriptions :column="4" border size="small" class="app-desc">
        <el-descriptions-item label="申请编号">BK-2026-04100023</el-descriptions-item>
        <el-descriptions-item label="申请人">张国强（工程建设部）</el-descriptions-item>
        <el-descriptions-item label="拨款金额">
          <b style="color:#f56c6c;font-size:15px">¥ 3,500,000.00</b>
        </el-descriptions-item>
        <el-descriptions-item label="当前状态">
          <el-tag :type="(statusTag.type as any)" effect="dark" size="small">{{ statusTag.label }}</el-tag>
        </el-descriptions-item>
      </el-descriptions>
    </div>

    <!-- ===== 主内容区 ===== -->
    <div class="main-layout">
      <!-- 流程图画布 -->
      <div class="canvas-section">
        <!-- 图例 -->
        <div class="legend-bar">
          <span class="lg-item">
            <span class="lg-dot" style="background:#409eff"></span>审批中
          </span>
          <span class="lg-item">
            <span class="lg-dot" style="background:#67c23a"></span>已通过
          </span>
          <span class="lg-item">
            <span class="lg-dot" style="background:#f56c6c"></span>已拒绝
          </span>
          <span class="lg-item">
            <span class="lg-dot" style="background:#dcdfe6"></span>待处理
          </span>
          <span class="lg-sep">|</span>
          <span class="lg-line approved">─── 通过路径</span>
          <span class="lg-line rejected">─── 拒绝路径</span>
          <span class="lg-line pending">╌╌╌ 待处理</span>
        </div>

        <!-- jsPlumb 画布 -->
        <div ref="canvasRef" class="flow-canvas">
          <div
            v-for="node in nodes"
            :key="node.id"
            :id="node.id"
            class="fnode"
            :class="[`ftype-${node.type}`, `fstatus-${node.status}`]"
            :style="{ left: node.x + 'px', top: node.y + 'px' }"
          >
            <!-- 顶部彩色状态条 -->
            <div class="status-stripe" :class="`stripe-${node.status}`"></div>

            <el-icon class="fnode-icon"><component :is="node.icon" /></el-icon>
            <div class="fnode-label">{{ node.label }}</div>
            <div class="fnode-approver" v-if="node.approver">{{ node.approver }}</div>
            <div class="fnode-time" v-if="node.completedAt">✓ {{ node.completedAt }}</div>

            <!-- 当前节点脉冲动画 -->
            <div v-if="node.status === 'active'" class="ripple-ring"></div>
          </div>
        </div>
      </div>

      <!-- ===== 右侧操作面板 ===== -->
      <div class="side-panel">
        <!-- 当前待审批操作区 -->
        <el-card v-if="activeNode && !flowEnded" shadow="never" class="action-card">
          <template #header>
            <span class="card-title">
              <el-icon><Timer /></el-icon> 待审批节点
            </span>
          </template>

          <div class="approver-row">
            <el-avatar :size="44" style="background:#409eff;font-size:18px;flex-shrink:0">
              {{ (activeNode.approver ?? '?')[0] }}
            </el-avatar>
            <div>
              <div class="ap-name">{{ activeNode.approver }}</div>
              <div class="ap-role">{{ activeNode.role }}</div>
            </div>
          </div>

          <el-alert
            :title="`正在处理：${activeNode.label}`"
            type="info"
            show-icon
            :closable="false"
            style="margin:10px 0 8px"
          />

          <el-input v-model="comment" type="textarea" :rows="3" placeholder="审批意见（可选）" />

          <div class="op-btns">
            <el-button type="success" size="large" @click="doApprove" style="flex:1">
              <el-icon><Check /></el-icon>&ensp;审批通过
            </el-button>
            <el-button type="danger" size="large" @click="doReject" style="flex:1">
              <el-icon><Close /></el-icon>&ensp;审批拒绝
            </el-button>
          </div>
        </el-card>

        <!-- 流程终态结果 -->
        <el-card v-if="flowEnded" shadow="never" class="result-card">
          <el-result
            :icon="flowPassed ? 'success' : 'error'"
            :title="flowPassed ? '审批全部通过' : '审批被拒绝'"
            :sub-title="flowPassed
              ? '拨款申请已通过所有审批环节，资金将在 1-3 个工作日内拨付到账'
              : '审批流程已终止，请联系相关审批人了解原因后重新提交申请'"
          >
            <template #extra>
              <el-button type="primary" @click="resetFlow">重新发起申请</el-button>
            </template>
          </el-result>
        </el-card>

        <!-- 审批历史记录 -->
        <el-card shadow="never" class="history-card">
          <template #header>
            <span class="card-title"><el-icon><List /></el-icon> 审批记录</span>
          </template>

          <el-timeline style="margin-left:-8px">
            <el-timeline-item
              v-for="r in history"
              :key="r.id"
              :timestamp="r.time"
              :type="(r.passed ? 'success' : 'danger') as any"
              placement="top"
            >
              <div class="hr-row">
                <span class="hr-node">{{ r.nodeName }}</span>
                <el-tag :type="r.passed ? 'success' : 'danger'" size="small" effect="light">
                  {{ r.passed ? '✓ 通过' : '✗ 拒绝' }}
                </el-tag>
              </div>
              <div class="hr-meta">{{ r.approver }} · {{ r.role }}</div>
              <div class="hr-comment" v-if="r.comment">「{{ r.comment }}」</div>
            </el-timeline-item>
          </el-timeline>

          <el-empty v-if="!history.length" description="暂无审批记录" :image-size="52" />
        </el-card>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { newInstance } from '@jsplumb/browser-ui'
import type { BrowserJsPlumbInstance } from '@jsplumb/browser-ui'
import { ElMessage } from 'element-plus'
import {
  OfficeBuilding, UserFilled, User, Stamp,
  Warning, Money, CircleCheck, CircleClose,
  Check, Close, Timer, List,
} from '@element-plus/icons-vue'

// ─── 类型定义 ──────────────────────────────────────────
interface FlowNode {
  id: string
  type: 'start' | 'approval' | 'end' | 'rejected'
  label: string
  icon: object
  x: number
  y: number
  status: 'pending' | 'active' | 'approved' | 'rejected'
  approver?: string
  role?: string
  completedAt?: string
}

interface HistoryRecord {
  id: number
  nodeName: string
  approver: string
  role: string
  passed: boolean
  comment: string
  time: string
}

// ─── 流程节点定义 ──────────────────────────────────────
//   主流程节点横向排列（y=150），审批拒绝节点在下方（y=330）
//   节点宽度 118px，间距约 67px
const nodes = ref<FlowNode[]>([
  {
    id: 'n_start', type: 'start', label: '发起申请',
    icon: UserFilled, x: 20, y: 150,
    status: 'approved', approver: '张国强', role: '工程建设部', completedAt: '09:15',
  },
  {
    id: 'n_client', type: 'approval', label: '客户经理审核',
    icon: User, x: 185, y: 150,
    status: 'active', approver: '李明', role: '客户经理',
  },
  {
    id: 'n_credit', type: 'approval', label: '信贷委员会',
    icon: Stamp, x: 350, y: 150,
    status: 'pending', approver: '陈建国', role: '信贷委员会主任',
  },
  {
    id: 'n_risk', type: 'approval', label: '风控部门评估',
    icon: Warning, x: 515, y: 150,
    status: 'pending', approver: '王强', role: '风控主管',
  },
  {
    id: 'n_president', type: 'approval', label: '分行行长审批',
    icon: OfficeBuilding, x: 680, y: 150,
    status: 'pending', approver: '刘志远', role: '分行行长',
  },
  {
    id: 'n_fund', type: 'approval', label: '资金拨付',
    icon: Money, x: 845, y: 150,
    status: 'pending', approver: '财务科', role: '出纳主管',
  },
  {
    id: 'n_end', type: 'end', label: '拨款完成',
    icon: CircleCheck, x: 1010, y: 150,
    status: 'pending',
  },
  {
    id: 'n_reject', type: 'rejected', label: '审批拒绝',
    icon: CircleClose, x: 515, y: 330,
    status: 'pending',
  },
])

// 审批顺序 & 下一节点映射
const SEQUENCE = ['n_client', 'n_credit', 'n_risk', 'n_president', 'n_fund']
const NEXT_MAP: Record<string, string> = {
  n_client: 'n_credit',
  n_credit: 'n_risk',
  n_risk: 'n_president',
  n_president: 'n_fund',
  n_fund: 'n_end',
}

// ─── 状态 ─────────────────────────────────────────────
const canvasRef = ref<HTMLElement>()
let jsPlumb: BrowserJsPlumbInstance | null = null
const connectionMap = new Map<string, any>() // 存储所有连线对象

const currentStepIdx = ref(0)
const comment = ref('')
const history = ref<HistoryRecord[]>([])
const flowEnded = ref(false)
const flowPassed = ref(false)
let historyId = 0

// ─── Computed ─────────────────────────────────────────
const activeNode = computed<FlowNode | null>(() =>
  !flowEnded.value && currentStepIdx.value < SEQUENCE.length
    ? (nodes.value.find((n) => n.id === SEQUENCE[currentStepIdx.value]) ?? null)
    : null,
)

const statusTag = computed(() => {
  if (flowEnded.value && flowPassed.value)  return { type: 'success', label: '审批通过 — 待拨付' }
  if (flowEnded.value && !flowPassed.value) return { type: 'danger',  label: '审批拒绝' }
  return { type: 'warning', label: `审批中（第 ${currentStepIdx.value + 1} / ${SEQUENCE.length} 步）` }
})

// ─── jsPlumb 初始化 ────────────────────────────────────
onMounted(async () => {
  await nextTick()
  jsPlumb = newInstance({
    container: canvasRef.value!,
    // 默认端点不可见
    endpointStyle: { fill: 'transparent', stroke: 'transparent', strokeWidth: 0 },
  })
  await buildConnections()
})

onBeforeUnmount(() => jsPlumb?.destroy())

async function buildConnections() {
  await nextTick()
  if (!jsPlumb) return

  // 主流程连线（初始灰色虚线，仅第一段 start→client 为绿色实线）
  const mainFlow = ['n_start', 'n_client', 'n_credit', 'n_risk', 'n_president', 'n_fund', 'n_end']
  for (let i = 0; i < mainFlow.length - 1; i++) {
    const src = mainFlow[i]
    const tgt = mainFlow[i + 1]
    drawConnection(src, tgt, i === 0 ? 'approved' : 'pending')
  }
}

/**
 * 绘制一条连线并存入 connectionMap
 * status: 'pending'=灰虚线  'approved'=绿实线  'rejected'=红实线
 */
function drawConnection(srcId: string, tgtId: string, status: 'pending' | 'approved' | 'rejected') {
  const srcEl = document.getElementById(srcId)
  const tgtEl = document.getElementById(tgtId)
  if (!srcEl || !tgtEl || !jsPlumb) return null

  const styleMap = {
    pending:  { stroke: '#dcdfe6', strokeWidth: 2, dashstyle: '6 3' },
    approved: { stroke: '#67c23a', strokeWidth: 2.5 },
    rejected: { stroke: '#f56c6c', strokeWidth: 2.5 },
  }

  const isRejectLine = tgtId === 'n_reject'
  const conn = jsPlumb.connect({
    source: srcEl,
    target: tgtEl,
    // 拒绝路径用 Bottom→Top，主流程用 Right→Left
    anchors: isRejectLine ? ['Bottom', 'Top'] : ['Right', 'Left'],
    connector: { type: 'Flowchart', options: { stub: 24, gap: 6, cornerRadius: 4 } },
    paintStyle: styleMap[status],
    overlays: [{ type: 'Arrow', options: { width: 10, length: 10, location: 1 } }],
  })

  connectionMap.set(`${srcId}_${tgtId}`, conn)
  return conn
}

// ─── 工具函数 ──────────────────────────────────────────
function getNode(id: string) {
  return nodes.value.find((n) => n.id === id)!
}

function nowTime() {
  return new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
}

function addHistory(node: FlowNode, passed: boolean) {
  history.value.unshift({
    id: ++historyId,
    nodeName: node.label,
    approver: node.approver ?? '',
    role: node.role ?? '',
    passed,
    comment: comment.value,
    time: nowTime(),
  })
}

// ─── 审批操作 ──────────────────────────────────────────
function doApprove() {
  const currentId = SEQUENCE[currentStepIdx.value]
  const nextId = NEXT_MAP[currentId]
  const currentNode = getNode(currentId)
  const nextNode = getNode(nextId)

  // 将当前节点 → 下一节点 的连线改为绿色实线
  const conn = connectionMap.get(`${currentId}_${nextId}`)
  if (conn) {
    conn.setPaintStyle({ stroke: '#67c23a', strokeWidth: 2.5 })
    jsPlumb?.repaintEverything()
  }

  // 更新当前节点
  currentNode.status = 'approved'
  currentNode.completedAt = nowTime()
  addHistory(currentNode, true)
  comment.value = ''
  currentStepIdx.value++

  // 判断是否流程结束
  if (nextId === 'n_end') {
    nextNode.status = 'approved'
    nextNode.completedAt = nowTime()
    flowEnded.value = true
    flowPassed.value = true
    ElMessage({ type: 'success', message: '🎉 所有审批节点通过，资金即将拨付！', duration: 3000 })
  } else {
    nextNode.status = 'active'
    ElMessage({ type: 'success', message: `${currentNode.label} 审批通过，已流转至下一节点`, duration: 2000 })
  }
}

function doReject() {
  const currentId = SEQUENCE[currentStepIdx.value]
  const currentNode = getNode(currentId)

  // 动态绘制当前节点 → 拒绝节点 的红色连线
  drawConnection(currentId, 'n_reject', 'rejected')

  // 更新节点状态
  currentNode.status = 'rejected'
  currentNode.completedAt = nowTime()
  getNode('n_reject').status = 'rejected'

  addHistory(currentNode, false)
  comment.value = ''
  flowEnded.value = true
  flowPassed.value = false

  ElMessage({ type: 'error', message: `${currentNode.label} 审批拒绝，流程已终止`, duration: 3000 })
}

// ─── 重置流程 ──────────────────────────────────────────
function resetFlow() {
  jsPlumb?.reset()
  connectionMap.clear()

  nodes.value.forEach((node) => {
    if (node.id === 'n_start') {
      node.status = 'approved'
      node.completedAt = '09:15'
    } else if (node.id === 'n_client') {
      node.status = 'active'
      node.completedAt = undefined
    } else {
      node.status = 'pending'
      node.completedAt = undefined
    }
  })

  history.value = []
  comment.value = ''
  currentStepIdx.value = 0
  flowEnded.value = false
  flowPassed.value = false

  nextTick(() => buildConnections())
}
</script>

<style scoped lang="scss">
// ─── 整体布局 ──────────────────────────────────────────
.bank-flow-page {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #f5f7fa;
  font-size: 13px;
}

// ─── 顶部申请栏 ────────────────────────────────────────
.page-header {
  background: #fff;
  padding: 12px 20px 14px;
  border-bottom: 1px solid #e4e7ed;
  flex-shrink: 0;

  .page-title {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 17px;
    font-weight: 600;
    color: #303133;
    margin-bottom: 10px;
  }
}

// ─── 主内容 ────────────────────────────────────────────
.main-layout {
  flex: 1;
  display: flex;
  overflow: hidden;
}

// ─── 画布区域 ──────────────────────────────────────────
.canvas-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.legend-bar {
  padding: 7px 16px;
  background: #fff;
  border-bottom: 1px solid #f0f0f0;
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 12px;
  color: #606266;
  flex-shrink: 0;

  .lg-dot {
    display: inline-block;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    margin-right: 4px;
    vertical-align: middle;
  }

  .lg-item {
    display: flex;
    align-items: center;
  }

  .lg-sep { color: #e4e7ed; }

  .lg-line {
    &.approved { color: #67c23a; }
    &.rejected { color: #f56c6c; }
    &.pending  { color: #c0c4cc; }
  }
}

.flow-canvas {
  flex: 1;
  position: relative;
  overflow: auto;
  // 点状网格背景
  background: radial-gradient(circle, #c8cfe0 1px, transparent 1px) 0 0 / 24px 24px #fafbfc;
  // 固定尺寸，保证节点不被截断
  min-width: 1200px;
  min-height: 450px;
}

// ─── 流程节点 ──────────────────────────────────────────
.fnode {
  position: absolute;
  width: 118px;
  border-radius: 8px;
  background: #fff;
  border: 2px solid #e4e7ed;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.07);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px 6px 9px;
  gap: 3px;
  cursor: default;
  user-select: none;
  transition: border-color 0.25s, box-shadow 0.25s, background 0.25s;
  overflow: visible;

  // 顶部彩条
  .status-stripe {
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 4px;
    border-radius: 6px 6px 0 0;
    &.stripe-pending  { background: #dcdfe6; }
    &.stripe-active   { background: #409eff; }
    &.stripe-approved { background: #67c23a; }
    &.stripe-rejected { background: #f56c6c; }
  }

  .fnode-icon   { font-size: 22px; margin-top: 6px; color: #c0c4cc; transition: color 0.25s; }
  .fnode-label  { font-size: 11.5px; font-weight: 600; color: #303133; text-align: center; line-height: 1.3; }
  .fnode-approver { font-size: 11px; color: #606266; }
  .fnode-time   { font-size: 10px; color: #67c23a; font-weight: 500; }

  // 脉冲动画圈（当前节点）
  .ripple-ring {
    position: absolute;
    inset: -8px;
    border-radius: 12px;
    border: 2px solid #409eff;
    opacity: 0;
    animation: ripple 1.8s ease-out infinite;
    pointer-events: none;
  }

  // ── 状态样式 ──
  &.fstatus-active {
    border-color: #409eff;
    box-shadow: 0 4px 16px rgba(64, 158, 255, 0.25);
    .fnode-icon { color: #409eff; }
  }

  &.fstatus-approved {
    border-color: #b3e19d;
    background: #f0f9eb;
    .fnode-icon { color: #67c23a; }
  }

  &.fstatus-rejected {
    border-color: #fab6b6;
    background: #fef0f0;
    .fnode-icon { color: #f56c6c; }
  }

  // ── 类型样式 ──
  &.ftype-start   .fnode-icon { color: #67c23a; }
  &.ftype-start.fstatus-approved { background: #f0f9eb; border-color: #b3e19d; }

  &.ftype-end.fstatus-approved {
    background: #f0f9eb;
    border-color: #67c23a;
    .fnode-icon { color: #67c23a; }
  }

  &.ftype-rejected {
    border-style: dashed;
    border-color: #dcdfe6;
    &.fstatus-rejected {
      border-style: solid;
      border-color: #f56c6c;
      background: #fef0f0;
      .fnode-icon { color: #f56c6c; }
    }
  }
}

@keyframes ripple {
  0%   { opacity: 0.8; transform: scale(1); }
  100% { opacity: 0;   transform: scale(1.35); }
}

// ─── 右侧面板 ──────────────────────────────────────────
.side-panel {
  width: 280px;
  background: #f5f7fa;
  border-left: 1px solid #e4e7ed;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow-y: auto;
  flex-shrink: 0;

  .card-title {
    display: flex;
    align-items: center;
    gap: 5px;
    font-weight: 600;
    font-size: 13px;
  }

  .approver-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 4px;
    .ap-name { font-weight: 600; color: #303133; font-size: 14px; }
    .ap-role  { font-size: 12px; color: #909399; margin-top: 2px; }
  }

  .op-btns {
    display: flex;
    gap: 8px;
    margin-top: 10px;
  }

  .action-card, .result-card, .history-card {
    border-radius: 8px;
    flex-shrink: 0;
  }

  // 审批记录
  .hr-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 3px;
  }
  .hr-node    { font-weight: 600; font-size: 13px; color: #303133; }
  .hr-meta    { font-size: 12px; color: #909399; }
  .hr-comment { font-size: 12px; color: #606266; font-style: italic; margin-top: 3px; }
}

// ─── 暗黑模式覆盖样式 ──────────────────────────────────
:global(.dark) {
  .bank-flow-page {
    background: #141618;
  }

  .page-header {
    background: #1d2024;
    border-bottom-color: #3a3d42;

    .page-title {
      color: #cfd3dc;
    }
  }

  .legend-bar {
    background: #1d2024;
    border-bottom-color: #3a3d42;
    color: #909399;

    .lg-sep { color: #4c4f55; }
  }

  .flow-canvas {
    background: radial-gradient(circle, #3a3f4c 1px, transparent 1px) 0 0 / 24px 24px #181b20;
  }

  .fnode {
    background: #252830;
    border-color: #3a3d42;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);

    .fnode-label   { color: #cfd3dc; }
    .fnode-approver { color: #909399; }

    &.fstatus-active {
      border-color: #409eff;
      background: #1a2535;
      box-shadow: 0 4px 16px rgba(64, 158, 255, 0.3);
    }

    &.fstatus-approved {
      background: #1a2b1a;
      border-color: #4a7c3a;
      .fnode-icon { color: #67c23a; }
    }

    &.fstatus-rejected {
      background: #2b1a1a;
      border-color: #7c3a3a;
      .fnode-icon { color: #f56c6c; }
    }

    &.ftype-start.fstatus-approved {
      background: #1a2b1a;
      border-color: #4a7c3a;
    }

    &.ftype-end.fstatus-approved {
      background: #1a2b1a;
      border-color: #67c23a;
    }

    &.ftype-rejected {
      border-color: #4c4f55;
      &.fstatus-rejected {
        border-color: #7c3a3a;
        background: #2b1a1a;
      }
    }
  }

  .side-panel {
    background: #141618;
    border-left-color: #3a3d42;

    .hr-node    { color: #cfd3dc; }
    .hr-comment { color: #909399; }
  }
}
</style>
