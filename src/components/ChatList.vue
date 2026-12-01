<script setup>
import { storeToRefs } from 'pinia'
import { useChatsStore } from '../store/chats'
import { useChatFilter } from '../composables/useChatFilter'
import ChatFilter from './ChatFilter.vue'
import ChatItem from './ChatItem.vue'

const store = useChatsStore()
const { chats, favs, activeId } = storeToRefs(store) // storeToRefs = реактивные данные из store
const { query, filter, filtered } = useChatFilter(chats, favs)
</script>

<template>
  <div style="padding: 8px">
    <ChatFilter v-model:query="query" v-model:filter="filter" />
    <ChatItem
      v-for="c in filtered"
      :key="c.id"
      :chat="c"
      :active="c.id === activeId"
      :fav="favs.includes(c.id)"
      @select="store.openChat"
      @fav="store.toggleFav"
    />
  </div>
</template>
