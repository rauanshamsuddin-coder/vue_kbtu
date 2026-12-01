import { ref, computed } from 'vue'

// поиск по имени + фильтр "все / избранные"
export function useChatFilter(chats, favs) {
  const query = ref('')
  const filter = ref('all')
  const filtered = computed(() =>
    chats.value.filter(
      (c) =>
        c.name.toLowerCase().includes(query.value.toLowerCase()) &&
        (filter.value === 'all' || favs.value.includes(c.id))
    )
  )
  return { query, filter, filtered }
}
