import { onMounted, onUnmounted } from 'vue'

// вызывает fn каждые ms миллисекунд, пока компонент жив
export function usePolling(fn, ms = 3000) {
  let timer
  onMounted(() => (timer = setInterval(fn, ms)))
  onUnmounted(() => clearInterval(timer))
}
