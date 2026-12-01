import { defineStore } from 'pinia'
import { api } from '../actions/api'
import { useAuthStore } from './auth'

export const useChatsStore = defineStore('chats', {
  state: () => ({
    chats: [],
    activeId: null,
    favs: JSON.parse(localStorage.getItem('favs') || '[]'), // избранные чаты (id)
  }),
  getters: {
    active: (s) => s.chats.find((c) => c.id === s.activeId),
    // сообщения хранятся внутри чата (поле messages), отдельного ресурса нет
    messages() {
      const m = this.active?.messages
      return Array.isArray(m) ? m : []
    },
  },
  actions: {
    async loadChats() {
      this.chats = await api.get('/chats')
    },
    openChat(id) {
      this.activeId = id
    },
    async addMessage(chatId, text, from) {
      const chat = await api.get('/chats/' + chatId) // свежая версия чата
      const old = Array.isArray(chat.messages) ? chat.messages : []
      await api.put('/chats/' + chatId, { messages: [...old, { id: Date.now(), text, from }] })
    },
    async send(text) {
      const id = this.activeId
      await this.addMessage(id, text, useAuthStore().user.email)
      await this.loadChats()
      // имитация собеседника: ответ через 1.5 сек
      setTimeout(async () => {
        await this.addMessage(id, 'Echo: ' + text, 'bot')
        await this.loadChats()
      }, 1500)
    },
    toggleFav(id) {
      this.favs = this.favs.includes(id) ? this.favs.filter((f) => f !== id) : [...this.favs, id]
      localStorage.setItem('favs', JSON.stringify(this.favs))
    },
  },
})
