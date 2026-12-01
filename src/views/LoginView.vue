<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { message } from 'ant-design-vue'
import { useAuthStore } from '../store/auth'

const auth = useAuthStore()
const router = useRouter()
const form = reactive({ email: '', password: '' })

async function submit() {
  try {
    await auth.login(form)
    router.push('/')
  } catch (e) {
    message.error(e.message)
  }
}
</script>

<template>
  <div class="box">
    <h2>Telegram Clone</h2>
    <a-input v-model:value="form.email" placeholder="email" />
    <a-input-password v-model:value="form.password" placeholder="password" @pressEnter="submit" />
    <a-button type="primary" block @click="submit">Login / Register</a-button>
  </div>
</template>

<style scoped>
.box { width: 280px; margin: 100px auto; display: flex; flex-direction: column; gap: 10px; }
</style>
