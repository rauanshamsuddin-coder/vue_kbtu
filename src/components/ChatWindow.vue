<script setup>
import { ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useChatsStore } from '../store/chats'
import { useAuthStore } from '../store/auth'
import { usePolling } from '../composables/usePolling'
import MessageBubble from './MessageBubble.vue'

const store = useChatsStore()
const auth = useAuthStore()
const { active, messages } = storeToRefs(store)
const text = ref('')

usePolling(() => store.loadChats()) // каждые 3 сек подтягиваем новые сообщения

async function send() {
  if (!text.value.trim()) return
  await store.send(text.value)
  text.value = ''
}
</script>

<template>
  <div v-if="!active" class="empty">Select a chat</div>
  <div v-else class="window">
    <h3 class="head">{{ active.name }}</h3>
    <div class="messages">
      <MessageBubble v-for="m in messages" :key="m.id" :text="m.text" :mine="m.from === auth.user.email" />
    </div>
    <a-input-search v-model:value="text" enter-button="Send" placeholder="Message" @search="send" />
  </div>
</template>

<style scoped>
.empty { display: grid; place-items: center; height: 100%; color: #999; }
.window { display: flex; flex-direction: column; height: 100%; padding: 12px; box-sizing: border-box; }
.head { margin: 0 0 8px; }
.messages { flex: 1; overflow: auto; }
</style>
