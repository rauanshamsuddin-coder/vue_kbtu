<script setup>
import { ref, watch } from 'vue'

// Задачи из прошлого проекта (упрощённо), тоже в localStorage
const tasks = ref(JSON.parse(localStorage.getItem('tasks') || '[]'))
const text = ref('')

watch(tasks, (v) => localStorage.setItem('tasks', JSON.stringify(v)), { deep: true })

function add() {
  if (!text.value) return
  tasks.value.push({ id: Date.now(), text: text.value, done: false })
  text.value = ''
}
function remove(id) {
  tasks.value = tasks.value.filter((t) => t.id !== id)
}
</script>

<template>
  <div style="padding: 20px">
    <h2>My tasks (protected page)</h2>
    <input v-model="text" placeholder="new task" @keyup.enter="add" />
    <button @click="add">Add</button>
    <ul>
      <li v-for="t in tasks" :key="t.id">
        <input type="checkbox" v-model="t.done" />
        <span :style="{ textDecoration: t.done ? 'line-through' : 'none' }">{{ t.text }}</span>
        <button @click="remove(t.id)">x</button>
      </li>
    </ul>
  </div>
</template>
