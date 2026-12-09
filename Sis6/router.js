import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from './stores/auth'
import LoginView from './views/LoginView.vue'
import TasksView from './views/TasksView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: TasksView, meta: { requiresAuth: true } }, // защищённый маршрут
    { path: '/login', component: LoginView },
  ],
})

// PROTECTED ROUTES: выполняется перед каждым переходом
router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isAuth) return '/login' // нет токена -> на логин
  if (to.path === '/login' && auth.isAuth) return '/'       // уже вошёл -> на главную
})

export default router
