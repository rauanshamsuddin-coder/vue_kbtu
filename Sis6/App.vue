<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from './stores/auth'

const auth = useAuthStore()
const router = useRouter()

function logout() {
  auth.logout()
  router.push('/login')
}
</script>

<template>
  <nav style="padding: 10px; border-bottom: 1px solid #ccc">
    <b>Task Manager</b>
    <button v-if="auth.isAuth" @click="logout" style="float: right">Logout</button>
  </nav>
  <router-view />
</template>
