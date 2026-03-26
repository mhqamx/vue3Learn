# Copilot Instructions — VueLearn

## Build & Run

```bash
npm run dev        # Dev server at http://localhost:3000 (auto-opens browser)
npm run build      # Type-check (vue-tsc) then production build
npm run preview    # Preview production build
npm run lint       # ESLint with auto-fix
npm run format     # Prettier
```

No test framework is configured.

## Architecture

This is a **Vue 3 teaching project** built as an admin dashboard. It has two main sections:

- **`views/tutorial/`** — Interactive demos for 22 Vue 3 knowledge points (reactivity, lifecycle, slots, composables, etc.)
- **`views/system/`** — A realistic CRUD admin module (user/role/menu management) with RBAC

### Data flow

```
Component → API function (api/modules/) → Axios instance (api/request.ts) → /api proxy → backend
                                              ↕
                                     Pinia store (stores/modules/)
```

All API functions currently return **mock data with simulated delays**. To switch to a real backend, replace mock functions in `api/modules/*.ts` with actual `request.get/post` calls — components need no changes. The dev server proxies `/api` to `http://localhost:8080`.

### Layout

`MainLayout.vue` wraps authenticated pages in an `el-container` with:
- **Sidebar.vue** — `el-menu` rendering accessible routes
- **Header.vue** — user info, language switcher, theme picker
- **TagsView.vue** — open-page tabs
- **`<router-view>`** wrapped in `<keep-alive>` + `<transition>`

### Auth & permissions

1. Router `beforeEach` guard checks for token → fetches user info → generates dynamic routes
2. `stores/modules/permission.ts` filters `router/dynamicRoutes.ts` by user roles
3. `v-permission` directive and `usePermission` composable hide UI elements per permission string (e.g., `'user:create'`)
4. Login credentials: `admin/123456` (full access), `user/123456` (limited)

## Key Conventions

### Component style

- Always use `<script setup lang="ts">` with Composition API
- Scoped SCSS: `<style scoped lang="scss">`
- Element Plus for all UI components (auto-imported, no manual registration needed)
- Vue/Router/Pinia APIs are auto-imported via `unplugin-auto-import` — don't add manual imports for `ref`, `computed`, `onMounted`, `useRouter`, etc.

### File organization

| Layer | Location | Naming |
|-------|----------|--------|
| API functions | `api/modules/<domain>.ts` | `getFooAPI`, `createFooAPI` |
| API types | `api/types.ts` | `FooItem`, `FooParams` |
| Composables | `composables/use<Name>.ts` | `useLoading`, `usePagination` |
| Directives | `directives/v<Name>.ts` | `vPermission`, `vDebounce` |
| Stores | `stores/modules/<name>.ts` | `useXxxStore` (Setup Store preferred) |
| Pages | `views/<domain>/<Name>View.vue` | PascalCase |

### Pinia stores

Prefer **Setup Store** format (function returning refs/computed/functions). The `counter.ts` store uses Option Store format only as a teaching example. All stores auto-persist to localStorage via the custom plugin in `stores/plugins/persist.ts`.

### SCSS variables

Global variables (`$primary-color`, `$sidebar-width`, etc.) are defined in `assets/styles/variables.scss` and auto-injected into all components via Vite's `css.preprocessorOptions`. Use them directly — no `@import` needed.

### Path aliases

`@` resolves to `src/` (configured in both `vite.config.ts` and `tsconfig.json`).

### Routing

- Static routes in `router/routes.ts`, dynamic (role-gated) routes in `router/dynamicRoutes.ts`
- All page components are lazy-loaded: `() => import('@/views/...')`
- Route `meta` includes `title`, `icon`, `roles`, and `requiresAuth`

### i18n

Chinese (`zh-CN`) and English translations live in `i18n/zh-CN.ts` and `i18n/en.ts`. Use `$t('key')` in templates or `useI18n()` in script.

### Environment variables

Prefixed with `VITE_` in `.env` / `.env.production`. Access via `import.meta.env.VITE_*`.
