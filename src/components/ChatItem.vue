<script setup>
defineProps({ chat: Object, active: Boolean, fav: Boolean })
defineEmits(['select', 'fav'])
</script>

<template>
  <div class="item" :class="{ active }" @click="$emit('select', chat.id)">
    <a-avatar>{{ chat.name[0] }}</a-avatar>
    <span class="name">{{ chat.name }}</span>
    <a-button type="text" @click.stop="$emit('fav', chat.id)">{{ fav ? '★' : '☆' }}</a-button>
  </div>
</template>

<style scoped>
.item { display: flex; align-items: center; gap: 8px; padding: 8px; cursor: pointer; border-radius: 8px; }
.item:hover { background: #f5f5f5; }
.active { background: #e6f4ff !important; }
.name { flex: 1; }
</style>
