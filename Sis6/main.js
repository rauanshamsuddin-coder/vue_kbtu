import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'

// Порядок важен: pinia раньше router (router guard использует store)
createApp(App).use(createPinia()).use(router).mount('#app')
