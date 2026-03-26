# Vue3 综合教学工程 - 后台管理系统

> 一个以后台管理系统为载体的 Vue 3 全栈教学项目，覆盖 22 个核心知识点，从基础语法到工程化实践，适合系统性学习 Vue 3。

---

## 一、技术栈总览

| 技术 | 版本 | 说明 |
|------|------|------|
| Vue | ^3.4.0 | 渐进式前端框架（Composition API + `<script setup>`） |
| TypeScript | ^5.5.0 | 类型安全的 JavaScript 超集 |
| Vite | ^5.4.0 | 下一代前端构建工具，基于 ES Module，毫秒级热更新 |
| Vue Router | ^4.3.0 | Vue 官方路由管理器（路由守卫、动态路由、懒加载） |
| Pinia | ^2.1.0 | Vue 官方推荐状态管理库（替代 Vuex） |
| Element Plus | ^2.7.0 | Vue 3 组件库（表格、表单、弹窗、布局等 70+ 组件） |
| Axios | ^1.7.0 | 基于 Promise 的 HTTP 请求库 |
| vue-i18n | ^9.13.0 | Vue 国际化插件（中英文切换） |
| Sass/SCSS | ^1.77.0 | CSS 预处理器（变量、嵌套、混入） |
| mitt | ^3.0.0 | 轻量级事件总线库（兄弟组件通信） |
| NProgress | ^0.2.0 | 页面顶部进度条 |
| unplugin-auto-import | ^0.17.0 | 自动导入 Vue/Router/Pinia API，无需手动 import |
| unplugin-vue-components | ^0.27.0 | 自动注册 Element Plus 组件，按需加载 |

---

## 二、快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器（默认 http://localhost:3000）
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

### 登录账号

| 账号 | 密码 | 角色 | 权限说明 |
|------|------|------|---------|
| admin | 123456 | 管理员 | 拥有所有页面和操作权限，包括系统管理模块 |
| user | 123456 | 普通用户 | 仅可访问教学专区和仪表盘，无系统管理权限 |

---

## 三、完整目录结构

```
VueLearn/
│
├── index.html                          # 应用入口 HTML，挂载 #app 容器
├── package.json                        # 项目依赖、脚本命令
├── vite.config.ts                      # Vite 构建配置 [知识点20]
├── tsconfig.json                       # TypeScript 编译配置（含 @ 路径别名）
├── tsconfig.node.json                  # Node 端 TypeScript 配置（vite.config.ts 专用）
├── .env                                # 开发环境变量 [知识点19]
├── .env.production                     # 生产环境变量
│
├── public/                             # 静态资源（不经过构建处理）
│   └── vite.svg                        # 网站图标
│
├── dist/                               # 构建输出目录（npm run build 生成）
│
└── src/                                # ====== 源代码根目录 ======
    │
    ├── main.ts                         # 应用入口 [知识点1,13,18]
    ├── App.vue                         # 根组件 [知识点17]
    ├── env.d.ts                        # 环境变量 & .vue 文件类型声明
    ├── auto-imports.d.ts               # 自动导入生成的类型声明（勿手动编辑）
    ├── components.d.ts                 # 组件自动注册的类型声明（勿手动编辑）
    │
    ├── api/                            # ====== 网络请求层 [知识点9] ======
    │   ├── request.ts                  #   Axios 实例封装、请求/响应拦截器、统一错误处理
    │   ├── types.ts                    #   所有 API 请求/响应 TypeScript 类型定义
    │   └── modules/                    #   按业务模块组织的 API 函数
    │       ├── user.ts                 #     用户模块：登录、获取用户信息、CRUD（含模拟数据）
    │       ├── dashboard.ts            #     仪表盘：统计数据查询
    │       └── system.ts              #     系统管理：角色列表、菜单列表
    │
    ├── assets/                         # ====== 静态资源 ======
    │   └── styles/
    │       ├── index.scss              #   全局样式入口、通用类（.demo-section 等）
    │       ├── variables.scss          #   SCSS 全局变量（颜色、尺寸、字体）
    │       └── transition.scss         #   过渡动画 CSS 类（fade/zoom/slide-fade/list）
    │
    ├── components/                     # ====== 全局通用组件 ======
    │   └── （当前未添加独立通用组件，布局组件在 layout/ 中）
    │
    ├── composables/                    # ====== 组合式函数 [知识点11] ======
    │   ├── useLoading.ts               #   加载状态管理：withLoading 包装异步函数
    │   ├── usePagination.ts            #   分页逻辑复用：页码、每页数、总数、翻页处理
    │   ├── usePermission.ts            #   权限判断：hasPermission、hasRole、isAdmin
    │   ├── useTheme.ts                 #   主题切换：深色模式、主题色 CSS 变量
    │   └── useEventBus.ts              #   事件总线：mitt 封装、自动清理监听 [知识点6]
    │
    ├── directives/                     # ====== 自定义指令 [知识点12] ======
    │   ├── index.ts                    #   指令注册入口（app.directive）
    │   ├── vPermission.ts              #   v-permission：按钮级权限控制，无权限移除元素
    │   ├── vDebounce.ts                #   v-debounce：点击防抖，支持自定义延迟
    │   └── vCopy.ts                    #   v-copy：一键复制到剪贴板
    │
    ├── i18n/                           # ====== 国际化 [知识点14] ======
    │   ├── index.ts                    #   vue-i18n 初始化配置
    │   ├── zh-CN.ts                    #   中文语言包（菜单、按钮、提示文本）
    │   └── en.ts                       #   英文语言包
    │
    ├── layout/                         # ====== 布局组件 [知识点5,6,10,15] ======
    │   ├── MainLayout.vue              #   主布局：el-container + el-aside + el-header + el-main
    │   └── components/
    │       ├── Sidebar.vue             #   侧边栏：递归菜单渲染、动态图标 <component :is>
    │       ├── Header.vue              #   顶部栏：面包屑、语言切换、用户菜单、provide 注入
    │       └── TagsView.vue            #   标签页导航：watch 路由变化、标签管理
    │
    ├── plugins/                        # ====== 插件系统 [知识点13] ======
    │   ├── index.ts                    #   统一注册入口（Pinia/Router/i18n/Element Plus/指令）
    │   ├── elementPlus.ts              #   Element Plus 配置：注册全部图标组件
    │   └── permission.ts              #   自定义权限插件：$hasPermission 全局方法、provide 注入
    │
    ├── router/                         # ====== 路由系统 [知识点7] ======
    │   ├── index.ts                    #   路由实例、全局前置/后置守卫、NProgress
    │   ├── routes.ts                   #   静态路由表：嵌套路由、懒加载、路由元信息
    │   └── dynamicRoutes.ts            #   动态路由：根据角色权限 router.addRoute()
    │
    ├── stores/                         # ====== Pinia 状态管理 [知识点8] ======
    │   ├── index.ts                    #   Pinia 实例创建、持久化插件注册
    │   ├── modules/
    │   │   ├── counter.ts              #   计数器（Option Store 教学示例）
    │   │   ├── user.ts                 #   用户状态（Setup Store）：token/登录/权限
    │   │   ├── app.ts                  #   应用状态：侧边栏折叠/语言/主题
    │   │   └── permission.ts           #   权限状态：动态路由生成/角色过滤
    │   └── plugins/
    │       └── persist.ts              #   Pinia 持久化插件：自动同步 state 到 localStorage
    │
    ├── utils/                          # ====== 工具函数 ======
    │   ├── storage.ts                  #   localStorage 封装（类型安全的 get/set）
    │   ├── validate.ts                 #   表单验证规则（手机号/邮箱/Element Plus 快捷规则）
    │   └── format.ts                   #   格式化工具（日期/金额/文件大小）
    │
    └── views/                          # ====== 页面视图 ======
        │
        ├── login/
        │   └── LoginView.vue           #   登录页 [知识点2,3,7,9,10]
        │                               #   v-model 表单绑定、表单验证、API 调用、路由跳转
        │
        ├── dashboard/
        │   └── DashboardView.vue       #   仪表盘 [知识点3,4,10,11]
        │                               #   统计卡片、onMounted 获取数据、computed 计算
        │
        ├── profile/
        │   └── ProfileView.vue         #   个人中心 [知识点10]
        │                               #   el-tabs 标签页、用户信息展示、修改密码表单
        │
        ├── error/
        │   ├── 404.vue                 #   404 页面（路由通配符匹配）
        │   └── 403.vue                 #   403 页面（权限不足）
        │
        ├── system/                     # ------ 系统管理模块（实战综合）------
        │   ├── user/
        │   │   ├── UserList.vue        #   用户管理 [知识点3,8,9,10,11,12]
        │   │   │                       #   el-table 表格、分页、搜索、CRUD、v-permission
        │   │   └── UserForm.vue        #   用户表单弹窗 [知识点2,3,5,10]
        │   │                           #   el-dialog + el-form 验证、defineProps/defineEmits
        │   ├── role/
        │   │   └── RoleList.vue        #   角色管理 [知识点10]
        │   │                           #   el-table 角色列表、权限标签展示
        │   └── menu/
        │       └── MenuList.vue        #   菜单管理 [知识点7,10]
        │                               #   树形表格、菜单层级展示
        │
        └── tutorial/                   # ------ 教学专区（知识点专项演示）------
            ├── TemplateSyntax.vue       #   模板语法大全 [知识点2]
            │                           #   插值/v-bind/v-on/v-if/v-for/v-show/v-model/修饰符
            ├── ReactivityDemo.vue      #   响应式系统 [知识点3]
            │                           #   ref vs reactive/computed/watch/watchEffect
            ├── LifecycleDemo.vue       #   生命周期 [知识点4]
            │                           #   onMounted/onUpdated/onUnmounted 等全部钩子
            ├── LifecycleChild.vue      #   生命周期子组件（演示 onUnmounted）
            ├── ComponentComm.vue       #   组件通信 [知识点5,6]
            │                           #   props/emits/$attrs/事件总线
            ├── ChildComponent.vue      #   通信子组件（defineProps/defineEmits）
            ├── SlotDemo.vue            #   插槽演示 [知识点5]
            │                           #   默认插槽/具名插槽/作用域插槽
            ├── SlotChild.vue           #   插槽子组件（定义三种插槽出口）
            ├── ProvideInjectDemo.vue   #   跨层级通信 [知识点6]
            │                           #   三层嵌套组件、响应式 provide/inject
            ├── DirectiveDemo.vue       #   自定义指令 [知识点12]
            │                           #   v-permission/v-debounce/v-copy 实战演示
            ├── TransitionDemo.vue      #   过渡动画 [知识点17]
            │                           #   CSS 过渡/TransitionGroup/JS 钩子动画
            ├── TeleportDemo.vue        #   Teleport [知识点16]
            │                           #   传送 DOM 到 body、条件 Teleport
            ├── AsyncComponentDemo.vue  #   异步组件 [知识点15]
            │                           #   defineAsyncComponent + loading/error 状态
            ├── HeavyComponent.vue      #   模拟重型组件（被异步加载）
            └── ComposableDemo.vue      #   Composables [知识点11]
                                        #   useLoading/usePagination/useTheme/useEventBus
```

---

## 四、知识点索引（22 个）

下表列出所有覆盖的知识点，及其在项目中的主要体现位置。每个知识点至少有一个**专项演示文件**和一个**实战应用文件**。

| 编号 | 知识点 | 类别 | 专项演示 | 实战应用 |
|:----:|--------|------|---------|---------|
| 1 | Vite + TypeScript 项目初始化 | 基础 | — | `vite.config.ts`, `tsconfig.json`, `main.ts` |
| 2 | 模板语法 | 基础 | `TemplateSyntax.vue` | `LoginView.vue`, `UserForm.vue` |
| 3 | 响应式系统（ref/reactive/computed/watch） | 基础 | `ReactivityDemo.vue` | `UserList.vue`, `DashboardView.vue` |
| 4 | 生命周期钩子 | 基础 | `LifecycleDemo.vue` | `DashboardView.vue` |
| 5 | 组件基础（props/emits/slots） | 基础 | `SlotDemo.vue`, `ComponentComm.vue` | `UserForm.vue`, `MainLayout.vue` |
| 6 | 组件通信（父子/兄弟/跨层级） | 基础 | `ProvideInjectDemo.vue`, `ComponentComm.vue` | `Header.vue`, `useEventBus.ts` |
| 7 | Vue Router 4 | 核心 | — | `router/index.ts`, `routes.ts`, `dynamicRoutes.ts` |
| 8 | Pinia 状态管理 | 核心 | — | `stores/modules/*.ts`, `persist.ts` |
| 9 | Axios 网络请求 | 核心 | — | `api/request.ts`, `api/modules/*.ts` |
| 10 | Element Plus 组件使用 | 核心 | — | `UserList.vue`, `LoginView.vue`, `MainLayout.vue` |
| 11 | Composables 组合式函数 | 进阶 | `ComposableDemo.vue` | `composables/use*.ts` |
| 12 | 自定义指令 | 进阶 | `DirectiveDemo.vue` | `directives/v*.ts` |
| 13 | 插件开发 | 进阶 | — | `plugins/permission.ts`, `main.ts` |
| 14 | 国际化 vue-i18n | 进阶 | — | `i18n/*.ts`, `Header.vue` |
| 15 | 动态组件 & 异步组件 | 进阶 | `AsyncComponentDemo.vue` | `Sidebar.vue`, `TagsView.vue` |
| 16 | Teleport | 进阶 | `TeleportDemo.vue` | — |
| 17 | Transition 过渡动画 | 进阶 | `TransitionDemo.vue` | `App.vue`, `MainLayout.vue` |
| 18 | 全局错误处理 | 进阶 | — | `main.ts` |
| 19 | 环境变量 .env | 工程化 | — | `.env`, `request.ts` |
| 20 | Vite 配置（别名/代理/插件） | 工程化 | — | `vite.config.ts` |
| 21 | ESLint + Prettier | 工程化 | — | 可自行配置 |
| 22 | 目录结构规范 | 工程化 | — | 整体项目结构 |

---

## 五、核心模块详解

### 5.1 应用入口 (`src/main.ts`)

```
createApp(App)
  ├── app.use(pinia)            ← Pinia 状态管理
  ├── app.use(router)           ← Vue Router 路由
  ├── app.use(i18n)             ← vue-i18n 国际化
  ├── setupElementPlus(app)     ← Element Plus 图标注册
  ├── app.use(permissionPlugin) ← 自定义权限插件
  ├── registerDirectives(app)   ← 自定义指令注册
  ├── app.config.errorHandler   ← 全局错误捕获
  └── app.mount('#app')         ← 挂载到 DOM
```

### 5.2 路由系统 (`src/router/`)

#### 路由结构

```
/login                              → 登录页（无需认证）
/                                   → 主布局（MainLayout）
  ├── /dashboard                    → 仪表盘
  ├── /tutorial                     → 教学专区
  │   ├── /tutorial/template        → 模板语法
  │   ├── /tutorial/reactivity      → 响应式系统
  │   ├── /tutorial/lifecycle       → 生命周期
  │   ├── /tutorial/component-comm  → 组件通信
  │   ├── /tutorial/slots           → 插槽
  │   ├── /tutorial/directives      → 自定义指令
  │   ├── /tutorial/transition      → 过渡动画
  │   ├── /tutorial/teleport        → Teleport
  │   ├── /tutorial/async-component → 异步组件
  │   ├── /tutorial/provide-inject  → Provide/Inject
  │   └── /tutorial/composables     → Composables
  ├── /profile                      → 个人中心
  └── /system                       → 系统管理（动态路由，需 admin 角色）
      ├── /system/user              → 用户管理
      ├── /system/role              → 角色管理
      └── /system/menu              → 菜单管理
/403                                → 禁止访问
/:pathMatch(.*)*                    → 404 未找到
```

#### 路由守卫流程

```
页面跳转
  │
  ├── beforeEach（全局前置守卫）
  │   ├── 启动 NProgress 进度条
  │   ├── 检查 token
  │   │   ├── 有 token
  │   │   │   ├── 访问 /login → 重定向到 /dashboard
  │   │   │   ├── 无 userInfo → 调用 getUserInfo() → 生成动态路由 → addRoute()
  │   │   │   └── 有 userInfo → 放行
  │   │   └── 无 token
  │   │       ├── 在白名单中（/login, /403）→ 放行
  │   │       └── 不在白名单 → 重定向到 /login?redirect=原路径
  │   └── next()
  │
  └── afterEach（全局后置守卫）
      ├── 关闭 NProgress 进度条
      └── 设置 document.title
```

### 5.3 状态管理 (`src/stores/`)

本项目包含 **4 个 Pinia Store**，演示了两种定义方式：

#### Option Store（选项式，类似 Vuex）

| Store | 状态 | 计算属性 | 操作 |
|-------|------|---------|------|
| **counter** | `count`, `name` | `doubleCount`, `doubleCountPlusOne` | `increment`, `decrement`, `incrementAsync`, `incrementBy`, `reset` |

#### Setup Store（组合式，推荐写法）

| Store | 状态 (ref) | 计算属性 (computed) | 操作 (function) |
|-------|-----------|-------------------|----------------|
| **user** | `token`, `userInfo`, `roles`, `permissions` | `isLoggedIn`, `userName`, `avatar` | `login`, `getUserInfo`, `logout`, `hasPermission` |
| **app** | `sidebarCollapsed`, `language`, `themeColor` | — | `toggleSidebar`, `setLanguage`, `setThemeColor` |
| **permission** | `accessRoutes`, `isRoutesGenerated` | — | `generateRoutes`, `resetRoutes` |

#### Pinia 持久化插件

通过 `store.$subscribe()` 监听 state 变化，自动序列化到 `localStorage`，页面刷新后自动恢复。

### 5.4 网络请求 (`src/api/`)

#### Axios 封装架构

```
request.ts（Axios 实例）
  │
  ├── 请求拦截器
  │   └── 自动注入 Authorization: Bearer {token}
  │
  ├── 响应拦截器
  │   ├── code === 200 → 返回 data（解包）
  │   ├── 401 → 清除 token → 跳转登录页
  │   ├── 403 → 提示"没有权限"
  │   ├── 404 → 提示"资源不存在"
  │   └── 500 → 提示"服务器错误"
  │
  └── 导出封装方法
      ├── request.get<T>(url, config)
      ├── request.post<T>(url, data, config)
      ├── request.put<T>(url, data, config)
      └── request.delete<T>(url, config)
```

#### API 模块化

```
api/modules/
  ├── user.ts       → loginAPI / getUserInfoAPI / getUserListAPI / createUserAPI / updateUserAPI / deleteUserAPI
  ├── dashboard.ts  → getDashboardStatsAPI
  └── system.ts     → getRoleListAPI / getMenuListAPI
```

> 当前使用模拟数据（setTimeout 模拟异步），替换为真实后端只需修改 API 函数实现，其余代码无需改动。

### 5.5 布局系统 (`src/layout/`)

```
┌─────────────────────────────────────────────────┐
│                    Header                        │
│  [折叠按钮] [面包屑导航]        [语言] [用户菜单] │
├─────────┬───────────────────────────────────────┤
│         │            TagsView                    │
│         │  [仪表盘] [模板语法] [响应式] [×]       │
│ Sidebar ├───────────────────────────────────────┤
│         │                                        │
│ [仪表盘]│            Main Content                │
│ [教学]  │                                        │
│  ├模板  │     <router-view> 渲染当前页面          │
│  ├响应式│                                        │
│  └...   │     配合 <Transition> 过渡动画          │
│ [系统]  │     配合 <keep-alive> 页面缓存          │
│  ├用户  │                                        │
│  └...   │                                        │
└─────────┴───────────────────────────────────────┘
```

### 5.6 自定义指令 (`src/directives/`)

| 指令 | 使用方式 | 功能说明 |
|------|---------|---------|
| `v-permission` | `v-permission="'user:create'"` | 检查当前用户是否有指定权限，无权限则移除 DOM 元素 |
| `v-debounce` | `v-debounce="handleClick"` | 点击防抖，默认 300ms，可通过参数自定义：`v-debounce:1000` |
| `v-copy` | `v-copy="textContent"` | 点击元素时将绑定值复制到剪贴板，支持 Clipboard API 和降级方案 |

### 5.7 组合式函数 (`src/composables/`)

| 函数 | 返回值 | 适用场景 |
|------|-------|---------|
| `useLoading()` | `{ loading, withLoading, setLoading }` | 任何需要 loading 状态的异步操作 |
| `usePagination()` | `{ currentPage, pageSize, total, handleCurrentChange, ... }` | 列表分页页面 |
| `usePermission()` | `{ hasPermission, hasRole, isAdmin }` | 权限判断逻辑 |
| `useTheme()` | `{ isDark, toggleTheme, setThemeColor }` | 主题切换 |
| `useEventBus()` | `{ on, emit, off }` | 兄弟组件通信，自动清理监听 |

### 5.8 国际化 (`src/i18n/`)

支持中英文切换，通过 Header 组件的语言下拉菜单切换。

**模板中使用：**
```vue
<span>{{ $t('menu.dashboard') }}</span>
```

**Composition API 中使用：**
```typescript
const { t, locale } = useI18n()
console.log(t('common.success'))
locale.value = 'en' // 切换到英文
```

**语言包结构：**
```
i18n/
  ├── zh-CN.ts   → { menu: {...}, common: {...}, login: {...}, dashboard: {...} }
  └── en.ts      → { menu: {...}, common: {...}, login: {...}, dashboard: {...} }
```

---

## 六、Vite 配置说明 (`vite.config.ts`)

```typescript
export default defineConfig({
  plugins: [
    vue(),                                    // Vue 3 SFC 编译支持
    AutoImport({                              // API 自动导入
      imports: ['vue', 'vue-router', 'pinia', 'vue-i18n'],
      resolvers: [ElementPlusResolver()],     // Element Plus API 按需导入
    }),
    Components({                              // 组件自动注册
      resolvers: [ElementPlusResolver()],     // Element Plus 组件按需注册
    }),
  ],
  resolve: {
    alias: { '@': resolve(__dirname, 'src') },// @ → src 路径别名
  },
  server: {
    port: 3000,                               // 开发服务器端口
    open: true,                               // 自动打开浏览器
    proxy: {                                  // API 代理（开发环境）
      '/api': {
        target: 'http://localhost:8080',       // 后端服务地址
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use "@/assets/styles/variables.scss" as *;`,
        // 全局注入 SCSS 变量，所有组件可直接使用 $primary-color 等变量
      },
    },
  },
})
```

---

## 七、环境变量配置

| 变量名 | 开发环境 (.env) | 生产环境 (.env.production) | 说明 |
|--------|----------------|--------------------------|------|
| `VITE_APP_TITLE` | Vue3 教学工程 | Vue3 教学工程 | 应用标题（用于页面 title） |
| `VITE_API_BASE_URL` | `/api` | `https://api.example.com` | API 基础路径（Axios baseURL） |
| `VITE_APP_ENV` | `development` | `production` | 环境标识 |

**访问方式：** `import.meta.env.VITE_APP_TITLE`

> Vite 中只有以 `VITE_` 开头的变量才会暴露给客户端代码。

---

## 八、教学专区使用指南

教学专区页面位于侧边栏"教学专区"菜单下，每个页面专注演示一个知识点，包含：

- **交互式 Demo**：可操作的 UI 控件，实时观察效果
- **知识点标签**：每个 Section 标注对应的知识点编号
- **详细注释**：代码中包含中文注释解释原理

### 推荐学习顺序

```
1. 模板语法 ──────── Vue 模板基础，所有指令一览
       ↓
2. 响应式系统 ────── ref/reactive/computed/watch 核心概念
       ↓
3. 生命周期 ──────── 组件从创建到销毁的完整流程
       ↓
4. 组件通信 ──────── props/emits 父子通信
       ↓
5. 插槽 ──────────── 默认/具名/作用域插槽
       ↓
6. Provide/Inject ── 跨层级通信
       ↓
7. Composables ───── 逻辑复用最佳实践
       ↓
8. 自定义指令 ────── DOM 操作封装
       ↓
9. 过渡动画 ──────── CSS/JS 动画效果
       ↓
10. Teleport ────── DOM 传送
       ↓
11. 异步组件 ────── 按需加载与性能优化
```

学完教学专区后，可阅读**系统管理模块**（`views/system/`）的代码，看这些知识点如何在实际业务中综合运用。

---

## 九、项目统计

| 指标 | 数值 |
|------|------|
| Vue 组件文件 (.vue) | 31 个 |
| TypeScript 文件 (.ts) | 28 个 |
| SCSS 样式文件 | 3 个 |
| 配置文件 | 7 个 |
| 源文件总计 | 67 个 |
| 源代码总行数 | ~6,500 行 |
| 覆盖 Vue 3 知识点 | 22 个 |
| 生产依赖 | 9 个 |
| 开发依赖 | 8 个 |
| 页面路由数 | 20 个 |
| Pinia Store 数 | 4 个 |
| 自定义指令 | 3 个 |
| 组合式函数 | 5 个 |
| API 接口函数 | 10 个 |

---

## 十、对接真实后端

当前项目使用模拟数据（`api/modules/*.ts` 中的 `delay()` 函数），对接真实后端只需：

1. **修改环境变量**：将 `.env` 中的 `VITE_API_BASE_URL` 指向真实 API 地址
2. **替换 API 函数**：将 `api/modules/` 中的模拟实现替换为真实的 `request.get/post` 调用
3. **调整数据结构**：如果后端响应格式不同，修改 `api/request.ts` 的响应拦截器

示例：将模拟登录改为真实 API

```typescript
// 替换前（模拟）
export function loginAPI(params: LoginParams): Promise<LoginResult> {
  return delay({ token: 'mock-token-' + Date.now(), expires: 7200 })
}

// 替换后（真实）
export function loginAPI(params: LoginParams): Promise<LoginResult> {
  return request.post('/auth/login', params)
}
```

其余组件代码完全不需要修改，因为它们都通过 API 层间接调用。

---

## 十一、NPM 脚本

```bash
npm run dev       # 启动开发服务器（Vite，热更新）
npm run build     # TypeScript 类型检查 + 生产构建
npm run preview   # 预览生产构建结果
npm run lint      # ESLint 代码检查与自动修复
npm run format    # Prettier 代码格式化
```
