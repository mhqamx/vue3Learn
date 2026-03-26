/**
 * 【知识点 7: 动态路由】
 * 这些路由需要根据用户角色动态添加
 * 通过 router.addRoute() 在运行时添加
 */
import type { RouteRecordRaw } from 'vue-router'

export const dynamicRoutes: RouteRecordRaw[] = [
  {
    path: '/system',
    name: 'System',
    redirect: '/system/user',
    meta: { title: '系统管理', icon: 'Setting', roles: ['admin', 'editor'] },
    children: [
      {
        path: 'user',
        name: 'SystemUser',
        component: () => import('@/views/system/user/UserList.vue'),
        meta: { title: '用户管理', icon: 'User', roles: ['admin'] },
      },
      {
        path: 'role',
        name: 'SystemRole',
        component: () => import('@/views/system/role/RoleList.vue'),
        meta: { title: '角色管理', icon: 'UserFilled', roles: ['admin'] },
      },
      {
        path: 'menu',
        name: 'SystemMenu',
        component: () => import('@/views/system/menu/MenuList.vue'),
        meta: { title: '菜单管理', icon: 'Menu', roles: ['admin'] },
      },
    ],
  },
]
