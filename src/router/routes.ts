/**
 * 【知识点 7: Vue Router - 静态路由配置】
 *
 * 路由配置核心概念：
 * - path: 路由路径
 * - component: 路由对应的组件（支持懒加载）
 * - children: 嵌套路由（子路由）
 * - meta: 路由元信息（存储额外数据如标题、权限等）
 * - redirect: 重定向
 * - name: 路由命名（用于编程式导航）
 */
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  // ===== 登录页（使用空白布局）=====
  {
    path: '/login',
    name: 'Login',
    // 路由懒加载：只在访问时才加载组件，减少首屏加载时间
    component: () => import('@/views/login/LoginView.vue'),
    meta: { title: '登录', requiresAuth: false },
  },

  // ===== 主布局（嵌套路由）=====
  {
    path: '/',
    component: () => import('@/layout/MainLayout.vue'),
    redirect: '/dashboard',
    children: [
      // ----- 仪表盘 -----
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/dashboard/DashboardView.vue'),
        meta: { title: '仪表盘', icon: 'Odometer', requiresAuth: true },
      },

      // ----- 审批流程 -----
      {
        path: 'workflow',
        name: 'ApprovalFlow',
        component: () => import('@/views/workflow/ApprovalFlow.vue'),
        meta: { title: '审批流程', icon: 'Share', requiresAuth: true },
      },

      // ----- 教学专区 -----
      {
        path: 'tutorial',
        name: 'Tutorial',
        redirect: '/tutorial/template',
        meta: { title: '教学专区', icon: 'Reading' },
        children: [
          {
            path: 'template',
            name: 'TemplateSyntax',
            component: () => import('@/views/tutorial/TemplateSyntax.vue'),
            meta: { title: '模板语法', icon: 'Document', knowledgePoints: ['2'] },
          },
          {
            path: 'reactivity',
            name: 'ReactivityDemo',
            component: () => import('@/views/tutorial/ReactivityDemo.vue'),
            meta: { title: '响应式系统', icon: 'Connection', knowledgePoints: ['3'] },
          },
          {
            path: 'lifecycle',
            name: 'LifecycleDemo',
            component: () => import('@/views/tutorial/LifecycleDemo.vue'),
            meta: { title: '生命周期', icon: 'Timer', knowledgePoints: ['4'] },
          },
          {
            path: 'component-comm',
            name: 'ComponentComm',
            component: () => import('@/views/tutorial/ComponentComm.vue'),
            meta: { title: '组件通信', icon: 'ChatDotRound', knowledgePoints: ['5', '6'] },
          },
          {
            path: 'slots',
            name: 'SlotDemo',
            component: () => import('@/views/tutorial/SlotDemo.vue'),
            meta: { title: '插槽', icon: 'Box', knowledgePoints: ['5'] },
          },
          {
            path: 'slots-advanced',
            name: 'SlotAdvancedDemo',
            component: () => import('@/views/tutorial/SlotAdvancedDemo.vue'),
            meta: { title: '插槽进阶', icon: 'Box', knowledgePoints: ['5'] },
          },
          {
            path: 'directives',
            name: 'DirectiveDemo',
            component: () => import('@/views/tutorial/DirectiveDemo.vue'),
            meta: { title: '自定义指令', icon: 'MagicStick', knowledgePoints: ['12'] },
          },
          {
            path: 'transition',
            name: 'TransitionDemo',
            component: () => import('@/views/tutorial/TransitionDemo.vue'),
            meta: { title: '过渡动画', icon: 'MagicStick', knowledgePoints: ['17'] },
          },
          {
            path: 'teleport',
            name: 'TeleportDemo',
            component: () => import('@/views/tutorial/TeleportDemo.vue'),
            meta: { title: 'Teleport', icon: 'Position', knowledgePoints: ['16'] },
          },
          {
            path: 'async-component',
            name: 'AsyncComponentDemo',
            component: () => import('@/views/tutorial/AsyncComponentDemo.vue'),
            meta: { title: '异步组件', icon: 'Loading', knowledgePoints: ['15'] },
          },
          {
            path: 'provide-inject',
            name: 'ProvideInjectDemo',
            component: () => import('@/views/tutorial/ProvideInjectDemo.vue'),
            meta: { title: 'Provide/Inject', icon: 'Share', knowledgePoints: ['6'] },
          },
          {
            path: 'composables',
            name: 'ComposableDemo',
            component: () => import('@/views/tutorial/ComposableDemo.vue'),
            meta: { title: 'Composables', icon: 'SetUp', knowledgePoints: ['11'] },
          },
        ],
      },

      // ----- 个人中心 -----
      {
        path: 'profile',
        name: 'Profile',
        component: () => import('@/views/profile/ProfileView.vue'),
        meta: { title: '个人中心', icon: 'User', requiresAuth: true },
      },
    ],
  },

  // ===== 错误页面 =====
  {
    path: '/403',
    name: 'Forbidden',
    component: () => import('@/views/error/403.vue'),
    meta: { title: '403', requiresAuth: false },
  },
  {
    // 通配符匹配：所有未匹配的路径都跳转到 404
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/error/404.vue'),
    meta: { title: '404', requiresAuth: false },
  },
]

export default routes
