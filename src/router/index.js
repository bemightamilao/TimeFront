import { createRouter, createWebHashHistory } from 'vue-router'
import LoginView from '@/views/auth/LoginView.vue'
import RegisterView from '@/views/auth/RegisterView.vue'

const routes = [
  { path: '/', name: 'home', component: LoginView },
  { path: '/register', name: 'register', component: RegisterView },

  // Admin dashboard (only for Admins)
  {
    path: '/admin-dashboard',
    name: 'admin-dashboard',
    component: () => import('@/views/dashboard/AdminDashboardView.vue'),
    meta: { requiresAuth: true, requiresAdmin: true }
  },
  // Student dashboard (for Student & Others)
  {
    path: '/student-dashboard',
    name: 'student-dashboard',
    component: () => import('@/views/dashboard/StudentDashboardView.vue'),
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

// Navigation guard
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  const userRole = localStorage.getItem('userRole') || ''

  // Not logged in → redirect to login
  if (to.meta.requiresAuth && !token) {
    return next('/')
  }

  // If route requires Admin, check role
  if (to.meta.requiresAdmin && userRole !== 'Admin') {
    // Not an Admin → redirect to student dashboard
    return next('/student-dashboard')
  }

  next()
})

export default router
