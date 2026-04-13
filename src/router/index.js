import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('@/views/Dashboard.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        redirect: '/dashboard/overview'
      },
      {
        path: 'overview',
        name: 'DashboardOverview',
        component: () => import('@/views/Dashboard.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: 'workbench',
        name: 'DashboardWorkbench',
        component: () => import('@/views/Workbench.vue'),
        meta: { requiresAuth: true }
      }
    ]
  },
  {
    path: '/workbench',
    name: 'Workbench',
    component: () => import('@/views/Workbench.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/shareholders',
    name: 'Shareholders',
    component: () => import('@/views/Shareholders.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/equity-ledger',
    name: 'EquityLedger',
    component: () => import('@/views/EquityLedger.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/meetings',
    name: 'Meetings',
    component: () => import('@/views/Meetings.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/dividends',
    name: 'Dividends',
    component: () => import('@/views/Dividends.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/settings',
    component: () => import('@/views/SettingsLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        redirect: '/settings/code-value'
      },
      {
        path: 'code-value',
        name: 'CodeValueManagement',
        component: () => import('@/views/CodeValueManagement.vue'),
        meta: { requiresAuth: true }
      },
      {
        path: 'security',
        name: 'SecuritySettings',
        component: () => import('@/views/SecuritySettings.vue'),
        meta: { requiresAuth: true }
      }
    ]
  },
  {
    path: '/permissions',
    name: 'Permissions',
    component: () => import('@/views/Permissions.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/workflows',
    name: 'Workflows',
    component: () => import('@/views/Workflows.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/create-workflow',
    name: 'CreateWorkflow',
    component: () => import('@/views/CreateWorkflow.vue'),
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  const isAuthenticated = !!token

  if (to.meta.requiresAuth && !isAuthenticated) {
    next('/login')
  } else if (to.path === '/login' && isAuthenticated) {
    next('/dashboard')
  } else {
    next()
  }
})

export default router