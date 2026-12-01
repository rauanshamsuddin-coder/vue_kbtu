<script setup>
defineProps({ text: String, mine: Boolean })
</script>

<template>
  <div class="row" :class="{ mine }">
    <div class="bubble">{{ text }}</div>
  </div>
</template>

<style scoped>
.row { display: flex; margin: 6px 0; }
.mine { justify-content: flex-end; }
.bubble { max-width: 60%; padding: 8px 12px; border-radius: 12px; background: #f0f0f0; }
.mine .bubble { background: #1677ff; color: #fff; }
</style>
