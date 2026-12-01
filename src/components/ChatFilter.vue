<script setup>
// defineModel = v-model для компонента (двусторонняя связь с родителем)
const query = defineModel('query')
const filter = defineModel('filter')
</script>

<template>
  <a-input v-model:value="query" placeholder="Search chats" allow-clear />
  <a-segmented
    v-model:value="filter"
    :options="[{ label: 'All', value: 'all' }, { label: 'Favorites', value: 'fav' }]"
    block
    style="margin: 8px 0"
  />
</template>
