<script setup>
import {ref} from 'vue'
import {useRouter} from 'vue-router'
import {useAuthStore} from '../stores/auth'

const auth = useAuthStore()
const router = useRouter()
const email = ref('')
const password = ref('')
const error = ref('')

function submit() {
  try {
    auth.login(email.value, password.value)
    router.push('/') // успех -> на защищённую страницу
  } catch (e) {
    error.value = e.message
  }
}
</script>

<template>
  <div style="padding: 20px">
    <h2>Login</h2>
    <input v-model="email" placeholder="email"/><br/>
    <input v-model="password" type="password" placeholder="password (1234)" @pressEnter="submit"/><br/>
    <button @click="submit">Login</button>
    <p style="color: red">{{ error }}</p>
  </div>
</template>
