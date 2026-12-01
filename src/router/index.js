import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../store/auth'
import LoginView from '../views/LoginView.vue'
import MainPage from '../views/MainPage.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: MainPage, meta: { requiresAuth: true } },
    { path: '/login', component: LoginView },
  ],
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.meta.requiresAuth && !auth.isAuth) return '/login'
  if (to.path === '/login' && auth.isAuth) return '/'
})

export default router
