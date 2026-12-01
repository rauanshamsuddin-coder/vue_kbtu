<script setup>
import {onMounted} from 'vue'
import {useRouter} from 'vue-router'
import {useAuthStore} from '../store/auth'
import {useChatsStore} from '../store/chats'
import ChatList from '../components/ChatList.vue'
import ChatWindow from '../components/ChatWindow.vue'

const auth = useAuthStore()
const chats = useChatsStore()
const router = useRouter()

onMounted(() => chats.loadChats())

function logout() {
  auth.logout()
  router.push('/login')
}
</script>

<template>
  <div class="app">
    <aside>
      <div class="top"><b>{{ auth.user?.name }}</b>
        <a-button size="small" @click="logout">Logout</a-button>
      </div>
      <ChatList/>
    </aside>
    <ChatWindow class="main"/>
  </div>
</template>

<style scoped>
.app {
  display: flex;
  height: 100vh;
}

aside {
  width: 320px;
  border-right: 1px solid #8f2525;
  overflow: auto;
}

.top {
  display: flex;
  justify-content: space-between;
  padding: 12px 12px 0;
}

.main {
  flex: 1;
}
</style>
